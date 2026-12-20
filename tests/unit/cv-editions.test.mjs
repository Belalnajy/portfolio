// The downloadable CV has two editions (scripts/generate-cv.mjs, --lang ar).
// They must say the same things: the same roles, bullets, projects, figures
// and emphasis, sentence for sentence. This compares the two sets of wording
// in src/content/cv-pdf.js so one cannot be changed without the other.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import en from '../../src/locales/en.js';
import ar from '../../src/locales/ar.js';
import { fillFacts } from '../../src/lib/facts.js';
import { CV_FILES, cvFile } from '../../src/lib/cv-file.js';
import {
  CV_SUMMARY, CV_EXPERIENCE, CV_TRAINING, CV_PROJECTS, CV_SKILLS, CV_MAIN_ROLES, CV_CERTIFICATIONS, CV_LABELS,
  CV_SUMMARY_AR, CV_EXPERIENCE_AR, CV_TRAINING_AR, CV_PROJECTS_AR, CV_SKILLS_AR, CV_CERT_ISSUERS_AR, CV_EMPLOYMENT_IMPLIED_AR,
  CV_HEADLINE, CV_HEADLINE_AR,
} from '../../src/content/cv-pdf.js';

const figures = (text) => (fillFacts(text).match(/\d+(?:\.\d+)?%?/g) ?? []).sort();
const placeholders = (text) => (text.match(/\{\{\w+\}\}/g) ?? []).sort();
const bolds = (text) => (text.match(/\*\*(.+?)\*\*/g) ?? []).length;
const ARABIC = /[؀-ۿ]/;

// Each English sentence with its Arabic twin, and where it is.
const pairs = [['summary', CV_SUMMARY, CV_SUMMARY_AR]];
for (const [key, bullets] of Object.entries(CV_EXPERIENCE)) {
  bullets.forEach((bullet, index) => pairs.push([`experience.${key}[${index}]`, bullet, CV_EXPERIENCE_AR[key]?.[index]]));
}
for (const [key, entry] of Object.entries(CV_TRAINING)) {
  entry.points.forEach((point, index) => pairs.push([`training.${key}[${index}]`, point, CV_TRAINING_AR[key]?.points[index]]));
}
for (const project of CV_PROJECTS) {
  project.points.forEach((point, index) => pairs.push([`projects.${project.slug}[${index}]`, point, CV_PROJECTS_AR[project.slug]?.points[index]]));
}

test('the Arabic edition has every role, programme and project of the English one, and no others', () => {
  assert.deepEqual(Object.keys(CV_EXPERIENCE_AR).sort(), Object.keys(CV_EXPERIENCE).sort());
  assert.deepEqual(Object.keys(CV_TRAINING_AR).sort(), Object.keys(CV_TRAINING).sort());
  assert.deepEqual(Object.keys(CV_PROJECTS_AR).sort(), CV_PROJECTS.map((project) => project.slug).sort());
  for (const key of Object.keys(CV_EXPERIENCE)) assert.equal(CV_EXPERIENCE_AR[key].length, CV_EXPERIENCE[key].length, `experience.${key}`);
  for (const key of Object.keys(CV_TRAINING)) assert.equal(CV_TRAINING_AR[key].points.length, CV_TRAINING[key].points.length, `training.${key}`);
  for (const project of CV_PROJECTS) assert.equal(CV_PROJECTS_AR[project.slug].points.length, project.points.length, `projects.${project.slug}`);
  assert.equal(CV_SKILLS_AR.length, CV_SKILLS.length);
  assert.deepEqual(Object.keys(CV_LABELS.ar), Object.keys(CV_LABELS.en));
});

test('every sentence carries the same figures, the same facts and as much emphasis in both editions', () => {
  for (const [where, english, arabic] of pairs) {
    assert.ok(arabic, `${where}: no Arabic sentence`);
    assert.match(arabic, ARABIC, `${where}: not in Arabic`);
    assert.deepEqual(figures(arabic), figures(english), `${where}: the figures differ`);
    assert.deepEqual(placeholders(arabic), placeholders(english), `${where}: the facts differ`);
    assert.equal(bolds(arabic), bolds(english), `${where}: the bold differs`);
    assert.equal((arabic.match(/\*\*/g) ?? []).length % 2, 0, `${where}: an unclosed **`);
  }
});

