import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { validateFrontMatter, mergeComponentsRegistry, lintMarkdownSourceForManualPropsTable, lintCalloutBudget } from '../index.js';
import { buildStaticPropsSectionForFrontMatter } from '../lib/staticPropsDocs.js';
import { parseMarkdownFile } from '../lib/markdownParser.js';
import { writeFileIfChanged } from '../lib/fileUtils.js';

test('validateFrontMatter reports missing required fields', () => {
  const errors = validateFrontMatter({ title: 'Button' }, 'button.md');
  assert.equal(errors.length > 0, true);
  assert.equal(errors.some((error) => error.includes('route')), true);
  assert.equal(errors.some((error) => error.includes('component')), true);
});

test('validateFrontMatter accepts valid front matter', () => {
  const errors = validateFrontMatter(
    {
      title: 'Button',
      route: '/library/input/button',
      section: 'Input',
      group: 'Basic',
      order: '1',
      component: 'ButtonDocumentation'
    },
    'button.md'
  );

  assert.deepEqual(errors, []);
});

test('parseMarkdownFile normalizes Windows line endings in generated source', () => {
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'slice-docs-line-endings-'));
  const markdownPath = path.join(tmpRoot, 'example.md');
  fs.writeFileSync(
    markdownPath,
    '---\r\ntitle: Example\r\nroute: /docs/example\r\nsection: General\r\ngroup: Basic\r\norder: 1\r\ncomponent: ExampleDocumentation\r\n---\r\n\r\n# Example\r\n\r\nText.\r\n',
    'utf8'
  );

  const parsed = parseMarkdownFile(markdownPath);

  assert.equal(parsed.frontMatter.markdownSource.includes('\r'), false);
  assert.equal(parsed.frontMatter.markdownSource.includes('\n'), true);
});

test('parseMarkdownFile renders internal inline links as Link placeholders', () => {
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'slice-docs-inline-link-'));
  const markdownPath = path.join(tmpRoot, 'example.md');
  fs.writeFileSync(
    markdownPath,
    `---
title: Example
route: /docs/example
section: General
group: Basic
order: 1
component: ExampleDocumentation
---

Use [Avatar](/docs/display/avatar)s and [details](#details).
`,
    'utf8'
  );

  const parsed = parseMarkdownFile(markdownPath);

  assert.match(parsed.html, /<span data-inline-link="0"><\/span>s/);
  assert.match(parsed.html, /<a href="#details">details<\/a>/);
  assert.deepEqual(parsed.jsBlocks.at(-1), {
    type: 'inline-links',
    links: [{ text: 'Avatar', path: '/docs/display/avatar' }]
  });
});

test('parseMarkdownFile turns internal links in table cells into Link placeholders too', () => {
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'slice-docs-table-link-'));
  const markdownPath = path.join(tmpRoot, 'example.md');
  fs.writeFileSync(
    markdownPath,
    `---
title: Example
route: /docs/example
section: General
group: Basic
order: 1
component: ExampleDocumentation
---

See [Avatar](/docs/display/avatar).

| Layer | Slice |
| --- | --- |
| Cache | [QueryService](/docs/services/query-service#the-handle) |
| Web | [MDN](https://developer.mozilla.org) |
`,
    'utf8'
  );

  const parsed = parseMarkdownFile(markdownPath);
  const table = parsed.jsBlocks.find((block) => block.type === 'table');

  assert.equal(table.rows[2], '| Cache | SLICE_INLINE_LINK_1_TOKEN |');
  assert.equal(table.rows[3], '| Web | [MDN](https://developer.mozilla.org) |');
  assert.deepEqual(parsed.jsBlocks.at(-1), {
    type: 'inline-links',
    links: [
      { text: 'Avatar', path: '/docs/display/avatar' },
      { text: 'QueryService', path: '/docs/services/query-service#the-handle' }
    ]
  });
});

