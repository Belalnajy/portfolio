'use client';
import { useEffect, useRef, useState } from 'react';
import { getImageProps } from 'next/image';
import { useTranslation } from 'react-i18next';
import { FaPause, FaPlay } from 'react-icons/fa';
import { coverMeta } from '../../lib/cover-meta';
import { trackCaseStudy } from './shared';

const ROWS = 3;
// A tile is about 264px wide from 768 up and 44% of the viewport on phones
// (about 170px). Asked for at 192px, next/image gives a two-step srcset: the
// 256px file for 1x screens and the 384px one for 2x and up, which is the
// right file for a phone and a slightly soft one for a desktop tile that is
// dimmed, tilted and small anyway. A `sizes` srcset would list fifteen files
// per tile, in the HTML of a page that only ever needs these two.
const TILE_WIDTH = 192;

/**
 * A tile's picture: a plain lazy <img> with next/image's sources (the same
 * optimised files), not the Image component. Thirty-seven of those would
 * each hydrate their own state for a placeholder and a loading priority
 * these tiles never use.
 */
const tilePicture = (src) => {
  const { w, h } = coverMeta(src);
  return getImageProps({ src, alt: '', width: TILE_WIDTH, height: Math.round((TILE_WIDTH * h) / w), loading: 'lazy' }).props;
};

/**
 * The breadth of the archive, after the featured scenes on the home page:
 * every other project's real cover as a tile on one plane that lies back in
 * perspective. From 768px the plane is three rows that drift slowly in
 * opposite directions, there and back (no cloned tiles: each project is on
 * the wall once). The drift only runs while the wall is on screen and the
 * tab is visible, it stops under the pointer and while a tile has keyboard
 * focus, and the icon button at the end of the call-to-action row stops it
 * for good. With
 * reduced motion, or with no script, the wall is still.
 *
 * Each tile is a real link to its case study, named by the project. A tile
 * reached with the keyboard may be on a part of its row that has drifted out
 * of view: the row slides it into view (and back when focus leaves).
 *
 * Below 768px the same tiles are one rail of two rows that scrolls sideways
 * with the finger (the .m-rail convention: it bleeds to the screen edges and
 * only the rail scrolls). Where the browser has view timelines, each tile
 * turns slightly as it crosses the screen. Nothing drifts by itself there.
 *
 * Covers are lazy and small (TILE_WIDTH); none is preloaded.
 *
 * Props: `projects` (the entries to show), `isArabic`, `children` (the call
 * to action under the wall), `skipTo` (the id of that call to action: the
 * skip link before the tiles moves focus to it).
 */
const ArchiveWall = ({ projects, isArabic, skipTo, children }) => {
  const { t } = useTranslation();
  const wallRef = useRef(null);
  // Content that keeps moving on its own needs a way to stop it
  // (WCAG 2.2.2): this button, for everyone.
  const [paused, setPaused] = useState(false);
  // On screen, in a visible tab. False until the observer says so, so the
  // server HTML and a page without script show a wall at rest.
  const [live, setLive] = useState(false);

  useEffect(() => {
    const wall = wallRef.current;
    if (!wall || typeof IntersectionObserver === 'undefined') return undefined;
    let onScreen = false;
    const sync = () => setLive(onScreen && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      sync();
    });
    observer.observe(wall);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  // Keyboard focus on a tile the drift has carried out of view: slide its row
  // until the tile sits in the middle of the wall. Measured in the row's own
  // coordinates, so the plane's perspective does not matter. Pointer focus
  // (a click) needs none of this: the tile was under the pointer.
  const reveal = (event) => {
    const tile = event.target.closest('a');
    const row = tile?.closest('ul');
    if (!tile || !row || !tile.matches(':focus-visible')) return;
    if (window.matchMedia('(max-width: 767.98px)').matches) return;
    const plane = row.parentElement;
    const drift = new DOMMatrixReadOnly(getComputedStyle(row).transform).m41;
    const item = tile.parentElement;
    const centre = item.offsetLeft + item.offsetWidth / 2;
    row.style.setProperty('--pj-wall-shift', `${Math.round(plane.clientWidth / 2 - centre - drift)}px`);
  };
  const settle = (event) => {
    const row = event.target.closest('ul');
    if (row && !row.contains(event.relatedTarget)) row.style.removeProperty('--pj-wall-shift');
  };

  // Dealt out in turn, so every row gets the same mix of strong and old work.
  const rows = Array.from({ length: ROWS }, (_, row) => projects.filter((_, index) => index % ROWS === row));

  return (
    <div className="pj-wall-block">
      {/* First stop in the block: past the 37 tiles to the call to action.
          Hidden until focused, like the page's own skip link. The address is
          the fallback; with script, focus itself is moved, in every browser. */}
      <a
        href={`#${skipTo}`}
        className="pj-wall-skip"
        onClick={(event) => {
          const target = document.getElementById(skipTo);
          if (!target) return;
          event.preventDefault();
          target.focus();
        }}>
        {t('v3_projects.wall_skip')}
      </a>
      <div
        ref={wallRef}
        role="group"
        aria-label={t('v3_projects.wall_label')}
        className="pj-wall"
        data-live={live && !paused ? '' : undefined}
        onFocus={reveal}
        onBlur={settle}>
        {/* Left-to-right in both languages: it is a wall of pictures, not a
            sentence, and the drift is measured in one direction. */}
        <div className="pj-wall-plane" dir="ltr">
          {rows.map((row, index) => (
            <ul key={index} className="pj-wall-row">
              {row.map((project) => (
                <li key={project.slug} className="pj-wall-item">
                  <a
                    href={`${isArabic ? '/ar' : ''}${project.caseStudy}`}
                    onClick={() => trackCaseStudy(project, 'wall')}
                    className="pj-wall-tile press">
                    <span className="pj-wall-shot">
                      <img {...tilePicture(project.image)} alt="" />
                    </span>
                    <span className="pj-wall-name" dir={isArabic ? 'rtl' : 'ltr'}>
                      {project.title}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <div className="pj-wall-cta">
        {children}
        {/* An icon only: the page already has two labelled pause pills (the
            hero, the client logos). Named for assistive tech and on hover. */}
        <button
          type="button"
          onClick={() => setPaused((was) => !was)}
          aria-label={paused ? t('v3_projects.wall_play') : t('v3_projects.wall_pause')}
          title={paused ? t('v3_projects.wall_play') : t('v3_projects.wall_pause')}
          className="pj-wall-pause press max-md:hidden inline-flex items-center justify-center size-11 rounded-full border border-transparent text-[rgb(var(--muted-foreground))] hover:text-[rgb(var(--foreground))] hover:border-[rgb(var(--border-subtle))] hover:bg-[rgb(var(--muted))]/40 transition-colors">
          {paused ? <FaPlay aria-hidden="true" className="text-xs" /> : <FaPause aria-hidden="true" className="text-xs" />}
        </button>
      </div>
    </div>
  );
};

export default ArchiveWall;
