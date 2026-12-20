/**
 * The solution pages as links, for the lists that only need to point at them
 * (the footer's neighbours on /services, the command palette, the index).
 * Kept free of imports: src/lib/solutions.js, which describes the pages
 * fully, reads the project registry, and a list of three links should not
 * bring that along. Their names are `v4_solutions.pages.<key>.name` in the
 * locale files; tests/unit/solutions.test.mjs keeps the two files in step.
 */
export const SOLUTION_LINKS = [
  { key: 'lms', slug: 'online-learning-platform' },
  { key: 'gym', slug: 'gym-management-system' },
  { key: 'medical', slug: 'medical-booking-app' },
].map((link) => ({ ...link, path: `/solutions/${link.slug}` }));
