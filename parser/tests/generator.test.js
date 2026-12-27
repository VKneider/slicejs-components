import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { writeComponentFiles } from '../lib/generator.js';

test('generated script scenarios render via DemoBox with code and live demo', () => {
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'slice-docs-generator-'));
  const outputDir = path.join(tmpRoot, 'DocumentationPages');

  const parsed = {
    frontMatter: {
      title: 'Preview First',
      route: '/docs/test/preview-first',
      section: 'Test',
      group: 'Parser',
      order: 1,
      component: 'PreviewFirstDocumentation',
      markdownSource: '# Preview First'
    },
    html: '<h1>Preview First</h1>',
    jsBlocks: [
      {
        id: 'scenario-1',
        type: 'script',
        attrs: { label: 'basic scenario' },
        content: "const el = document.createElement('div'); el.textContent = 'ok'; return el;"
      }
    ]
  };

  writeComponentFiles(parsed, outputDir, 'preview-first.md');

  const generatedJsPath = path.join(
    outputDir,
    'PreviewFirstDocumentation',
    'PreviewFirstDocumentation.js'
  );
  const generatedJs = fs.readFileSync(generatedJsPath, 'utf8');

  // Scenarios render through a DemoBox: it holds both the CodeVisualizer (code)
  // and the executed live demo (appendDemo). See AGENTS.md "Live examples pattern".
  assert.match(generatedJs, /slice\.build\('DemoBox'/);
  assert.match(generatedJs, /slice\.build\('CodeVisualizer'/);
  assert.match(generatedJs, /demobox\.appendCode\(code\)/);
  assert.match(generatedJs, /demobox\.appendDemo\(/);

   // Scenarios render into the author's own .script-block, so a page reads in
   // the order it was written. The single appended section survives only as a
   // fallback for a count mismatch between the two — asserted here so it cannot
   // be dropped without this failing.
   assert.match(generatedJs, /const inPlace = blocks\.length === this\.scriptScenarios\.length/);
   assert.match(generatedJs, /\(inPlace \? blocks\[index\] : section\)\.appendChild\(demobox\)/);
   assert.match(generatedJs, /if \(!inPlace\) host\.appendChild\(section\)/);
});

test('generated script scenarios pass a safe slice builder to scripts', () => {
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'slice-docs-generator-safe-slice-'));
  const outputDir = path.join(tmpRoot, 'DocumentationPages');

  const parsed = {
    frontMatter: {
      title: 'Safe Slice',
      route: '/docs/test/safe-slice',
      section: 'Test',
      group: 'Parser',
      order: 2,
      component: 'SafeSliceDocumentation',
      markdownSource: '# Safe Slice'
    },
    html: '<h1>Safe Slice</h1>',
    jsBlocks: [
      {
        id: 'scenario-1',
        type: 'script',
        attrs: { label: 'safe scenario' },
        content: "return await slice.build('MissingComponent', {});"
      }
    ]
  };

  writeComponentFiles(parsed, outputDir, 'safe-slice.md');

  const generatedJsPath = path.join(
    outputDir,
    'SafeSliceDocumentation',
    'SafeSliceDocumentation.js'
  );
  const generatedJs = fs.readFileSync(generatedJsPath, 'utf8');

  assert.match(generatedJs, /const safeSlice = Object\.create\(slice\);/);
  assert.match(generatedJs, /safeSlice\.build = async \(name, props\) =>/);
  assert.match(generatedJs, /const result = await fn\(this, safeSlice, document, mount\);/);
});

test('generated documentation builds internal markdown links with Link', () => {
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'slice-docs-generator-links-'));
  const outputDir = path.join(tmpRoot, 'DocumentationPages');

  writeComponentFiles({
    frontMatter: {
      title: 'Links',
      route: '/docs/test/links',
      section: 'Test',
      group: 'Parser',
      order: 3,
      component: 'LinksDocumentation',
      markdownSource: '# Links'
    },
    html: '<p><span data-inline-link="0"></span></p>',
    jsBlocks: [{ type: 'inline-links', links: [{ text: 'Avatar', path: '/docs/display/avatar' }] }]
  }, outputDir, 'links.md');

  const generatedJs = fs.readFileSync(
    path.join(outputDir, 'LinksDocumentation', 'LinksDocumentation.js'),
    'utf8'
  );

  assert.match(generatedJs, /slice\.build\('Link', linkProps\)/);
  assert.match(generatedJs, /links\.entries\(\)/);
  assert.match(generatedJs, /data-inline-link/);
  assert.match(generatedJs, /destroyComponent\(link\)/);
});

