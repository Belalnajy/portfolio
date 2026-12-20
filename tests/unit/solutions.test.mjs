// The solution pages (src/lib/solutions.js, src/content/solutions/*): the
// registry and the page files must agree, both languages must carry the same
// page, and the copy must stay inside the rules the pages were written under
// (titles that fit a search result, no durations or prices in an answer).
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { CASE_STUDIES } from '../../src/lib/case-studies.js';
import { COVER_META } from '../../src/lib/cover-meta.js';
import { GALLERY_META } from '../../src/lib/gallery-meta.js';
import { BLOG_POSTS } from '../../src/lib/blog.js';
import { SOLUTIONS, SOLUTION_SLUGS, loadSolution, solutionJsonLd, proofProjects } from '../../src/lib/solutions.js';
import { SOLUTION_LINKS, solutionForProject } from '../../src/lib/solution-links.js';
import en from '../../src/locales/en.js';
import ar from '../../src/locales/ar.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const ARABIC = /[؀-ۿ]/;
// What the root layouts append to a page title.
const SUFFIX = { en: ' | Belal Nagy', ar: ' | بلال ناجي' };

/** The shape of a value: its keys, recursively; a list is its length and the shape of each item. */
const shape = (value) => {
  if (Array.isArray(value)) return value.map(shape);
  if (value && typeof value === 'object') return Object.fromEntries(Object.keys(value).sort().map((key) => [key, shape(value[key])]));
  return typeof value;
};

const pages = await Promise.all(SOLUTION_SLUGS.map(async (slug) => ({ slug, ...SOLUTIONS[slug], content: await loadSolution(slug) })));

test('the registry, the link list and the locale names describe the same pages', () => {
  assert.deepEqual(
    SOLUTION_LINKS.map(({ key, slug }) => [slug, key]),
    SOLUTION_SLUGS.map((slug) => [slug, SOLUTIONS[slug].key]),
  );
  // A case study leads to the one page it is proof on, and to no other.
  const proofs = SOLUTION_LINKS.flatMap(({ proof }) => proof);
  assert.equal(new Set(proofs).size, proofs.length, 'a project is proof on two pages');
  for (const { slug, proof } of SOLUTION_LINKS) {
    for (const project of proof) assert.equal(solutionForProject(project)?.slug, slug);
  }
  assert.equal(solutionForProject('opptmakers'), undefined);
  for (const { key, path: href, slug } of SOLUTION_LINKS) {
    assert.equal(href, `/solutions/${slug}`);
    for (const bundle of [en, ar]) {
      const names = bundle.translation.v4_solutions.pages[key];
      assert.ok(names?.name && names?.line, `v4_solutions.pages.${key}`);
    }
  }
});

test('every page points at real projects and pictures', () => {
  const problems = [];
  for (const { slug, cover, phone, proof, proofImage, og, updated } of pages) {
    if (!CASE_STUDIES[cover]) problems.push(`${slug}: cover project "${cover}"`);
    else if (!COVER_META[CASE_STUDIES[cover].image]) problems.push(`${slug}: cover has no metadata`);
    // The phone stands in front of a plain screen only: a composed mockup
    // already shows the project's phones.
    const composed = CASE_STUDIES[cover]?.mockups?.includes(CASE_STUDIES[cover].image);
    if (phone && composed) problems.push(`${slug}: a phone in front of a cover that is already a mockup`);
    if (phone && !CASE_STUDIES[cover]?.gallery?.includes(phone)) problems.push(`${slug}: ${phone} is not in the cover project's gallery`);
    if (phone && !existsSync(path.join(root, 'public', phone))) problems.push(`${slug}: missing public${phone}`);
    // A proof card that shows another screen than the cover: one of that
    // project's own gallery, with its size known.
    for (const [project, screen] of Object.entries(proofImage ?? {})) {
      if (!proof.includes(project)) problems.push(`${slug}: a picture for "${project}", which is not among the proof`);
      if (!CASE_STUDIES[project]?.gallery?.includes(screen)) problems.push(`${slug}: ${screen} is not in ${project}'s gallery`);
      if (!GALLERY_META[screen]) problems.push(`${slug}: ${screen} has no metadata`);
      const card = proofProjects(slug).find((entry) => entry.slug === project);
      if (card?.image !== screen || card?.meta !== GALLERY_META[screen]) problems.push(`${slug}: ${project}'s card does not show ${screen}`);
    }
    for (const project of proof) if (!CASE_STUDIES[project]) problems.push(`${slug}: proof project "${project}"`);
    if (!proof.includes(cover)) problems.push(`${slug}: the hero's project is not among the proof`);
    if (!og?.title || !og?.subtitle || ARABIC.test(og.title + og.subtitle)) problems.push(`${slug}: share card copy (Latin only)`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(updated ?? '')) problems.push(`${slug}: updated "${updated}"`);
    // Training work keeps its label: the card reads the kind from the registry.
    for (const project of proofProjects(slug)) {
      if (project.kind !== CASE_STUDIES[project.slug].kind) problems.push(`${slug}: ${project.slug} lost its kind`);
    }
  }
  assert.deepEqual(problems, []);
});

