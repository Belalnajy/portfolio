// Explicit extensions so the unit tests can import this through plain Node ESM.
import { CASE_STUDIES } from './case-studies.js';
import { GALLERY_META } from './gallery-meta.js';
import { SITE_URL, PERSON_ID, WEBSITE_ID } from './site.js';
import { SOLUTION_LINKS, solutionForProject } from './solution-links.js';

/**
 * The solution pages: one landing page per thing a client types into a search
 * box or asks an assistant for ("an online learning platform", «سيستم جيم»,
 * "a booking app for my clinic"). /rescue is the same idea for a stuck
 * project and was the first of them; these follow its structure.
 *
 * What is not prose lives here, once, for the routes, the sitemap, llms.txt,
 * the share cards and the structured data. The words (both languages) live in
 * `src/content/solutions/<slug>.js` and are loaded per page, so a page carries only its own copy
 * in its own language. The short names used in lists (the index, /services,
 * the command palette) are in the locale files under `v4_solutions.pages`.
 *
 * Facts are frozen: every sentence in the page files restates a case study
 * (src/content/case-studies/*), the process and packages strings, or the
 * contact block. Add a claim there only after it is on the site.
 *
 * Per page (`key`, the slug and `proof` come from solution-links.js, the
 * import-free list client components read):
 * - `key`: its name in the locale files and in analytics placements
 *   (`solution_<key>_hero`, `solution_<key>_band`, `solution_<key>` for the
 *   call sheet and the proof cards).
 * - `cover`: the proof project whose cover stands in the hero; `phone`: the
 *   phone capture that stands in front of it. Only where the cover is one
 *   screen: a cover that is a composed mockup already shows its phones.
 * - `proof`: the case studies shown as cards, in order. Their one-line
 *   descriptions are in the page file, keyed by the same slugs.
 * - `proofImage`: a gallery screen to show on a proof card in place of the
 *   project's cover. Injaz, HC Holding and Mada are deployments of one
 *   engine and their covers are the same page in different shades; side by
 *   side they read as one card printed three times, so HC Holding shows its
 *   course catalogue here and Mada its accreditation section.
 * - `og`: the share card (Latin only: the card font has no Arabic glyphs, so
 *   the /ar page shares it, as /ar/rescue does).
 * - `updated`: for the sitemap.
 */
const DETAILS = {
  'online-learning-platform': {
    cover: 'bilqalam',
    phone: '/gallery/bilqalam-b-m.webp',
    proofImage: { hcholding: '/gallery/hcholding-d1.webp', mada: '/gallery/mada-d1.webp' },
    og: {
      title: 'Online Learning Platform',
      subtitle: 'Enrollment, video courses, exams, certificates and online payment, in Arabic and English.',
    },
    updated: '2026-12-20',
  },
  'gym-management-system': {
    cover: 'oxgym',
    og: {
      title: 'Gym Management System',
      subtitle: 'A website that books free trials, a front-desk system and a members app, on one live database.',
    },
    updated: '2026-12-20',
  },
  'medical-booking-app': {
    cover: 'medicta',
    og: {
      title: 'Medical Booking App',
      subtitle: 'Doctors, radiology, lab tests and online payment, on Android and iPhone, in Arabic and English.',
    },
    updated: '2026-12-20',
  },
};

export const SOLUTIONS = Object.fromEntries(
  SOLUTION_LINKS.map(({ key, slug, proof }) => [slug, { key, proof, ...DETAILS[slug] }]),
);

export const SOLUTION_SLUGS = Object.keys(SOLUTIONS);

/**
 * The solution page a case study is proof for, or undefined: the line near a
 * case study's closing call to action leads there (CaseStudy.jsx reads it
 * from solution-links.js, where the map lives so that it costs a client
 * component nothing).
 */
export { solutionForProject };

/** When the index (/solutions) last changed: with its newest page. */
export const SOLUTIONS_UPDATED = SOLUTION_SLUGS.map((slug) => SOLUTIONS[slug].updated).sort().at(-1);

/** The page's words, both languages: `{ en, ar }`. Server-side; the route hands one language to the page. */
export const loadSolution = (slug) => import(`../content/solutions/${slug}.js`).then((mod) => mod.default);

const prefixOf = (lang) => (lang === 'ar' ? '/ar' : '');

export const solutionUrl = (slug, lang = 'en') => `${SITE_URL}${prefixOf(lang)}/solutions/${slug}`;
export const solutionsIndexUrl = (lang = 'en') => `${SITE_URL}${prefixOf(lang)}/solutions`;

/**
 * What the proof cards need from the registry, and nothing else of it: the
 * page is a client component, and importing the registry there would ship
 * every project's stack and gallery list with it.
 */
export const proofProjects = (slug) =>
  SOLUTIONS[slug].proof.map((project) => {
    const { name, image, mockups = [], liveUrl, kind } = CASE_STUDIES[project];
    // A gallery screen in place of the cover carries its own size and
    // placeholder: the card has no table to look them up in.
    const screen = SOLUTIONS[slug].proofImage?.[project];
    return {
      slug: project,
      name,
      image: screen ?? image,
      ...(screen && { meta: GALLERY_META[screen] }),
      mockups,
      liveUrl,
      kind,
    };
  });

const breadcrumb = (lang, trail) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { name: lang === 'ar' ? 'بلال ناجي' : 'Belal Nagy', item: `${SITE_URL}${prefixOf(lang)}` },
    ...trail,
  ].map((entry, index) => ({ '@type': 'ListItem', position: index + 1, ...entry })),
});

/**
 * Structured data for a solution page, built from the words the page shows:
 * a Service (its name is the H1, its description the sentence under it)
 * offered by the site's one Person, the FAQPage from the same list the page
 * renders (as rescue-faq.js does), and the breadcrumb trail.
 */
export const solutionJsonLd = (slug, copy, lang = 'en', indexName) => {
  const url = solutionUrl(slug, lang);
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${url}#service`,
      name: copy.h1,
      serviceType: copy.badge,
      description: copy.lead,
      url,
      provider: { '@type': 'Person', '@id': PERSON_ID, name: lang === 'ar' ? 'بلال ناجي' : 'Belal Nagy', url: SITE_URL },
      // The markets the ProfessionalService on /services names.
      areaServed:
        lang === 'ar'
          ? ['مصر', 'السعودية', 'الإمارات', 'الكويت', 'قطر']
          : ['Egypt', 'Saudi Arabia', 'United Arab Emirates', 'Kuwait', 'Qatar'],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      url,
      inLanguage: lang,
      mainEntity: copy.faq.items.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    },
    // The same trail, in the same words, as the one above the headline.
    breadcrumb(lang, [
      { name: indexName, item: solutionsIndexUrl(lang) },
      { name: copy.badge, item: url },
    ]),
  ];
};

/**
 * Structured data for the index: the pages as a list, so a crawler reaches
 * all of them (and /rescue, the fourth door) from one place.
 * `entries` is `[{ name, path }]` in the page's language, `path` without the
 * language prefix.
 */
export const solutionsIndexJsonLd = (lang, { name, description, entries }) => {
  const url = solutionsIndexUrl(lang);
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': `${url}#collection`,
      url,
      name,
      description,
      inLanguage: lang,
      isPartOf: { '@id': WEBSITE_ID },
      author: { '@id': PERSON_ID },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: entries.length,
        itemListElement: entries.map((entry, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: entry.name,
          url: `${SITE_URL}${prefixOf(lang)}${entry.path}`,
        })),
      },
    },
    breadcrumb(lang, [{ name, item: url }]),
  ];
};
