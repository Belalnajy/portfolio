/*
 * Generates public/Belal_Nagy_CV.pdf from the site's own data, so the CV the
 * download button serves can never drift from what the site says.
 *
 * Sources:
 *  - src/locales/en.js          → experience/education timeline (titles,
 *                                 companies, dates, places), certifications
 *  - src/lib/case-studies.js    → the projects' names and links
 *  - src/content/cv-pdf.js      → the CV's own sentences: summary, bullets,
 *                                 project lines, skills
 *
 * Usage:
 *   node scripts/generate-cv.mjs
 *   node scripts/generate-cv.mjs --out ~/cv.pdf --omit sf --projects bilqalam,medicta,oxgym
 *
 * With no options it writes the CV the site serves. The options make a
 * one-off copy for a particular application without touching that file:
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
import { buildCv, CV_CERT_ISSUERS } from '../src/lib/cv.js';
import { CASE_STUDIES } from '../src/lib/case-studies.js';
import { fillFacts } from '../src/lib/facts.js';
import {
  CV_HEADLINE, CV_SUMMARY, CV_EXPERIENCE, CV_PROJECTS, CV_SKILLS, CV_MAIN_ROLES, CV_LEFT_OUT, CV_CERTIFICATIONS, CV_TRAINING,
} from '../src/content/cv-pdf.js';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaLinkedin, FaGithub, FaLink, FaExternalLinkAlt } from 'react-icons/fa';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE_PDF = join(ROOT, 'public', 'Belal_Nagy_CV.pdf');

const option = (name) => {
  const index = process.argv.indexOf(`--${name}`);
  return index === -1 ? undefined : process.argv[index + 1];
};
const listOption = (name) => option(name)?.split(',').map((item) => item.trim()).filter(Boolean);
const OMIT = new Set(listOption('omit') ?? []);
const ONLY_PROJECTS = listOption('projects');
const PHONE = option('phone');
const PROJECTS_FIRST = process.argv.includes('--projects-first');
const OUT_PDF = option('out') ? resolve(option('out').replace(/^~(?=\/)/, process.env.HOME ?? '~')) : SITE_PDF;
// A cut-down copy must never replace the CV the site serves.
if ((OMIT.size || ONLY_PROJECTS || PHONE || PROJECTS_FIRST) && OUT_PDF === SITE_PDF) {
  console.error('--omit, --projects, --phone and --projects-first make a one-off copy: say where to write it with --out <file>.');
  process.exit(1);
}

/* ------------------------------------------------------------------ data */

// Names, dates, places, education and certificates come from the model the
// /cv page uses, so they cannot drift from the site; the sentences come from
// src/content/cv-pdf.js, written for a reader with a few seconds.
const cv = buildCv(en);

const CONTACT = cv.contact;
const EDUCATION = cv.education;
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
  .map((item) => ({ ...item, ...CV_TRAINING[item.key], employment: null, description: CV_TRAINING[item.key].points }));
const ROLES = cv.experience
  .filter((item) => !OMIT.has(item.key) && !CV_LEFT_OUT.includes(item.key) && !CV_TRAINING[item.key])
  .map((item) => ({ ...item, description: CV_EXPERIENCE[item.key] ?? item.description }));
// The jobs in their own order; the rest newest first, those still running
// ahead of those that have ended.
const EXPERIENCE = CV_MAIN_ROLES.map((key) => ROLES.find((item) => item.key === key)).filter(Boolean);
const ADDITIONAL = ROLES.filter((item) => !CV_MAIN_ROLES.includes(item.key)).sort((a, b) => {
  const [x, y] = [span(a.period), span(b.period)];
  return y.end - x.end || y.start - x.start;
});

// "07/2026 - Present" -> "Jul 2026 – Present": a month name cannot be read
// as a day, whichever way round the reader writes dates.
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const dates = (period) =>
  period
    .replace(/(\d{2})\/(\d{4})/g, (_, month, year) => `${MONTHS[Number(month) - 1]} ${year}`)
    .replace(/\s+-\s+/, ' – ');

