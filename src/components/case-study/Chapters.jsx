'use client';
import { useEffect, useRef, useState } from 'react';
import { FaCheck } from 'react-icons/fa';
import Reveal from '../Reveal';
import { GLYPHS, UNIT, MODULE, RADIUS, cellsOf } from '../../lib/block-patterns';

const two = (n) => String(n).padStart(2, '0');

// One rounded module of the block language as a path, relative to its top
// left corner, so a whole numeral is a single <path> rather than a group per
// module.
const INNER = MODULE - 2 * RADIUS;
const ARC = `a${RADIUS} ${RADIUS} 0 0 1`;
const MODULE_PATH = `h${INNER}${ARC} ${RADIUS} ${RADIUS}v${INNER}${ARC} -${RADIUS} ${RADIUS}h-${INNER}${ARC} -${RADIUS} -${RADIUS}v-${INNER}${ARC} ${RADIUS} -${RADIUS}z`;
const GLYPH_PATHS = Object.fromEntries(
  Object.entries(GLYPHS).map(([char, pattern]) => [
    char,
    cellsOf(pattern)
      .map(([r, c]) => `M${c * UNIT + RADIUS} ${r * UNIT}${MODULE_PATH}`)
      .join(''),
  ]),
);
const GLYPH_W = 3 * UNIT - (UNIT - MODULE);
const GLYPH_H = 5 * UNIT - (UNIT - MODULE);
// Between the two figures: a little under one module, as BlockNumber sets it.
const GLYPH_GAP = 0.7 * UNIT;

/**
 * A chapter's numeral in the block language: the same modules and numerals
 * as BlockNumber (src/lib/block-patterns.js), drawn as one path per figure.
 * BlockNumber gives every numeral thirteen animated modules so that one
 * number can turn into another; five chapter numerals that never change
 * would be some 280 elements for nothing, and they are revealed below the
 * fold, where an assembly would not be seen. The leading zero is quiet, the
 * figure copper. Decoration: hidden from assistive technology.
 */
const ChapterNumeral = ({ value, className = '' }) => {
  const [first, second] = two(value);
  return (
    <svg
      className={`block shrink-0 w-auto ${className}`}
      viewBox={`0 0 ${2 * GLYPH_W + GLYPH_GAP + (UNIT - MODULE)} ${GLYPH_H}`}
      aria-hidden="true"
      focusable="false">
      <path d={GLYPH_PATHS[first]} className="fill-[rgb(var(--muted-foreground))]/40" />
      <path d={GLYPH_PATHS[second]} transform={`translate(${GLYPH_W + GLYPH_GAP + (UNIT - MODULE)} 0)`} className="fill-[rgb(var(--accent-vivid))]" />
    </svg>
  );
};

/**
 * The head of a chapter: its numeral in the block language, a hairline that
 * runs to the edge of the column with "02 / 05" at its end, then the title.
 * The numeral and the counter are decoration; the heading carries the
 * meaning.
 */
export const ChapterHeader = ({ index, total, title, id }) => (
  <header>
    <div className="flex items-center gap-4 max-md:gap-3">
      <ChapterNumeral value={index + 1} className="h-[3.25rem] max-lg:h-10 max-md:h-7" />
      <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r rtl:bg-gradient-to-l from-[rgb(var(--border-control))]/60 to-[rgb(var(--border-subtle))]/30" />
      <span aria-hidden="true" dir="ltr" className="text-xs font-semibold tabular-nums tracking-[0.14em] text-[rgb(var(--muted-foreground))]">
        {two(index + 1)} / {two(total)}
      </span>
    </div>
    <h2
      id={id}
      className="mt-5 max-md:mt-4 font-display font-bold tracking-tight text-3xl md:text-4xl lg:text-[2.625rem] leading-[1.12] rtl:leading-[1.45] max-md:text-[1.625rem] max-md:leading-[1.2] max-md:rtl:leading-[1.5]">
      {title}
    </h2>
  </header>
);

/* The four ways a chapter lists its points. Each is a real list; the marks
   are decoration. */

