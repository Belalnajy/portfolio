// The project registry (src/lib/case-studies.js) is the single source for
// every project fact. These checks make sure everything that hangs off a
// slug — narrative, card wording, cover, gallery, cover metadata — exists.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { CASE_STUDIES, CASE_STUDY_SLUGS, CLIENT_PROJECT_SLUGS, PROJECT_KINDS, COUNTED_KINDS, INDUSTRIES } from '../../src/lib/case-studies.js';
import { COVER_META } from '../../src/lib/cover-meta.js';
import { GALLERY_META } from '../../src/lib/gallery-meta.js';
import { BLOG_POSTS, BLOG_SLUGS } from '../../src/lib/blog.js';
import { proseLinks, proseParts, proseMarkdown, localHref, linkKind } from '../../src/lib/blog-prose.js';
import { SOLUTION_SLUGS } from '../../src/lib/solutions.js';
import { FACTS } from '../../src/lib/facts.js';
import en from '../../src/locales/en.js';
import ar from '../../src/locales/ar.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const inRepo = (...parts) => path.join(root, ...parts);
const SECTIONS = ['challenge', 'approach', 'delivered', 'outcome'];

test('registry entries are complete and well-formed', () => {
  const problems = [];
  for (const slug of CASE_STUDY_SLUGS) {
    const project = CASE_STUDIES[slug];
    if (!project.name) problems.push(`${slug}: no name`);
    if (!Array.isArray(project.stack) || project.stack.length === 0) problems.push(`${slug}: empty stack`);
    if (!INDUSTRIES.includes(project.industry)) problems.push(`${slug}: industry "${project.industry}"`);
    if ('category' in project) problems.push(`${slug}: "category" was replaced by "industry"`);
    for (const file of project.mockups ?? []) {
      if (file !== project.image && !project.gallery?.includes(file)) problems.push(`${slug}: mockup ${file} is not one of its pictures`);
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(project.updated ?? '')) problems.push(`${slug}: updated "${project.updated}"`);
    for (const key of ['liveUrl', 'appStoreUrl', 'github']) {
      if (key in project && !/^https:\/\/\S+$/.test(project[key])) problems.push(`${slug}: ${key} "${project[key]}"`);
    }
  }
  assert.deepEqual(problems, []);
});

test('every cover and gallery image exists and has cover metadata', () => {
  const problems = [];
  for (const slug of CASE_STUDY_SLUGS) {
    const { image, gallery = [] } = CASE_STUDIES[slug];
    for (const file of [image, ...gallery]) {
      if (!existsSync(inRepo('public', file))) problems.push(`${slug}: missing public${file}`);
    }
    // Covers in cover-meta.js; gallery screens in gallery-meta.js, which is
    // what the case-study page hands DeviceFrame for them.
    if (!COVER_META[image]) problems.push(`${slug}: ${image} not in cover-meta.js (run npm run cover-meta)`);
    for (const file of gallery) {
      if (!GALLERY_META[file]) problems.push(`${slug}: ${file} not in gallery-meta.js (run npm run cover-meta)`);
    }
  }
  assert.deepEqual(problems, []);
});

test('every project has a bilingual narrative with matching shape', async () => {
  const problems = [];
  for (const slug of CASE_STUDY_SLUGS) {
    const file = inRepo('src/content/case-studies', `${slug}.js`);
    if (!existsSync(file)) {
      problems.push(`${slug}: no narrative module`);
      continue;
    }
    const narrative = (await import(file)).default;
    for (const lang of ['en', 'ar']) {
      const copy = narrative[lang];
      if (!copy?.title || !copy?.summary) problems.push(`${slug}.${lang}: title/summary`);
      for (const key of ['role', 'scope', 'audience']) {
        if (!copy?.facts?.[key]) problems.push(`${slug}.${lang}: facts.${key}`);
      }
      for (const section of SECTIONS) {
        if (!copy?.[section]?.body || !Array.isArray(copy[section].points)) problems.push(`${slug}.${lang}: ${section}`);
      }
    }
    for (const section of SECTIONS) {
      if (narrative.en?.[section]?.points?.length !== narrative.ar?.[section]?.points?.length) {
        problems.push(`${slug}: ${section}.points differ in length between en and ar`);
      }
    }
  }
  assert.deepEqual(problems, []);
});

test('narrative modules and registry entries pair up one to one', () => {
  const modules = readdirSync(inRepo('src/content/case-studies')).map((file) => file.replace(/\.js$/, '')).sort();
  assert.deepEqual(modules, [...CASE_STUDY_SLUGS].sort());
});

