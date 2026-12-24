import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import {
  ALL_ALLOWED_GLOBAL_TOKENS,
  ALL_CANONICAL_THEME_TOKENS,
  ALL_TIER1_STRUCTURAL_TOKENS,
  ALL_TIER2_FAMILY_TOKENS,
  EXEMPT_VISUAL_COMPONENTS,
  MIGRATED_COMPONENTS,
  RESPONSIVE_MEDIA_BLOCKS,
  TIER2_FAMILY_PASSTHROUGH_TOKENS,
  extractDeclaredCustomProps,
  extractVarUsages,
  stripCssComments,
} from '../../../scripts/token-contract.mjs';

const COMPONENT_THEMES = [
  'src/public/Themes/LIGHT.css',
  'src/public/Themes/DARK.css',
];

const FRAMEWORK_STARTER_THEMES = [
  '../slice.js/src/public/Themes/Light.css',
  '../slice.js/src/public/Themes/Dark.css',
  '../slice.js/src/public/Themes/Slice.css',
];

const STRUCTURAL_AND_FAMILY_SET = new Set([
  ...ALL_TIER1_STRUCTURAL_TOKENS,
  ...ALL_TIER2_FAMILY_TOKENS,
]);

function assertThemeComplies(filePath, { allowTier2Overrides = false } = {}) {
  const css = readFileSync(filePath, 'utf8');
  const clean = stripCssComments(css);
  const declared = extractDeclaredCustomProps(css);

  const missing = ALL_CANONICAL_THEME_TOKENS.filter((token) => !declared.has(token));
  assert.deepEqual(
    missing,
    [],
    `${filePath} is missing canonical theme tokens:\n  ${missing.join('\n  ')}`
  );

  for (const media of RESPONSIVE_MEDIA_BLOCKS) {
    assert.ok(
      clean.includes(`@media ${media}`),
      `${filePath} must include responsive/a11y block: @media ${media}`
    );
  }

  // Catch double-dash typos inside token names (e.g. `--medium--contrast`).
  const malformed = [...declared].filter((token) => token.slice(2).includes('--'));
  assert.deepEqual(
    malformed,
    [],
    `${filePath} declares malformed custom property names with internal "--": ${malformed.join(', ')}`
  );

  // Guard subtree Tier 1 cascading on canonical base themes; reskin presets are
  // allowed to set Tier 2 family hooks intentionally (e.g. pill action radius).
  if (!allowTier2Overrides) {
    const prebaked = TIER2_FAMILY_PASSTHROUGH_TOKENS.filter((token) => declared.has(token));
    assert.deepEqual(
      prebaked,
      [],
      `${filePath} must leave pass-through Tier 2 hooks unset on :root so Tier 1 overrides cascade into subtrees:\n  ${prebaked.join('\n  ')}`
    );
  }
}

test('official component themes (LIGHT.css and DARK.css) implement the full canonical token contract', () => {
  for (const themePath of COMPONENT_THEMES) {
    assertThemeComplies(themePath);
  }

  const lightDeclared = extractDeclaredCustomProps(readFileSync(COMPONENT_THEMES[0], 'utf8'));
  const darkDeclared = extractDeclaredCustomProps(readFileSync(COMPONENT_THEMES[1], 'utf8'));

  const onlyInLight = [...lightDeclared].filter((t) => !darkDeclared.has(t));
  const onlyInDark = [...darkDeclared].filter((t) => !lightDeclared.has(t));

  assert.deepEqual(onlyInLight, [], `Tokens declared in LIGHT.css but missing in DARK.css: ${onlyInLight.join(', ')}`);
  assert.deepEqual(onlyInDark, [], `Tokens declared in DARK.css but missing in LIGHT.css: ${onlyInDark.join(', ')}`);
});

test('sibling slice.js starter themes stay synchronized with the canonical token contract', () => {
  for (const relPath of FRAMEWORK_STARTER_THEMES) {
    const absPath = resolve(relPath);
    if (!existsSync(absPath)) continue;
    assertThemeComplies(absPath);
  }
});

test('all reskin preset themes under src/public/Themes/presets/ comply with the canonical token contract', () => {
  const presetsDir = 'src/public/Themes/presets';
  assert.ok(existsSync(presetsDir), `Expected presets directory: ${presetsDir}`);
  const files = readdirSync(presetsDir)
    .filter((name) => name.endsWith('.css'))
    .sort();
  assert.ok(files.length >= 6, `Expected at least 6 reskin preset stylesheets, found ${files.length}`);

  for (const file of files) {
    assertThemeComplies(`${presetsDir}/${file}`, { allowTier2Overrides: true });
  }
});

