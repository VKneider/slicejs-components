export default class ErrorStateDocumentation extends HTMLElement {
  constructor(props) {
    super();
    slice.attachTemplate(this);
    slice.controller.setComponentProps(this, props);
     this.debuggerProps = [];
     this._inlineLinks = [];
     this.scriptScenarios = [
    {
      label: "Page-level fetch failure with retry",
      expected: "a danger error state with code pill, async loading retry button and secondary action",
      kind: "script",
      content: "let attempts = 0;\nconst status = document.createElement('p');\nstatus.style.cssText = 'font-family:system-ui,sans-serif;font-size:.8rem;color:var(--font-secondary-color);margin-top:8px;text-align:center;';\nstatus.textContent = 'Click Retry to see the built-in loading and reentrancy guard.';\n\nconst err = await slice.build('ErrorState', {\n  tone: 'danger',\n  surface: 'card',\n  title: 'Could not load invoices',\n  description: 'The billing service timed out before responding. Your data is safe — try again in a moment.',\n  code: 'HTTP 504 · TIMEOUT',\n  retryLabel: 'Retry now',\n  onRetry: async () => {\n    attempts += 1;\n    await new Promise((r) => setTimeout(r, 450));\n    status.textContent = `Retry completed (attempt ${attempts}).`;\n  },\n  secondaryLabel: 'Back to dashboard',\n  onSecondary: () => { status.textContent = 'Secondary escape action triggered.'; },\n});\n\nmount(err);\nmount(status);",
      run: async function (component, slice, document, mount) {
let attempts = 0;
const status = document.createElement('p');
status.style.cssText = 'font-family:system-ui,sans-serif;font-size:.8rem;color:var(--font-secondary-color);margin-top:8px;text-align:center;';
status.textContent = 'Click Retry to see the built-in loading and reentrancy guard.';

const err = await slice.build('ErrorState', {
  tone: 'danger',
  surface: 'card',
  title: 'Could not load invoices',
  description: 'The billing service timed out before responding. Your data is safe — try again in a moment.',
  code: 'HTTP 504 · TIMEOUT',
  retryLabel: 'Retry now',
  onRetry: async () => {
    attempts += 1;
    await new Promise((r) => setTimeout(r, 450));
    status.textContent = `Retry completed (attempt ${attempts}).`;
  },
  secondaryLabel: 'Back to dashboard',
  onSecondary: () => { status.textContent = 'Secondary escape action triggered.'; },
});

mount(err);
mount(status);
}
    },
    {
      label: "Inline widget warning",
      expected: "a compact horizontal warning bar with an inline retry button",
      kind: "script",
      content: "return await slice.build('ErrorState', {\n  tone: 'warning',\n  surface: 'inline',\n  size: 'sm',\n  title: 'Live metrics unavailable',\n  description: 'Showing cached snapshot from 5 minutes ago.',\n  retryLabel: 'Refresh',\n  onRetry: async () => new Promise((r) => setTimeout(r, 300)),\n});",
      run: async function (component, slice, document, mount) {
return await slice.build('ErrorState', {
  tone: 'warning',
  surface: 'inline',
  size: 'sm',
  title: 'Live metrics unavailable',
  description: 'Showing cached snapshot from 5 minutes ago.',
  retryLabel: 'Refresh',
  onRetry: async () => new Promise((r) => setTimeout(r, 300)),
});
}
    },
    {
      label: "Neutral fallback without code",
      expected: "a quiet neutral error block",
      kind: "script",
      content: "return await slice.build('ErrorState', {\n  tone: 'neutral',\n  size: 'sm',\n  title: 'Preview unavailable',\n  description: 'This file format cannot be rendered in the browser.',\n});",
      run: async function (component, slice, document, mount) {
return await slice.build('ErrorState', {
  tone: 'neutral',
  size: 'sm',
  title: 'Preview unavailable',
  description: 'This file format cannot be rendered in the browser.',
});
}
    }
  ];
  }

  async init() {
    this.markdownPath = "error-state.md";
    this.markdownContent = "---\ntitle: ErrorState\nroute: /docs/display/error-state\nnavLabel: ErrorState\nsection: Display\ngroup: Basic\norder: 25\ndescription: The recoverable failure state for page and widget fetches, with tone, surface, error code, retry reentrancy protection and secondary escape action.\ncomponent: ErrorStateDocumentation\ngenerate: true\ntags: [error, failure, retry, fallback, state]\n---\n\n# ErrorState\n\n## Overview\n\nThe sibling to [EmptyState](/docs/display/empty-state) for when a view or widget **failed to load**.\nUse `EmptyState` when an absence is expected (\"No messages yet\"), and `ErrorState` when a request\nbroke and the user needs a clear recovery path.\n\n`ErrorState` pairs a semantic `tone`, optional technical `code`, a built-in reentrancy-guarded retry\naction (automatically driving `Button.loading` while your async retry runs), and an optional\nsecondary escape route or callback.\n\n## API\n\n- `tone` (`'danger' | 'warning' | 'neutral'`, default `'danger'`) — semantic severity and accent color. (`variant` is accepted as a deprecated alias.)\n- `surface` (`'plain' | 'card' | 'inline'`, default `'plain'`) — `'plain'` for full sections, `'card'` for bordered panels, `'inline'` for compact horizontal widget errors.\n- `size` (`'md' | 'sm'`, default `'md'`) — spacing and icon density.\n- `icon` (string, default `''`) — `Icon` name; empty picks the tone's default icon; `false` or `'none'` hides the icon.\n- `iconSize` (string, default `'large'`)\n- `title` (string) — error heading. Hidden when empty.\n- `description` (string) — human-readable explanation. Hidden when empty.\n- `code` (string) — optional monospace status/error code pill (e.g. `'HTTP 503'`). Hidden when empty.\n- `retryLabel` (string) — label for the retry `Button`. Defaults to localized `'Retry'` when `onRetry` is provided.\n- `onRetry` (function) — async or sync retry handler. Guarded against double-clicks while running and toggles `loading: true` on the retry button automatically.\n- `secondaryLabel` (string) — label for the optional secondary action `Button`.\n- `secondaryRoute` (string) — route navigated by the secondary button.\n- `onSecondary` (function) — secondary click handler (**wins over `secondaryRoute`**).\n\n## Prop Scenarios\n\n:::script label=\"Page-level fetch failure with retry\" expected=\"a danger error state with code pill, async loading retry button and secondary action\"\nlet attempts = 0;\nconst status = document.createElement('p');\nstatus.style.cssText = 'font-family:system-ui,sans-serif;font-size:.8rem;color:var(--font-secondary-color);margin-top:8px;text-align:center;';\nstatus.textContent = 'Click Retry to see the built-in loading and reentrancy guard.';\n\nconst err = await slice.build('ErrorState', {\n  tone: 'danger',\n  surface: 'card',\n  title: 'Could not load invoices',\n  description: 'The billing service timed out before responding. Your data is safe — try again in a moment.',\n  code: 'HTTP 504 · TIMEOUT',\n  retryLabel: 'Retry now',\n  onRetry: async () => {\n    attempts += 1;\n    await new Promise((r) => setTimeout(r, 450));\n    status.textContent = `Retry completed (attempt ${attempts}).`;\n  },\n  secondaryLabel: 'Back to dashboard',\n  onSecondary: () => { status.textContent = 'Secondary escape action triggered.'; },\n});\n\nmount(err);\nmount(status);\n:::\n\n:::script label=\"Inline widget warning\" expected=\"a compact horizontal warning bar with an inline retry button\"\nreturn await slice.build('ErrorState', {\n  tone: 'warning',\n  surface: 'inline',\n  size: 'sm',\n  title: 'Live metrics unavailable',\n  description: 'Showing cached snapshot from 5 minutes ago.',\n  retryLabel: 'Refresh',\n  onRetry: async () => new Promise((r) => setTimeout(r, 300)),\n});\n:::\n\n:::script label=\"Neutral fallback without code\" expected=\"a quiet neutral error block\"\nreturn await slice.build('ErrorState', {\n  tone: 'neutral',\n  size: 'sm',\n  title: 'Preview unavailable',\n  description: 'This file format cannot be rendered in the browser.',\n});\n:::\n\n## Best Practices\n\n:::tip\nKeep the title plain-language (\"Could not load orders\") and put technical identifiers (`HTTP 503`,\n`ERR_NETWORK`) in `code` so support teams can diagnose issues without scaring non-technical users.\n:::\n\n## Pitfalls\n\n:::warning\nNever render `EmptyState` inside a `catch` block: an empty list that failed to fetch looks like data\nloss. Use `ErrorState` with `onRetry` so the user can recover without reloading the whole app.\n:::\n\n:::related\n- [EmptyState](/docs/display/empty-state) - Expected absence of data (zero-state).\n- [Alert](/docs/feedback/alert) - Inline banners and undo notifications.\n- [Button](/docs/input/button) - Action triggers with native `loading` state.\n:::\n";
    if (true) {
      await this.setupCopyButton();
    }
      {
         const container = this.querySelector('[data-block-id="doc-block-4"]');
         if (container) {
            const body = document.createElement('div');
            body.className = 'doc-callout-body';
            body.innerHTML = "<p>Keep the title plain-language (\"Could not load orders\") and put technical identifiers (<code>HTTP 503</code>, <code>ERR_NETWORK</code>) in <code>code</code> so support teams can diagnose issues without scaring non-technical users.</p>";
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
         const container = this.querySelector('[data-block-id="doc-block-5"]');
         if (container) {
            const body = document.createElement('div');
            body.className = 'doc-callout-body';
            body.innerHTML = "<p>Never render <code>EmptyState</code> inside a <code>catch</code> block: an empty list that failed to fetch looks like data loss. Use <code>ErrorState</code> with <code>onRetry</code> so the user can recover without reloading the whole app.</p>";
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
         const container = this.querySelector('[data-block-id="doc-block-6"]');
         if (container) {
            const items = [{"title":"EmptyState","path":"/docs/display/empty-state","text":"Expected absence of data (zero-state)."},{"title":"Alert","path":"/docs/feedback/alert","text":"Inline banners and undo notifications."},{"title":"Button","path":"/docs/input/button","text":"Action triggers with native loading state."}];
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
         const container = this.querySelector('[data-block-id="doc-block-7"]');
         if (container) {
            let props = {};
            if ("{\"props\":[{\"path\":\"icon\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"iconSize\",\"type\":\"string\",\"required\":false,\"default\":\"large\",\"allowedValues\":[]},{\"path\":\"title\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"description\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"code\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"tone\",\"type\":\"string\",\"required\":false,\"default\":\"danger\",\"allowedValues\":[\"danger\",\"warning\",\"neutral\"]},{\"path\":\"variant\",\"type\":\"string\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"size\",\"type\":\"string\",\"required\":false,\"default\":\"md\",\"allowedValues\":[\"md\",\"sm\"]},{\"path\":\"surface\",\"type\":\"string\",\"required\":false,\"default\":\"plain\",\"allowedValues\":[\"plain\",\"card\",\"inline\"]},{\"path\":\"retryLabel\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"onRetry\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"secondaryLabel\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"secondaryRoute\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"onSecondary\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}") {
               try {
                  props = JSON.parse("{\"props\":[{\"path\":\"icon\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"iconSize\",\"type\":\"string\",\"required\":false,\"default\":\"large\",\"allowedValues\":[]},{\"path\":\"title\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"description\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"code\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"tone\",\"type\":\"string\",\"required\":false,\"default\":\"danger\",\"allowedValues\":[\"danger\",\"warning\",\"neutral\"]},{\"path\":\"variant\",\"type\":\"string\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"size\",\"type\":\"string\",\"required\":false,\"default\":\"md\",\"allowedValues\":[\"md\",\"sm\"]},{\"path\":\"surface\",\"type\":\"string\",\"required\":false,\"default\":\"plain\",\"allowedValues\":[\"plain\",\"card\",\"inline\"]},{\"path\":\"retryLabel\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"onRetry\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"secondaryLabel\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"secondaryRoute\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"onSecondary\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}");
               } catch (error) {
                  console.warn('Invalid component props JSON:', error);
               }
            }
            const component = await slice.build('PropsTable', props);
            container.appendChild(component);
         }
       }
      {
         const links = [{"text":"EmptyState","path":"/docs/display/empty-state"}];
         for (const [index, linkProps] of links.entries()) {
            const placeholder = this.querySelector('[data-inline-link="' + index + '"]');
            if (!placeholder) continue;
            const link = await slice.build('Link', linkProps);
            placeholder.replaceWith(link);
            this._inlineLinks.push(link);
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
      () => slice.build("ErrorState", props)
    ];
  }
}

customElements.define('slice-errorstatedocumentation', ErrorStateDocumentation);