/** Numbered cards, two across: what stood in the way. */
const PointCards = ({ points }) => (
  <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
    {points.map((point, i) => (
      <li
        key={i}
        className="relative glass-card rounded-2xl p-5 md:p-6 max-md:rounded-[var(--radius-card)] max-md:p-4 max-md:flex max-md:items-baseline max-md:gap-3">
        <span aria-hidden="true" dir="ltr" className="block text-xs font-bold tabular-nums tracking-[0.16em] text-[rgb(var(--accent))] md:mb-3 max-md:shrink-0 rtl:text-end">
          {two(i + 1)}
        </span>
        <span className="block text-[0.9375rem] md:text-base font-medium leading-snug rtl:leading-relaxed text-[rgb(var(--foreground))]/90">
          {point}
        </span>
      </li>
    ))}
  </ul>
);

/** A stepped rail: a line of copper modules, one per point. */
const PointSteps = ({ points }) => (
  <ul className="cs-steps mt-7 space-y-5 max-md:space-y-4">
    {points.map((point, i) => (
      <li key={i} className="flex items-start gap-5 max-md:gap-4">
        <span aria-hidden="true" className="cs-step-node" />
        <span className="text-base md:text-lg font-medium leading-snug rtl:leading-relaxed text-[rgb(var(--foreground))]/90">
          {point}
        </span>
      </li>
    ))}
  </ul>
);

/** Compact tiles with a check, two across: what shipped. */
const PointTiles = ({ points }) => (
  <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 max-md:gap-0 border-b border-[rgb(var(--border-subtle))]">
    {points.map((point, i) => (
      <li
        key={i}
        className="flex items-start gap-3.5 py-4 border-t border-[rgb(var(--border-subtle))] text-[0.9375rem] leading-snug rtl:leading-relaxed text-[rgb(var(--foreground))]/85">
        <span aria-hidden="true" className="mt-0.5 inline-flex shrink-0 items-center justify-center size-5 rounded-md bg-[rgb(var(--accent))]/12 text-[rgb(var(--accent))]">
          <FaCheck className="text-[9px]" />
        </span>
        <span>{point}</span>
      </li>
    ))}
  </ul>
);

/** One raised panel: where it ended up. */
const PointResult = ({ points }) => (
  <div className="mt-7 relative overflow-hidden rounded-2xl max-md:rounded-[var(--radius-card)] border border-[rgb(var(--accent))]/35 bg-[rgb(var(--surface))] shadow-[var(--elev-2)]">
    <span aria-hidden="true" className="absolute inset-0 pointer-events-none bg-[radial-gradient(80%_120%_at_0%_0%,rgb(var(--accent-vivid)/0.13),transparent_60%)] rtl:bg-[radial-gradient(80%_120%_at_100%_0%,rgb(var(--accent-vivid)/0.13),transparent_60%)]" />
    <ul className="relative grid grid-cols-1 sm:grid-cols-2 gap-x-8 px-6 md:px-8 py-3 md:py-4 max-md:px-5">
      {points.map((point, i) => (
        <li key={i} className="flex items-start gap-3.5 py-3 text-[0.9375rem] md:text-base font-medium leading-snug rtl:leading-relaxed text-[rgb(var(--foreground))]">
          <span aria-hidden="true" className="mt-0.5 inline-flex shrink-0 items-center justify-center size-5 rounded-full bg-[rgb(var(--success))]/15 text-[rgb(var(--success))]">
            <FaCheck className="text-[9px]" />
          </span>
          <span>{point}</span>
        </li>
      ))}
    </ul>
  </div>
);

const LISTS = { cards: PointCards, steps: PointSteps, tiles: PointTiles, result: PointResult };

/**
 * One chapter of the story: header, the body as a lead paragraph, and the
 * points in the chapter's own list design. `id` is the anchor the rail and
 * a shared link land on; scroll-mt adds air under the sticky header, which
 * the page's scroll-padding already clears. The chapter is revealed as one
 * block as it nears the viewport (Reveal: visible without JavaScript, still
 * under reduced motion).
 */
