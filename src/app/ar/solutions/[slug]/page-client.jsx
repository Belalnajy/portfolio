'use client';

import SolutionPage from '../../../../components/pages/SolutionPage';
import ar from '../../../../locales/ar';

export default function ArabicSolutionPageClient(props) {
  return <SolutionPage lang="ar" bundle={ar} {...props} />;
}