test('the copy-page button is a sibling of the page title, not inside the <h1>', () => {
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'slice-docs-title-'));
  const markdownPath = path.join(tmpRoot, 'example.md');
  fs.writeFileSync(
    markdownPath,
    `---
title: Example
route: /docs/example
section: General
group: Basic
order: 1
component: ExampleDocumentation
---

# Example

Body.
`,
    'utf8'
  );

  const parsed = parseMarkdownFile(markdownPath);

  // The heading carries only the title: a screen reader used to announce
  // "Example Copy page as markdown" as the page's h1.
  assert.match(
    parsed.html,
    /<h1 id="[^"]*">\s*<span class="doc-title-text">Example<\/span>\s*<\/h1>\s*<span class="copy-md-slot" data-copy-md><\/span>/
  );
  assert.doesNotMatch(parsed.html, /<h1[^>]*>[\s\S]*?copy-md-slot[\s\S]*?<\/h1>/);
});

test('writeFileIfChanged does not rewrite identical generated output', () => {
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'slice-docs-write-'));
  const outputPath = path.join(tmpRoot, 'generated.js');
  const content = 'export default [];\n';

  assert.equal(writeFileIfChanged(outputPath, content), true);
  const firstStat = fs.statSync(outputPath);
  assert.equal(writeFileIfChanged(outputPath, content), false);
  assert.equal(fs.statSync(outputPath).mtimeMs, firstStat.mtimeMs);
});

test('mergeComponentsRegistry injects documentation components and copy menu', () => {
  const registry = {
    Button: 'Visual',
    FetchManager: 'Service'
  };

  const merged = mergeComponentsRegistry(registry, ['ButtonDocumentation', 'CardDocumentation']);

  assert.equal(merged.Button, 'Visual');
  assert.equal(merged.ButtonDocumentation, 'DocumentationPages');
  assert.equal(merged.CardDocumentation, 'DocumentationPages');
  assert.equal(merged.CopyMarkdownMenu, 'AppComponents');
});

test('mergeComponentsRegistry preserves existing visual components like Tabs', () => {
  const registry = {
    Tabs: 'Visual',
    Button: 'Visual'
  };

  const merged = mergeComponentsRegistry(registry, ['TabsDocumentation']);

  assert.equal(merged.Tabs, 'Visual');
  assert.equal(merged.TabsDocumentation, 'DocumentationPages');
});

test('buildStaticPropsSectionForFrontMatter renders Allowed values from static props', async () => {
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'slice-docs-static-props-'));
  const srcDir = path.join(tmpRoot, 'src');
  const visualDir = path.join(srcDir, 'Components', 'Visual', 'Button');

  fs.mkdirSync(visualDir, { recursive: true });

  fs.writeFileSync(
    path.join(srcDir, 'sliceConfig.json'),
    JSON.stringify(
      {
        paths: {
          components: {
            Visual: { path: '/Components/Visual', type: 'Visual' }
          }
        }
      },
      null,
      2
    ),
    'utf8'
  );

  fs.writeFileSync(
    path.join(srcDir, 'Components', 'components.js'),
    `const components = {"Button": "Visual", "ButtonDocumentation": "DocumentationPages"};\n\nexport default components;\n`,
    'utf8'
  );

  fs.writeFileSync(
    path.join(visualDir, 'Button.js'),
    `
    export default class Button extends HTMLElement {
      static props = {
        variant: { type: 'string', required: false, default: 'primary', allowedValues: ['primary', 'secondary', 'danger'] },
        disabled: { type: 'boolean', required: false, default: false }
      };
    }
    `,
    'utf8'
  );

  const section = await buildStaticPropsSectionForFrontMatter({
    projectRoot: tmpRoot,
    frontMatter: {
      component: 'ButtonDocumentation'
    }
  });

  // Generated output is a PropsTable component block (JSON-driven), per
  // CONTRIBUTING.md "Static props generation behavior".
  assert.equal(typeof section, 'string');
  assert.match(section, /:::component name="PropsTable"/);
  assert.match(section, /"path":"variant"/);
  assert.match(section, /"allowedValues":\["primary","secondary","danger"\]/);
});

