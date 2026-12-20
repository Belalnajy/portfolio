/**
 * Inline links in article prose. Article bodies (src/content/blog/*) are
 * plain strings; `[label](/path)` inside one is a link. Kept apart from the
 * component so the page, llms-full.txt and the tests read links the same way.
 *
 * Only two kinds of target ever become an href: a site path (one leading
 * slash) and an http(s) URL. Anything else (`javascript:`, `data:`, a
 * protocol-relative `//host`, `/\\host`, a bare word) is not a link: its
 * label is rendered as plain text.
 */
const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;
const EXTERNAL = /^https?:\/\//i;
// One leading slash, not two, and not `/\`, which browsers read as `//`.
const SITE_PATH = /^\/(?![/\\])/;

/** 'site' for a path on this site, 'external' for an http(s) URL, null for anything else. */
export const linkKind = (href) => (SITE_PATH.test(href) ? 'site' : EXTERNAL.test(href) ? 'external' : null);

/** Every link target in a string, in order, as written (valid or not). */
export const proseLinks = (text) => [...text.matchAll(LINK)].map(([, , href]) => href);

/**
 * A site path in the language being read: `/work` -> `/ar/work`. The home
 * page is `/ar`, never `/ar/`, and a section of it (`/#contact`) is
 * `/ar#contact`, never `/ar/#contact`: the server redirects both of those
 * (see home-anchor.js). Anything that is not a site path comes back as given.
 */
export const localHref = (href, home = '') => {
  if (linkKind(href) !== 'site') return href;
  if (href === '/') return home || '/';
  if (href.startsWith('/#')) return home ? `${home}${href.slice(1)}` : href;
  return `${home}${href}`;
};

/**
 * Splits a paragraph into plain strings and `{ label, href, external }`
 * links, with site paths already prefixed for `home` ('' or '/ar'). A target
 * that is neither a site path nor an http(s) URL leaves only its label, as text.
 */
export const proseParts = (text, home = '') => {
  const parts = [];
  const say = (string) => {
    if (!string) return;
    if (typeof parts.at(-1) === 'string') parts[parts.length - 1] += string;
    else parts.push(string);
  };
  const pieces = text.split(LINK);
  for (let i = 0; i < pieces.length; i += 3) {
    say(pieces[i]);
    if (i + 2 >= pieces.length) continue;
    const label = pieces[i + 1];
    const href = pieces[i + 2];
    const kind = linkKind(href);
    if (kind) parts.push({ label, href: localHref(href, home), external: kind === 'external' });
    else say(label);
  }
  return parts;
};

/** The same paragraph as markdown with absolute URLs, for llms-full.txt. */
export const proseMarkdown = (text, origin) =>
  text.replace(LINK, (match, label, href) => {
    const kind = linkKind(href);
    if (kind === 'site') return `[${label}](${origin}${href === '/' ? '' : href})`;
    return kind === 'external' ? match : label;
  });
