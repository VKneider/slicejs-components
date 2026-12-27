export default class PullToRefreshServiceDocumentation extends HTMLElement {
  constructor(props) {
    super();
    slice.attachTemplate(this);
    slice.controller.setComponentProps(this, props);
     this.debuggerProps = [];
     this._inlineLinks = [];
     this.scriptScenarios = [
    {
      label: "Scrollable feed with pull-to-refresh",
      expected: "Drag down from the top of the feed (or click Simulate Refresh) to reload items with rubber-band physics",
      kind: "script",
      content: "const ptr = await slice.build('PullToRefreshService', { sliceId: 'demo-ptr-feed', threshold: 60 });\n\nconst wrap = document.createElement('div');\nwrap.style.cssText = 'display:flex;flex-direction:column;gap:10px;max-width:440px;width:100%;';\n\nconst feed = document.createElement('div');\nfeed.style.cssText = 'height:220px;overflow-y:auto;border-radius:14px;border:1px solid var(--medium-color);background:var(--primary-background-color);touch-action:pan-y;user-select:none;cursor:grab;';\n\nlet count = 1;\nconst renderItems = () => {\n   const list = feed.querySelector('.ptr-demo-items') || document.createElement('div');\n   list.className = 'ptr-demo-items';\n   list.style.cssText = 'display:flex;flex-direction:column;gap:8px;padding:12px;';\n   list.textContent = '';\n   for (let i = 0; i < 4; i++) {\n      const item = document.createElement('div');\n      item.style.cssText = 'padding:10px 12px;border-radius:10px;background:var(--secondary-background-color);border:1px solid var(--medium-color);font-size:.86rem;';\n      item.textContent = `Feed batch #${count} · Update ${i + 1}`;\n      list.appendChild(item);\n   }\n   if (!list.parentNode) feed.appendChild(list);\n};\nrenderItems();\n\nconst handle = ptr.attach(feed, {\n   onRefresh: async () => {\n      await new Promise((r) => setTimeout(r, 600));\n      count += 1;\n      renderItems();\n   },\n});\n\nconst simBtn = await slice.build('Button', {\n   value: 'Trigger refresh()',\n   variant: 'outlined',\n   onClick: () => handle.refresh(),\n});\n\nwrap.append(feed, simBtn);\nreturn wrap;",
      run: async function (component, slice, document, mount) {
const ptr = await slice.build('PullToRefreshService', { sliceId: 'demo-ptr-feed', threshold: 60 });

const wrap = document.createElement('div');
wrap.style.cssText = 'display:flex;flex-direction:column;gap:10px;max-width:440px;width:100%;';

const feed = document.createElement('div');
feed.style.cssText = 'height:220px;overflow-y:auto;border-radius:14px;border:1px solid var(--medium-color);background:var(--primary-background-color);touch-action:pan-y;user-select:none;cursor:grab;';

let count = 1;
const renderItems = () => {
   const list = feed.querySelector('.ptr-demo-items') || document.createElement('div');
   list.className = 'ptr-demo-items';
   list.style.cssText = 'display:flex;flex-direction:column;gap:8px;padding:12px;';
   list.textContent = '';
   for (let i = 0; i < 4; i++) {
      const item = document.createElement('div');
      item.style.cssText = 'padding:10px 12px;border-radius:10px;background:var(--secondary-background-color);border:1px solid var(--medium-color);font-size:.86rem;';
      item.textContent = `Feed batch #${count} · Update ${i + 1}`;
      list.appendChild(item);
   }
   if (!list.parentNode) feed.appendChild(list);
};
renderItems();

const handle = ptr.attach(feed, {
   onRefresh: async () => {
      await new Promise((r) => setTimeout(r, 600));
      count += 1;
      renderItems();
   },
});

const simBtn = await slice.build('Button', {
   value: 'Trigger refresh()',
   variant: 'outlined',
   onClick: () => handle.refresh(),
});

wrap.append(feed, simBtn);
return wrap;
}
    }
  ];
  }

  async init() {
    this.markdownPath = "pull-to-refresh-service.md";
    this.markdownContent = "---\ntitle: PullToRefreshService\nroute: /docs/services/pull-to-refresh-service\nnavLabel: PullToRefreshService\nsection: Services\ngroup: Interaction\norder: 67\ndescription: Headless pull-to-refresh service that attaches to any scrollable container with rubber-band physics, async refresh locking, and an optional lightweight indicator.\ncomponent: PullToRefreshServiceDocumentation\ngenerate: true\ntags: [service, pull-to-refresh, mobile, touch, scroll, gesture, headless, feed]\n---\n\n# PullToRefreshService\n\n## Overview\n\n`PullToRefreshService` is a headless interaction service (following the same pattern as `DragDropService` and `InfiniteScrollService`) that adds mobile pull-to-refresh behavior to any scrollable container without duplicating gesture math. Use it with its lightweight built-in indicator for a quick drop-in, or pass `indicator: false` and drive your own custom UI from `onPull({ distance, progress, state })`.\n\n```javascript title=\"Attach pull-to-refresh to a feed container\"\nconst ptr = await slice.build('PullToRefreshService', { singleton: true });\n\nptr.attach(this.$feed, {\n   owner: this,\n   threshold: 72,\n   onPull: ({ progress, state }) => this.updateCustomHeader(progress, state),\n   onRefresh: async () => {\n      await this.reloadMessages();\n   },\n});\n```\n\n## API\n\n- `attach(container, options?) -> { detach(), refresh() }` — binds pointer-based pull-to-refresh to `container` (only engages when `scrollTop <= 0`).\n  - `onRefresh({ container })` — async callback executed when released past `threshold`; concurrent refreshes are blocked until it resolves.\n  - `onPull({ distance, progress, state, container })` — live telemetry on every move (`progress` in `0..1`, `state` in `'idle' | 'pulling' | 'ready' | 'refreshing' | 'done'`).\n  - `indicator` — `true` (default) mounts a lightweight localized indicator; `false` keeps the service 100% headless.\n  - `owner` — Slice component instance for automatic pruning when destroyed.\n- `detach(container)` — removes listeners and any injected indicator from `container`.\n- `activeCount` — count of currently attached containers.\n- `beforeDestroy()` — detaches all containers synchronously.\n\n## Prop Scenarios\n\n:::script label=\"Scrollable feed with pull-to-refresh\" expected=\"Drag down from the top of the feed (or click Simulate Refresh) to reload items with rubber-band physics\"\nconst ptr = await slice.build('PullToRefreshService', { sliceId: 'demo-ptr-feed', threshold: 60 });\n\nconst wrap = document.createElement('div');\nwrap.style.cssText = 'display:flex;flex-direction:column;gap:10px;max-width:440px;width:100%;';\n\nconst feed = document.createElement('div');\nfeed.style.cssText = 'height:220px;overflow-y:auto;border-radius:14px;border:1px solid var(--medium-color);background:var(--primary-background-color);touch-action:pan-y;user-select:none;cursor:grab;';\n\nlet count = 1;\nconst renderItems = () => {\n   const list = feed.querySelector('.ptr-demo-items') || document.createElement('div');\n   list.className = 'ptr-demo-items';\n   list.style.cssText = 'display:flex;flex-direction:column;gap:8px;padding:12px;';\n   list.textContent = '';\n   for (let i = 0; i < 4; i++) {\n      const item = document.createElement('div');\n      item.style.cssText = 'padding:10px 12px;border-radius:10px;background:var(--secondary-background-color);border:1px solid var(--medium-color);font-size:.86rem;';\n      item.textContent = `Feed batch #${count} · Update ${i + 1}`;\n      list.appendChild(item);\n   }\n   if (!list.parentNode) feed.appendChild(list);\n};\nrenderItems();\n\nconst handle = ptr.attach(feed, {\n   onRefresh: async () => {\n      await new Promise((r) => setTimeout(r, 600));\n      count += 1;\n      renderItems();\n   },\n});\n\nconst simBtn = await slice.build('Button', {\n   value: 'Trigger refresh()',\n   variant: 'outlined',\n   onClick: () => handle.refresh(),\n});\n\nwrap.append(feed, simBtn);\nreturn wrap;\n:::\n\n## Best Practices\n\n- Set `indicator: false` when you want to animate a custom brand logo, skeleton, or progress ring using the `progress` (`0..1`) value from `onPull`.\n- Pass `owner: this` when attaching inside a Slice component so bindings clean up automatically if the component is destroyed.\n\n:::related\nInfiniteScrollService, GestureService, DragDropService, DataList\n:::\n";
    if (true) {
      await this.setupCopyButton();
    }
      {
         const container = this.querySelector('[data-block-id="doc-block-1"]');
         if (container) {
            const code = await slice.build('CodeVisualizer', {
               value: "const ptr = await slice.build('PullToRefreshService', { singleton: true });\n\nptr.attach(this.$feed, {\n   owner: this,\n   threshold: 72,\n   onPull: ({ progress, state }) => this.updateCustomHeader(progress, state),\n   onRefresh: async () => {\n      await this.reloadMessages();\n   },\n});",
               language: "javascript"
            });
            if ("Attach pull-to-refresh to a feed container") {
               const label = document.createElement('div');
               label.classList.add('code-block-title');
               label.textContent = "Attach pull-to-refresh to a feed container";
               container.appendChild(label);
            }
            container.appendChild(code);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-3"]');
         if (container) {
            let props = {};
            if ("{\"props\":[{\"path\":\"threshold\",\"type\":\"number\",\"required\":false,\"default\":\"72\",\"allowedValues\":[]},{\"path\":\"maxPull\",\"type\":\"number\",\"required\":false,\"default\":\"130\",\"allowedValues\":[]},{\"path\":\"resistance\",\"type\":\"number\",\"required\":false,\"default\":\"0.5\",\"allowedValues\":[]},{\"path\":\"indicator\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"pullText\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"releaseText\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"refreshingText\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]}]}") {
               try {
                  props = JSON.parse("{\"props\":[{\"path\":\"threshold\",\"type\":\"number\",\"required\":false,\"default\":\"72\",\"allowedValues\":[]},{\"path\":\"maxPull\",\"type\":\"number\",\"required\":false,\"default\":\"130\",\"allowedValues\":[]},{\"path\":\"resistance\",\"type\":\"number\",\"required\":false,\"default\":\"0.5\",\"allowedValues\":[]},{\"path\":\"indicator\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"pullText\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"releaseText\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"refreshingText\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]}]}");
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
      () => slice.build("Button", props),
      () => slice.build("PullToRefreshService", props)
    ];
  }
}

customElements.define('slice-pulltorefreshservicedocumentation', PullToRefreshServiceDocumentation);
