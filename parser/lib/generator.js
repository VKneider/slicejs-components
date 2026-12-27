import fs from 'fs';
import path from 'path';
import { writeFileIfChanged } from './fileUtils.js';

const pascalCase = (value) => {
  return value
    .replace(/[^a-zA-Z0-9]+/g, ' ')
    .trim()
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join('');
};

const safeComponentName = (frontMatter) => {
  if (frontMatter.component) return frontMatter.component;
  return `${pascalCase(frontMatter.title)}Documentation`;
};

const defaultCss = () => {
  return `/* Generated documentation styles */
/* Keep shared styles in src/Styles/DocumentationBase.css */
`;
};

const generateHtml = (componentClass, html) => {
  return `<div class="documentation-content ${componentClass.toLowerCase()}">
${html}
</div>
`;
};

const NodeAsyncFunction = Object.getPrototypeOf(async function () {}).constructor;

const buildScriptScenario = (attrs, content) => {
  const label = attrs.label || attrs.name || attrs.prop || 'Run scenario';
  const expected = attrs.expected || '';
  const kind = attrs.type || 'script';
  return {
    label,
    expected,
    kind,
    content
  };
};

// Precompile :::script scenarios into real async functions at build time so
// production docs pages run cleanly under strict CSP (script-src 'self', no
// 'unsafe-eval'). Validate each body in Node strict mode first so a broken
// snippet still emits a syntactically valid ESM module and surfaces its error
// inside the demo's Live preview error box.
const compileScenarioRunner = (content) => {
  const source = typeof content === 'string' ? content : '';
  try {
    new NodeAsyncFunction('component', 'slice', 'document', 'mount', `'use strict';\n${source}\n`);
    return `async function (component, slice, document, mount) {\n${source}\n}`;
  } catch (error) {
    return `async function () {\n  throw new SyntaxError(${JSON.stringify(error.message)});\n}`;
  }
};

const serializeScriptScenarios = (scriptScenarios) => {
  if (!Array.isArray(scriptScenarios) || scriptScenarios.length === 0) {
    return '[]';
  }
  const items = scriptScenarios.map((scenario) => {
    const runner = compileScenarioRunner(scenario.content);
    return `{
      label: ${JSON.stringify(scenario.label)},
      expected: ${JSON.stringify(scenario.expected)},
      kind: ${JSON.stringify(scenario.kind)},
      content: ${JSON.stringify(scenario.content)},
      run: ${runner}
    }`;
  });
  return `[\n    ${items.join(',\n    ')}\n  ]`;
};

