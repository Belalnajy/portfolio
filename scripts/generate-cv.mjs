/*
 * Generates public/Belal_Nagy_CV.pdf, and with `--lang ar` its Arabic
 * edition public/Belal_Nagy_CV_ar.pdf, from the site's own data, so the CV
 * the download button serves can never drift from what the site says.
 *
 * Sources:
 *  - src/locales/en.js, ar.js   → experience/education timeline (titles,
 *                                 companies, dates, places), certifications
 *  - src/lib/case-studies.js    → the projects' names and links
 *  - src/content/cv-pdf.js      → the CV's own sentences: summary, bullets,
 *                                 project lines, skills, in both languages
 *
 * Usage:
 *   node scripts/generate-cv.mjs                 (npm run cv)
 *   node scripts/generate-cv.mjs --lang ar       (npm run cv:ar)
 *   node scripts/generate-cv.mjs --out ~/cv.pdf --omit sf --projects bilqalam,medicta,oxgym
 *
 * The two editions are one design and one set of facts: the Arabic one is
 * the same page mirrored for right to left, set in Cairo beside Roboto (both
 * from static files in node_modules/@fontsource, see `fontFaces`).
 * After a change to the CV's content, regenerate both.
 *
 * With no options but --lang it writes the CV the site serves. The other
 * options make a one-off copy for a particular application without touching
 * that file (they combine with --lang):
 *   --out <file>        where to write (required with the other two)
 *   --omit <keys>       timeline entries to leave out, by their `key` in the
 *                       locale (e.g. sf,ezsec), comma-separated
 *   --projects <slugs>  the projects to list, in order, comma-separated
 *   --phone <number>    a phone number for the contact line. The CV the site
 *                       serves carries none, because anyone can download it.
 *   --projects-first    the projects before the experience: for a client,
 *                       who asks what was built before where
 *
 * Needs a Chromium for the PDF step. It looks for playwright-core (install
 * with `npm i -D playwright-core` if missing) and an executable from, in
 * order: $CHROME_PATH, playwright's own download, /opt/pw-browsers/chromium,
 * or the system chromium/google-chrome on PATH.
 */
import { execSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { mkdir, writeFile, rm } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import en from '../src/locales/en.js';
import ar from '../src/locales/ar.js';
import { buildCv, CV_CERT_ISSUERS } from '../src/lib/cv.js';
import { CASE_STUDIES } from '../src/lib/case-studies.js';
import { fillFacts } from '../src/lib/facts.js';
import {
  CV_HEADLINE, CV_SUMMARY, CV_EXPERIENCE, CV_PROJECTS, CV_SKILLS, CV_MAIN_ROLES, CV_LEFT_OUT, CV_CERTIFICATIONS, CV_TRAINING,
  CV_NAME_AR, CV_HEADLINE_AR, CV_SUMMARY_AR, CV_EXPERIENCE_AR, CV_PROJECTS_AR, CV_SKILLS_AR,
  CV_TRAINING_AR, CV_EMPLOYMENT_IMPLIED_AR, CV_LABELS,
} from '../src/content/cv-pdf.js';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaLinkedin, FaGithub, FaLink, FaExternalLinkAlt } from 'react-icons/fa';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE_PDFS = {
  en: join(ROOT, 'public', 'Belal_Nagy_CV.pdf'),
  ar: join(ROOT, 'public', 'Belal_Nagy_CV_ar.pdf'),
};

const option = (name) => {
  const index = process.argv.indexOf(`--${name}`);
  return index === -1 ? undefined : process.argv[index + 1];
};
const listOption = (name) => option(name)?.split(',').map((item) => item.trim()).filter(Boolean);
const OMIT = new Set(listOption('omit') ?? []);
const ONLY_PROJECTS = listOption('projects');
const PHONE = option('phone');
const PROJECTS_FIRST = process.argv.includes('--projects-first');
const LANG = option('lang') ?? 'en';
if (!SITE_PDFS[LANG]) {
  console.error(`--lang: "${LANG}" is not an edition. Known: ${Object.keys(SITE_PDFS).join(', ')}`);
  process.exit(1);
}
const AR = LANG === 'ar';
const SITE_PDF = SITE_PDFS[LANG];
const OUT_PDF = option('out') ? resolve(option('out').replace(/^~(?=\/)/, process.env.HOME ?? '~')) : SITE_PDF;
// A cut-down copy must never replace the CV the site serves.
if ((OMIT.size || ONLY_PROJECTS || PHONE || PROJECTS_FIRST) && Object.values(SITE_PDFS).includes(OUT_PDF)) {
  console.error('--omit, --projects, --phone and --projects-first make a one-off copy: say where to write it with --out <file>.');
  process.exit(1);
}