// The projects to list: the CV's own six, or the ones asked for, in order.
const PROJECTS = (ONLY_PROJECTS ?? CV_PROJECTS.map((project) => project.slug)).map((slug) => {
  const copy = CV_PROJECTS.find((project) => project.slug === slug);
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

// A sentence from cv-pdf.js: facts filled in, **bold** marked up.
const rich = (text) => esc(fillFacts(text)).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

const section = (title, body) => `
  <section>
    <h2>${esc(title)}</h2>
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
const says = (title, location, employment) =>
  !employment || `${title} ${location}`.toLowerCase().includes(employment.toLowerCase().slice(0, 6));

const entry = ({ title, company, period, location, employment, description }) => `
  <div class="entry">
    <p class="what"><strong>${esc(title)}${says(title, location, employment) ? '' : ` (${esc(employment)})`}${company ? ',' : ''}</strong>${company ? ` ${esc(company)}` : ''}</p>
    <div class="side"><p>${esc(dates(period))}</p><p>${esc(location)}</p></div>
    <div class="body">${list(description)}</div>
  </div>`;

const icon = (Icon, size = 9) => renderToStaticMarkup(createElement(Icon, { size, 'aria-hidden': true }));

const projectsHtml = PROJECTS.map((project) => {
  const links = projectLinks(project);
  return `
  <div class="entry">
    <p class="what"><strong>${esc(project.name)},</strong> ${esc(project.what)}</p>
    <div class="side">${links.map(([label, url]) => `<p><a href="${esc(url)}">${esc(label)} <span class="ext">${icon(FaExternalLinkAlt, 7)}</span></a></p>`).join('')}</div>
    <div class="body">
      ${list(project.points)}
      <p class="stack"><strong>Stack</strong> — ${esc(project.stack)}</p>
    </div>
  </div>`;
}).join('');

const skillsHtml = CV_SKILLS.map(
  ([label, items]) => `<p class="skill"><strong>${esc(label)}</strong> — ${esc(items)}</p>`,
).join('');

const certificationsHtml = `<ul class="tight">${CERTIFICATIONS.map(
  ({ title, issuer, year }) => `<li><strong>${esc(title)}</strong>${issuer ? `, ${esc(issuer)}` : ''}${year ? ` (${esc(year)})` : ''}</li>`,
).join('')}</ul>`;

// The addresses are written out, not hidden behind a word like "LinkedIn":
// a parser, and a printed page, only have the text.
const contactLine = [
  [FaEnvelope, `<a href="mailto:${esc(CONTACT.email)}">${esc(CONTACT.email)}</a>`],
  ...(PHONE ? [[FaPhoneAlt, `<a href="tel:${esc(PHONE.replace(/[^+\d]/g, ''))}">${esc(PHONE)}</a>`]] : []),
  [FaMapMarkerAlt, esc(CONTACT.location)],
  [FaLinkedin, `<a href="https://${esc(CONTACT.linkedin)}">${esc(CONTACT.linkedin)}</a>`],
  [FaGithub, `<a href="https://${esc(CONTACT.github)}">${esc(CONTACT.github)}</a>`],
  [FaLink, `<a href="https://${esc(CONTACT.site)}">${esc(CONTACT.site)}</a>`],
].map(([Icon, text]) => `<span class="item">${icon(Icon)} ${text}</span>`);
// Two rows: how to reach him, then where to see his work.
const contactRows = [contactLine.slice(0, -3), contactLine.slice(-3)];

// Roboto as three static files from @fontsource/roboto, inlined. Static on
// purpose: Google Fonts serves Roboto as one variable font, and Chrome writes
// a variable font into a PDF as Type 3 glyph drawings, which phone viewers
// (Google Drive on Android) render slowly and blurred. A static face is
// embedded as ordinary TrueType, sharp and selectable everywhere.
const face = (file, weight, style) => {
  const data = readFileSync(join(ROOT, 'node_modules', '@fontsource', 'roboto', 'files', file)).toString('base64');
  return `  @font-face { font-family: Roboto; font-weight: ${weight}; font-style: ${style}; src: url(data:font/woff2;base64,${data}) format('woff2'); }`;
};
const fontFaces = [
  face('roboto-latin-400-normal.woff2', 400, 'normal'),
  face('roboto-latin-700-normal.woff2', 700, 'normal'),
  face('roboto-latin-400-italic.woff2', 400, 'italic'),
].join('\n');

// Black on white, one reading order, real text and plain section names: it
// prints on any printer, and an applicant-tracking system reads the same
// words in the same order a person does. The look follows the CV the owner
// used before (a centred name over a row of contacts, heavy rules under the
// section names, the dates in a column at the end); bold is the only
// emphasis, on the few words a skimming eye should catch.
const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<title>${esc(CONTACT.name)} - CV</title>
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
  .skill { margin-bottom: 4px; }
</style>
</head>
<body>
  <header>
    <h1>${esc(CONTACT.name)}</h1>
    <div class="role">${esc(CV_HEADLINE)}</div>
    <div class="contact">${contactRows.map((row) => `<div>${row.join(' ')}</div>`).join('')}</div>
  </header>

  ${section('Profile', `<p>${rich(CV_SUMMARY)}</p>`)}
  ${section('Skills', skillsHtml)}
  ${PROJECTS_FIRST ? section('Projects', projectsHtml) : ''}
  ${section('Experience', EXPERIENCE.map(entry).join(''))}
  ${ADDITIONAL.length ? section('Additional Experience', ADDITIONAL.map(entry).join('')) : ''}
  ${PROJECTS_FIRST ? '' : section('Projects', projectsHtml)}
  ${section('Education', [...TRAINING, ...EDUCATION.map((item) => ({ ...item, employment: null, description: [item.description.join('. ')] }))].map(entry).join(''))}
  ${section('Certifications', certificationsHtml)}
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
