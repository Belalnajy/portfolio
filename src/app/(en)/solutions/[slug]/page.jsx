import SolutionPageClient from './page-client';
import JsonLd from '../../../../components/JsonLd';
import { pageMetadata } from '../../../../lib/metadata';
import { CASE_STUDIES } from '../../../../lib/case-studies';
import { SOLUTIONS, SOLUTION_SLUGS, loadSolution, proofProjects, solutionJsonLd } from '../../../../lib/solutions';
import en from '../../../../locales/en';

// Every slug is known at build time; anything else is a plain 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return SOLUTION_SLUGS.map((slug) => ({ slug }));
}

// The title and description are the client's own phrase first ("online
// learning platform", "gym management system", "medical booking app"): what
// is typed into a search box or asked of an assistant.
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { seo } = (await loadSolution(slug)).en;
  return pageMetadata({
    lang: 'en',
    path: `/solutions/${slug}`,
    title: seo.title,
    description: seo.description,
    shareTitle: seo.shareTitle,
    card: true,
  });
}

export default async function Page({ params }) {
  const { slug } = await params;
  const { key, cover, phone } = SOLUTIONS[slug];
  // Only this page's words, in this language, ride in the page payload.
  const content = await loadSolution(slug);
  const { name, image, mockups = [], liveUrl } = CASE_STUDIES[cover];

  return (
    <>
      {solutionJsonLd(slug, content.en, 'en', en.translation.v4_solutions.nav).map((block, i) => (
        <JsonLd key={i} data={block} />
      ))}
      <SolutionPageClient
        solution={{ slug, key, phone }}
        copy={content.en}
        icons={content.icons}
        cover={{ slug: cover, name, image, mockups, liveUrl }}
        projects={proofProjects(slug)}
      />
    </>
  );
}
