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
 *
 * Needs a Chromium for the PDF step. It looks for playwright-core (install
 * with `npm i -D playwright-core` if missing) and an executable from, in
 * order: $CHROME_PATH, playwright's own download, /opt/pw-browsers/chromium,
 * or the system chromium/google-chrome on PATH.
 */
import { execSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, writeFile, rm } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import en from '../src/locales/en.js';
import { buildCv } from '../src/lib/cv.js';
import { CASE_STUDIES } from '../src/lib/case-studies.js';
import { fillFacts } from '../src/lib/facts.js';
import { CV_HEADLINE, CV_SUMMARY, CV_EXPERIENCE, CV_PROJECTS, CV_SKILLS } from '../src/content/cv-pdf.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE_PDF = join(ROOT, 'public', 'Belal_Nagy_CV.pdf');

const option = (name) => {
  const index = process.argv.indexOf(`--${name}`);
  return index === -1 ? undefined : process.argv[index + 1];
};
const listOption = (name) => option(name)?.split(',').map((item) => item.trim()).filter(Boolean);
const OMIT = new Set(listOption('omit') ?? []);
const ONLY_PROJECTS = listOption('projects');
const OUT_PDF = option('out') ? resolve(option('out').replace(/^~(?=\/)/, process.env.HOME ?? '~')) : SITE_PDF;
// A cut-down copy must never replace the CV the site serves.
if ((OMIT.size || ONLY_PROJECTS) && OUT_PDF === SITE_PDF) {
  console.error('--omit and --projects make a one-off copy: say where to write it with --out <file>.');
  process.exit(1);
}

/* ------------------------------------------------------------------ data */

// Names, dates, places, education and certificates come from the model the
// /cv page uses, so they cannot drift from the site; the sentences come from
// src/content/cv-pdf.js, written for a reader with a few seconds.
const cv = buildCv(en);

const CONTACT = cv.contact;
const EDUCATION = cv.education;
const CERTIFICATIONS = cv.certificationsDetailed;

// "07/2026 - Present" -> a sortable month count, with a role still running
// counted as later than any that has ended.
const months = (value) => {
  const match = /(\d{2})\/(\d{4})/.exec(value ?? '');
  return match ? Number(match[2]) * 12 + Number(match[1]) : Infinity;
};
const span = (period) => {
  const [from, to] = period.split(/\s+[-–]\s+/);
  return { start: months(from), end: months(to) };
};
// Reverse-chronological, as recruiters and applicant-tracking systems expect:
// the roles still running first, newest start first, then the finished ones.
const EXPERIENCE = cv.experience
  .filter((item) => !OMIT.has(item.key))
  .map((item) => ({ ...item, description: CV_EXPERIENCE[item.key] ?? item.description }))
  .sort((a, b) => {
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

const list = (items) => `<ul>${items.map((item) => `<li>${rich(item)}</li>`).join('')}</ul>`;

// One entry: what and where on the first line with its dates at the end, the
// place and the kind of engagement under it, then what was done. All of it
// plain text in reading order, so a parser reads it as a person does.
const entry = ({ title, company, period, location, employment, description }) => `
  <div class="entry">
    <div class="entry-head">
      <div class="what"><strong>${esc(title)}</strong>${company ? `, ${esc(company)}` : ''}</div>
      <div class="when">${esc(dates(period))}</div>
    </div>
    <div class="where">${esc([location, employment && !location.includes(employment) ? employment : null].filter(Boolean).join(' · '))}</div>
    ${list(description)}
  </div>`;

const projectsHtml = PROJECTS.map((project) => {
  const links = projectLinks(project);
  return `
  <div class="entry">
    <div class="entry-head">
      <div class="what"><strong>${esc(project.name)}</strong><span class="kind"> | ${esc(project.what)}</span></div>
      <div class="when">${links.map(([label, url]) => `<a href="${esc(url)}">${esc(label)}</a>`).join(' · ')}</div>
    </div>
    ${list(project.points)}
    <p class="stack"><span class="label">Stack:</span> ${esc(project.stack)}</p>
  </div>`;
}).join('');

const skillsHtml = CV_SKILLS.map(
  ([label, items]) => `<p class="skill"><span class="label">${esc(label)}:</span> ${esc(items)}</p>`,
).join('');

const certificationsHtml = `<ul class="tight">${CERTIFICATIONS.map(
  ({ title, issuer, year }) => `<li>${esc(title)}${issuer ? `, ${esc(issuer)}` : ''}${year ? ` (${esc(year)})` : ''}</li>`,
).join('')}</ul>`;

const contactLine = [
  esc(CONTACT.location),
  `<a href="mailto:${esc(CONTACT.email)}">${esc(CONTACT.email)}</a>`,
  ...[CONTACT.site, CONTACT.linkedin, CONTACT.github].map((url) => `<a href="https://${esc(url)}">${esc(url)}</a>`),
].join('<span class="sep"> | </span>');

// Black on white, one column, a system sans-serif, real text and plain
// section names: it prints on any printer, and an applicant-tracking system
// reads the same order and the same words a person does. No tables, columns,
// icons or coloured chips: each of them is something a parser can trip on.
// Bold is the only emphasis, on the few words a skimming eye should catch.
const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<title>${esc(CONTACT.name)} - CV</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font: 9.4pt/1.38 Arial, 'Liberation Sans', Helvetica, sans-serif; color: #000; }
  a { color: inherit; text-decoration: none; }
  header { text-align: center; padding-bottom: 8px; border-bottom: 1.5px solid #000; }
  h1 { font-size: 23pt; line-height: 1.15; letter-spacing: 0.6px; text-transform: uppercase; }
  .role { font-size: 11pt; font-weight: 700; letter-spacing: 0.3px; margin: 3px 0 5px; }
  .contact { font-size: 9pt; }
  .sep { color: #666; }
  h2 {
    font-size: 10.5pt; text-transform: uppercase; letter-spacing: 1.3px;
    border-bottom: 1px solid #000; padding-bottom: 2px; margin: 10px 0 5px;
    break-after: avoid; page-break-after: avoid;
  }
  p { margin-bottom: 2px; }
  .entry { margin-bottom: 6.5px; break-inside: avoid; page-break-inside: avoid; }
  .entry:last-child { margin-bottom: 0; }
  .entry-head { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; }
  .what { min-width: 0; font-size: 9.8pt; }
  .kind { font-size: 9.2pt; }
  .when { white-space: nowrap; font-weight: 700; font-size: 9pt; }
  .where { font-style: italic; color: #333; font-size: 9pt; margin-bottom: 1.5px; }
  ul { margin-left: 15px; }
  li { margin-bottom: 1.2px; }
  ul.tight { columns: 2; column-gap: 28px; }
  ul.tight li { margin-bottom: 0.5px; break-inside: avoid; }
  .label { font-weight: 700; }
  .stack { font-size: 9pt; color: #222; margin: 1px 0 0 15px; }
  .skill { margin-bottom: 2px; }
</style>
</head>
<body>
  <header>
    <h1>${esc(CONTACT.name)}</h1>
    <div class="role">${esc(CV_HEADLINE)}</div>
    <div class="contact">${contactLine}</div>
  </header>

  ${section('Summary', `<p>${rich(CV_SUMMARY)}</p>`)}
  ${section('Skills', skillsHtml)}
  ${section('Experience', EXPERIENCE.map(entry).join(''))}
  ${section('Projects', projectsHtml)}
  ${section('Education', EDUCATION.map((item) => entry({ ...item, company: null, location: `${item.company}, ${item.location}`, description: [item.description.join('. ')] })).join(''))}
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
