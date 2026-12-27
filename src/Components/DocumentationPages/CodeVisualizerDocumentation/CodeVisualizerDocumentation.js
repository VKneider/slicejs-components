export default class CodeVisualizerDocumentation extends HTMLElement {
  constructor(props) {
    super();
    slice.attachTemplate(this);
    slice.controller.setComponentProps(this, props);
     this.debuggerProps = [];
     this._inlineLinks = [];
     this.scriptScenarios = [
    {
      label: "JavaScript highlighting",
      expected: "renders JS code with keyword and string colors",
      kind: "script",
      content: "const code = await slice.build('CodeVisualizer', {\n  value: `function greet(name) {\n  const message = \"Hello, \" + name;\n  console.log(message);\n  return message;\n}\n\ngreet(\"World\");`,\n  language: 'javascript'\n});\n\nreturn code;",
      run: async function (component, slice, document, mount) {
const code = await slice.build('CodeVisualizer', {
  value: `function greet(name) {
  const message = "Hello, " + name;
  console.log(message);
  return message;
}

greet("World");`,
  language: 'javascript'
});

return code;
}
    },
    {
      label: "HTML highlighting",
      expected: "renders HTML code with tag and attribute colors",
      kind: "script",
      content: "const code = await slice.build('CodeVisualizer', {\n  value: `<div class=\"container\">\n  <h1>Title</h1>\n  <p>Description here</p>\n</div>`,\n  language: 'html'\n});\n\nreturn code;",
      run: async function (component, slice, document, mount) {
const code = await slice.build('CodeVisualizer', {
  value: `<div class="container">
  <h1>Title</h1>
  <p>Description here</p>
</div>`,
  language: 'html'
});

return code;
}
    },
    {
      label: "CSS highlighting",
      expected: "renders CSS with selector and property colors",
      kind: "script",
      content: "const code = await slice.build('CodeVisualizer', {\n  value: `.container {\n  display: flex;\n  gap: 1rem;\n  padding: 2rem;\n  background: #f9fafb;\n  border-radius: 8px;\n}`,\n  language: 'css'\n});\n\nreturn code;",
      run: async function (component, slice, document, mount) {
const code = await slice.build('CodeVisualizer', {
  value: `.container {
  display: flex;
  gap: 1rem;
  padding: 2rem;
  background: #f9fafb;
  border-radius: 8px;
}`,
  language: 'css'
});

return code;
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
    this.markdownContent = "---\ntitle: CodeVisualizer\nroute: /docs/display/code-visualizer\nnavLabel: CodeVisualizer\nsection: Display\ngroup: Code\norder: 10\ndescription: CodeVisualizer documentation with syntax highlighting and copy scenarios.\ncomponent: CodeVisualizerDocumentation\ngenerate: true\ntags: [code, syntax, highlight, display]\n---\n\n# CodeVisualizer\n\n## Overview\n`CodeVisualizer` displays syntax-highlighted code blocks with a copy-to-clipboard button. Supports JavaScript, HTML, and CSS highlighting with token-based colorization.\n\n## API and Behavior\n- Accepts `value` (code string) and `language` (`javascript`, `html`, `css`, or `js`).\n- Syntax highlighting is applied client-side via token extraction.\n- Copy button writes the raw unformatted code to the clipboard.\n- Button shows visual feedback on success or error.\n\n## Live Preview\n:::component name=\"CodeVisualizer\"\n{\n  \"value\": \"const answer = 42;\\nconsole.log(answer);\",\n  \"language\": \"javascript\"\n}\n:::\n\n## Prop Scenarios\n:::script label=\"JavaScript highlighting\" expected=\"renders JS code with keyword and string colors\"\nconst code = await slice.build('CodeVisualizer', {\n  value: `function greet(name) {\n  const message = \"Hello, \" + name;\n  console.log(message);\n  return message;\n}\n\ngreet(\"World\");`,\n  language: 'javascript'\n});\n\nreturn code;\n:::\n\n:::script label=\"HTML highlighting\" expected=\"renders HTML code with tag and attribute colors\"\nconst code = await slice.build('CodeVisualizer', {\n  value: `<div class=\"container\">\n  <h1>Title</h1>\n  <p>Description here</p>\n</div>`,\n  language: 'html'\n});\n\nreturn code;\n:::\n\n:::script label=\"CSS highlighting\" expected=\"renders CSS with selector and property colors\"\nconst code = await slice.build('CodeVisualizer', {\n  value: `.container {\n  display: flex;\n  gap: 1rem;\n  padding: 2rem;\n  background: #f9fafb;\n  border-radius: 8px;\n}`,\n  language: 'css'\n});\n\nreturn code;\n:::\n\n:::script label=\"Unknown language fallback\" expected=\"renders plain escaped code without colors\"\nconst code = await slice.build('CodeVisualizer', {\n  value: 'some raw text without highlighting',\n  language: 'text'\n});\n\nreturn code;\n:::\n\n## Best Practices\n:::tip\nUse `CodeVisualizer` inside documentation pages or tutorials to show inline code examples with copy support.\n:::\n\n## Pitfalls\n:::warning\nLanguage must match exactly (`javascript`, `html`, or `css`). Unknown languages render unhighlighted escaped text.\n:::\n\n:::related\n- [Json viewer](/docs/display/json-viewer) - Data instead of source.\n- [Html service](/docs/services/html-service) - Markup that must be sanitized first.\n- [Table](/docs/data/table) - Code in a cell.\n:::\n";
    if (true) {
      await this.setupCopyButton();
    }
      {
         const container = this.querySelector('[data-block-id="doc-block-1"]');
         if (container) {
            let props = {};
            if ("{\n  \"value\": \"const answer = 42;\\nconsole.log(answer);\",\n  \"language\": \"javascript\"\n}") {
               try {
                  props = JSON.parse("{\n  \"value\": \"const answer = 42;\\nconsole.log(answer);\",\n  \"language\": \"javascript\"\n}");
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
            body.innerHTML = "<p>Use <code>CodeVisualizer</code> inside documentation pages or tutorials to show inline code examples with copy support.</p>";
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
            body.innerHTML = "<p>Language must match exactly (<code>javascript</code>, <code>html</code>, or <code>css</code>). Unknown languages render unhighlighted escaped text.</p>";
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
