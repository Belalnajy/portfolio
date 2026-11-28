import { KUFIC_NAME, UNIT, MODULE, RADIUS, cellsOf } from '../lib/block-patterns';

const { first, last, gap } = KUFIC_NAME;
const LAST_COLS = last[0].length;
const COLS = LAST_COLS + gap + first[0].length;
const ROWS = first.length;

// One list for the whole name, in the order it is written: the first name
// (on the right) before the family name, each from its right edge inwards,
// so the assembly on mount runs the way Arabic is read.
const byReadingOrder = ([ra, ca], [rb, cb]) => cb - ca || ra - rb;
const MODULES = [
  ...cellsOf(first)
    .map(([r, c]) => [r, c + LAST_COLS + gap])
    .sort(byReadingOrder)
    .map((cell) => ({ cell, word: 'first' })),
  ...cellsOf(last)
    .sort(byReadingOrder)
    .map((cell) => ({ cell, word: 'last' })),
];

/**
 * The name in square Kufic, built from the brand mark's modules (the matrix
 * and the reading of each letter are in src/lib/block-patterns.js). A seal,
 * not text: the readable name is always next to it, so it is hidden from
 * assistive technology. Styling and the one-time assembly are CSS (`.kufic`
 * in globals.css) and respect prefers-reduced-motion.
 *
 * `height` is in pixels; the width follows the matrix.
 */
const KuficName = ({ height = 32, className = '' }) => (
  <svg
    className={`kufic ${className}`}
    height={height}
    width={(height * COLS) / ROWS}
    viewBox={`0 0 ${COLS * UNIT - (UNIT - MODULE)} ${ROWS * UNIT - (UNIT - MODULE)}`}
    aria-hidden="true"
    focusable="false">
    {MODULES.map(({ cell: [r, c], word }, i) => (
      <rect
        key={`${r}-${c}`}
        className={`blk-cell kufic-${word}`}
        style={{ '--i': i }}
        x={c * UNIT}
        y={r * UNIT}
        width={MODULE}
        height={MODULE}
        rx={RADIUS}
      />
    ))}
  </svg>
);

export default KuficName;