test('the Latin names a sentence cites are in both editions', () => {
  // Products, companies and tools are written in Latin in both languages.
  const names = [
    'Next.js', 'NestJS', 'PostgreSQL', 'Tailwind CSS', 'Docker', 'DevOps', 'Venture Ready', 'Plug and Play', 'GIZ Egypt', 'ITIDA', 'Flask',
    'HTML, CSS, JavaScript', 'Django', 'React Native', 'Google Play', 'Codemagic', 'SCFHS', 'MCQ', 'MyFatoorah', 'NELC', 'Excel', 'Turborepo',
    'CRM', 'QR', 'SMS', 'PDF', 'RTL', 'LMS', 'B2B', 'RFQ',
  ];
  for (const [where, english, arabic] of pairs) {
    for (const name of names) {
      if (english.includes(name)) assert.ok(arabic.includes(name), `${where}: "${name}" is missing from the Arabic`);
    }
  }
});

test('the section names are the ones Arabic CVs use', () => {
  assert.deepEqual(
    [CV_LABELS.ar.profile, CV_LABELS.ar.skills, CV_LABELS.ar.experience, CV_LABELS.ar.additional, CV_LABELS.ar.projects, CV_LABELS.ar.education, CV_LABELS.ar.certifications],
    ['نبذة', 'المهارات', 'الخبرات', 'خبرات إضافية', 'المشاريع', 'التعليم', 'الشهادات'],
  );
});

test('the headline names the same stack in both editions', () => {
  const stack = CV_HEADLINE.split('|')[1].trim();
  assert.ok(CV_HEADLINE_AR.endsWith(`| ${stack}`), CV_HEADLINE_AR);
  assert.match(CV_HEADLINE_AR, /^مهندس برمجيات/);
});

test('one job is still running, and ezSec is a year with no end, in both languages', () => {
  for (const [language, bundle, present] of [['en', en, 'Present'], ['ar', ar, 'الحالي']]) {
    const timeline = bundle.translation.timeline.items;
    const role = (key) => timeline.find((item) => item.key === key);
    assert.match(role('opptmakers').period, new RegExp(`${present}$`), language);
    assert.equal(role('ezsec').period, '2026', language);
    // Of the jobs listed under Experience, the full-time one comes first.
    assert.equal(CV_MAIN_ROLES[0], 'opptmakers');
  }
  for (const bullet of [...CV_EXPERIENCE.ezsec, ...CV_EXPERIENCE_AR.ezsec]) {
    assert.doesNotMatch(bullet, /\b(left|until|former|previous)\b|سابق|غادر|ترك|حتى عام/i, bullet);
  }
});

test('the Arabic edition has a title for every certificate it lists, and knows its exceptions', () => {
  for (const key of CV_CERTIFICATIONS) assert.ok(ar.translation.certifications.items[key], key);
  for (const key of Object.keys(CV_CERT_ISSUERS_AR)) assert.ok(CV_CERTIFICATIONS.includes(key), key);
  const keys = ar.translation.timeline.items.map((item) => item.key);
  for (const key of CV_EMPLOYMENT_IMPLIED_AR) assert.ok(keys.includes(key), key);
});

test('each language is handed its own file, and both files are in public/', () => {
  assert.deepEqual(cvFile('en'), { name: 'Belal_Nagy_CV.pdf', href: '/Belal_Nagy_CV.pdf' });
  assert.deepEqual(cvFile('ar'), { name: 'Belal_Nagy_CV_ar.pdf', href: '/Belal_Nagy_CV_ar.pdf' });
  assert.equal(cvFile(undefined).name, CV_FILES.en);
  for (const name of Object.values(CV_FILES)) {
    assert.ok(existsSync(fileURLToPath(new URL(`../../public/${name}`, import.meta.url))), `public/${name} is missing: run npm run cv / cv:ar`);
  }
});

test('both PDFs are two pages and embed their fonts as outlines, never as Type 3 drawings', () => {
  // A variable font goes into a Chrome PDF as Type 3 glyph drawings, which
  // phone viewers render slowly and blurred: the generator inlines static
  // faces instead. This fails if a variable font finds its way back in.
  for (const name of Object.values(CV_FILES)) {
    const bytes = readFileSync(fileURLToPath(new URL(`../../public/${name}`, import.meta.url))).toString('latin1');
    assert.equal((bytes.match(/\/Subtype\s*\/Type3/g) ?? []).length, 0, `${name}: Type 3 fonts`);
    assert.equal((bytes.match(/\/Type\s*\/Page[^s]/g) ?? []).length, 2, `${name}: not two pages`);
  }
});
