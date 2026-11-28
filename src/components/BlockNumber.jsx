import { GLYPHS, GLYPH_MODULES, UNIT, MODULE, RADIUS, cellsOf } from '../lib/block-patterns';

const GLYPH_CELLS = Object.fromEntries(Object.entries(GLYPHS).map(([char, pattern]) => [char, cellsOf(pattern)]));
const ROWS = 5;
const widthOf = (char) => GLYPHS[char][0].length;
// Space between characters, in columns: a little under one module, so a
// figure reads as one number instead of separate digits.
const LETTER_GAP = 0.7;

/**
 * A number drawn with the brand mark's modules: "31+", "5.0", "04".
 *
 * Every numeral is the same thirteen modules. A numeral that needs fewer
 * parks the spare ones, invisible, on its last cell, so when `value` changes
 * the modules slide from one numeral into the next instead of being swapped
 * (the same idea as the B that becomes an N). Signs (+ and .) are copper.
 *
 * Decorative by contract: it is hidden from assistive technology, so the
 * caller keeps the real number in the page as text (visually hidden or not).
 *
 * - `value`: digits, `+` and `.` only; anything else is skipped.
 * - `height`: pixels. The width follows the characters.
 * - `assemble`: 'mount' pops the modules in once on first paint; 'visible'
 *   waits until a parent carries `data-visible` (a Reveal) or
 *   `data-assembled`. Omit it for no entrance.
 */
const BlockNumber = ({ value, height = 24, assemble, className = '' }) => {
  const chars = [...String(value)].filter((char) => char in GLYPHS);
  let column = 0;
  let order = 0;
  const glyphs = chars.map((char, index) => {
    const cells = GLYPH_CELLS[char];
    const sign = char === '+' || char === '.';
    const start = column;
    column += widthOf(char) + LETTER_GAP;
    // Signs draw only their own modules; numerals always draw thirteen.
    const count = sign ? cells.length : GLYPH_MODULES;
    return (
      <g key={index} transform={`translate(${start * UNIT} 0)`}>
        {Array.from({ length: count }, (_, i) => {
          const [r, c] = cells[Math.min(i, cells.length - 1)];
          const spare = i >= cells.length;
          return (
            <g
              key={i}
              className="blk-slot"
              data-spare={spare ? '' : undefined}
              style={{ transform: `translate(${c * UNIT}px, ${r * UNIT}px)`, '--i': order++ }}>
              <rect className={`blk-cell ${sign ? 'blk-sign' : 'blk-ink'}`} width={MODULE} height={MODULE} rx={RADIUS} />
            </g>
          );
        })}
      </g>
    );
  });
  const columns = Math.max(column - LETTER_GAP, 1);

  return (
    <svg
      className={`blk-number ${className}`}
      data-assemble={assemble}
      height={height}
      width={(height * (columns * UNIT - (UNIT - MODULE))) / (ROWS * UNIT - (UNIT - MODULE))}
      viewBox={`0 0 ${columns * UNIT - (UNIT - MODULE)} ${ROWS * UNIT - (UNIT - MODULE)}`}
      aria-hidden="true"
      focusable="false">
      {glyphs}
    </svg>
  );
};

export default BlockNumber;
