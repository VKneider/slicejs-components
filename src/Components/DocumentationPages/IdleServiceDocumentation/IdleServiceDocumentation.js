export default class IdleServiceDocumentation extends HTMLElement {
  constructor(props) {
    super();
    slice.attachTemplate(this);
    slice.controller.setComponentProps(this, props);
     this.debuggerProps = [];
     this._inlineLinks = [];
     this.scriptScenarios = [
    {
      label: "Live 5-second inactivity detector",
      expected: "Stop moving the pointer over the page for 3s to enter Warning, and 5s to enter Idle. Click Reset or interact to return to Active.",
      kind: "script",
      content: "const svc = await slice.build('IdleService', {\n   sliceId: 'demo-idle-live',\n   timeout: 5000,\n   warningBefore: 2000,\n   throttle: 250,\n});\n\nconst wrap = document.createElement('div');\nwrap.style.cssText = 'display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:14px 16px;border-radius:12px;border:1px solid var(--medium-color);background:var(--secondary-background-color);max-width:500px;width:100%;';\n\nconst pill = document.createElement('span');\npill.style.cssText = 'padding:4px 12px;border-radius:999px;font-size:.8rem;font-weight:700;background:var(--success-color, #16a34a);color:#fff;';\npill.textContent = 'ACTIVE';\n\nconst info = document.createElement('span');\ninfo.style.cssText = 'font-size:.85rem;color:var(--font-secondary-color);flex:1;';\ninfo.textContent = 'Timeout: 5s (warning at 3s)';\n\nconst syncUI = (status) => {\n   const colors = {\n      active: 'var(--success-color, #16a34a)',\n      warning: 'var(--warning-color, #d97706)',\n      idle: 'var(--danger-color, #dc2626)',\n   };\n   pill.style.background = colors[status.state] || colors.active;\n   pill.textContent = status.state.toUpperCase();\n};\n\nsvc.watch(syncUI);\n\nconst resetBtn = await slice.build('Button', {\n   value: 'Reset Timer',\n   variant: 'outlined',\n   onClick: () => svc.reset(),\n});\n\nwrap.append(pill, info, resetBtn);\nreturn wrap;",
      run: async function (component, slice, document, mount) {
const svc = await slice.build('IdleService', {
   sliceId: 'demo-idle-live',
   timeout: 5000,
   warningBefore: 2000,
   throttle: 250,
});

const wrap = document.createElement('div');
wrap.style.cssText = 'display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:14px 16px;border-radius:12px;border:1px solid var(--medium-color);background:var(--secondary-background-color);max-width:500px;width:100%;';

const pill = document.createElement('span');
pill.style.cssText = 'padding:4px 12px;border-radius:999px;font-size:.8rem;font-weight:700;background:var(--success-color, #16a34a);color:#fff;';
pill.textContent = 'ACTIVE';

const info = document.createElement('span');
info.style.cssText = 'font-size:.85rem;color:var(--font-secondary-color);flex:1;';
info.textContent = 'Timeout: 5s (warning at 3s)';

const syncUI = (status) => {
   const colors = {
      active: 'var(--success-color, #16a34a)',
      warning: 'var(--warning-color, #d97706)',
      idle: 'var(--danger-color, #dc2626)',
   };
   pill.style.background = colors[status.state] || colors.active;
   pill.textContent = status.state.toUpperCase();
};

svc.watch(syncUI);

const resetBtn = await slice.build('Button', {
   value: 'Reset Timer',
   variant: 'outlined',
   onClick: () => svc.reset(),
});

wrap.append(pill, info, resetBtn);
return wrap;
}
    }
  ];
  }

  async init() {
    this.markdownPath = "idle-service.md";
    this.markdownContent = "---\ntitle: IdleService\nroute: /docs/services/idle-service\nnavLabel: IdleService\nsection: Services\ngroup: Interaction\norder: 68\ndescription: User inactivity detector with configurable timeout, pre-idle warning window, throttled activity listeners, visibility reconciliation, and Slice event hooks.\ncomponent: IdleServiceDocumentation\ngenerate: true\ntags: [service, idle, inactivity, timeout, session, security, timer, visibility]\n---\n\n# IdleService\n\n## Overview\n\n`IdleService` monitors user activity (`pointerdown`, `pointermove`, `keydown`, `scroll`, `touchstart`) and detects when a session goes idle. It supports a pre-idle warning window (ideal for \"Your session is about to expire\" modals), throttles high-frequency pointer events, and reconciles elapsed time automatically when a background tab returns to focus via `visibilitychange`.\n\n```javascript title=\"Warn 30 seconds before a 5-minute session timeout\"\nconst idle = await slice.build('IdleService', {\n   singleton: true,\n   timeout: 5 * 60 * 1000,\n   warningBefore: 30 * 1000,\n   onWarning: () => showExtendSessionModal(),\n   onIdle: () => logoutUser(),\n   onActive: () => hideExtendSessionModal(),\n});\n```\n\n## API\n\n- `start()` — starts activity listeners and countdown timers (called automatically when `autoStart: true`).\n- `stop()` — removes listeners and cancels pending timers.\n- `reset()` — marks the user active now and restarts the countdown.\n- `watch(componentOrFn, fn?) -> unsubscribe` — subscribes to `'active'`, `'warning'`, and `'idle'` state transitions.\n- `getStatus()` — returns `{ state, idle, warning, running, remainingMs, lastActiveAt }`.\n- `idle` / `warning` / `running` / `remainingMs` / `lastActiveAt` — read-only state getters.\n- Slice events: emits `idle:warning`, `idle:idle`, and `idle:active` on `slice.events`.\n- `beforeDestroy()` — stops timers, removes listeners, and clears watchers synchronously.\n\n## Prop Scenarios\n\n:::script label=\"Live 5-second inactivity detector\" expected=\"Stop moving the pointer over the page for 3s to enter Warning, and 5s to enter Idle. Click Reset or interact to return to Active.\"\nconst svc = await slice.build('IdleService', {\n   sliceId: 'demo-idle-live',\n   timeout: 5000,\n   warningBefore: 2000,\n   throttle: 250,\n});\n\nconst wrap = document.createElement('div');\nwrap.style.cssText = 'display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:14px 16px;border-radius:12px;border:1px solid var(--medium-color);background:var(--secondary-background-color);max-width:500px;width:100%;';\n\nconst pill = document.createElement('span');\npill.style.cssText = 'padding:4px 12px;border-radius:999px;font-size:.8rem;font-weight:700;background:var(--success-color, #16a34a);color:#fff;';\npill.textContent = 'ACTIVE';\n\nconst info = document.createElement('span');\ninfo.style.cssText = 'font-size:.85rem;color:var(--font-secondary-color);flex:1;';\ninfo.textContent = 'Timeout: 5s (warning at 3s)';\n\nconst syncUI = (status) => {\n   const colors = {\n      active: 'var(--success-color, #16a34a)',\n      warning: 'var(--warning-color, #d97706)',\n      idle: 'var(--danger-color, #dc2626)',\n   };\n   pill.style.background = colors[status.state] || colors.active;\n   pill.textContent = status.state.toUpperCase();\n};\n\nsvc.watch(syncUI);\n\nconst resetBtn = await slice.build('Button', {\n   value: 'Reset Timer',\n   variant: 'outlined',\n   onClick: () => svc.reset(),\n});\n\nwrap.append(pill, info, resetBtn);\nreturn wrap;\n:::\n\n## Best Practices\n\n- Combine `IdleService` with `BroadcastService` so activity in one tab resets the idle timer in other open tabs.\n- Always pair `onWarning` with a clear \"Stay signed in\" action that calls `idle.reset()`.\n\n:::related\nBroadcastService, Modal, NetworkStatusService\n:::\n";
    if (true) {
      await this.setupCopyButton();
    }
      {
         const container = this.querySelector('[data-block-id="doc-block-1"]');
         if (container) {
            const code = await slice.build('CodeVisualizer', {
               value: "const idle = await slice.build('IdleService', {\n   singleton: true,\n   timeout: 5 * 60 * 1000,\n   warningBefore: 30 * 1000,\n   onWarning: () => showExtendSessionModal(),\n   onIdle: () => logoutUser(),\n   onActive: () => hideExtendSessionModal(),\n});",
               language: "javascript"
            });
            if ("Warn 30 seconds before a 5-minute session timeout") {
               const label = document.createElement('div');
               label.classList.add('code-block-title');
               label.textContent = "Warn 30 seconds before a 5-minute session timeout";
               container.appendChild(label);
            }
            container.appendChild(code);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-3"]');
         if (container) {
            let props = {};
            if ("{\"props\":[{\"path\":\"timeout\",\"type\":\"number\",\"required\":false,\"default\":\"300000\",\"allowedValues\":[]},{\"path\":\"warningBefore\",\"type\":\"number\",\"required\":false,\"default\":\"0\",\"allowedValues\":[]},{\"path\":\"events\",\"type\":\"array\",\"required\":false,\"default\":\"[\\\"pointerdown\\\",\\\"pointermove\\\",\\\"keydown\\\",\\\"scroll\\\",\\\"touchstart\\\"]\",\"allowedValues\":[]},{\"path\":\"throttle\",\"type\":\"number\",\"required\":false,\"default\":\"500\",\"allowedValues\":[]},{\"path\":\"autoStart\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"onWarning\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onIdle\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onActive\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}") {
               try {
                  props = JSON.parse("{\"props\":[{\"path\":\"timeout\",\"type\":\"number\",\"required\":false,\"default\":\"300000\",\"allowedValues\":[]},{\"path\":\"warningBefore\",\"type\":\"number\",\"required\":false,\"default\":\"0\",\"allowedValues\":[]},{\"path\":\"events\",\"type\":\"array\",\"required\":false,\"default\":\"[\\\"pointerdown\\\",\\\"pointermove\\\",\\\"keydown\\\",\\\"scroll\\\",\\\"touchstart\\\"]\",\"allowedValues\":[]},{\"path\":\"throttle\",\"type\":\"number\",\"required\":false,\"default\":\"500\",\"allowedValues\":[]},{\"path\":\"autoStart\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"onWarning\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onIdle\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onActive\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}");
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
      () => slice.build("IdleService", props)
    ];
  }
}

customElements.define('slice-idleservicedocumentation', IdleServiceDocumentation);
