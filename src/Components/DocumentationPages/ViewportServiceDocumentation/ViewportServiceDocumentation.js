export default class ViewportServiceDocumentation extends HTMLElement {
  constructor(props) {
    super();
    slice.attachTemplate(this);
    slice.controller.setComponentProps(this, props);
     this.debuggerProps = [];
     this._inlineLinks = [];
     this.scriptScenarios = [];
  }

  async init() {
    this.markdownPath = "viewport-service.md";
    this.markdownContent = "---\ntitle: ViewportService\nroute: /docs/services/viewport-service\nnavLabel: ViewportService\nsection: Services\ngroup: Interaction\norder: 70\ndescription: Headless responsive viewport service with reactive breakpoints, matchMedia subscriptions, visualViewport keyboard detection, ResizeObserver, IntersectionObserver, and scroll-spy helpers.\ncomponent: ViewportServiceDocumentation\ngenerate: true\ntags: [service, viewport, responsive, breakpoints, matchMedia, resizeObserver, intersectionObserver, scrollSpy]\n---\n\n# ViewportService\n\n## Overview\n\n`ViewportService` centralizes browser viewport state and DOM observation behind a single headless API with automatic cleanup in `beforeDestroy()`. Instead of scattering `window.resize`, `matchMedia`, `ResizeObserver`, and `IntersectionObserver` listeners across components, you read reactive breakpoints (`xs`–`2xl`), orientation, `prefers-reduced-motion`, `prefers-color-scheme`, mobile soft-keyboard state via `visualViewport`, and element visibility from one service.\n\n```javascript title=\"React to breakpoints and element size changes\"\nconst viewport = await slice.build('ViewportService', {\n   singleton: true,\n   onBreakpointChange: (next, prev) => {\n      console.log(`Breakpoint changed: ${prev} -> ${next}`);\n   },\n});\n\nif (viewport.isBelow('md')) {\n   // Switch to compact mobile layout\n}\n\nconst stopResize = viewport.observeResize('#chart-container', ({ width, height }) => {\n   resizeChart(width, height);\n});\n```\n\n## Live Demo\n\nResize your browser window or drag the box width below to inspect live viewport state, breakpoint helpers, and `ResizeObserver` tracking.\n\n```javascript slice-demo\nconst wrapper = document.createElement('div');\nwrapper.style.cssText = 'display:grid;gap:14px;';\n\nconst stats = document.createElement('div');\nstats.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;';\n\nconst vp = await slice.build('ViewportService', { throttle: 50 });\n\nfunction renderStats(snap) {\n   const cells = [\n      ['Viewport', `${snap.width} × ${snap.height}px`],\n      ['Breakpoint', snap.breakpoint.toUpperCase()],\n      ['Orientation', snap.orientation],\n      ['Color Scheme', snap.colorScheme],\n      ['Reduced Motion', snap.reducedMotion ? 'Yes' : 'No'],\n      ['Coarse Pointer', snap.coarsePointer ? 'Touch' : 'Fine'],\n   ];\n   stats.innerHTML = cells\n      .map(([k, v]) => `\n         <div style=\"padding:10px 12px;border-radius:10px;border:1px solid var(--border-color,#e2e8f0);background:var(--secondary-background-color,#f8fafc);\">\n            <div style=\"font-size:11px;opacity:0.7;text-transform:uppercase;letter-spacing:0.04em;\">${k}</div>\n            <div style=\"font-size:15px;font-weight:700;margin-top:2px;\">${v}</div>\n         </div>\n      `)\n      .join('');\n}\n\nrenderStats(vp.getSnapshot());\nconst unwatch = vp.watch(renderStats);\n\nconst boxWrap = document.createElement('div');\nboxWrap.style.cssText = 'display:grid;gap:8px;';\n\nconst boxLabel = document.createElement('div');\nboxLabel.style.cssText = 'font-size:13px;font-weight:600;';\nboxLabel.textContent = 'ResizeObserver target: measuring...';\n\nconst resizable = document.createElement('div');\nresizable.style.cssText = 'resize:horizontal;overflow:auto;min-width:160px;max-width:100%;width:280px;padding:14px;border-radius:10px;border:2px dashed var(--primary-color,#3b82f6);background:var(--primary-background-color,#fff);font-size:13px;';\nresizable.textContent = 'Drag the bottom-right corner to resize this container.';\n\nconst stopResize = vp.observeResize(resizable, ({ width, height }) => {\n   boxLabel.textContent = `ResizeObserver target: ${Math.round(width)} × ${Math.round(height)}px`;\n});\n\nboxWrap.append(boxLabel, resizable);\nwrapper.append(stats, boxWrap);\n\ncontainer.appendChild(wrapper);\n```\n\n## Breakpoint Helpers\n\nThe default scale matches standard responsive tiers (`xs: 0`, `sm: 640`, `md: 768`, `lg: 1024`, `xl: 1280`, `2xl: 1536`) and can be overridden via the `breakpoints` prop.\n\n- `viewport.is(name)` — returns `true` when `name` is the exact active breakpoint.\n- `viewport.isAtLeast(name)` / `viewport.up(name)` — returns `true` when `width >= breakpoints[name]`.\n- `viewport.isBelow(name)` / `viewport.down(name)` — returns `true` when `width < breakpoints[name]`.\n- `viewport.between(minName, maxName)` — returns `true` when `width` falls inside `[minName, maxName)`.\n\n## Media Queries, Observers & Scroll-Spy\n\nAll subscriptions created through `ViewportService` return a cleanup function and are also automatically disconnected if the service is destroyed.\n\n```javascript title=\"Observe intersection once and run scroll-spy on page sections\"\n// Lazy-reveal an element once it enters the viewport\nconst stopOnce = viewport.observeIntersection(\n   '#analytics-card',\n   ({ isIntersecting }) => {\n      if (isIntersecting) loadAnalyticsWidget();\n   },\n   { once: true, rootMargin: '120px' }\n);\n\n// Highlight active navigation link as the user scrolls\nconst stopSpy = viewport.scrollSpy('section[data-nav]', (activeEl, index) => {\n   highlightNavItem(activeEl.id, index);\n});\n\n// Watch a custom media query\nconst mq = viewport.matchMedia('(orientation: landscape)', (matches) => {\n   console.log('Landscape:', matches);\n});\n```\n\n## Slice Events\n\nWhen `emitEvents` is enabled (the default), `ViewportService` publishes three events on `slice.events`:\n\n- `viewport:change` — emitted with the full viewport snapshot on any dimension, orientation, or user-preference change.\n- `viewport:breakpoint` — emitted with `{ breakpoint, previous, snapshot }` when crossing a breakpoint threshold.\n- `viewport:orientation` — emitted with `{ orientation, previous, snapshot }` when switching between `'portrait'` and `'landscape'`.\n\n:::note\nUse `singleton: true` when sharing a single `ViewportService` across an application so only one `window.resize` listener runs globally.\n:::\n";
    if (true) {
      await this.setupCopyButton();
    }
      {
         const container = this.querySelector('[data-block-id="doc-block-1"]');
         if (container) {
            const code = await slice.build('CodeVisualizer', {
               value: "const viewport = await slice.build('ViewportService', {\n   singleton: true,\n   onBreakpointChange: (next, prev) => {\n      console.log(`Breakpoint changed: ${prev} -> ${next}`);\n   },\n});\n\nif (viewport.isBelow('md')) {\n   // Switch to compact mobile layout\n}\n\nconst stopResize = viewport.observeResize('#chart-container', ({ width, height }) => {\n   resizeChart(width, height);\n});",
               language: "javascript"
            });
            if ("React to breakpoints and element size changes") {
               const label = document.createElement('div');
               label.classList.add('code-block-title');
               label.textContent = "React to breakpoints and element size changes";
               container.appendChild(label);
            }
            container.appendChild(code);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-2"]');
         if (container) {
            const code = await slice.build('CodeVisualizer', {
               value: "const wrapper = document.createElement('div');\nwrapper.style.cssText = 'display:grid;gap:14px;';\n\nconst stats = document.createElement('div');\nstats.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;';\n\nconst vp = await slice.build('ViewportService', { throttle: 50 });\n\nfunction renderStats(snap) {\n   const cells = [\n      ['Viewport', `${snap.width} × ${snap.height}px`],\n      ['Breakpoint', snap.breakpoint.toUpperCase()],\n      ['Orientation', snap.orientation],\n      ['Color Scheme', snap.colorScheme],\n      ['Reduced Motion', snap.reducedMotion ? 'Yes' : 'No'],\n      ['Coarse Pointer', snap.coarsePointer ? 'Touch' : 'Fine'],\n   ];\n   stats.innerHTML = cells\n      .map(([k, v]) => `\n         <div style=\"padding:10px 12px;border-radius:10px;border:1px solid var(--border-color,#e2e8f0);background:var(--secondary-background-color,#f8fafc);\">\n            <div style=\"font-size:11px;opacity:0.7;text-transform:uppercase;letter-spacing:0.04em;\">${k}</div>\n            <div style=\"font-size:15px;font-weight:700;margin-top:2px;\">${v}</div>\n         </div>\n      `)\n      .join('');\n}\n\nrenderStats(vp.getSnapshot());\nconst unwatch = vp.watch(renderStats);\n\nconst boxWrap = document.createElement('div');\nboxWrap.style.cssText = 'display:grid;gap:8px;';\n\nconst boxLabel = document.createElement('div');\nboxLabel.style.cssText = 'font-size:13px;font-weight:600;';\nboxLabel.textContent = 'ResizeObserver target: measuring...';\n\nconst resizable = document.createElement('div');\nresizable.style.cssText = 'resize:horizontal;overflow:auto;min-width:160px;max-width:100%;width:280px;padding:14px;border-radius:10px;border:2px dashed var(--primary-color,#3b82f6);background:var(--primary-background-color,#fff);font-size:13px;';\nresizable.textContent = 'Drag the bottom-right corner to resize this container.';\n\nconst stopResize = vp.observeResize(resizable, ({ width, height }) => {\n   boxLabel.textContent = `ResizeObserver target: ${Math.round(width)} × ${Math.round(height)}px`;\n});\n\nboxWrap.append(boxLabel, resizable);\nwrapper.append(stats, boxWrap);\n\ncontainer.appendChild(wrapper);",
               language: "javascript"
            });
            if (null) {
               const label = document.createElement('div');
               label.classList.add('code-block-title');
               label.textContent = null;
               container.appendChild(label);
            }
            container.appendChild(code);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-3"]');
         if (container) {
            const code = await slice.build('CodeVisualizer', {
               value: "// Lazy-reveal an element once it enters the viewport\nconst stopOnce = viewport.observeIntersection(\n   '#analytics-card',\n   ({ isIntersecting }) => {\n      if (isIntersecting) loadAnalyticsWidget();\n   },\n   { once: true, rootMargin: '120px' }\n);\n\n// Highlight active navigation link as the user scrolls\nconst stopSpy = viewport.scrollSpy('section[data-nav]', (activeEl, index) => {\n   highlightNavItem(activeEl.id, index);\n});\n\n// Watch a custom media query\nconst mq = viewport.matchMedia('(orientation: landscape)', (matches) => {\n   console.log('Landscape:', matches);\n});",
               language: "javascript"
            });
            if ("Observe intersection once and run scroll-spy on page sections") {
               const label = document.createElement('div');
               label.classList.add('code-block-title');
               label.textContent = "Observe intersection once and run scroll-spy on page sections";
               container.appendChild(label);
            }
            container.appendChild(code);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-4"]');
         if (container) {
            const body = document.createElement('div');
            body.className = 'doc-callout-body';
            body.innerHTML = "<p>Use <code>singleton: true</code> when sharing a single <code>ViewportService</code> across an application so only one <code>window.resize</code> listener runs globally.</p>";
            const callout = await slice.build('Callout', {
               tone: "neutral",
               variant: "ghost",
               title: "Note",
               content: Array.from(body.childNodes)
            });
            container.appendChild(callout || body);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-5"]');
         if (container) {
            let props = {};
            if ("{\"props\":[{\"path\":\"breakpoints\",\"type\":\"object\",\"required\":false,\"default\":\"{\\\"xs\\\":0,\\\"sm\\\":640,\\\"md\\\":768,\\\"lg\\\":1024,\\\"xl\\\":1280,\\\"2xl\\\":1536}\",\"allowedValues\":[]},{\"path\":\"throttle\",\"type\":\"number\",\"required\":false,\"default\":\"100\",\"allowedValues\":[]},{\"path\":\"emitEvents\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"onChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onBreakpointChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}") {
               try {
                  props = JSON.parse("{\"props\":[{\"path\":\"breakpoints\",\"type\":\"object\",\"required\":false,\"default\":\"{\\\"xs\\\":0,\\\"sm\\\":640,\\\"md\\\":768,\\\"lg\\\":1024,\\\"xl\\\":1280,\\\"2xl\\\":1536}\",\"allowedValues\":[]},{\"path\":\"throttle\",\"type\":\"number\",\"required\":false,\"default\":\"100\",\"allowedValues\":[]},{\"path\":\"emitEvents\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"onChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onBreakpointChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}");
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

    const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;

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
          const fn = new AsyncFunction('component', 'slice', 'document', 'mount', scenario.content);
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
  }}

customElements.define('slice-viewportservicedocumentation', ViewportServiceDocumentation);