test('migrated visual components only reference documented global --slice-* tokens and always provide literal fallbacks', () => {
  const unknownGlobalOffenders = [];
  const missingFallbackOffenders = [];

  for (const componentName of MIGRATED_COMPONENTS) {
    const cssPath = `src/Components/Visual/${componentName}/${componentName}.css`;
    assert.ok(existsSync(cssPath), `Migrated component stylesheet missing: ${cssPath}`);

    const css = readFileSync(cssPath, 'utf8');
    const localDeclared = extractDeclaredCustomProps(css);
    const usages = extractVarUsages(css);

    for (const { name, hasFallback } of usages) {
      if (localDeclared.has(name)) continue;

      if (name.startsWith('--slice-') && !ALL_ALLOWED_GLOBAL_TOKENS.has(name)) {
        unknownGlobalOffenders.push(`${cssPath}: undocumented global token ${name}`);
      }

      if (STRUCTURAL_AND_FAMILY_SET.has(name) && !hasFallback) {
        missingFallbackOffenders.push(`${cssPath}: ${name} must include a fallback for standalone slice get safety`);
      }
    }
  }

  assert.deepEqual(
    unknownGlobalOffenders,
    [],
    `Undocumented global --slice-* tokens found:\n  ${unknownGlobalOffenders.join('\n  ')}`
  );
  assert.deepEqual(
    missingFallbackOffenders,
    [],
    `Tier 1/Tier 2 structural tokens used without standalone fallback:\n  ${missingFallbackOffenders.join('\n  ')}`
  );
});

test('migrated visual component JS files only write declared --slice-* vars and avoid hardcoded visual inline styles', () => {
  const unknownJsVarOffenders = [];
  const inlineVisualStyleOffenders = [];

  for (const componentName of MIGRATED_COMPONENTS) {
    const cssPath = `src/Components/Visual/${componentName}/${componentName}.css`;
    const jsPath = `src/Components/Visual/${componentName}/${componentName}.js`;
    if (!existsSync(jsPath)) continue;

    const css = existsSync(cssPath) ? readFileSync(cssPath, 'utf8') : '';
    const localDeclared = extractDeclaredCustomProps(css);
    const js = readFileSync(jsPath, 'utf8');

    for (const match of js.matchAll(/setProperty\(\s*['"](--slice-[a-zA-Z0-9_-]+)['"]/g)) {
      const name = match[1];
      if (!localDeclared.has(name) && !ALL_ALLOWED_GLOBAL_TOKENS.has(name)) {
        unknownJsVarOffenders.push(`${jsPath}: writes undeclared custom property ${name}`);
      }
    }

    js.split('\n').forEach((line, idx) => {
      const m = line.match(/\.style\.(boxShadow|borderRadius|fontFamily)\s*=\s*['"]([^'"]+)['"]/);
      if (m && m[2] !== 'none') {
        inlineVisualStyleOffenders.push(`${jsPath}:${idx + 1}: hardcoded inline ${m[1]} = "${m[2]}"`);
      }
    });
  }

  assert.deepEqual(
    unknownJsVarOffenders,
    [],
    `Undeclared --slice-* properties written from JS:\n  ${unknownJsVarOffenders.join('\n  ')}`
  );
  assert.deepEqual(
    inlineVisualStyleOffenders,
    [],
    `Hardcoded inline visual styles found in migrated component JS:\n  ${inlineVisualStyleOffenders.join('\n  ')}`
  );
});

test('every visual component directory is accounted for in MIGRATED_COMPONENTS or EXEMPT_VISUAL_COMPONENTS', () => {
  const dirs = readdirSync('src/Components/Visual')
    .filter((name) => statSync(`src/Components/Visual/${name}`).isDirectory())
    .sort();
  const known = new Set([...MIGRATED_COMPONENTS, ...EXEMPT_VISUAL_COMPONENTS]);
  const unaccounted = dirs.filter((name) => !known.has(name));

  assert.deepEqual(
    unaccounted,
    [],
    `Visual component directories missing from scripts/token-contract.mjs:\n  ${unaccounted.join('\n  ')}`
  );
});
