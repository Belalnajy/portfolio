// Explicit extensions: scripts/generate-cv.mjs loads this through plain Node
// ESM, which does not resolve extensionless paths the way the bundler does.
import { CASE_STUDIES } from './case-studies.js';
import { fillFacts } from './facts.js';

/**
 * The CV, assembled from the site's own content.
 *
 * Both the printable /cv page and scripts/generate-cv.mjs import this, so the
 * page a recruiter reads and the PDF they download are the same document. The
 * PDF used to build its own copy of this and drifted: it was still citing 31
 * projects and 240 students, and crediting a freelance account that has since
 * closed.
 *
 * `bundle` is a locale module (src/locales/en.js or ar.js), so the CV exists
 * in both languages without a second set of strings.
 */

// <1>…</1> mark Trans-component islands in the site copy; the CV is plain text.
// Locale strings carry {{projects}}-style fact placeholders that i18next fills
// on the site; the CV reads the raw bundle, so it fills them itself, once.
const fillDeep = (value) => {
  if (typeof value === 'string') return fillFacts(value);
  if (Array.isArray(value)) return value.map(fillDeep);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, inner]) => [key, fillDeep(inner)]));
  }
  return value;
};

const strip = (value) => String(value).replace(/<\/?\d+>/g, '');

// When the CV content last changed. Bump it together with the content (and
// regenerate the PDF): the /cv page prints this date, and a `new Date()` there
// claimed the CV was updated in whatever month the visitor happened to read
// it, and stopped matching the prerendered HTML as soon as the month rolled over.
export const CV_UPDATED = '2026-12-20';

export const CV_CONTACT = {
  name: 'Belal Nagy',
  email: 'belalnajy9@gmail.com',
  site: 'belalnagy.com',
  github: 'github.com/Belalnajy',
  linkedin: 'linkedin.com/in/belalnajy',
};

// The projects worth a recruiter's minute, in the order they should be read.
export const CV_PROJECT_SLUGS = ['bilqalam', 'medicta', 'injaz', 'indstrz', 'oxgym', 'critical'];

// Keyed by the locale's own skills categories so the headings translate; the
// values are tool names, which stay Latin in both languages.
const SKILL_ROWS = [
  ['languages', 'Python · JavaScript · TypeScript · PHP · SQL · HTML · CSS'],
  ['frameworks', 'Next.js · React · React Native · NestJS · Node.js · Express · Laravel · Django · Flask · Tailwind CSS'],
  ['databases', 'PostgreSQL · MongoDB · MySQL · Redis · REST APIs · WebSockets'],
  ['devops', 'Docker · Git · Linux · Nginx · CI/CD · production deployment'],
];

// Who issued each course certificate, and when: the same facts the
// certificates section of the site shows, keyed like certifications.items.
export const CV_CERT_ISSUERS = {
  python_django: ['Udemy', '2023'],
  intro_python: ['365 Data Science', '2023'],
  docker: ['KodeKloud', '2023'],
  git_github: ['365 Data Science', '2023'],
  web_dev: ['Ministry of Communications and Information Technology', '2023'],
  ui_ux: ['Udemy', '2023'],
  redhat: ['Mahara Tech', '2023'],
  android: ['SkillsDynamix', '2023'],
};

export const buildCv = (bundle, { projects = CV_PROJECT_SLUGS } = {}) => {
  const t = fillDeep(bundle.translation);
  const timeline = t.timeline.items;

  return {
    contact: { ...CV_CONTACT, role: t.hero.role_line, location: t.about.values.location },
    summary: [t.about.summary_p1, t.about.summary_p2, t.about.summary_p3].map(strip),

    // Derived, so a number can never be true on the site and stale here.
    highlights: [
      t.cv.highlights.delivered,
      t.cv.highlights.reviews,
      t.cv.highlights.teaching,
      t.cv.highlights.rtl,
    ],

    // An entry with an employment type is a job; the rest is study.
    experience: timeline.filter((item) => item.employment),
    education: timeline.filter((item) => !item.employment),

    projects: projects.map((slug) => ({
      slug,
      ...CASE_STUDIES[slug],
      desc: t.projects.items[slug].desc,
    })),

    skills: [
      ...SKILL_ROWS.map(([key, value]) => [t.skills.categories[key], value]),
      [t.cv.spoken_languages_label, t.cv.spoken_languages],
    ],

    certifications: Object.values(t.certifications.items),
    // The same list with issuer and year, for the PDF.
    certificationsDetailed: Object.entries(t.certifications.items).map(([key, title]) => {
      const [issuer, year] = CV_CERT_ISSUERS[key] ?? [];
      return { title, issuer, year };
    }),
    // One short profile for the PDF, where the three paragraphs of the
    // site's About would take a third of the first page.
    profile: t.cv.pdf_profile,
  };
};
