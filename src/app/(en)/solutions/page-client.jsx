'use client';

import SolutionsIndexPage from '../../../components/pages/SolutionsIndexPage';
import en from '../../../locales/en';

export default function SolutionsIndexClient({ cards }) {
  return <SolutionsIndexPage lang="en" bundle={en} cards={cards} />;
}
