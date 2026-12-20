'use client';

import SolutionPage from '../../../../components/pages/SolutionPage';
import en from '../../../../locales/en';

// The locale is imported statically so it stays one shared, cached chunk
// across the site instead of being serialized into each page.
export default function SolutionPageClient(props) {
  return <SolutionPage lang="en" bundle={en} {...props} />;
}
