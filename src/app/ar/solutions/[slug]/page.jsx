import SolutionPageClient from './page-client';
import JsonLd from '../../../../components/JsonLd';
import { pageMetadata } from '../../../../lib/metadata';
import { CASE_STUDIES } from '../../../../lib/case-studies';
import { SOLUTIONS, SOLUTION_SLUGS, loadSolution, proofProjects, solutionJsonLd } from '../../../../lib/solutions';
import ar from '../../../../locales/ar';

export const dynamicParams = false;

export function generateStaticParams() {
  return SOLUTION_SLUGS.map((slug) => ({ slug }));
}

// العنوان والوصف بكلام العميل الأول («منصة تعليمية أونلاين»، «سيستم إدارة
// جيم»، «تطبيق حجز»): ده اللي بيتكتب في البحث وفي أسئلة المساعدات الذكية.
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { seo } = (await loadSolution(slug)).ar;
  return pageMetadata({
    lang: 'ar',
    path: `/solutions/${slug}`,
    title: seo.title,
    description: seo.description,
    shareTitle: seo.shareTitle,
    card: true,
  });
}

export default async function ArabicPage({ params }) {
  const { slug } = await params;
  const { key, cover, phone } = SOLUTIONS[slug];
  const content = await loadSolution(slug);
  const { name, image, mockups = [], liveUrl } = CASE_STUDIES[cover];

  return (
    <>
      {solutionJsonLd(slug, content.ar, 'ar', ar.translation.v4_solutions.nav).map((block, i) => (
        <JsonLd key={i} data={block} />
      ))}
      <SolutionPageClient
        solution={{ slug, key, phone }}
        copy={content.ar}
        icons={content.icons}
        cover={{ slug: cover, name, image, mockups, liveUrl }}
        projects={proofProjects(slug)}
      />
    </>
  );
}
