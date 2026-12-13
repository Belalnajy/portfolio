// The icon modules in src/icons are generated from the source's own imports
// (scripts/icons.mjs). An icon imported but not generated would fail the
// build; this says so sooner, and names the fix.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { importedNames, generatedNames, OUT_DIR, STATIC_PACKS, MASK_PACKS } from '../../scripts/icons.mjs';

for (const pack of [...STATIC_PACKS, ...MASK_PACKS]) {
  test(`every icon imported from react-icons/${pack} is in the generated module`, () => {
    assert.deepEqual(generatedNames(pack), importedNames(pack), 'run "npm run icons" and commit src/icons');
  });
}

for (const pack of STATIC_PACKS) {
  test(`the real react-icons/${pack} icons are all in the on-demand chunk`, () => {
    const chunk = readFileSync(join(OUT_DIR, `${pack}-pack.js`), 'utf8');
    for (const name of generatedNames(pack)) assert.match(chunk, new RegExp(`^  ${name},$`, 'm'), `${name} is not in ${pack}-pack.js`);
  });
}

for (const pack of MASK_PACKS) {
  test(`every react-icons/${pack} mark has its drawing`, () => {
    for (const name of generatedNames(pack)) assert.ok(existsSync(join(OUT_DIR, pack, `${name}.svg`)), `${pack}/${name}.svg is missing`);
  });
}