/* ------------------------------------------------------------------ data */

// Names, dates, places, education and certificates come from the model the
// /cv page uses, so they cannot drift from the site; the sentences come from
// src/content/cv-pdf.js, written for a reader with a few seconds.
const bundle = AR ? ar : en;
const cv = buildCv(bundle);

// The sentences in this edition's language. The Arabic ones are keyed like
// the English ones, so a role or a project can only ever be in both.
const L = CV_LABELS[LANG];
const HEADLINE = AR ? CV_HEADLINE_AR : CV_HEADLINE;
const SUMMARY = AR ? CV_SUMMARY_AR : CV_SUMMARY;
const BULLETS = AR ? CV_EXPERIENCE_AR : CV_EXPERIENCE;
const TRAINING_COPY = AR ? CV_TRAINING_AR : CV_TRAINING;
const PROJECT_COPY = AR
  ? CV_PROJECTS.map((project) => {
      const copy = CV_PROJECTS_AR[project.slug];
      if (!copy) throw new Error(`cv-pdf.js: CV_PROJECTS_AR has no "${project.slug}"`);
      return { ...project, ...copy };
    })
  : CV_PROJECTS;
const SKILLS = AR ? CV_SKILLS.map(([, items], row) => [CV_SKILLS_AR[row][0], CV_SKILLS_AR[row][1] ?? items]) : CV_SKILLS;
if (AR) {
  const missing = [
    ...Object.keys(CV_EXPERIENCE).filter((key) => !CV_EXPERIENCE_AR[key]),
    ...Object.keys(CV_TRAINING).filter((key) => !CV_TRAINING_AR[key]),
  ];
  if (missing.length) throw new Error(`cv-pdf.js: the Arabic edition has no "${missing.join('", "')}"`);
}

const CONTACT = AR ? { ...cv.contact, name: CV_NAME_AR } : cv.contact;
const EDUCATION = cv.education;
// A certificate keeps the name it was issued under, in both editions: that
// is what is printed on it and what a recruiter looks up.
const CERTIFICATIONS = CV_CERTIFICATIONS.map((key) => {
  const [issuer, year] = CV_CERT_ISSUERS[key] ?? [];
  return { title: en.translation.certifications.items[key], issuer, year };
});

// "07/2026 - Present" -> a sortable month count, with a role still running
// counted as later than any that has ended.
const months = (value) => {
  const match = /(?:(\d{2})\/)?(\d{4})/.exec(value ?? '');
  return match ? Number(match[2]) * 12 + Number(match[1] ?? 1) : Infinity;
};
// A period with one date ("2026") starts and ends on it.
const span = (period) => {
  const [from, to = from] = period.split(/\s+[-–]\s+/);
  return { start: months(from), end: months(to) };
};
// Reverse-chronological, as recruiters and applicant-tracking systems expect:
// the roles still running first, newest start first, then the finished ones.
// Training programmes are education, wherever the timeline files them.
const TRAINING = cv.experience
  .filter((item) => CV_TRAINING[item.key] && !OMIT.has(item.key))
  .map((item) => ({ ...item, ...TRAINING_COPY[item.key], employment: null, description: TRAINING_COPY[item.key].points }));
const ROLES = cv.experience
  .filter((item) => !OMIT.has(item.key) && !CV_LEFT_OUT.includes(item.key) && !CV_TRAINING[item.key])
  .map((item) => ({ ...item, description: BULLETS[item.key] ?? item.description }));
// The jobs in their own order; the rest newest first, those still running
// ahead of those that have ended.
const EXPERIENCE = CV_MAIN_ROLES.map((key) => ROLES.find((item) => item.key === key)).filter(Boolean);
const ADDITIONAL = ROLES.filter((item) => !CV_MAIN_ROLES.includes(item.key)).sort((a, b) => {
  const [x, y] = [span(a.period), span(b.period)];
  return y.end - x.end || y.start - x.start;
});

