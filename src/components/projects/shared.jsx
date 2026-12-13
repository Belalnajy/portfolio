import { track } from '@vercel/analytics';
import { FaApple, FaExternalLinkAlt, FaGithub } from 'react-icons/fa';

/**
 * What every project surface shares (the scenes, the archive wall, the grid
 * cards, the sheet): the one secondary link, the analytics calls and their
 * placement names, and the small pieces of the phone layout. Projects.jsx
 * re-exports the public names for the older imports.
 */

/**
 * The one secondary link a project gets beside "Case study": the live site,
 * or the App Store for the mobile app, or the source only when nothing is
 * live. Anything else (the second store, the source of a live project) is on
 * the case-study page, so no row, card or sheet offers more than two actions.
 */
export const secondaryLink = (project) => {
  if (project.appStore) return { href: project.appStore, type: 'app_store', label: 'projects.modal.app_store', Icon: FaApple };
  if (project.live) return { href: project.live, type: 'live', label: 'projects.modal.live_link', Icon: FaExternalLinkAlt };
  if (project.github) return { href: project.github, type: 'github', label: 'projects.modal.source_code', Icon: FaGithub };
  return null;
};

/** Analytics for the two project actions; `placement` says which surface. */
export const trackCaseStudy = (project, placement) =>
  track('case_study_open', { project: project.slug, placement });
export const trackSecondary = (project, link, placement) =>
  track('project_link', { project: project.slug, type: link.type, placement });

/**
 * Below 768px every row and card is one .m-card-flush (globals.css: the
 * shared card surface, media flush to its edge; a no-op from 768 up, so the
 * desktop layout keeps its own classes).
 */
/** The flush screen at the top of a mobile card: no frame edge of its own. */
export const M_FLUSH_FRAME = 'max-md:rounded-none max-md:border-0 max-md:border-b max-md:shadow-none';

/** The solid index chip that replaces the outline numerals on phones. */
export const IndexChip = ({ n, className = '' }) => (
  <span
    dir="ltr"
    aria-hidden="true"
    className={`inline-flex items-center justify-center h-6 min-w-8 px-2 rounded-full text-xs font-bold tabular-nums bg-[rgb(var(--accent))]/12 text-[rgb(var(--accent))] ring-1 ring-inset ring-[rgb(var(--accent))]/25 ${className}`}>
    {String(n).padStart(2, '0')}
  </span>
);

/** The secondary action's short label for the two-up row on phones. */
export const SHORT_LABEL = { live: 'mPages.live_short', app_store: 'mPages.app_store_short', github: 'mPages.source_short' };

/**
 * The gallery captures come in two fixed sizes (scripts/cover-meta.mjs writes
 * them to gallery-meta.js): wide screens at 1440x900 and phone screens at
 * 780x1688. The showcase only needs those two shapes, so it carries them
 * here instead of loading the whole table (and its blur placeholders) on the
 * home page; tests/unit/gallery-shapes.test.mjs fails if a capture differs.
 */
export const WIDE_SHOT = { w: 1440, h: 900 };
export const PHONE_SHOT = { w: 780, h: 1688 };

/** The parts of a project's gallery the showcase composes with. */
export const galleryParts = (gallery = []) => {
  const wide = gallery.filter((src) => !src.endsWith('-m.webp'));
  return {
    // The wide captures only: the row's frame is a browser window, and a
    // phone capture in it would be a sliver.
    screens: wide,
    // The screen that stands behind the cover: the last wide capture, so it
    // is not the one the walk-through shows first.
    back: wide.length > 1 ? wide[wide.length - 1] : null,
    phone: gallery.find((src) => src.endsWith('-m.webp')) ?? null,
  };
};