test('every project has card wording in both locales, and no wording is orphaned', () => {
  const problems = [];
  for (const [lang, bundle] of [['en', en], ['ar', ar]]) {
    const items = bundle.translation.projects.items;
    for (const slug of CASE_STUDY_SLUGS) {
      const item = items[slug];
      if (!item?.title || !item?.desc || !Array.isArray(item?.features)) problems.push(`${lang}: projects.items.${slug}`);
    }
    for (const key of Object.keys(items)) {
      if (!CASE_STUDIES[key]) problems.push(`${lang}: projects.items.${key} has no registry entry`);
    }
  }
  assert.deepEqual(problems, []);
});

test('every industry is labelled in both languages and has at least one project', () => {
  const problems = [];
  for (const [lang, bundle] of [['en', en], ['ar', ar]]) {
    const labels = bundle.translation.projects.industries ?? {};
    for (const id of ['all', ...INDUSTRIES]) {
      if (!labels[id]) problems.push(`${lang}: projects.industries.${id} missing`);
    }
    for (const id of Object.keys(labels)) {
      if (id !== 'all' && !INDUSTRIES.includes(id)) problems.push(`${lang}: projects.industries.${id} is not an industry`);
    }
  }
  for (const id of INDUSTRIES) {
    if (!CASE_STUDY_SLUGS.some((slug) => CASE_STUDIES[slug].industry === id)) problems.push(`${id}: no project`);
  }
  assert.deepEqual(problems, []);
});

test('the headline project count is client work only; the archive count is everything', () => {
  assert.equal(FACTS.projects, CLIENT_PROJECT_SLUGS.length);
  assert.equal(FACTS.archive, CASE_STUDY_SLUGS.length);
  assert.ok(FACTS.projects < FACTS.archive, 'training, event and learning projects exist and are excluded');
});

test('project kinds are known, labelled in both languages, and uncounted kinds are never featured', () => {
  const problems = [];
  for (const slug of CASE_STUDY_SLUGS) {
    const { kind, featured } = CASE_STUDIES[slug];
    if (kind === undefined) continue;
    if (!PROJECT_KINDS.includes(kind)) problems.push(`${slug}: unknown kind "${kind}"`);
    if (featured && !COUNTED_KINDS.includes(kind)) problems.push(`${slug}: ${kind} work is featured as if it were client work`);
  }
  for (const [lang, bundle] of [['en', en], ['ar', ar]]) {
    for (const kind of PROJECT_KINDS) {
      if (!bundle.translation.projects.kinds?.[kind]) problems.push(`${lang}: projects.kinds.${kind} missing`);
    }
  }
  assert.deepEqual(problems, []);
});

test('every article in the blog registry has a bilingual body', async () => {
  const problems = [];
  for (const slug of BLOG_SLUGS) {
    const file = inRepo('src/content/blog', `${slug}.js`);
    if (!existsSync(file)) {
      problems.push(`${slug}: no article module`);
      continue;
    }
    const post = (await import(file)).default;
    for (const lang of ['en', 'ar']) {
      if (!BLOG_POSTS[slug][lang]?.title || !BLOG_POSTS[slug][lang]?.description) problems.push(`${slug}.${lang}: card`);
      if (!Array.isArray(post[lang]?.intro) || !Array.isArray(post[lang]?.sections)) problems.push(`${slug}.${lang}: body`);
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(BLOG_POSTS[slug].date)) problems.push(`${slug}: date`);
  }
  assert.deepEqual(problems, []);
});

// The articles added for the questions a client asks before hiring. The
// older three predate these rules (their descriptions run past 200
// characters), so the length checks name the new ones.
const CLIENT_ARTICLES = ['website-web-app-or-mobile-app', 'online-learning-platform-checklist', 'medicta-live-app-takeover'];

const proseOf = (copy) => [
  ...copy.intro,
  ...copy.sections.flatMap(({ paragraphs, points = [] }) => [...paragraphs, ...points]),
  ...copy.takeaway.paragraphs,
];

test('the blog lists the client-question articles with the older three, newest first', () => {
  assert.ok(BLOG_SLUGS.length >= 6, `${BLOG_SLUGS.length} articles`);
  for (const slug of CLIENT_ARTICLES) assert.ok(BLOG_SLUGS.includes(slug), slug);
  const dates = BLOG_SLUGS.map((slug) => BLOG_POSTS[slug].date);
  assert.deepEqual(dates, [...dates].sort().reverse());
});

