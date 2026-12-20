import { CASE_STUDIES } from '../lib/case-studies';
import { BLOG_POSTS } from '../lib/blog';
import { SITE_URL, HOME_UPDATED } from '../lib/site';
import { TEACHING_PUBLIC } from '../lib/teaching';
import { SOLUTIONS, SOLUTION_SLUGS, SOLUTIONS_UPDATED } from '../lib/solutions';

const entry = (path, lastModified, priority, alternates) => ({
  url: `${SITE_URL}${path}`,
  lastModified: new Date(lastModified),
  changeFrequency: 'monthly',
  priority,
  // en, ar and x-default (the English page), the same set as the pages'
  // own <link rel="alternate" hreflang> tags (src/lib/metadata.js).
  alternates: {
    languages: Object.fromEntries(
      Object.entries({ ...alternates, 'x-default': alternates.en }).map(([lang, p]) => [lang, `${SITE_URL}${p}`]),
    ),
  },
});

// `updated` is the page's own last change; pages without one change with
// the home page (HOME_UPDATED). Case studies and articles carry their own
// dates in their registries, below.
const STATIC_PAGES = [
  { path: '/work', priority: 0.9 },
  { path: '/services', priority: 0.9 },
  { path: '/rescue', priority: 0.8, updated: '2026-11-28' },
  { path: '/cv', priority: 0.8 },
  { path: '/testimonials', priority: 0.7 },
  { path: '/blog', priority: 0.7 },
  ...(TEACHING_PUBLIC ? [{ path: '/teaching', priority: 0.6 }] : []),
  { path: '/now', priority: 0.6 },
  { path: '/uses', priority: 0.5 },
  { path: '/privacy', priority: 0.3 },
];

export default function sitemap() {
  const home = { en: '/', ar: '/ar' };
  const entries = [entry('/', HOME_UPDATED, 1, home), entry('/ar', HOME_UPDATED, 1, home)];

  for (const { path, priority, updated = HOME_UPDATED } of STATIC_PAGES) {
    const paths = { en: path, ar: `/ar${path}` };
    entries.push(
      entry(paths.en, updated, priority, paths),
      entry(paths.ar, updated, priority, paths),
    );
  }

  for (const [slug, { updated }] of Object.entries(CASE_STUDIES)) {
    const paths = { en: `/case-study/${slug}`, ar: `/ar/case-study/${slug}` };
    entries.push(entry(paths.en, updated, 0.8, paths), entry(paths.ar, updated, 0.8, paths));
  }

  for (const [slug, { date }] of Object.entries(BLOG_POSTS)) {
    const paths = { en: `/blog/${slug}`, ar: `/ar/blog/${slug}` };
    entries.push(entry(paths.en, date, 0.7, paths), entry(paths.ar, date, 0.7, paths));
  }

  // The solution pages (src/lib/solutions.js): their index, then one page per
  // client need, each with the date it last changed.
  const solutionPages = [
    { path: '/solutions', priority: 0.8, updated: SOLUTIONS_UPDATED },
    ...SOLUTION_SLUGS.map((slug) => ({ path: `/solutions/${slug}`, priority: 0.9, updated: SOLUTIONS[slug].updated })),
  ];
  for (const { path, priority, updated } of solutionPages) {
    const paths = { en: path, ar: `/ar${path}` };
    entries.push(entry(paths.en, updated, priority, paths), entry(paths.ar, updated, priority, paths));
  }

  return entries;
}
