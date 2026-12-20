import SolutionsIndexClient from './page-client';
import JsonLd from '../../../components/JsonLd';
import { pageMetadata } from '../../../lib/metadata';
import { CASE_STUDIES } from '../../../lib/case-studies';
import { SOLUTIONS, SOLUTION_SLUGS, solutionsIndexJsonLd } from '../../../lib/solutions';
import ar from '../../../locales/ar';

const TITLE = 'حلول ببنيها: منصة تعليمية، سيستم جيم، تطبيق حجز طبي';
const DESCRIPTION =
  'سيستمات بنيتها قبل كده وأقدر أبنيها لك: منصة تعليمية أونلاين، سيستم إدارة جيم، تطبيق حجز طبي، أو استلام مشروع واقف من مبرمج سابق.';

export const metadata = pageMetadata({
  lang: 'ar',
  path: '/solutions',
  title: TITLE,
  description: DESCRIPTION,
  shareTitle: 'محتاج تبني إيه؟ | بلال ناجي',
  card: true,
});

const copy = ar.translation;

const cards = SOLUTION_SLUGS.map((slug) => {
  const { key, cover } = SOLUTIONS[slug];
  const { image, mockups = [], liveUrl } = CASE_STUDIES[cover];
  return { key, path: `/solutions/${slug}`, project: { image, mockups, liveUrl } };
});

const jsonLd = solutionsIndexJsonLd('ar', {
  name: copy.v4_solutions.index.title,
  description: copy.v4_solutions.index.subtitle,
  entries: [
    ...cards.map((card) => ({ name: copy.v4_solutions.pages[card.key].name, path: card.path })),
    { name: copy.v4_solutions.index.rescue_title, path: '/rescue' },
  ],
});

export default function ArabicPage() {
  return (
    <>
      {jsonLd.map((block, i) => (
        <JsonLd key={i} data={block} />
      ))}
      <SolutionsIndexClient cards={cards} />
    </>
  );
}
