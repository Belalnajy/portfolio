'use client';

import SolutionsIndexPage from '../../../components/pages/SolutionsIndexPage';
import ar from '../../../locales/ar';

export default function ArabicSolutionsIndexClient({ cards }) {
  return <SolutionsIndexPage lang="ar" bundle={ar} cards={cards} />;
}
