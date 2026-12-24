import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
   ALL_CANONICAL_THEME_TOKENS,
   RESPONSIVE_MEDIA_BLOCKS,
   extractDeclaredCustomProps,
   stripCssComments,
} from '../../../../scripts/token-contract.mjs';
import { generateThemeCss, detectThemeMode } from './exportCss.js';
import { DESIGN_SYSTEM_PRESETS, STYLE_PRESETS } from './presets.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PRESETS_DIR = path.resolve(__dirname, '../../../public/Themes/presets');

function assertSelfContainedThemeCss(css, label) {
   const declared = extractDeclaredCustomProps(css);
   const clean = stripCssComments(css);

   const missing = ALL_CANONICAL_THEME_TOKENS.filter((token) => !declared.has(token));
   assert.deepEqual(
      missing,
      [],
      `Exported CSS for "${label}" is missing canonical tokens:\n  ${missing.join('\n  ')}`
   );

   for (const media of RESPONSIVE_MEDIA_BLOCKS) {
      assert.ok(
         clean.includes(`@media ${media}`),
         `Exported CSS for "${label}" must include @media ${media}`
      );
   }

   assert.ok(clean.includes('[data-slice-density]'), `Exported CSS for "${label}" must include [data-slice-density]`);
   assert.ok(clean.includes('[data-slice-density="compact"]'), `Exported CSS for "${label}" must include compact density`);
   assert.ok(clean.includes('[data-slice-density="comfortable"]'), `Exported CSS for "${label}" must include comfortable density`);
}

test('generateThemeCss produces a 100% contract-compliant self-contained theme from minimal light or dark colors', () => {
   const lightCss = generateThemeCss('MinimalLight', {
      '--primary-color': '#2563eb',
      '--primary-background-color': '#ffffff',
      '--font-primary-color': '#0f172a',
   });
   assertSelfContainedThemeCss(lightCss, 'MinimalLight');
   assert.ok(!lightCss.includes('radial-gradient('), 'Opaque theme should not emit glass aurora backdrop');
   assert.equal(detectThemeMode({ '--primary-background-color': '#ffffff' }), 'light');

   const darkCss = generateThemeCss('MinimalDark', {
      '--primary-color': '#a78bfa',
      '--primary-background-color': '#0b1120',
      '--font-primary-color': '#f8fafc',
   });
   assertSelfContainedThemeCss(darkCss, 'MinimalDark');
   assert.ok(darkCss.includes('88%, #fff'), 'Dark export should derive lightened readable status tones');
   assert.equal(detectThemeMode({ '--primary-background-color': '#0b1120' }), 'dark');
});

test('generateThemeCss emits contract-compliant CSS for every Design System preset (including Light & Dark pairs)', () => {
   const presetIds = new Set(DESIGN_SYSTEM_PRESETS.map((p) => p.id));

   for (const preset of DESIGN_SYSTEM_PRESETS) {
      assert.ok(STYLE_PRESETS[preset.stylePreset], `Preset "${preset.id}" references unknown stylePreset "${preset.stylePreset}"`);
      if (preset.pairWith) {
         assert.ok(presetIds.has(preset.pairWith), `Preset "${preset.id}" references unknown pairWith "${preset.pairWith}"`);
      }

      const merged = {
         '--primary-color': preset.colors.primaryColor,
         '--primary-background-color': preset.colors.primaryBg,
         '--primary-color-contrast': preset.colors.primaryContrast,
         '--primary-color-shade': preset.colors.primaryShade,
         '--secondary-color': preset.colors.secondaryColor,
         '--secondary-background-color': preset.colors.secondaryBg,
         '--secondary-color-contrast': preset.colors.secondaryContrast,
         '--success-color': preset.colors.successColor,
         '--warning-color': preset.colors.warningColor,
         '--danger-color': preset.colors.dangerColor,
         '--font-primary-color': preset.colors.fontPrimary,
         '--font-secondary-color': preset.colors.fontSecondary,
         '--tertiary-background-color': preset.colors.tertiaryBg,
         '--medium-color': preset.colors.mediumColor,
         '--disabled-color': preset.colors.disabledColor,
         ...(STYLE_PRESETS[preset.stylePreset] || {}),
         ...(preset.extraVars || {}),
      };
      const css = generateThemeCss(preset.themeName, merged);
      assertSelfContainedThemeCss(css, preset.id);

      if (preset.id.startsWith('glassmorphism')) {
         assert.ok(css.includes('blur(18px) saturate(180%)'), `${preset.id} export must include surface blur`);
         assert.ok(css.includes('radial-gradient('), `${preset.id} export must include aurora backdrop`);
      }
   }
});

test('every Design System preset has a standalone contract-compliant stylesheet in src/public/Themes/presets/', () => {
   for (const preset of DESIGN_SYSTEM_PRESETS) {
      const filePath = path.join(PRESETS_DIR, `${preset.id}.css`);
      assert.ok(fs.existsSync(filePath), `Missing standalone preset stylesheet: ${filePath}`);
      const css = fs.readFileSync(filePath, 'utf8');
      assertSelfContainedThemeCss(css, `presets/${preset.id}.css`);
   }
});
