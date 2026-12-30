export default class CodeVisualizerDocumentation extends HTMLElement {
  constructor(props) {
    super();
    slice.attachTemplate(this);
    slice.controller.setComponentProps(this, props);
     this.debuggerProps = [];
     this._inlineLinks = [];
     this.scriptScenarios = [
    {
      label: "JavaScript with line numbers and highlighted lines",
      expected: "renders JS code with line gutter and highlighted lines 2-3",
      kind: "script",
      content: "const code = await slice.build('CodeVisualizer', {\n  value: `function greet(name) {\n  const message = \"Hello, \" + name;\n  console.log(message);\n  return message;\n}\n\ngreet(\"World\");`,\n  language: 'javascript',\n  showLineNumbers: true,\n  highlightLines: '2-3'\n});\n\nreturn code;",
      run: async function (component, slice, document, mount) {
const code = await slice.build('CodeVisualizer', {
  value: `function greet(name) {
  const message = "Hello, " + name;
  console.log(message);
  return message;
}

greet("World");`,
  language: 'javascript',
  showLineNumbers: true,
  highlightLines: '2-3'
});

return code;
}
    },
    {
      label: "Python and SQL highlighting",
      expected: "renders Python and SQL blocks with language-specific keywords and comments",
      kind: "script",
      content: "const wrapper = document.createElement('div');\nwrapper.style.display = 'grid';\nwrapper.style.gap = '12px';\n\nconst py = await slice.build('CodeVisualizer', {\n  value: `def binary_search(arr, target):\n    # O(log n) search\n    lo, hi = 0, len(arr) - 1\n    return lo, hi`,\n  language: 'python',\n  showLineNumbers: true,\n  highlightLines: '3'\n});\n\nconst sql = await slice.build('CodeVisualizer', {\n  value: `SELECT id, name, COUNT(*) AS total\nFROM courses\nWHERE active = 1 -- only published\nGROUP BY id, name;`,\n  language: 'sql',\n  showLineNumbers: true\n});\n\nwrapper.append(py, sql);\nreturn wrapper;",
      run: async function (component, slice, document, mount) {
const wrapper = document.createElement('div');
wrapper.style.display = 'grid';
wrapper.style.gap = '12px';

const py = await slice.build('CodeVisualizer', {
  value: `def binary_search(arr, target):
    # O(log n) search
    lo, hi = 0, len(arr) - 1
    return lo, hi`,
  language: 'python',
  showLineNumbers: true,
  highlightLines: '3'
});

const sql = await slice.build('CodeVisualizer', {
  value: `SELECT id, name, COUNT(*) AS total
FROM courses
WHERE active = 1 -- only published
GROUP BY id, name;`,
  language: 'sql',
  showLineNumbers: true
});

wrapper.append(py, sql);
return wrapper;
}
    },
    {
      label: "HTML and CSS highlighting",
      expected: "renders HTML tags/attributes and CSS selectors/properties",
      kind: "script",
      content: "const wrapper = document.createElement('div');\nwrapper.style.display = 'grid';\nwrapper.style.gap = '12px';\n\nconst html = await slice.build('CodeVisualizer', {\n  value: `<div class=\"container\">\n  <h1>Title</h1>\n  <p>Description here</p>\n</div>`,\n  language: 'html'\n});\n\nconst css = await slice.build('CodeVisualizer', {\n  value: `.container {\n  display: flex;\n  gap: 1rem;\n  background: #f9fafb;\n  border-radius: 8px;\n}`,\n  language: 'css'\n});\n\nwrapper.append(html, css);\nreturn wrapper;",
      run: async function (component, slice, document, mount) {
const wrapper = document.createElement('div');
wrapper.style.display = 'grid';
wrapper.style.gap = '12px';

const html = await slice.build('CodeVisualizer', {
  value: `<div class="container">
  <h1>Title</h1>
  <p>Description here</p>
</div>`,
  language: 'html'
});

const css = await slice.build('CodeVisualizer', {
  value: `.container {
  display: flex;
  gap: 1rem;
  background: #f9fafb;
  border-radius: 8px;
}`,
  language: 'css'
});

wrapper.append(html, css);
return wrapper;
}
    },
    {
      label: "Unknown language fallback",
      expected: "renders plain escaped code without colors",
      kind: "script",
      content: "const code = await slice.build('CodeVisualizer', {\n  value: 'some raw text without highlighting',\n  language: 'text'\n});\n\nreturn code;",
      run: async function (component, slice, document, mount) {
const code = await slice.build('CodeVisualizer', {
  value: 'some raw text without highlighting',
  language: 'text'
});

return code;
}
    }
  ];
  }

  async init() {
    this.markdownPath = "code-visualizer.md";
    this.markdownContent = "---\ntitle: CodeVisualizer\nroute: /docs/display/code-visualizer\nnavLabel: CodeVisualizer\nsection: Display\ngroup: Code\norder: 10\ndescription: CodeVisualizer documentation with multi-language syntax highlighting, line numbers, line highlighting, and copy scenarios.\ncomponent: CodeVisualizerDocumentation\ngenerate: true\ntags: [code, syntax, highlight, display, python, sql, typescript]\n---\n\n# CodeVisualizer\n\n## Overview\n`CodeVisualizer` displays syntax-highlighted code blocks with a one-click copy-to-clipboard button, optional line numbers, and line-range highlighting. It uses a zero-dependency single-pass tokenizer mapped to Slice theme tokens across 10 languages plus plain text fallback.\n\n## API and Behavior\n- `value` (`string`): raw source code displayed and copied verbatim to the clipboard.\n- `language` (`string`, default `'javascript'`): supports `javascript` (`js`), `typescript` (`ts`), `python` (`py`), `sql`, `java`, `csharp` (`cs`), `bash` (`sh`), `html`, `css`, `json`, and `plain` (`text`).\n- `showLineNumbers` (`boolean`, default `false`): renders a non-selectable line-number gutter on the left.\n- `highlightLines` (`string`, default `''`): comma-separated 1-based line numbers or ranges (for example `\"2, 4-6\"`) emphasized with a primary accent bar and soft tint.\n- Reactive setters re-render automatically when `value`, `language`, `showLineNumbers`, or `highlightLines` change after mount.\n\n## Live Preview\n:::component name=\"CodeVisualizer\"\n{\n  \"value\": \"const answer = 42;\\nconsole.log(answer);\",\n  \"language\": \"javascript\",\n  \"showLineNumbers\": true,\n  \"highlightLines\": \"2\"\n}\n:::\n\n## Prop Scenarios\n:::script label=\"JavaScript with line numbers and highlighted lines\" expected=\"renders JS code with line gutter and highlighted lines 2-3\"\nconst code = await slice.build('CodeVisualizer', {\n  value: `function greet(name) {\n  const message = \"Hello, \" + name;\n  console.log(message);\n  return message;\n}\n\ngreet(\"World\");`,\n  language: 'javascript',\n  showLineNumbers: true,\n  highlightLines: '2-3'\n});\n\nreturn code;\n:::\n\n:::script label=\"Python and SQL highlighting\" expected=\"renders Python and SQL blocks with language-specific keywords and comments\"\nconst wrapper = document.createElement('div');\nwrapper.style.display = 'grid';\nwrapper.style.gap = '12px';\n\nconst py = await slice.build('CodeVisualizer', {\n  value: `def binary_search(arr, target):\n    # O(log n) search\n    lo, hi = 0, len(arr) - 1\n    return lo, hi`,\n  language: 'python',\n  showLineNumbers: true,\n  highlightLines: '3'\n});\n\nconst sql = await slice.build('CodeVisualizer', {\n  value: `SELECT id, name, COUNT(*) AS total\nFROM courses\nWHERE active = 1 -- only published\nGROUP BY id, name;`,\n  language: 'sql',\n  showLineNumbers: true\n});\n\nwrapper.append(py, sql);\nreturn wrapper;\n:::\n\n:::script label=\"HTML and CSS highlighting\" expected=\"renders HTML tags/attributes and CSS selectors/properties\"\nconst wrapper = document.createElement('div');\nwrapper.style.display = 'grid';\nwrapper.style.gap = '12px';\n\nconst html = await slice.build('CodeVisualizer', {\n  value: `<div class=\"container\">\n  <h1>Title</h1>\n  <p>Description here</p>\n</div>`,\n  language: 'html'\n});\n\nconst css = await slice.build('CodeVisualizer', {\n  value: `.container {\n  display: flex;\n  gap: 1rem;\n  background: #f9fafb;\n  border-radius: 8px;\n}`,\n  language: 'css'\n});\n\nwrapper.append(html, css);\nreturn wrapper;\n:::\n\n:::script label=\"Unknown language fallback\" expected=\"renders plain escaped code without colors\"\nconst code = await slice.build('CodeVisualizer', {\n  value: 'some raw text without highlighting',\n  language: 'text'\n});\n\nreturn code;\n:::\n\n## Best Practices\n:::tip\nEnable `showLineNumbers: true` and `highlightLines: \"2, 4-6\"` in tutorials, lectures, and code reviews to draw attention to key statements without altering the copied clipboard text.\n:::\n\n## Pitfalls\n:::warning\nUnknown language identifiers fall back cleanly to escaped plain text. Pass a supported language alias (`js`, `ts`, `py`, `sql`, `java`, `cs`, `sh`, `html`, `css`, `json`) for syntax token colors.\n:::\n\n:::related\n- [Json viewer](/docs/display/json-viewer) - Data instead of source.\n- [Html service](/docs/services/html-service) - Markup that must be sanitized first.\n- [Table](/docs/data/table) - Code in a cell.\n:::\n";
    if (true) {
      await this.setupCopyButton();
    }
      {
         const container = this.querySelector('[data-block-id="doc-block-1"]');
         if (container) {
            let props = {};
            if ("{\n  \"value\": \"const answer = 42;\\nconsole.log(answer);\",\n  \"language\": \"javascript\",\n  \"showLineNumbers\": true,\n  \"highlightLines\": \"2\"\n}") {
               try {
                  props = JSON.parse("{\n  \"value\": \"const answer = 42;\\nconsole.log(answer);\",\n  \"language\": \"javascript\",\n  \"showLineNumbers\": true,\n  \"highlightLines\": \"2\"\n}");
               } catch (error) {
                  console.warn('Invalid component props JSON:', error);
               }
            }
            const component = await slice.build('CodeVisualizer', props);
            container.appendChild(component);
         }
       }
      {
         const container = this.querySelector('[data-block-id="doc-block-6"]');
         if (container) {
            const body = document.createElement('div');
            body.className = 'doc-callout-body';
            body.innerHTML = "<p>Enable <code>showLineNumbers: true</code> and <code>highlightLines: \"2, 4-6\"</code> in tutorials, lectures, and code reviews to draw attention to key statements without altering the copied clipboard text.</p>";
            const callout = await slice.build('Callout', {
               tone: "success",
               variant: "soft",
               title: "Tip",
               content: Array.from(body.childNodes)
            });
            container.appendChild(callout || body);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-7"]');
         if (container) {
            const body = document.createElement('div');
            body.className = 'doc-callout-body';
            body.innerHTML = "<p>Unknown language identifiers fall back cleanly to escaped plain text. Pass a supported language alias (<code>js</code>, <code>ts</code>, <code>py</code>, <code>sql</code>, <code>java</code>, <code>cs</code>, <code>sh</code>, <code>html</code>, <code>css</code>, <code>json</code>) for syntax token colors.</p>";
            const callout = await slice.build('Callout', {
               tone: "warning",
               variant: "soft",
               title: "Warning",
               content: Array.from(body.childNodes)
            });
            container.appendChild(callout || body);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-8"]');
         if (container) {
            const items = [{"title":"Json viewer","path":"/docs/display/json-viewer","text":"Data instead of source."},{"title":"Html service","path":"/docs/services/html-service","text":"Markup that must be sanitized first."},{"title":"Table","path":"/docs/data/table","text":"Code in a cell."}];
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
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-9"]');
         if (container) {
            let props = {};
            if ("{\"props\":[{\"path\":\"value\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"language\",\"type\":\"string\",\"required\":false,\"default\":\"javascript\",\"allowedValues\":[]},{\"path\":\"showLineNumbers\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"highlightLines\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]}]}") {
               try {
                  props = JSON.parse("{\"props\":[{\"path\":\"value\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"language\",\"type\":\"string\",\"required\":false,\"default\":\"javascript\",\"allowedValues\":[]},{\"path\":\"showLineNumbers\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"highlightLines\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]}]}");
               } catch (error) {
                  console.warn('Invalid component props JSON:', error);
               }
            }
            const component = await slice.build('PropsTable', props);
            container.appendChild(component);
         }
       }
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
  }
  // Static dependency hints for the production bundler (DependencyAnalyzer).
  // Listing every slice.build() target from :::script scenarios keeps them in
  // dist/bundles even when a demo constructs names dynamically or runs lazily.
  static _bundleScriptDependencies(props) {
    return [
      () => slice.build("CodeVisualizer", props)
    ];
  }
}

customElements.define('slice-codevisualizerdocumentation', CodeVisualizerDocumentation);
