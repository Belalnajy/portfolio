'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useTranslation } from 'react-i18next';
import { FaPause, FaPlay } from 'react-icons/fa';
import { coverMeta } from '../../lib/cover-meta';
import { trackCaseStudy } from './shared';

// A tile is about 264px wide from 768 up and 44% of the viewport on phones.
const TILE_SIZES = '(min-width: 768px) 264px, 44vw';
const ROWS = 3;

/**
 * The breadth of the archive, after the featured scenes on the home page:
 * every other project's real cover as a tile on one plane that lies back in
 * perspective. From 768px the plane is three rows that drift slowly in
 * opposite directions, there and back (no cloned tiles: each project is on
 * the wall once). The drift only runs while the wall is on screen and the
 * tab is visible, it stops under the pointer and while a tile has keyboard
 * focus, and the button beside the call to action stops it for good. With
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
 * Covers are lazy and small (TILE_SIZES); none is preloaded.
 *
 * Props: `projects` (the entries to show), `isArabic`, `children` (the call
 * to action under the wall; the pause control sits beside it).
 */
const ArchiveWall = ({ projects, isArabic, children }) => {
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
    row.style.setProperty('--wall-shift', `${Math.round(plane.clientWidth / 2 - centre - drift)}px`);
  };
  const settle = (event) => {
    const row = event.target.closest('ul');
    if (row && !row.contains(event.relatedTarget)) row.style.removeProperty('--wall-shift');
  };

  // Dealt out in turn, so every row gets the same mix of strong and old work.
  const rows = Array.from({ length: ROWS }, (_, row) => projects.filter((_, index) => index % ROWS === row));

  return (
    <div className="wall-block">
      <div
        ref={wallRef}
        role="group"
        aria-label={t('v3_projects.wall_label')}
        className="wall"
        data-live={live && !paused ? '' : undefined}
        onFocus={reveal}
        onBlur={settle}>
        {/* Left-to-right in both languages: it is a wall of pictures, not a
            sentence, and the drift is measured in one direction. */}
        <div className="wall-plane" dir="ltr">
          {rows.map((row, index) => (
            <ul key={index} className="wall-row">
              {row.map((project) => (
                <li key={project.slug} className="wall-item">
                  <a
                    href={`${isArabic ? '/ar' : ''}${project.caseStudy}`}
                    onClick={() => trackCaseStudy(project, 'wall')}
                    className="wall-tile press">
                    <span className="wall-shot">
                      <Image
                        src={project.image}
                        alt=""
                        width={coverMeta(project.image).w}
                        height={coverMeta(project.image).h}
                        sizes={TILE_SIZES}
                        loading="lazy"
                      />
                    </span>
                    <span className="wall-name" dir={isArabic ? 'rtl' : 'ltr'}>
                      {project.title}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <div className="wall-cta">
        {children}
        <button
          type="button"
          onClick={() => setPaused((was) => !was)}
          className="wall-pause press max-md:hidden inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full text-sm font-semibold text-[rgb(var(--muted-foreground))] hover:text-[rgb(var(--foreground))] transition-colors">
          {paused ? <FaPlay aria-hidden="true" className="text-[10px]" /> : <FaPause aria-hidden="true" className="text-[10px]" />}
          {paused ? t('v3_projects.wall_play') : t('v3_projects.wall_pause')}
        </button>
      </div>
    </div>
  );
};

export default ArchiveWall;
