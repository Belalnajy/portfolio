import SolutionsIndexClient from './page-client';
import JsonLd from '../../../components/JsonLd';
import { pageMetadata } from '../../../lib/metadata';
import { CASE_STUDIES } from '../../../lib/case-studies';
import { SOLUTIONS, SOLUTION_SLUGS, solutionsIndexJsonLd } from '../../../lib/solutions';
import en from '../../../locales/en';

const TITLE = 'LMS, Gym System or Medical Booking App: What I Build';
const DESCRIPTION =
  'Systems I have already built and can build for you: an online learning platform, a gym management system, a medical booking app, or taking over a stuck project.';

export const metadata = pageMetadata({
  lang: 'en',
  path: '/solutions',
  title: TITLE,
  description: DESCRIPTION,
  shareTitle: 'What do you need built? | Belal Nagy',
  card: true,
});

const copy = en.translation;

// The cards, in registry order: each page's name and the cover of its proof.
const cards = SOLUTION_SLUGS.map((slug) => {
  const { key, cover } = SOLUTIONS[slug];
  const { image, mockups = [], liveUrl } = CASE_STUDIES[cover];
  return { key, path: `/solutions/${slug}`, project: { image, mockups, liveUrl } };
});

const jsonLd = solutionsIndexJsonLd('en', {
  name: copy.v4_solutions.index.title,
  description: copy.v4_solutions.index.subtitle,
  entries: [
    ...cards.map((card) => ({ name: copy.v4_solutions.pages[card.key].name, path: card.path })),
    { name: copy.v4_solutions.index.rescue_title, path: '/rescue' },
  ],
});

export default function Page() {
  return (
    <>
      {jsonLd.map((block, i) => (
        <JsonLd key={i} data={block} />
      ))}
      <SolutionsIndexClient cards={cards} />
    </>
  );
}
