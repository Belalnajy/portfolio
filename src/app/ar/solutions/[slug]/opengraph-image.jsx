import { pageOgImage, OG_SIZE, OG_CONTENT_TYPE } from '../../../../lib/og';
import { SOLUTIONS, SOLUTION_SLUGS } from '../../../../lib/solutions';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export const alt = 'A solution page by Belal Nagy';

// Every slug is known at build time, so the cards render once during the build.
export const dynamicParams = false;

export function generateStaticParams() {
  return SOLUTION_SLUGS.map((slug) => ({ slug }));
}

export default async function Image({ params }) {
  const { slug } = await params;
  const { title, subtitle } = SOLUTIONS[slug].og;
  return pageOgImage(title, subtitle, { eyebrow: 'SOLUTIONS · BELALNAGY.COM', titleSize: 88 });
}
