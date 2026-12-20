/**
 * Inline links in article prose. Article bodies (src/content/blog/*) are
 * plain strings; `[label](/path)` inside one is a link. Kept apart from the
 * component so the page, llms-full.txt and the tests read links the same way.
 */
const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Every link target in a string, in order. */
export const proseLinks = (text) => [...text.matchAll(LINK)].map(([, , href]) => href);

/**
 * A site path in the language being read: `/work` -> `/ar/work`. A section of
 * the home page (`/#contact`) becomes `/ar#contact`, never `/ar/#contact`,
 * which the server redirects (see home-anchor.js).
 */
export const localHref = (href, home = '') => {
  if (!href.startsWith('/')) return href;
  if (href.startsWith('/#')) return home ? `${home}${href.slice(1)}` : href;
  return `${home}${href}`;
};

/**
 * Splits a paragraph into plain strings and `{ label, href, external }`
 * links, with site paths already prefixed for `home` ('' or '/ar').
 */
export const proseParts = (text, home = '') => {
  const parts = [];
  const pieces = text.split(LINK);
  for (let i = 0; i < pieces.length; i += 3) {
    if (pieces[i]) parts.push(pieces[i]);
    if (i + 2 < pieces.length) {
      const href = pieces[i + 2];
      parts.push({ label: pieces[i + 1], href: localHref(href, home), external: !href.startsWith('/') });
    }
  }
  return parts;
};

/** The same paragraph as markdown with absolute URLs, for llms-full.txt. */
export const proseMarkdown = (text, origin) =>
  text.replace(LINK, (match, label, href) => (href.startsWith('/') ? `[${label}](${origin}${href === '/' ? '' : href})` : match));