test('buildStaticPropsSectionForFrontMatter returns empty string when source component has no static props', async () => {
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'slice-docs-static-props-empty-'));
  const srcDir = path.join(tmpRoot, 'src');
  const visualDir = path.join(srcDir, 'Components', 'Visual', 'Badge');

  fs.mkdirSync(visualDir, { recursive: true });

  fs.writeFileSync(
    path.join(srcDir, 'sliceConfig.json'),
    JSON.stringify(
      {
        paths: {
          components: {
            Visual: { path: '/Components/Visual', type: 'Visual' }
          }
        }
      },
      null,
      2
    ),
    'utf8'
  );

  fs.writeFileSync(
    path.join(srcDir, 'Components', 'components.js'),
    `const components = {"Badge": "Visual", "BadgeDocumentation": "DocumentationPages"};\n\nexport default components;\n`,
    'utf8'
  );

  fs.writeFileSync(
    path.join(visualDir, 'Badge.js'),
    `
    export default class Badge extends HTMLElement {
      constructor() {
        super();
      }
    }
    `,
    'utf8'
  );

  const section = await buildStaticPropsSectionForFrontMatter({
    projectRoot: tmpRoot,
    frontMatter: {
      component: 'BadgeDocumentation'
    }
  });

  assert.equal(section, '');
});

test('buildStaticPropsSectionForFrontMatter renders nested schema and array item rows', async () => {
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'slice-docs-static-props-nested-'));
  const srcDir = path.join(tmpRoot, 'src');
  const visualDir = path.join(srcDir, 'Components', 'Visual', 'Wizard');

  fs.mkdirSync(visualDir, { recursive: true });

  fs.writeFileSync(
    path.join(srcDir, 'sliceConfig.json'),
    JSON.stringify(
      {
        paths: {
          components: {
            Visual: { path: '/Components/Visual', type: 'Visual' }
          }
        }
      },
      null,
      2
    ),
    'utf8'
  );

  fs.writeFileSync(
    path.join(srcDir, 'Components', 'components.js'),
    `const components = {"Wizard": "Visual", "WizardDocumentation": "DocumentationPages"};\n\nexport default components;\n`,
    'utf8'
  );

  fs.writeFileSync(
    path.join(visualDir, 'Wizard.js'),
    `
    export default class Wizard extends HTMLElement {
      static props = {
        options: {
          type: 'object',
          schema: {
            theme: {
              type: 'object',
              schema: {
                mode: { type: 'string', allowedValues: ['light', 'dark'] }
              }
            }
          }
        },
        steps: {
          type: 'array',
          items: {
            type: 'object',
            schema: {
              id: { type: 'string', required: true },
              state: { type: 'string', allowedValues: ['pending', 'done'] }
            }
          }
        }
      };
    }
    `,
    'utf8'
  );

  const section = await buildStaticPropsSectionForFrontMatter({
    projectRoot: tmpRoot,
    frontMatter: {
      component: 'WizardDocumentation'
    }
  });

  // Nested object/array props are flattened into dotted/`[]` paths inside the
  // PropsTable JSON, plus a Schema details block for object roots.
  assert.equal(typeof section, 'string');
  assert.match(section, /:::component name="PropsTable"/);
  assert.match(section, /"path":"options\.theme\.mode"/);
  assert.match(section, /"path":"steps\[\]\.id"/);
  assert.match(section, /"path":"steps\[\]\.state"/);
  assert.match(section, /"allowedValues":\["light","dark"\]/);
  assert.match(section, /"allowedValues":\["pending","done"\]/);
  assert.match(section, /:::details title="Schema: options"/);
});

test('lint rejects markdown with manual props table pattern', () => {
  const markdown = `---
title: Button
route: /docs/input/button
section: Input
group: Basic
order: 1
component: ButtonDocumentation
---

# Button

## API

| Prop | Type | Default |
| --- | --- | --- |
| variant | string | primary |
`;

  const errors = lintMarkdownSourceForManualPropsTable(markdown, 'src/markdown/button.md');

  assert.equal(errors.length, 1);
  assert.match(errors[0], /src\/markdown\/button\.md/);
  assert.match(errors[0], /Manual props table detected/);
  assert.match(errors[0], /Props \(Generated from static props\)/);
});