test('every article has one title everywhere, short enough for a search result', async () => {
  const problems = [];
  const SUFFIX = { en: ' | Belal Nagy', ar: ' | بلال ناجي' };
  for (const slug of BLOG_SLUGS) {
    const post = (await import(inRepo('src/content/blog', `${slug}.js`))).default;
    for (const lang of ['en', 'ar']) {
      const card = BLOG_POSTS[slug][lang];
      // The registry title is the <title>, the share card and the JSON-LD
      // headline; the body title is the H1. They must be the same words.
      if (post[lang].title !== card.title) problems.push(`${slug}.${lang}: the H1 differs from the registry title`);
      const length = (card.title + SUFFIX[lang]).length;
      if (length > 65) problems.push(`${slug}.${lang}: title is ${length} characters with the suffix`);
      if (!post[lang].takeaway?.heading || !post[lang].takeaway.paragraphs?.length) problems.push(`${slug}.${lang}: no takeaway`);
      if (post[lang].sections.some(({ heading, paragraphs }) => !heading || !Array.isArray(paragraphs))) problems.push(`${slug}.${lang}: a section without a heading or paragraphs`);
    }
    if (post.en.sections.length !== post.ar.sections.length) problems.push(`${slug}: the two languages have different sections`);
    if (!Number.isInteger(BLOG_POSTS[slug].minutes) || !BLOG_POSTS[slug].tags?.length) problems.push(`${slug}: minutes or tags`);
  }
  for (const slug of CLIENT_ARTICLES) {
    for (const lang of ['en', 'ar']) {
      const { length } = BLOG_POSTS[slug][lang].description;
      if (length < 120 || length > 165) problems.push(`${slug}.${lang}: description is ${length} characters`);
    }
  }
  assert.deepEqual(problems, []);
});

test('links inside articles point at pages that exist, the same ones in both languages', async () => {
  const known = new Set([
    '/#contact',
    '/services',
    '/rescue',
    '/work',
    '/solutions',
    ...SOLUTION_SLUGS.map((slug) => `/solutions/${slug}`),
    ...CASE_STUDY_SLUGS.map((slug) => `/case-study/${slug}`),
    ...BLOG_SLUGS.map((slug) => `/blog/${slug}`),
  ]);
  // Each client article sends the reader to the page that sells what it explains.
  const SOLUTION_OF = {
    'website-web-app-or-mobile-app': '/solutions/gym-management-system',
    'online-learning-platform-checklist': '/solutions/online-learning-platform',
    'medicta-live-app-takeover': '/solutions/medical-booking-app',
  };
  const problems = [];
  for (const slug of BLOG_SLUGS) {
    const post = (await import(inRepo('src/content/blog', `${slug}.js`))).default;
    const links = {};
    for (const lang of ['en', 'ar']) {
      links[lang] = proseOf(post[lang]).flatMap(proseLinks);
      for (const href of links[lang]) {
        if (!known.has(href)) problems.push(`${slug}.${lang}: ${href}`);
        if (href === `/blog/${slug}`) problems.push(`${slug}.${lang}: links to itself`);
      }
      // Written by hand in two languages: a stray bracket would show on the page.
      for (const paragraph of proseOf(post[lang])) {
        const plain = proseParts(paragraph).filter((part) => typeof part === 'string').join('');
        if (/\]\(|\[[^\]]*\]\s*\(/.test(plain)) problems.push(`${slug}.${lang}: a link that did not parse in "${paragraph.slice(0, 40)}…"`);
      }
    }
    if ([...links.en].sort().join() !== [...links.ar].sort().join()) problems.push(`${slug}: the two languages link to different pages`);
  }
  // The new articles each end by pointing at the contact section, and send
  // the reader to the work they are drawn from.
  for (const slug of CLIENT_ARTICLES) {
    const post = (await import(inRepo('src/content/blog', `${slug}.js`))).default;
    for (const lang of ['en', 'ar']) {
      if (!post[lang].takeaway.paragraphs.flatMap(proseLinks).includes('/#contact')) problems.push(`${slug}.${lang}: the closing does not link to contact`);
      if (!proseOf(post[lang]).flatMap(proseLinks).some((href) => href.startsWith('/case-study/'))) problems.push(`${slug}.${lang}: no case study linked`);
      if (!proseOf(post[lang]).flatMap(proseLinks).includes(SOLUTION_OF[slug])) problems.push(`${slug}.${lang}: no link to ${SOLUTION_OF[slug]}`);
    }
  }
  // The two Opportunities Makers systems are private: described, never linked.
  for (const slug of BLOG_SLUGS) {
    const post = (await import(inRepo('src/content/blog', `${slug}.js`))).default;
    for (const lang of ['en', 'ar']) {
      for (const href of proseOf(post[lang]).flatMap(proseLinks)) {
        if (/opptmakers/.test(href)) problems.push(`${slug}.${lang}: links ${href}`);
      }
    }
  }
  assert.deepEqual(problems, []);
});