test('both languages carry the same page, in their own language', () => {
  const problems = [];
  for (const { slug, proof, content } of pages) {
    if (JSON.stringify(shape(content.en)) !== JSON.stringify(shape(content.ar))) problems.push(`${slug}: en and ar differ in shape`);
    for (const lang of ['en', 'ar']) {
      const copy = content[lang];
      const where = `${slug} (${lang})`;
      for (const text of [copy.seo.title, copy.seo.description, copy.h1, copy.lead, copy.badge, copy.whatsapp, copy.cta.title]) {
        if ((lang === 'ar') !== ARABIC.test(text)) problems.push(`${where}: "${text.slice(0, 40)}" is in the wrong language`);
      }
      if (content.icons.length !== copy.parts.items.length) problems.push(`${where}: ${copy.parts.items.length} parts, ${content.icons.length} icons`);
      if (copy.proof.items.map((item) => item.slug).join() !== proof.join()) problems.push(`${where}: proof lines do not match the registry`);
      if (copy.proof.more) {
        const article = copy.proof.more.href.match(/^\/blog\/(.+)$/)?.[1];
        if (!article || !BLOG_POSTS[article]) problems.push(`${where}: "more" link ${copy.proof.more.href}`);
      }
    }
  }
  assert.deepEqual(problems, []);
});

test('titles and descriptions fit a search result', () => {
  const problems = [];
  const titles = new Set();
  for (const { slug, content } of pages) {
    for (const lang of ['en', 'ar']) {
      const { title, description, shareTitle } = content[lang].seo;
      const full = title + SUFFIX[lang];
      if (full.length > 65) problems.push(`${slug} (${lang}): title is ${full.length} characters`);
      if (description.length < 110 || description.length > 175) problems.push(`${slug} (${lang}): description is ${description.length} characters`);
      if (!shareTitle.endsWith(SUFFIX[lang])) problems.push(`${slug} (${lang}): share title has no name`);
      if (titles.has(full)) problems.push(`${slug} (${lang}): duplicate title`);
      titles.add(full);
    }
  }
  assert.deepEqual(problems, []);
});

test('each FAQ has five or six questions and promises no duration and no price', () => {
  const problems = [];
  // A number of days, weeks or months, or an amount of money, in either
  // language. "24 hours" (the reply time) and "mid-2026" are not durations of
  // a project; the 29 results and the two stores are not prices.
  const PROMISE = /\d+\s*(?:[–-]\s*\d+\s*)?(?:days?|weeks?|months?|أيام|يوم|أسابيع|أسبوع|شهور|شهر)|[$€£]|\b(?:USD|EGP|SAR|AED)\b|جنيه|ريال|دولار/i;
  for (const { slug, content } of pages) {
    for (const lang of ['en', 'ar']) {
      const { items } = content[lang].faq;
      if (items.length < 5 || items.length > 6) problems.push(`${slug} (${lang}): ${items.length} questions`);
      for (const { question, answer } of items) {
        if (!question.trim().endsWith(lang === 'ar' ? '؟' : '?')) problems.push(`${slug} (${lang}): "${question}" is not a question`);
        const hit = `${question} ${answer}`.match(PROMISE);
        if (hit) problems.push(`${slug} (${lang}): "${hit[0]}" in "${question}"`);
      }
      const text = [content[lang].lead, content[lang].cta.body, ...content[lang].parts.items.map((part) => part.desc)].join(' ');
      const hit = text.match(PROMISE);
      if (hit) problems.push(`${slug} (${lang}): "${hit[0]}" in the page copy`);
    }
  }
  assert.deepEqual(problems, []);
});

test('structured data is built from the words the page shows', () => {
  for (const { slug, content } of pages) {
    for (const lang of ['en', 'ar']) {
      const copy = content[lang];
      const [service, faq, breadcrumb] = solutionJsonLd(slug, copy, lang, 'Solutions');
      assert.equal(service['@type'], 'Service');
      assert.equal(service.name, copy.h1);
      assert.equal(service.description, copy.lead);
      assert.equal(service.provider['@id'], 'https://www.belalnagy.com/#person');
      assert.equal(faq['@type'], 'FAQPage');
      assert.deepEqual(
        faq.mainEntity.map((entry) => [entry.name, entry.acceptedAnswer.text]),
        copy.faq.items.map(({ question, answer }) => [question, answer]),
      );
      assert.equal(breadcrumb.itemListElement.length, 3);
      // The trail says what the page's own breadcrumb shows.
      assert.deepEqual(breadcrumb.itemListElement.slice(1).map((entry) => entry.name), ['Solutions', copy.badge]);
      assert.ok(breadcrumb.itemListElement.at(-1).item.endsWith(`${lang === 'ar' ? '/ar' : ''}/solutions/${slug}`));
    }
  }
});