test('the callout budget allows three callouts and rejects a fourth', () => {
  const page = (count) => `# Page\n\n${':::tip\nAdvice.\n:::\n\n'.repeat(count)}`;

  assert.deepEqual(lintCalloutBudget(page(3), 'src/markdown/page.md'), []);

  const errors = lintCalloutBudget(page(4), 'src/markdown/page.md');

  assert.equal(errors.length, 1);
  assert.match(errors[0], /src\/markdown\/page\.md/);
  assert.match(errors[0], /4 callouts/);
  assert.match(errors[0], /:::compare/);
});

test('the callout budget does not count compare, details, steps or related', () => {
  const markdown = [
    ':::tip',
    'One.',
    ':::',
    ':::compare left="A" right="B"',
    'Left.',
    '---',
    'Right.',
    ':::',
    ':::details title="More"',
    'Body.',
    ':::',
    ':::steps',
    '1. First.',
    ':::',
    ':::related',
    '- [Button](/docs/input/button) - The button.',
    ':::',
    ':::warning',
    'Two.',
    ':::',
    ':::note',
    'Three.',
    ':::'
  ].join('\n');

  assert.deepEqual(lintCalloutBudget(markdown, 'src/markdown/page.md'), []);
});

test('the callout budget ignores ::: inside a code fence', () => {
  const markdown = ['```md', ':::tip', 'A.', ':::', ':::warning', 'B.', ':::', ':::note', 'C.', ':::', ':::callout', 'D.', ':::', '```'].join('\n');

  assert.deepEqual(lintCalloutBudget(markdown, 'src/markdown/page.md'), []);
});

test('buildStaticPropsSectionForFrontMatter resolves constants, imports, spreads, Object.keys, and union types', () => {
  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'slice-docs-static-props-resolved-'));
  const srcDir = path.join(tmpRoot, 'src');
  const visualDir = path.join(srcDir, 'Components', 'Visual', 'Tag');
  fs.mkdirSync(visualDir, { recursive: true });

  fs.writeFileSync(
    path.join(srcDir, 'sliceConfig.json'),
    JSON.stringify({
      paths: {
        components: {
          Visual: { path: '/Components/Visual', type: 'Visual' }
        }
      }
    }),
    'utf8'
  );
  fs.writeFileSync(
    path.join(srcDir, 'Components', 'components.js'),
    'const components = { "Tag": "Visual" };\nexport default components;\n',
    'utf8'
  );
  fs.writeFileSync(
    path.join(visualDir, 'tokens.js'),
    'export const TONES = Object.freeze({ info: "i", danger: "d" });\nexport const SHARED = { disabled: { type: "boolean", default: false } };\n',
    'utf8'
  );
  fs.writeFileSync(
    path.join(visualDir, 'Tag.js'),
    [
      'import { TONES, SHARED } from "./tokens.js";',
      'const SIZES = ["sm", "md"];',
      'export default class Tag extends HTMLElement {',
      '  static props = {',
      '    ...SHARED,',
      '    tone: { type: "string", default: "info", allowedValues: Object.keys(TONES) },',
      '    size: { type: "string", default: "md", allowedValues: SIZES },',
      '    icon: { type: ["string", "object"], default: null }',
      '  };',
      '}'
    ].join('\n'),
    'utf8'
  );

  const section = buildStaticPropsSectionForFrontMatter({
    projectRoot: tmpRoot,
    frontMatter: { component: 'TagDocumentation' }
  });

  assert.match(section, /:::component name="PropsTable"/);
  const jsonLine = section.split('\n')[1];
  const parsed = JSON.parse(jsonLine);
  const byPath = Object.fromEntries(parsed.props.map((p) => [p.path, p]));

  assert.deepEqual(byPath.tone.allowedValues, ['info', 'danger']);
  assert.equal(byPath.tone.default, 'info');
  assert.deepEqual(byPath.size.allowedValues, ['sm', 'md']);
  assert.equal(byPath.disabled.type, 'boolean');
  assert.equal(byPath.disabled.default, 'false');
  assert.equal(byPath.icon.type, 'string | object');
  assert.equal(byPath.icon.default, 'null');
});

