/**
 * The solution pages as links, for everything that only needs to point at
 * them: the row on /services, the command palette, the index, and the line
 * on a case study that leads to the page it is proof for. Kept free of
 * imports, so a client component can read it without bringing the project
 * registry or a page's copy along; src/lib/solutions.js builds the full
 * registry on top of this list. Their names are `v4_solutions.pages.<key>.name`
 * in the locale files.
 *
 * - `key`: the page's name in the locale files and in analytics placements.
 * - `slug`: its URL under /solutions.
 * - `proof`: the case studies shown as proof on the page, in order.
 */
export const SOLUTION_LINKS = [
  { key: 'lms', slug: 'online-learning-platform', proof: ['bilqalam', 'injaz', 'hcholding', 'mada', 'sems', 'cme'] },
  { key: 'gym', slug: 'gym-management-system', proof: ['oxgym', 'coach-nasser'] },
  { key: 'medical', slug: 'medical-booking-app', proof: ['medicta', 'dpms', 'clinic'] },
].map((link) => ({ ...link, path: `/solutions/${link.slug}` }));

/**
 * The solution page a case study is proof for (`{ key, slug, path }`), or
 * undefined for a project that is on none of them.
 */
export const solutionForProject = (project) => SOLUTION_LINKS.find((link) => link.proof.includes(project));