test('generated script scenarios emit static bundle dependency hints for slice.build calls', () => {
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'slice-docs-generator-bundle-hints-'));
  const outputDir = path.join(tmpRoot, 'DocumentationPages');

  writeComponentFiles({
    frontMatter: {
      title: 'Script Deps',
      route: '/docs/test/script-deps',
      section: 'Test',
      group: 'Parser',
      order: 4,
      component: 'ScriptDepsDocumentation',
      markdownSource: '# Script Deps'
    },
    html: '<div class="script-block"></div>',
    jsBlocks: [
      {
        id: 'scenario-1',
        type: 'script',
        attrs: { label: 'uses ErrorState and ToastProvider' },
        content: "const t = await slice.build('ToastProvider', { singleton: true }); return await slice.build(\"ErrorState\", { title: 'Oops' });"
      },
      {
        id: 'scenario-2',
        type: 'script',
        attrs: { label: 'dedupes repeated builds' },
        content: "return await slice.build('ErrorState', {});"
      }
    ]
  }, outputDir, 'script-deps.md');

  const generatedJs = fs.readFileSync(
    path.join(outputDir, 'ScriptDepsDocumentation', 'ScriptDepsDocumentation.js'),
    'utf8'
  );

  assert.match(generatedJs, /static _bundleScriptDependencies\(props\)/);
  assert.match(generatedJs, /\(\) => slice\.build\("ErrorState", props\)/);
  assert.match(generatedJs, /\(\) => slice\.build\("ToastProvider", props\)/);
  // Deduplicated: ErrorState should appear only once inside the static hint array
  const hintBlock = generatedJs.slice(generatedJs.indexOf('static _bundleScriptDependencies'));
  assert.equal((hintBlock.match(/slice\.build\("ErrorState"/g) || []).length, 1);
});

test('generated script scenarios precompile async runners without AsyncFunction or new Function (CSP-safe)', async () => {
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'slice-docs-generator-csp-'));
  const outputDir = path.join(tmpRoot, 'DocumentationPages');

  writeComponentFiles({
    frontMatter: {
      title: 'Csp Safe',
      route: '/docs/test/csp-safe',
      section: 'Test',
      group: 'Parser',
      order: 5,
      component: 'CspSafeDocumentation',
      markdownSource: '# Csp Safe'
    },
    html: '<div class="script-block"></div><div class="script-block"></div>',
    jsBlocks: [
      {
        id: 'scenario-1',
        type: 'script',
        attrs: { label: 'valid async scenario' },
        content: "const v = await Promise.resolve('csp-ok');\nreturn v; // trailing comment without newline"
      },
      {
        id: 'scenario-2',
        type: 'script',
        attrs: { label: 'syntax error scenario' },
        content: 'const broken = ;'
      }
    ]
  }, outputDir, 'csp-safe.md');

  const generatedJsPath = path.join(outputDir, 'CspSafeDocumentation', 'CspSafeDocumentation.js');
  const generatedJs = fs.readFileSync(generatedJsPath, 'utf8');

  assert.doesNotMatch(generatedJs, /\bAsyncFunction\b/);
  assert.doesNotMatch(generatedJs, /\bnew\s+Function\b/);
  assert.match(generatedJs, /run:\s*async function \(component, slice, document, mount\)/);

  // Import the generated module in Node with minimal browser globals to prove
  // it is valid ESM and its precompiled runners execute cleanly.
  const prevHTMLElement = globalThis.HTMLElement;
  const prevCustomElements = globalThis.customElements;
  const prevSlice = globalThis.slice;
  try {
    globalThis.HTMLElement = class {};
    globalThis.customElements = { define() {} };
    globalThis.slice = {
      attachTemplate() {},
      controller: { setComponentProps() {} }
    };
    const { pathToFileURL } = await import('node:url');
    const mod = await import(pathToFileURL(generatedJsPath).href);
    const instance = new mod.default({});
    assert.equal(instance.scriptScenarios.length, 2);
    assert.equal(await instance.scriptScenarios[0].run(instance, {}, {}, () => {}), 'csp-ok');
    await assert.rejects(
      () => instance.scriptScenarios[1].run(instance, {}, {}, () => {}),
      SyntaxError
    );
  } finally {
    globalThis.HTMLElement = prevHTMLElement;
    globalThis.customElements = prevCustomElements;
    globalThis.slice = prevSlice;
  }
});
