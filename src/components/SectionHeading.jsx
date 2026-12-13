'use client';
import Reveal from './Reveal';
import BlockNumber from './BlockNumber';
import { useSectionNumber } from './SectionMarker';

/**
 * The one heading style every section uses: an optional eyebrow, the title in
 * the display face and a muted subtitle, aligned to the start side like the
 * hero. Sections used to set their own (centred 5xl, black 6xl, start-aligned
 * display), so the page read as several sites stitched together.
 *
 * - `as`: the heading element. h2 under the hero; h1 where the section is
 *   the page's own heading (/work, /services). On phones an h2 takes the h2
 *   token (28px) and an h1 the page-h1 token (32px); from md the sizes are
 *   as they always were.
 * - `eyebrow`: a short copper label above the title (.sec-eyebrow), after
 *   the section's number where there is one.
 * - `rise`: for a heading in the first viewport (see Reveal): it moves
 *   without fading, so the largest text is painted before JavaScript runs.
 * - `className`: width and alignment of the block, e.g. `max-w-6xl mx-auto`
 *   to line up with a centred grid below it.
 */
const SectionHeading = ({ as: Tag = 'h2', eyebrow, title, subtitle, rise = false, className = '', children }) => {
  // On the home page each section knows its place (see SectionMarker): the
  // number is drawn in the brand mark's blocks before the eyebrow and
  // assembles when the heading is revealed. Decorative: the order of the
  // headings already says it.
  const number = useSectionNumber();
  // The entrance (`.sec-head` in globals.css): the number assembles, a copper
  // rule draws out from it, the title rises from behind a mask and the
  // subtitle follows. It plays when the heading comes on screen (`near`), all
  // of it in CSS hanging off the Reveal's `data-visible`; the Reveal itself
  // only switches it on (no fade or travel of its own). A `rise` heading is
  // the page's first paint, so it keeps the plain rise and nothing is masked.
  return (
    <Reveal
      y={rise ? 20 : 0}
      duration={rise ? 0.5 : 0.01}
      rise={rise}
      near={!rise}
      className={`sec-head mb-7 md:mb-14 text-start ${className}`}>
      {(number || eyebrow) && (
        <div className="sec-kicker flex items-center gap-3 mb-2.5 md:mb-4">
          {number && (
            <BlockNumber value={number} height={14} className="md:h-[18px] md:w-auto" assemble={rise ? 'mount' : 'visible'} />
          )}
          {number && eyebrow && <span aria-hidden="true" className="sec-rule" />}
          {eyebrow && <p className="sec-eyebrow">{eyebrow}</p>}
        </div>
      )}
      <div className="sec-mask mb-3 md:mb-4">
        <Tag
          className={`sec-title font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight text-[rgb(var(--foreground))] ${
            Tag === 'h1' ? 'type-h1' : 'type-h2'
          }`}>
          {title}
        </Tag>
      </div>
      {subtitle && (
        <p className="sec-sub type-body text-[rgb(var(--muted-foreground))] text-base sm:text-lg leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      )}
      {children && <div className="sec-extra">{children}</div>}
    </Reveal>
  );
};

export default SectionHeading;