export const Chapter = ({ id, index, total, title, body, points, variant = 'cards' }) => {
  const List = LISTS[variant] ?? PointCards;
  return (
    <Reveal as="article" y={24} id={id} aria-labelledby={`${id}-title`} className="text-start scroll-mt-10 max-md:scroll-mt-6">
      <ChapterHeader index={index} total={total} title={title} id={`${id}-title`} />
      {body && (
        <p className="mt-5 max-md:mt-4 max-w-[46rem] text-lg lg:text-[1.1875rem] leading-relaxed rtl:leading-[1.9] text-[rgb(var(--muted-foreground))] max-md:text-base max-md:leading-[1.7] max-md:rtl:leading-[1.85]">
          {body}
        </p>
      )}
      {points.length > 0 && <List points={points} />}
    </Reveal>
  );
};

/**
 * The rail beside the story, from 1024px: every chapter as a real link, the
 * one being read marked `aria-current`, and a hairline whose copper fill
 * follows the scroll. It is sticky in its own column, so it never covers the
 * text. The scroll is only read while the story is on screen, at most once
 * per frame, and only writes a custom property and the active index.
 *
 * `items`: [{ id, label }] in page order. `storyRef`: the element whose time
 * on screen switches the listener on.
 */
export const ChapterRail = ({ items, storyRef, label }) => {
  const navRef = useRef(null);
  const [active, setActive] = useState(0);
  const ids = items.map((item) => item.id).join(' ');

  useEffect(() => {
    const nav = navRef.current;
    const story = storyRef.current;
    if (!nav || !story || typeof IntersectionObserver === 'undefined') return undefined;
    const wide = window.matchMedia('(min-width: 1024px)');
    const targets = ids.split(' ').map((id) => document.getElementById(id));
    let frame = 0;
    let listening = false;

    const measure = () => {
      frame = 0;
      // The reading line: two fifths of the way down the screen.
      const line = window.innerHeight * 0.4;
      const tops = targets.map((el) => (el ? el.getBoundingClientRect().top : Infinity));
      let index = 0;
      tops.forEach((top, i) => {
        if (top <= line) index = i;
      });
      const start = tops[index];
      const end = index + 1 < tops.length ? tops[index + 1] : (targets[index]?.getBoundingClientRect().bottom ?? start + 1);
      const within = Math.max(0, Math.min(1, (line - start) / Math.max(1, end - start)));
      nav.style.setProperty('--cs-progress', ((index + within) / targets.length).toFixed(4));
      setActive(index);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    const listen = (on) => {
      if (on === listening) return;
      listening = on;
      if (on) {
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll, { passive: true });
        onScroll();
      } else {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
      }
    };

    let onScreen = false;
    const sync = () => listen(onScreen && wide.matches);
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      sync();
    });
    observer.observe(story);
    wide.addEventListener('change', sync);
    return () => {
      observer.disconnect();
      wide.removeEventListener('change', sync);
      listen(false);
      cancelAnimationFrame(frame);
    };
  }, [ids, storyRef]);

  return (
    <nav ref={navRef} aria-label={label} className="cs-rail sticky top-28 text-start">
      <p className="mb-4 ps-5 text-[11px] font-bold uppercase tracking-[0.2em] rtl:tracking-normal rtl:text-xs text-[rgb(var(--muted-foreground))]">
        {label}
      </p>
      <div className="relative">
        <span aria-hidden="true" className="cs-rail-track">
          <span className="cs-rail-fill" />
        </span>
        <ol>
        {items.map((item, i) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={i === active ? 'location' : undefined}
              className="flex items-center gap-3 min-h-11 ps-5 pe-2 rounded-lg text-sm font-semibold leading-tight">
              <span dir="ltr" className="cs-rail-n shrink-0 text-xs tabular-nums tracking-[0.08em]">
                {two(i + 1)}
              </span>
              <span>{item.label}</span>
            </a>
          </li>
        ))}
        </ol>
      </div>
    </nav>
  );
};
