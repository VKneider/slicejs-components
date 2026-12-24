// Generates standalone drop-in CSS theme sheets under `src/public/Themes/presets/<id>.css`
// for every preset defined in ThemeCreator/presets.js that does not already have a
// handcrafted stylesheet (or all of them when passed `--all`).

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { hexToRgb, readableOn } from '../src/Components/shared/color/hex.js';
import { DESIGN_SYSTEM_PRESETS, STYLE_PRESETS } from '../src/Components/AppComponents/ThemeCreator/presets.js';
import { generateThemeCss } from '../src/Components/AppComponents/ThemeCreator/exportCss.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const presetsDir = path.resolve(__dirname, '../src/public/Themes/presets');
const overwriteAll = process.argv.includes('--all');

fs.mkdirSync(presetsDir, { recursive: true });

let written = 0;
let skipped = 0;

for (const preset of DESIGN_SYSTEM_PRESETS) {
   const outPath = path.join(presetsDir, `${preset.id}.css`);
   if (!overwriteAll && fs.existsSync(outPath)) {
      skipped++;
      continue;
   }

   const raw = {
      '--primary-color': preset.colors.primaryColor,
      '--primary-color-rgb': hexToRgb(preset.colors.primaryColor) || '0, 0, 0',
      '--primary-background-color': preset.colors.primaryBg,
      '--primary-color-contrast': preset.colors.primaryContrast,
      '--primary-color-shade': preset.colors.primaryShade,
      '--secondary-color': preset.colors.secondaryColor,
      '--secondary-color-rgb': hexToRgb(preset.colors.secondaryColor) || '0, 0, 0',
      '--secondary-background-color': preset.colors.secondaryBg,
      '--secondary-color-contrast': preset.colors.secondaryContrast,
      '--tertiary-background-color': preset.colors.tertiaryBg,
      '--success-color': preset.colors.successColor,
      '--success-contrast': readableOn(preset.colors.successColor),
      '--warning-color': preset.colors.warningColor,
      '--warning-contrast': readableOn(preset.colors.warningColor),
      '--danger-color': preset.colors.dangerColor,
      '--danger-contrast': readableOn(preset.colors.dangerColor),
      '--font-primary-color': preset.colors.fontPrimary,
      '--font-secondary-color': preset.colors.fontSecondary,
      '--medium-color': preset.colors.mediumColor,
      '--medium-contrast': readableOn(preset.colors.mediumColor),
      '--disabled-color': preset.colors.disabledColor,
      ...(STYLE_PRESETS[preset.stylePreset] || {}),
      ...(preset.extraVars || {}),
   };

   const body = generateThemeCss(preset.themeName, raw);
   const header = [
      '/* ============================================================================',
      `   Slice.js Reskin Preset: ${preset.label} (${preset.mode || 'light'} mode)`,
      `   Category: ${preset.category || 'signature'} | Structural style: ${preset.stylePreset}`,
      `   ${preset.tagline}`,
      '   100% pure CSS tokens — drop into Themes/ and reference in sliceConfig.json.',
      '   ============================================================================ */',
      '',
   ].join('\n');

   const withoutDefaultBanner = body.replace(/^\/\*[\s\S]*?\*\/\n\/\*[\s\S]*?\*\/\n\n/, '');
   fs.writeFileSync(outPath, `${header}${withoutDefaultBanner}`, 'utf8');
   written++;
}

console.log(`Preset stylesheets synced: ${written} written, ${skipped} preserved (${DESIGN_SYSTEM_PRESETS.length} total).`);