// "07/2026 - Present" -> "Jul 2026 – Present": a month name cannot be read
// as a day, whichever way round the reader writes dates.
const MONTHS = AR
  ? ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
  : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const dates = (period) =>
  period
    .replace(/(\d{2})\/(\d{4})/g, (_, month, year) => `${MONTHS[Number(month) - 1]} ${year}`)
    .replace(/\s+-\s+/, ' – ');

// The projects to list: the CV's own six, or the ones asked for, in order.
const PROJECTS = (ONLY_PROJECTS ?? CV_PROJECTS.map((project) => project.slug)).map((slug) => {
  const copy = PROJECT_COPY.find((project) => project.slug === slug);
  if (!copy || !CASE_STUDIES[slug]) {
    console.error(`--projects: no CV wording for "${slug}". Known: ${CV_PROJECTS.map((project) => project.slug).join(', ')}`);
    process.exit(1);
  }
  return { ...CASE_STUDIES[slug], ...copy, name: copy.name ?? CASE_STUDIES[slug].name };
});

const host = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/.*$/, '');
const projectLinks = (project) => {
  if (project.appStoreUrl && project.liveUrl) {
    return [['Google Play', project.liveUrl], ['App Store', project.appStoreUrl]];
  }
  return project.liveUrl && project.liveUrl !== '#' ? [[host(project.liveUrl), project.liveUrl]] : [];
};

