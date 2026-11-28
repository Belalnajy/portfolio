/**
 * The block vocabulary: everything drawn from the same rounded modules as the
 * brand mark (src/components/Logo.jsx). Plain data, no React.
 *
 * A pattern is a list of rows, top to bottom, `#` for a module and `.` for an
 * empty cell, read as it is drawn on screen (left to right).
 */

/** Grid pitch in viewBox units: a 16-unit module and a 4-unit gap, as in the logo. */
export const UNIT = 20;
export const MODULE = 16;
export const RADIUS = 4.5;

/** Numerals and the two signs the stats need, on a 3×5 grid (the dot is 1 wide). */
export const GLYPHS = {
  0: ['###', '#.#', '#.#', '#.#', '###'],
  1: ['.#.', '##.', '.#.', '.#.', '###'],
  2: ['###', '..#', '###', '#..', '###'],
  3: ['###', '..#', '###', '..#', '###'],
  4: ['#.#', '#.#', '###', '..#', '..#'],
  5: ['###', '#..', '###', '..#', '###'],
  6: ['###', '#..', '###', '#.#', '###'],
  7: ['###', '..#', '..#', '..#', '..#'],
  8: ['###', '#.#', '###', '#.#', '###'],
  9: ['###', '#.#', '###', '..#', '###'],
  '+': ['...', '.#.', '###', '.#.', '...'],
  '.': ['.', '.', '.', '.', '#'],
};

/** The most modules any numeral needs (the 8), so every numeral can be the same thirteen. */
export const GLYPH_MODULES = 13;

/** [row, col] of every module in a pattern, in reading order. */
export const cellsOf = (pattern) => {
  const cells = [];
  pattern.forEach((row, r) => {
    [...row].forEach((mark, c) => {
      if (mark === '#') cells.push([r, c]);
    });
  });
  return cells;
};
