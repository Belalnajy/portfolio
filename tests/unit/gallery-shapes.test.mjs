// The showcase (src/components/projects) draws gallery captures without
// loading gallery-meta.js, on the promise that every wide capture is
// 1440x900 and every phone capture 780x1688. A capture of another size would
// be drawn in the wrong box, so it fails here first.
import test from 'node:test';
import assert from 'node:assert/strict';
import { GALLERY_META } from '../../src/lib/gallery-meta.js';

const WIDE = { w: 1440, h: 900 };
const PHONE = { w: 780, h: 1688 };

test('every gallery capture has one of the two shapes the showcase assumes', () => {
  const odd = Object.entries(GALLERY_META)
    .filter(([src, { w, h }]) => {
      const want = src.endsWith('-m.webp') ? PHONE : WIDE;
      return w !== want.w || h !== want.h;
    })
    .map(([src, { w, h }]) => `${src}: ${w}x${h}`);
  assert.deepEqual(odd, []);
});