test('article prose links are prefixed for the language being read', () => {
  assert.equal(localHref('/case-study/medicta', ''), '/case-study/medicta');
  assert.equal(localHref('/case-study/medicta', '/ar'), '/ar/case-study/medicta');
  // The Arabic home is /ar, so its contact section is /ar#contact (home-anchor.js).
  assert.equal(localHref('/#contact', ''), '/#contact');
  assert.equal(localHref('/#contact', '/ar'), '/ar#contact');
  assert.equal(localHref('https://example.com/x', '/ar'), 'https://example.com/x');

  assert.deepEqual(proseParts('No links here.'), ['No links here.']);
  assert.deepEqual(proseParts('See [Medicta](/case-study/medicta), then [write](/#contact).', '/ar'), [
    'See ',
    { label: 'Medicta', href: '/ar/case-study/medicta', external: false },
    ', then ',
    { label: 'write', href: '/ar#contact', external: false },
    '.',
  ]);
  assert.deepEqual(proseParts('[Start](/rescue) here'), [{ label: 'Start', href: '/rescue', external: false }, ' here']);
  // CSS selectors in the older articles are not links.
  assert.deepEqual(proseParts('a [dir="rtl"] override (later)'), ['a [dir="rtl"] override (later)']);

  assert.equal(
    proseMarkdown('See [Medicta](/case-study/medicta) and [write](/#contact).', 'https://www.belalnagy.com'),
    'See [Medicta](https://www.belalnagy.com/case-study/medicta) and [write](https://www.belalnagy.com/#contact).',
  );
});

test('only site paths and http(s) URLs in article prose ever become links', () => {
  assert.equal(linkKind('/rescue'), 'site');
  assert.equal(linkKind('/#contact'), 'site');
  assert.equal(linkKind('/'), 'site');
  assert.equal(linkKind('https://example.com/x'), 'external');
  assert.equal(linkKind('HTTP://example.com'), 'external');
  const refused = ['javascript:void0', 'JavaScript:x', ' javascript:x'.trim(), 'data:text/html,x', 'vbscript:x', '//evil.example/x', '/\\evil.example', 'mailto:a@b.c', 'evil.example', 'ftp://x.y', '#top', '?x=1'];
  for (const href of refused) {
    assert.equal(linkKind(href), null, href);
    // The label stays, as text, in one string with what surrounds it; no href is made, in either language.
    for (const home of ['', '/ar']) {
      assert.deepEqual(proseParts(`Go [here](${href}) now.`, home), ['Go here now.'], `${href} ${home}`);
    }
    assert.equal(proseMarkdown(`Go [here](${href}) now.`, 'https://www.belalnagy.com'), 'Go here now.', href);
  }
  // A target with brackets of its own is cut at the first one; what is left is still text, never a link.
  assert.ok(proseParts('Go [here](javascript:alert(1)) now.').every((part) => typeof part === 'string'));
  // A refused target between two real links leaves them untouched.
  assert.deepEqual(proseParts('[A](/rescue) and [B](javascript:x) and [C](https://example.com/c)', '/ar'), [
    { label: 'A', href: '/ar/rescue', external: false },
    ' and B and ',
    { label: 'C', href: 'https://example.com/c', external: true },
  ]);
  assert.equal(proseMarkdown('[C](https://example.com/c)', 'https://www.belalnagy.com'), '[C](https://example.com/c)');

  // The home page: /ar, never /ar/ (the server redirects that).
  assert.equal(localHref('/', ''), '/');
  assert.equal(localHref('/', '/ar'), '/ar');
  assert.deepEqual(proseParts('[home](/)', '/ar'), [{ label: 'home', href: '/ar', external: false }]);
  assert.deepEqual(proseParts('[home](/)'), [{ label: 'home', href: '/', external: false }]);
  assert.equal(proseMarkdown('[home](/)', 'https://www.belalnagy.com'), '[home](https://www.belalnagy.com)');
  // Refused targets are returned as given, never prefixed into something that looks local.
  assert.equal(localHref('//evil.example/x', '/ar'), '//evil.example/x');
  assert.equal(localHref('javascript:alert(1)', '/ar'), 'javascript:alert(1)');
});
