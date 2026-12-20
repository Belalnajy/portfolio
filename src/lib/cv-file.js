/**
 * The downloadable CV for a page's language: the Arabic pages serve the
 * Arabic edition, every other page the English one. Both are written by
 * scripts/generate-cv.mjs. Kept apart from src/lib/cv.js so the shell can
 * name the file without bundling the CV's content.
 */
export const CV_FILES = {
  en: 'Belal_Nagy_CV.pdf',
  ar: 'Belal_Nagy_CV_ar.pdf',
};

export const cvFile = (language) => {
  const name = CV_FILES[language === 'ar' ? 'ar' : 'en'];
  return { name, href: `/${name}` };
};
