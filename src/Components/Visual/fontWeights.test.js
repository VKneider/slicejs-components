import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

/**
 * No component may ask for a font-weight above the library's declared ceiling.
 *
 * `Button` and `NotFound` asked for `800`, and 800 sits above the heaviest weight
 * most font stacks carry — so CSS font matching took the nearest face and
 * emboldened it *synthetically*, painting every glyph twice with an offset.
 * Measured on the same string at the same size: 700 = 37.22px wide,
 * 800 = 38.41px, i.e. 1.19px of weight that does not exist. It read as a
 * misregistered edge on the label.
 *
 * The ceiling is read from the `@import` in `sliceStyles.css` (Source Sans 3 at
 * wght@400;500;600;700), which is this repo's own statement of the weights it
 * works with. Worth being precise: this app never loads that stylesheet, so the
 * ceiling is a house-style bound, not the thing that was actually protecting the
 * label — the defect stands for any font, and the fix (700, already the weight
 * Badge, Table and Toast use) is what removed it.
 *
 * The test exists because the lesson is not "use 700" — it is that a stylesheet
 * and a component can disagree about which weights exist, and only a render
 * shows it.
 */

const STYLES = 'src/public/Styles/sliceStyles.css';
const INDEX_HTML = 'src/App/index.html';
const INDEX_JS = 'src/App/index.js';
const ROOTS = ['src/Components/Visual'];

function readShippedWeights() {
   const sources = [
      { file: INDEX_JS, text: readFileSync(INDEX_JS, 'utf8') },
      { file: INDEX_HTML, text: readFileSync(INDEX_HTML, 'utf8') },
      { file: STYLES, text: readFileSync(STYLES, 'utf8') }
   ];
   let fontLine = null;
   let sourceFile = STYLES;
   for (const s of sources) {
      const hit = s.text.split('\n').find((l) => l.includes('fonts.googleapis.com/css'));
      if (hit) {
         fontLine = hit;
         sourceFile = s.file;
         break;
      }
   }
   assert.ok(fontLine, `${INDEX_JS}, ${INDEX_HTML}, or ${STYLES} should carry the Google Fonts URL that ships the font`);

   const families = [...fontLine.matchAll(/family=([^&"']+)/g)].map((m) => m[1].split(':')[0].replace(/\+/g, ' '));
   const weights = [...fontLine.matchAll(/wght@([\d;,]+)/g)]
      .flatMap((m) => m[1].split(';'))
      .map((entry) => Number(entry.includes(',') ? entry.split(',').pop() : entry))
      .filter((n) => Number.isFinite(n) && n >= 100);
   assert.ok(families.length > 0, `font declaration in ${sourceFile} should name a family`);
   assert.ok(weights.length > 0, `font declaration in ${sourceFile} should pin an explicit weight range`);

   const unique = [...new Set(weights)].sort((a, b) => a - b);
   return { family: families.join(', '), weights: unique, max: Math.max(...unique), sourceFile };
}

function walk(dir, out = []) {
   for (const entry of readdirSync(dir)) {
      const full = join(dir, entry);
      if (statSync(full).isDirectory()) walk(full, out);
      else if (entry.endsWith('.css')) out.push(full);
   }
   return out;
}

test('no component requests a font-weight above the one the library ships', () => {
   const shipped = readShippedWeights();
   const offenders = [];

   for (const root of ROOTS) {
      for (const file of walk(root)) {
         readFileSync(file, 'utf8')
            .split('\n')
            .forEach((line, i) => {
               const m = line.match(/font-weight:\s*(\d{3})\s*;/);
               if (!m) return;
               const weight = Number(m[1]);
               if (weight > shipped.max) {
                  offenders.push(`${file}:${i + 1} asks for ${weight}, shipped max is ${shipped.max}`);
               }
            });
      }
   }

   assert.deepEqual(
      offenders,
      [],
      `weights above ${shipped.max} are synthesised, not real.\n` +
         `sliceStyles.css imports ${shipped.family} at wght@${shipped.weights.join(';')}.\n` +
         offenders.join('\n')
   );
});