/* ------------------------------------------------------------------ html */

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Arabic edition: a run of Latin text or digits inside an Arabic line
// ("Next.js, React", "S&F", "100%") is set as its own left-to-right island
// (dir="ltr" isolates it), so its punctuation stays with it and it cannot
// reorder the Arabic words or the brackets around it. A run may hold spaces
// and Latin punctuation, never an Arabic comma, so «Red Hat I، Mahara Tech»
// stays two islands in right-to-left order.
const LATIN_RUN = /[A-Za-z0-9](?:[A-Za-z0-9 .,/&+#'’:@_-]*[A-Za-z0-9+#%])?%?/g;
// `text` with **bold** marked up and, in the Arabic edition, its Latin runs
// isolated. A bold stretch and a Latin run may overlap either way round, so
// the two are resolved together: <strong> never crosses an island's edge.
const marked = (text) => {
  const bold = [];
  let plain = '';
  text.split('**').forEach((part, index) => {
    plain += part;
    for (let i = 0; i < part.length; i += 1) bold.push(index % 2 === 1);
  });
  const pieces = (from, to) => {
    let out = '';
    for (let i = from; i < to; ) {
      let j = i;
      while (j < to && bold[j] === bold[i]) j += 1;
      const piece = esc(plain.slice(i, j));
      out += bold[i] ? `<strong>${piece}</strong>` : piece;
      i = j;
    }
    return out;
  };
  let out = '';
  let at = 0;
  for (const run of plain.matchAll(LATIN_RUN)) {
    const end = run.index + run[0].length;
    out += `${pieces(at, run.index)}<span dir="ltr">${pieces(run.index, end)}</span>`;
    at = end;
  }
  return out + pieces(at, plain.length);
};

// Plain text from the site's data (a title, a company, a place).
const tx = (text) => (AR ? marked(String(text).replaceAll('**', '')) : esc(text));

// A sentence from cv-pdf.js: facts filled in, **bold** marked up.
const rich = (text) =>
  AR ? marked(fillFacts(text)) : esc(fillFacts(text)).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

// Between a name and what follows it: the comma of the edition's language.
const COMMA = AR ? '،' : ',';

const section = (title, body) => `
  <section>
    <h2>${tx(title)}</h2>
    ${body}
  </section>`;

// Every bullet ends the same way, whichever file it came from.
const stop = (text) => (/[.!?]$/.test(text.replace(/\*+$/, '')) ? text : `${text}.`);
const list = (items) => `<ul>${items.map((item) => `<li>${rich(stop(item))}</li>`).join('')}</ul>`;

// One entry, laid out as in the owner's earlier CV: what and where at the
// start, the dates and the place in a narrow column at the end, and the
// bullets under the title. In the markup the dates come straight after the
// title, before the bullets, so a parser that reads the text in order finds
// each role's dates beside its name (the grid puts them in their column).
// Whether the title or the place already says what kind of engagement it is
// ("Freelance Web Developer", "… Intern", "Remote, …"), so it is not repeated.
// Arabic says it with other words than the label's («مستقل» for «عمل حر»), so
// that edition lists the entries by name (CV_EMPLOYMENT_IMPLIED_AR).
const says = (title, location, employment, key) =>
  !employment ||
  (AR && CV_EMPLOYMENT_IMPLIED_AR.includes(key)) ||
  `${title} ${location}`.toLowerCase().includes(employment.toLowerCase().slice(0, 6));

const entry = ({ key, title, company, period, location, employment, description }) => `
  <div class="entry">
    <p class="what"><strong>${tx(title)}${says(title, location, employment, key) ? '' : ` (${tx(employment)})`}${company ? COMMA : ''}</strong>${company ? ` ${tx(company)}` : ''}</p>
    <div class="side"><p>${tx(dates(period))}</p><p>${tx(location)}</p></div>
    <div class="body">${list(description)}</div>
  </div>`;

const icon = (Icon, size = 9) => renderToStaticMarkup(createElement(Icon, { size, 'aria-hidden': true }));

const projectsHtml = PROJECTS.map((project) => {
  const links = projectLinks(project);
  return `
  <div class="entry">
    <p class="what"><strong>${tx(project.name)}${COMMA}</strong> ${tx(project.what)}</p>
    <div class="side">${links.map(([label, url]) => `<p><a href="${esc(url)}">${tx(label)} <span class="ext">${icon(FaExternalLinkAlt, 7)}</span></a></p>`).join('')}</div>
    <div class="body">
      ${list(project.points)}
      <p class="stack"><strong>${tx(L.stack)}</strong> — ${tx(project.stack)}</p>
    </div>
  </div>`;
}).join('');

const skillsHtml = SKILLS.map(
  ([label, items]) => `<p class="skill"><strong>${tx(label)}</strong> — ${tx(items)}</p>`,
).join('');

// In the Arabic edition the whole line is one left-to-right run, so the
// English name, its issuer and the year read in their own order.
const certificationsHtml = `<ul class="tight">${CERTIFICATIONS.map(({ title, issuer, year }) => {
  const line = `<strong>${esc(title)}</strong>${issuer ? `, ${esc(issuer)}` : ''}${year ? ` (${esc(year)})` : ''}`;
  return `<li>${AR ? `<span dir="ltr">${line}</span>` : line}</li>`;
}).join('')}</ul>`;

// An address or a number: always left to right, whole.
const ltr = (text) => (AR ? `<span dir="ltr">${esc(text)}</span>` : esc(text));

// The addresses are written out, not hidden behind a word like "LinkedIn":
// a parser, and a printed page, only have the text.
const contactLine = [
  [FaEnvelope, `<a href="mailto:${esc(CONTACT.email)}">${ltr(CONTACT.email)}</a>`],
  ...(PHONE ? [[FaPhoneAlt, `<a href="tel:${esc(PHONE.replace(/[^+\d]/g, ''))}">${ltr(PHONE)}</a>`]] : []),
  [FaMapMarkerAlt, tx(CONTACT.location)],
  [FaLinkedin, `<a href="https://${esc(CONTACT.linkedin)}">${ltr(CONTACT.linkedin)}</a>`],
  [FaGithub, `<a href="https://${esc(CONTACT.github)}">${ltr(CONTACT.github)}</a>`],
  [FaLink, `<a href="https://${esc(CONTACT.site)}">${ltr(CONTACT.site)}</a>`],
].map(([Icon, text]) => `<span class="item">${icon(Icon)} ${text}</span>`);
// Two rows: how to reach him, then where to see his work.
const contactRows = [contactLine.slice(0, -3), contactLine.slice(-3)];

// Roboto as three static files from @fontsource/roboto, inlined. Static on
// purpose: Google Fonts serves Roboto as one variable font, and Chrome writes
// a variable font into a PDF as Type 3 glyph drawings, which phone viewers
// (Google Drive on Android) render slowly and blurred. A static face is
// embedded as ordinary TrueType, sharp and selectable everywhere.
//
// The Arabic edition adds Cairo, the site's own Arabic face, the same way:
// the static Arabic files of @fontsource/cairo at the two weights the sheet
// uses, never the variable font Google Fonts serves.
const face = (file, weight, style, family = 'Roboto') => {
  const data = readFileSync(join(ROOT, 'node_modules', '@fontsource', family.toLowerCase(), 'files', file)).toString('base64');
  return `  @font-face { font-family: ${family}; font-weight: ${weight}; font-style: ${style}; src: url(data:font/woff2;base64,${data}) format('woff2'); }`;
};
const fontFaces = [
  face('roboto-latin-400-normal.woff2', 400, 'normal'),
  face('roboto-latin-700-normal.woff2', 700, 'normal'),
  face('roboto-latin-400-italic.woff2', 400, 'italic'),
  ...(AR
    ? [face('cairo-arabic-400-normal.woff2', 400, 'normal', 'Cairo'), face('cairo-arabic-700-normal.woff2', 700, 'normal', 'Cairo')]
    : []),
].join('\n');

// Black on white, one reading order, real text and plain section names: it
// prints on any printer, and an applicant-tracking system reads the same
// words in the same order a person does. The look follows the CV the owner
// used before (a centred name over a row of contacts, heavy rules under the
// section names, the dates in a column at the end); bold is the only
// emphasis, on the few words a skimming eye should catch.
//
// The Arabic edition is the same sheet mirrored: `dir="rtl"` turns the grid
// round (the title and bullets start at the right, the dates and place stand
// in their column at the left), and the few physical values are flipped in
// AR_CSS. Its Arabic is set in Cairo, the site's own Arabic face; Roboto
// comes first in the stack, so the Latin names and the figures are the same
// letters as in the English edition. Cairo's letters want more room between
// the lines than Roboto's, so the type is a touch smaller to keep it to two pages.
//
// "rlig" 0 switches off Cairo's ligatures (it has many: لا, ـصر, ـثر, ـلى …).
// A ligature is one glyph for two letters, and text extractors hand those two
// letters back in the wrong order: with them on, MuPDF and the reader used to
// check this file returned «بالل» for «بلال», «رشكة» for «شركة», «مرص» for
// «مصر», so a keyword search or an applicant-tracking system found almost
// none of the words. With them off every glyph is one letter and the text
// comes out as written. The price is the lam-alef: it is drawn as its two
// letters joined at the baseline, the Kufic form, which suits Cairo's
// geometry but is not the crossed لا of a text face. Delete that one line to
// have the crossed form back (and the extraction problem with it).
const AR_CSS = `
  body { font: 9pt/1.5 Roboto, Cairo, Arial, 'Liberation Sans', Helvetica, sans-serif; font-feature-settings: "rlig" 0; }
  p, li { text-wrap: pretty; }
  h1 { font-size: 22pt; line-height: 1.35; }
  .role { font-size: 12.5pt; font-style: normal; margin: 0 0 5px; }
  .contact { font-size: 9.2pt; }
  h2 { font-size: 12pt; line-height: 1.45; padding-bottom: 0; margin: 7px 0 4px; }
  .entry { margin-bottom: 4px; }
  .side { text-align: left; }
  ul, .stack { margin-left: 0; margin-right: 24px; }
  ul.tight { margin-left: 0; margin-right: 15px; }
  .skill { margin-bottom: 1px; }
`;
const html = `<!doctype html>
<html lang="${LANG}"${AR ? ' dir="rtl"' : ''}>
<head>
<meta charset="utf-8"/>
<title>${esc(CONTACT.name)} - ${esc(L.title)}</title>
<style>
${fontFaces}
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font: 9.3pt/1.25 Roboto, Arial, 'Liberation Sans', Helvetica, sans-serif; color: #000; }
  a { color: inherit; text-decoration: none; }
  header { text-align: center; margin-bottom: 4px; }
  h1 { font-size: 23pt; line-height: 1.2; font-weight: 700; }
  .role { font-size: 13.5pt; font-style: italic; margin: 1px 0 8px; }
  .contact { font-size: 9.6pt; line-height: 1.45; }
  .contact .item { white-space: nowrap; margin: 0 6px; }
  .contact svg, .ext svg { vertical-align: -1px; }
  h2 {
    font-size: 13pt; font-weight: 700; text-transform: uppercase; line-height: 1.2;
    border-bottom: 2.2px solid #000; padding-bottom: 1px; margin: 11px 0 5px;
    break-after: avoid; page-break-after: avoid;
  }
  .entry {
    display: grid; grid-template-columns: minmax(0, 1fr) auto; column-gap: 22px;
    margin-bottom: 6px; break-inside: avoid; page-break-inside: avoid;
  }
  .entry:last-child { margin-bottom: 0; }
  .what, .body { grid-column: 1; }
  .side { grid-column: 2; grid-row: 1 / span 2; text-align: right; color: #222; white-space: nowrap; }
  ul { margin-left: 26px; }
  ul.tight { margin-left: 15px; }
  .stack { margin-left: 26px; }
  .skill { margin-bottom: 4px; }${AR ? AR_CSS : `
`}</style>
</head>
<body>
  <header>
    <h1>${esc(CONTACT.name)}</h1>
    <div class="role">${tx(HEADLINE)}</div>
    <div class="contact">${contactRows.map((row) => `<div>${row.join(' ')}</div>`).join('')}</div>
  </header>

  ${section(L.profile, `<p>${rich(SUMMARY)}</p>`)}
  ${section(L.skills, skillsHtml)}
  ${PROJECTS_FIRST ? section(L.projects, projectsHtml) : ''}
  ${section(L.experience, EXPERIENCE.map(entry).join(''))}
  ${ADDITIONAL.length ? section(L.additional, ADDITIONAL.map(entry).join('')) : ''}
  ${PROJECTS_FIRST ? '' : section(L.projects, projectsHtml)}
  ${section(L.education, [...TRAINING, ...EDUCATION.map((item) => ({ ...item, employment: null, description: [item.description.join('. ')] }))].map(entry).join(''))}
  ${section(L.certifications, certificationsHtml)}
</body>
</html>`;

/* ------------------------------------------------------------------- pdf */

const findChromium = () => {
  if (process.env.CHROME_PATH && existsSync(process.env.CHROME_PATH)) {
    return process.env.CHROME_PATH;
  }
  if (existsSync('/opt/pw-browsers/chromium')) return '/opt/pw-browsers/chromium';
  for (const bin of ['chromium', 'chromium-browser', 'google-chrome']) {
    try {
      return execSync(`command -v ${bin}`, { encoding: 'utf8' }).trim();
    } catch {
      /* keep looking */
    }
  }
  return null;
};

/**
 * Either driver will do — whichever the machine already has. Playwright is
 * preferred because it can supply its own browser; puppeteer-core is what this
 * repo happens to carry, and it needs the executable path findChromium()
 * resolves.
 */
const launchBrowser = async () => {
  const executablePath = findChromium();

  try {
    const { chromium } = await import('playwright-core');
    return await chromium.launch(executablePath ? { executablePath } : {});
  } catch (error) {
    if (error.code !== 'ERR_MODULE_NOT_FOUND') throw error;
  }

  const puppeteer = await import('puppeteer-core').catch(() => null);
  if (!puppeteer) {
    throw new Error(
      'Needs a browser driver. Install one: npm i -D playwright-core (or puppeteer-core).',
    );
  }
  if (!executablePath) {
    throw new Error(
      'puppeteer-core needs a browser. Set CHROME_PATH or install chromium/google-chrome.',
    );
  }
  return puppeteer.default.launch({
    executablePath,
    headless: 'new',
    args: ['--no-sandbox'],
  });
};

const main = async () => {
  // --html <file>: the page the PDF is printed from, for checking a change
  // to this script against the output it had before.
  if (option('html')) {
    await writeFile(resolve(option('html')), html);
    console.log(`Wrote ${resolve(option('html'))}`);
    return;
  }
  const browser = await launchBrowser();
  try {
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await mkdir(dirname(OUT_PDF), { recursive: true });
    await rm(OUT_PDF, { force: true });
    await page.pdf({
      path: OUT_PDF,
      format: 'A4',
      margin: { top: '11mm', bottom: '11mm', left: '14mm', right: '14mm' },
      printBackground: true,
      tagged: true,
    });
  } finally {
    await browser.close();
  }
  console.log(`Wrote ${OUT_PDF}`);
};

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