// Collect static `slice.build('Name', ...)` targets from :::script blocks so
// the generated documentation page can expose them to DependencyAnalyzer during
// `slice build`. Without this, components demonstrated only inside stringified
// :::script scenarios are omitted from production bundles and 404 at runtime.
const extractScriptBuildDependencies = (scriptScenarios) => {
  const names = new Set();
  for (const scenario of scriptScenarios) {
    if (typeof scenario?.content !== 'string') continue;
    for (const match of scenario.content.matchAll(/\bslice\.build\(\s*['"]([A-Za-z][A-Za-z0-9_]*)['"]/g)) {
      names.add(match[1]);
    }
  }
  return Array.from(names).sort();
};

const generateJs = (componentClass, jsBlocks, tagName, markdownPath = '', markdownContent = '', enableCopy = true) => {
  const scriptScenarios = jsBlocks
    .filter((block) => block.type === 'script')
    .map((block) => buildScriptScenario(block.attrs || {}, block.content));
  const scriptBuildDeps = extractScriptBuildDependencies(scriptScenarios);
  const scriptBundleHints = scriptBuildDeps.length > 0
    ? `
  // Static dependency hints for the production bundler (DependencyAnalyzer).
  // Listing every slice.build() target from :::script scenarios keeps them in
  // dist/bundles even when a demo constructs names dynamically or runs lazily.
  static _bundleScriptDependencies(props) {
    return [
${scriptBuildDeps.map((name) => `      () => slice.build(${JSON.stringify(name)}, props)`).join(',\n')}
    ];
  }
`
    : '';

  const buildCodeBlocks = jsBlocks
    .map((block) => {
      if (block.type === 'code') {
        return `      {
         const container = this.querySelector('[data-block-id="${block.id}"]');
         if (container) {
            const code = await slice.build('CodeVisualizer', {
               value: ${JSON.stringify(block.value)},
               language: "${block.language}"
            });
            if (${JSON.stringify(block.title)}) {
               const label = document.createElement('div');
               label.classList.add('code-block-title');
               label.textContent = ${JSON.stringify(block.title)};
               container.appendChild(label);
            }
            container.appendChild(code);
         }
      }`;
      }
      if (block.type === 'details') {
        return `      {
         const container = this.querySelector('[data-block-id="${block.id}"]');
         if (container) {
            const body = document.createElement('div');
            body.className = 'doc-details-body';
            body.innerHTML = ${JSON.stringify(block.html)};
            const details = await slice.build('Details', {
               title: ${JSON.stringify(block.title)},
               content: Array.from(body.childNodes)
            });
            container.appendChild(details || body);
         }
      }`;
      }
      if (block.type === 'status') {
        return `      {
         const container = this.querySelector('[data-block-id="${block.id}"]');
         if (container) {
            const presets = {
               new: { label: 'New', tone: 'accent' },
               updated: { label: 'Updated', tone: 'info' },
               deprecated: { label: 'Deprecated', tone: 'warning' },
               beta: { label: 'Beta', tone: 'info' },
               experimental: { label: 'Experimental', tone: 'neutral' }
            };
            const key = String(${JSON.stringify(block.status)}).toLowerCase();
            const preset = presets[key] || { label: ${JSON.stringify(block.status)}, tone: 'neutral' };
            const badge = await slice.build('Badge', {
               label: preset.label,
               tone: preset.tone,
               variant: 'soft',
               size: 'sm',
               shape: 'rounded'
            });
            if (badge) container.appendChild(badge);
         }
      }`;
      }
      if (block.type === 'callout') {
        return `      {
         const container = this.querySelector('[data-block-id="${block.id}"]');
         if (container) {
            const body = document.createElement('div');
            body.className = 'doc-callout-body';
            body.innerHTML = ${JSON.stringify(block.html)};
            const callout = await slice.build('Callout', {
               tone: ${JSON.stringify(block.tone)},
               variant: ${JSON.stringify(block.variant)},
               title: ${JSON.stringify(block.title)},
               content: Array.from(body.childNodes)
            });
            container.appendChild(callout || body);
         }
      }`;
      }
      if (block.type === 'compare') {
        return `      {
         const container = this.querySelector('[data-block-id="${block.id}"]');
         if (container) {
            const buildSide = async (side) => {
               const body = document.createElement('div');
               body.className = 'doc-callout-body';
               body.innerHTML = side.html;
               const callout = await slice.build('Callout', {
                  tone: side.tone,
                  title: side.title,
                  content: Array.from(body.childNodes)
               });
               return callout || body;
            };
            const left = await buildSide(${JSON.stringify(block.left)});
            const right = await buildSide(${JSON.stringify(block.right)});
            const grid = await slice.build('Grid', {
               columns: 2,
               gap: '14px',
               items: [left, right]
            });
            if (grid) container.appendChild(grid);
            else {
               container.appendChild(left);
               container.appendChild(right);
            }
         }
      }`;
      }
      if (block.type === 'related') {
        return `      {
         const container = this.querySelector('[data-block-id="${block.id}"]');
         if (container) {
            const items = ${JSON.stringify(block.items)};
            const cards = [];
            for (const item of items) {
               const card = await slice.build('Card', {
                  title: item.title,
                  text: item.text || '',
                  // The small mark beside the title, not the banner: a page
                  // of four related links should not be four big arrows.
                  headerIcon: 'arrow-right',
                  interactive: true,
                  onClick: () => {
                     if (/^https?:/i.test(item.path)) {
                        window.open(item.path, '_blank', 'noopener,noreferrer');
                     } else {
                        slice.router.navigate(item.path);
                     }
                  }
               });
               if (card) cards.push(card);
            }
            const grid = await slice.build('Grid', {
               columns: items.length === 4 ? 2 : Math.min(3, Math.max(1, cards.length)),
               gap: '14px',
               items: cards
            });
            if (grid) container.appendChild(grid);
         }
      }`;
      }
      if (block.type === 'component') {
        return `      {
         const container = this.querySelector('[data-block-id="${block.id}"]');
         if (container) {
            let props = {};
            if (${JSON.stringify(block.props)}) {
               try {
                  props = JSON.parse(${JSON.stringify(block.props)});
               } catch (error) {
                  console.warn('Invalid component props JSON:', error);
               }
            }
            const component = await slice.build('${block.component}', props);
            container.appendChild(component);
         }
       }`;
      }
      if (block.type === 'inline-links') {
        return `      {
         const links = ${JSON.stringify(block.links)};
         for (const [index, linkProps] of links.entries()) {
            const placeholder = this.querySelector('[data-inline-link="' + index + '"]');
            if (!placeholder) continue;
            const link = await slice.build('Link', linkProps);
            placeholder.replaceWith(link);
            this._inlineLinks.push(link);
         }
      }`;
      }
      if (block.type === 'table') {
        return `      {
         const container = this.querySelector('[data-block-id="${block.id}"]');
         if (container) {
            const lines = ${JSON.stringify(block.rows)};
            const clean = (line) => {
               let value = line.trim();
               if (value.startsWith('|')) {
                  value = value.slice(1);
               }
               if (value.endsWith('|')) {
                  value = value.slice(0, -1);
               }
               // An escaped pipe (|) is a character inside the cell - a union
               // type, a value in prose - not a column break. Splitting on it
               // dropped every column after it (the description, usually).
               // (No regex here: this code lives in a template string, so every
               // backslash would have to be doubled, and a missed one shipped a
               // broken regex that killed the whole page.)
               const ESCAPED_PIPE = String.fromCharCode(92) + '|';
               const MARK = String.fromCharCode(1);
               return value
                  .split(ESCAPED_PIPE)
                  .join(MARK)
                  .split('|')
                  .map((cell) => cell.split(MARK).join('|').trim());
            };

            const formatCell = (text) => {
               let output = text
                  .replace(/&/g, '&amp;')
                  .replace(/</g, '&lt;')
                  .replace(/>/g, '&gt;');

               const applyBold = (input) => {
                  let result = '';
                  let index = 0;
                  while (index < input.length) {
                     const start = input.indexOf('**', index);
                     if (start === -1) {
                        result += input.slice(index);
                        break;
                     }
                     const end = input.indexOf('**', start + 2);
                     if (end === -1) {
                        result += input.slice(index);
                        break;
                     }
                     result += input.slice(index, start) + '<strong>' + input.slice(start + 2, end) + '</strong>';
                     index = end + 2;
                  }
                  return result;
               };

               const applyInlineCode = (input) => {
                  const parts = input.split(String.fromCharCode(96));
                  if (parts.length === 1) return input;
                  return parts
                     .map((part, idx) => (idx % 2 === 1 ? '<code>' + part + '</code>' : part))
                     .join('');
               };

               output = applyBold(output);
               output = applyInlineCode(output);
               // Internal links arrived as tokens; turn them into the same
               // placeholders the page replaces with Link components.
               output = output.replace(/SLICE_INLINE_LINK_(\\d+)_TOKEN/g, '<span data-inline-link="$1"></span>');
               // External/unsafe links left in the cell become plain anchors.
               output = output.replace(/\\[([^\\]]+)\\]\\(([^)\\s]+)\\)/g, (match, label, href) => {
                  if (!/^(?:https?:\\/\\/|\\/\\/|\\/|#|mailto:|tel:)/i.test(href)) return label;
                  const external = /^(?:https?:\\/\\/|\\/\\/)/i.test(href);
                  const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : '';
                  return '<a href="' + href.replace(/"/g, '&quot;') + '"' + attrs + '>' + label + '</a>';
               });
               return output;
            };

            const headers = lines.length > 0 ? clean(lines[0]) : [];
            // Cells carry trusted inline markup (code/bold) from the parser, so
            // they use Table's explicit { html } opt-in (Table escapes plain strings).
            const rows = lines.slice(2).map((line) => clean(line).map((cell) => ({ html: formatCell(cell) })));
            const table = await slice.build('Table', { headers, rows });
            container.appendChild(table);
         }
      }`;
      }
      return '';
    })
    .filter(Boolean)
    .join('\n');

  return `export default class ${componentClass} extends HTMLElement {
  constructor(props) {
    super();
    slice.attachTemplate(this);
    slice.controller.setComponentProps(this, props);
     this.debuggerProps = [];
     this._inlineLinks = [];
     this.scriptScenarios = ${serializeScriptScenarios(scriptScenarios)};
  }

  async init() {
    this.markdownPath = ${enableCopy ? JSON.stringify(markdownPath) : "''"};
    this.markdownContent = ${enableCopy ? JSON.stringify(markdownContent) : "''"};
    if (${enableCopy ? 'true' : 'false'}) {
      await this.setupCopyButton();
    }
${buildCodeBlocks || '    // No dynamic blocks'}
    await this.renderScriptScenarios();
  }

  async update() {
    // Refresh dynamic content here if needed
  }

   beforeDestroy() {
     for (const link of this._inlineLinks) {
       if (typeof slice.isComponentAlive !== 'function' || slice.isComponentAlive(link)) {
         slice.controller.destroyComponent(link);
       }
     }
     this._inlineLinks = [];
   }

  async setupCopyButton() {
    const container = this.querySelector('[data-copy-md]');
    if (!container) return;

    const copyMenu = await slice.build('CopyMarkdownMenu', {
      markdownPath: this.markdownPath,
      markdownContent: this.markdownContent,
      label: 'Copy as markdown'
    });

    container.appendChild(copyMenu);
  }

  async renderScriptScenarios() {
    if (!Array.isArray(this.scriptScenarios) || this.scriptScenarios.length === 0) return;
    const host = this.querySelector('.documentation-content');
    if (!host) return;

      // Render where the author put the :::script blocks.
      //
      // The markdown parser already emits one <div class="script-block"> at the
      // position of each block, in document order, and those divs come from the same
      // parse as this.scriptScenarios â€” so the counts always line up. They used to be
      // ignored: every scenario was appended in one lump to the end of
      // .documentation-content under a second, generated <h2>Prop Scenarios</h2>. The
      // result was that the heading an author wrote sat over nothing at all â€” the divs
      // were never filled, nothing in the repo reads .script-block â€” the real demos were
      // exiled below the props table, and 38 of 53 pages showed the heading twice.
      const blocks = [...this.querySelectorAll('.script-block')];
      const inPlace = blocks.length === this.scriptScenarios.length;

      const section = document.createElement('section');
      if (!inPlace) {
         // Fallback, kept so a future parser change that desyncs the two cannot
         // silently drop every demo. An author-placed heading already exists in the
         // in-place case, so only invent one when we are building the section.
         section.classList.add('doc-script-scenarios');

         const title = document.createElement('h2');
         title.textContent = 'Prop Scenarios';
         section.appendChild(title);

         const subtitle = document.createElement('p');
         subtitle.classList.add('doc-script-subtitle');
         subtitle.textContent = 'Interactive demos validating component behavior.';
         section.appendChild(subtitle);
      }
      for (const [index, scenario] of this.scriptScenarios.entries()) {
      const demobox = await slice.build('DemoBox', {
        label: scenario.label,
        expected: scenario.expected || ''
      });

      const code = await slice.build('CodeVisualizer', {
        value: scenario.content,
        language: 'javascript'
      });

      const errorMessage = document.createElement('p');
      errorMessage.classList.add('doc-script-error');
      errorMessage.hidden = true;

      const executeScenario = async () => {
        demobox.clear();
        errorMessage.hidden = true;
        errorMessage.textContent = '';

        const createBuildFallbackNode = (name) => {
          const fallback = document.createElement('div');
          fallback.style.padding = '10px';
          fallback.style.border = '1px dashed var(--warning-color)';
          fallback.style.borderRadius = '8px';
          fallback.style.background = 'color-mix(in srgb, var(--primary-background-color) 85%, var(--warning-color))';
          fallback.style.color = 'var(--font-primary-color)';
          fallback.textContent = String(name || '')
            ? 'Component "' + String(name) + '" is not registered in this build yet.'
            : 'Requested component is not registered in this build yet.';
          return fallback;
        };

        const safeSlice = Object.create(slice);
        safeSlice.build = async (name, props) => {
          const built = await slice.build(name, props);
          if (built instanceof Node) {
            return built;
          }
          if (Array.isArray(built)) {
            const fragment = document.createDocumentFragment();
            let hasNode = false;
            built.forEach((item) => {
              if (item instanceof Node) {
                fragment.appendChild(item);
                hasNode = true;
              }
            });
            if (hasNode) {
              return fragment;
            }
          }
          return built ?? createBuildFallbackNode(name);
        };

        const mount = (node) => {
          if (node instanceof Node) {
            demobox.appendDemo(node);
          }
        };

        try {
          const fn = scenario.run;
          if (typeof fn !== 'function') {
            throw new TypeError('Precompiled scenario runner is missing.');
          }
          const result = await fn(this, safeSlice, document, mount);

          if (result instanceof Node) {
            demobox.appendDemo(result);
          } else if (Array.isArray(result)) {
            result.forEach((item) => {
              if (item instanceof Node) {
                demobox.appendDemo(item);
              }
            });
          }
        } catch (error) {
          errorMessage.textContent = 'Live preview error: ' + error.message;
          errorMessage.hidden = false;
        }
      };
      (inPlace ? blocks[index] : section).appendChild(demobox);
      demobox.appendCode(code);
      (inPlace ? blocks[index] : section).appendChild(errorMessage);

      await executeScenario();
    }
      if (!inPlace) host.appendChild(section);
  }${scriptBundleHints}}

customElements.define('${tagName}', ${componentClass});
`;
};

const ensureDir = (dirPath) => {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
};

const writeComponentFiles = ({ frontMatter, html, jsBlocks }, outputDir, markdownPath = '') => {
  const componentClass = safeComponentName(frontMatter);
  const folderName = componentClass;
  const folderPath = path.join(outputDir, folderName);
  const tagName = `slice-${componentClass.toLowerCase()}`;

  ensureDir(folderPath);

  const htmlContent = generateHtml(componentClass, html);
  const generateFlag = frontMatter?.generate;
  const enableCopy = !(generateFlag === false || String(generateFlag).toLowerCase() === 'false');
  const markdownContent = enableCopy ? (frontMatter?.markdownSource || '') : '';
  const jsContent = generateJs(componentClass, jsBlocks, tagName, markdownPath, markdownContent, enableCopy);
  const cssContent = defaultCss(tagName);

  writeFileIfChanged(path.join(folderPath, `${componentClass}.html`), htmlContent);
  writeFileIfChanged(path.join(folderPath, `${componentClass}.js`), jsContent);

  const cssPath = path.join(folderPath, `${componentClass}.css`);
  if (!fs.existsSync(cssPath)) {
    writeFileIfChanged(cssPath, cssContent);
  }

  return { componentClass, tagName, folderPath };
};

export { writeComponentFiles, safeComponentName };
