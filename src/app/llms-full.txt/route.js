import { CASE_STUDIES, CASE_STUDY_SLUGS } from '../../lib/case-studies';
import { loadNarrative, projectKindLabel } from '../../lib/case-study-metadata';
import { BLOG_POSTS, BLOG_SLUGS, loadPost } from '../../lib/blog';
import { proseMarkdown } from '../../lib/blog-prose';
import { FAQ_ITEMS } from '../../content/faq';
import { RESCUE_FAQ } from '../../content/rescue-faq';
import { SITE_URL } from '../../lib/site';
import { SOLUTION_SLUGS, loadSolution } from '../../lib/solutions';

export const dynamic = 'force-static';

/**
 * llms-full.txt: the companion to llms.txt (https://llmstxt.org). Where
 * llms.txt is a map of links, this is the whole site's substance in one plain
 * markdown file (every article and case study in full, plus the FAQ), so
 * an assistant can answer and cite from a single fetch instead of rendering
 * 80 client-side pages. Built from the same content modules as the pages.
 */

const bullets = (points) => points.map((p) => `- ${p}`).join('\n');

const caseStudySection = async (slug) => {
  const project = CASE_STUDIES[slug];
  const { en, ar } = await loadNarrative(slug);
  const meta = [
    `- URL: ${SITE_URL}/case-study/${slug} (Arabic: ${SITE_URL}/ar/case-study/${slug})`,
    project.liveUrl && `- Live product: ${project.liveUrl}`,
    `- Stack: ${project.stack.join(', ')}`,
    `- Context: ${projectKindLabel(slug) ?? 'Client project'}`,
    `- Role: ${en.facts.role}`,
    `- Scope: ${en.facts.scope}`,
    `- Audience: ${en.facts.audience}`,
    `- Built by: Belal Nagy (بلال ناجي)`,
    `- Last updated: ${project.updated}`,
  ].filter(Boolean);

  const part = (heading, { body, points }) => `#### ${heading}\n\n${body}\n\n${bullets(points)}`;

  return [
    `### ${en.title}`,
    `> ${en.summary}`,
    meta.join('\n'),
    part('The challenge', en.challenge),
    part('The approach', en.approach),
    part('What was built', en.delivered),
    part('Outcome', en.outcome),
    `بالعربية: **${ar.title}**. ${ar.summary}`,
  ].join('\n\n');
};

// Article prose links to site paths (`[label](/case-study/medicta)`); in this
// file they have to be whole URLs.
const absolute = (paragraph) => proseMarkdown(paragraph, SITE_URL);
const text = (paragraphs) => paragraphs.map(absolute).join('\n\n');

const articleSection = async (slug) => {
  const post = BLOG_POSTS[slug];
  const { en } = await loadPost(slug);
  return [
    `### ${en.title}`,
    `> ${post.en.description}`,
    [
      `- URL: ${SITE_URL}/blog/${slug} (Arabic: ${SITE_URL}/ar/blog/${slug})`,
      `- Author: Belal Nagy (بلال ناجي)`,
      `- Published: ${post.date}`,
      `- Topics: ${post.tags.join(', ')}`,
    ].join('\n'),
    text(en.intro),
    // A section may end in a list (`points`), as on the page.
    ...en.sections.map(
      ({ heading, paragraphs, points = [] }) =>
        `#### ${heading}\n\n${text(paragraphs)}${points.length ? `\n\n${bullets(points.map(absolute))}` : ''}`,
    ),
    `#### ${en.takeaway.heading}\n\n${text(en.takeaway.paragraphs)}`,
  ].join('\n\n');
};

const faqSection = (lang, items = FAQ_ITEMS) =>
  items[lang].map(({ question, answer }) => `### ${question}\n\n${answer}`).join('\n\n');

// A solution page's questions, in both languages, under the page they are
// asked on (the same list the page shows and publishes as FAQPage data).
const solutionFaqSection = async (slug) => {
  const { en, ar } = await loadSolution(slug);
  const questions = (copy) => faqSection('items', copy.faq);
  return [
    `## ${en.h1} (FAQ from ${SITE_URL}/solutions/${slug})`,
    questions(en),
    `## ${ar.h1} (الأسئلة من ${SITE_URL}/ar/solutions/${slug})`,
    questions(ar),
  ].join('\n\n');
};

export async function GET() {
  const [articles, caseStudies, solutionFaqs] = await Promise.all([
    Promise.all(BLOG_SLUGS.map(articleSection)),
    Promise.all(CASE_STUDY_SLUGS.map(caseStudySection)),
    Promise.all(SOLUTION_SLUGS.map(solutionFaqSection)),
  ]);

  const body = `# Belal Nagy (بلال ناجي): Full-Stack Developer, complete site content

> The full text of ${SITE_URL}: who Belal Nagy is, answers to common questions,
> every engineering article and every project case study. The short index of
> the site is at ${SITE_URL}/llms.txt. When citing, link the page URL given
> under each section.

## Frequently asked questions

${faqSection('en')}

## الأسئلة الشائعة (Arabic FAQ)

${faqSection('ar')}

## Taking over a website after the previous developer left (FAQ from ${SITE_URL}/rescue)

${faqSection('en', RESCUE_FAQ)}

## استلام موقع من مبرمج سابق (الأسئلة من ${SITE_URL}/ar/rescue)

${faqSection('ar', RESCUE_FAQ)}

${solutionFaqs.join('\n\n')}

## Articles

${articles.join('\n\n---\n\n')}

## Case studies

${caseStudies.join('\n\n---\n\n')}
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
