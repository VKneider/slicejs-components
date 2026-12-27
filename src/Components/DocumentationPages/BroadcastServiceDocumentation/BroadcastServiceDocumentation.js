export default class BroadcastServiceDocumentation extends HTMLElement {
  constructor(props) {
    super();
    slice.attachTemplate(this);
    slice.controller.setComponentProps(this, props);
     this.debuggerProps = [];
     this._inlineLinks = [];
     this.scriptScenarios = [
    {
      label: "Two-peer channel simulation",
      expected: "Click any action button to broadcast a message from Tab A to Tab B over a real BroadcastChannel",
      kind: "script",
      content: "const tabA = await slice.build('BroadcastService', { sliceId: 'demo-bc-a', channel: 'docs-demo-bus' });\nconst tabB = await slice.build('BroadcastService', { sliceId: 'demo-bc-b', channel: 'docs-demo-bus' });\n\nconst wrap = document.createElement('div');\nwrap.style.cssText = 'display:flex;flex-direction:column;gap:12px;max-width:520px;width:100%;';\n\nconst log = document.createElement('div');\nlog.style.cssText = 'padding:12px 14px;border-radius:12px;border:1px solid var(--medium-color);background:var(--secondary-background-color);font-family:monospace;font-size:.82rem;min-height:76px;display:flex;flex-direction:column;gap:4px;';\nlog.textContent = `Transport: ${tabA.transport} · Waiting for messages…`;\n\nconst lines = [];\ntabB.on('*', (payload, meta) => {\n   lines.unshift(`[Tab B ← ${meta.type}] ${JSON.stringify(payload)}`);\n   log.textContent = lines.slice(0, 4).join('\\n');\n   log.style.whiteSpace = 'pre-line';\n});\n\nconst row = document.createElement('div');\nrow.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';\n\nconst btnTheme = await slice.build('Button', {\n   value: 'Sync Theme',\n   variant: 'outlined',\n   onClick: () => tabA.post('theme:change', { theme: 'DARK' }),\n});\nconst btnCart = await slice.build('Button', {\n   value: 'Update Cart (+1)',\n   variant: 'outlined',\n   onClick: () => tabA.post('cart:updated', { items: Math.floor(Math.random() * 9) + 1 }),\n});\nconst btnLogout = await slice.build('Button', {\n   value: 'Broadcast Logout',\n   variant: 'danger',\n   onClick: () => tabA.post('auth:logout', { reason: 'manual' }),\n});\n\nrow.append(btnTheme, btnCart, btnLogout);\nwrap.append(row, log);\nreturn wrap;",
      run: async function (component, slice, document, mount) {
const tabA = await slice.build('BroadcastService', { sliceId: 'demo-bc-a', channel: 'docs-demo-bus' });
const tabB = await slice.build('BroadcastService', { sliceId: 'demo-bc-b', channel: 'docs-demo-bus' });

const wrap = document.createElement('div');
wrap.style.cssText = 'display:flex;flex-direction:column;gap:12px;max-width:520px;width:100%;';

const log = document.createElement('div');
log.style.cssText = 'padding:12px 14px;border-radius:12px;border:1px solid var(--medium-color);background:var(--secondary-background-color);font-family:monospace;font-size:.82rem;min-height:76px;display:flex;flex-direction:column;gap:4px;';
log.textContent = `Transport: ${tabA.transport} · Waiting for messages…`;

const lines = [];
tabB.on('*', (payload, meta) => {
   lines.unshift(`[Tab B ← ${meta.type}] ${JSON.stringify(payload)}`);
   log.textContent = lines.slice(0, 4).join('\n');
   log.style.whiteSpace = 'pre-line';
});

const row = document.createElement('div');
row.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';

const btnTheme = await slice.build('Button', {
   value: 'Sync Theme',
   variant: 'outlined',
   onClick: () => tabA.post('theme:change', { theme: 'DARK' }),
});
const btnCart = await slice.build('Button', {
   value: 'Update Cart (+1)',
   variant: 'outlined',
   onClick: () => tabA.post('cart:updated', { items: Math.floor(Math.random() * 9) + 1 }),
});
const btnLogout = await slice.build('Button', {
   value: 'Broadcast Logout',
   variant: 'danger',
   onClick: () => tabA.post('auth:logout', { reason: 'manual' }),
});

row.append(btnTheme, btnCart, btnLogout);
wrap.append(row, log);
return wrap;
}
    }
  ];
  }

  async init() {
    this.markdownPath = "broadcast-service.md";
    this.markdownContent = "---\ntitle: BroadcastService\nroute: /docs/services/broadcast-service\nnavLabel: BroadcastService\nsection: Services\ngroup: Networking\norder: 34\ndescription: Cross-tab messaging and Slice context synchronization using BroadcastChannel with automatic localStorage storage-event fallback.\ncomponent: BroadcastServiceDocumentation\ngenerate: true\ntags: [service, broadcast, tabs, sync, channel, context, messaging, storage]\n---\n\n# BroadcastService\n\n## Overview\n\n`BroadcastService` keeps multiple open browser tabs of your Slice.js app in sync without a server round-trip. Use it to propagate logout events, theme switches, shopping cart updates, or `slice.context` patches across tabs. It uses the native `BroadcastChannel` API when available and falls back automatically to `window` `storage` events.\n\n```javascript title=\"Broadcast logout and sync a context across tabs\"\nconst bus = await slice.build('BroadcastService', {\n   singleton: true,\n   channel: 'my-app',\n   context: 'session',\n   contextKeys: ['theme', 'locale'],\n});\n\nbus.on('auth:logout', this, () => slice.router.navigate('/login'));\nbus.post('auth:logout', { reason: 'user-clicked' });\n```\n\n## API\n\n- `post(type, payload?) -> boolean` — broadcasts a typed message to all other tabs on the same `channel` (never echoes back to the sender).\n- `on(type, componentOrFn, fn?) -> unsubscribe` — subscribes to a message `type` or `'*'` for all messages. Passing a Slice component as the second argument auto-prunes the listener when the component is destroyed.\n- `syncContext(contextName, keys?) -> unsubscribe` — mirrors incoming context patches into `slice.context.patch(contextName, ...)`.\n- `broadcastContext(contextName, patch) -> boolean` — patches local `slice.context` and broadcasts the same patch to other tabs.\n- `tabId` — unique identifier for the current tab instance.\n- `transport` — active transport (`'broadcast-channel'`, `'storage'`, or `'none'`).\n- `listenerCount` — number of active subscriptions.\n- `beforeDestroy()` — closes the channel and removes all listeners synchronously.\n\n## Prop Scenarios\n\n:::script label=\"Two-peer channel simulation\" expected=\"Click any action button to broadcast a message from Tab A to Tab B over a real BroadcastChannel\"\nconst tabA = await slice.build('BroadcastService', { sliceId: 'demo-bc-a', channel: 'docs-demo-bus' });\nconst tabB = await slice.build('BroadcastService', { sliceId: 'demo-bc-b', channel: 'docs-demo-bus' });\n\nconst wrap = document.createElement('div');\nwrap.style.cssText = 'display:flex;flex-direction:column;gap:12px;max-width:520px;width:100%;';\n\nconst log = document.createElement('div');\nlog.style.cssText = 'padding:12px 14px;border-radius:12px;border:1px solid var(--medium-color);background:var(--secondary-background-color);font-family:monospace;font-size:.82rem;min-height:76px;display:flex;flex-direction:column;gap:4px;';\nlog.textContent = `Transport: ${tabA.transport} · Waiting for messages…`;\n\nconst lines = [];\ntabB.on('*', (payload, meta) => {\n   lines.unshift(`[Tab B ← ${meta.type}] ${JSON.stringify(payload)}`);\n   log.textContent = lines.slice(0, 4).join('\\n');\n   log.style.whiteSpace = 'pre-line';\n});\n\nconst row = document.createElement('div');\nrow.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';\n\nconst btnTheme = await slice.build('Button', {\n   value: 'Sync Theme',\n   variant: 'outlined',\n   onClick: () => tabA.post('theme:change', { theme: 'DARK' }),\n});\nconst btnCart = await slice.build('Button', {\n   value: 'Update Cart (+1)',\n   variant: 'outlined',\n   onClick: () => tabA.post('cart:updated', { items: Math.floor(Math.random() * 9) + 1 }),\n});\nconst btnLogout = await slice.build('Button', {\n   value: 'Broadcast Logout',\n   variant: 'danger',\n   onClick: () => tabA.post('auth:logout', { reason: 'manual' }),\n});\n\nrow.append(btnTheme, btnCart, btnLogout);\nwrap.append(row, log);\nreturn wrap;\n:::\n\n## Best Practices\n\n- Use a descriptive `channel` name (for example `'acme-dashboard'`) so unrelated apps on the same origin do not collide.\n- Pass `contextKeys` when calling `syncContext()` to avoid replicating ephemeral UI state across tabs.\n\n:::related\nNetworkStatusService, RealtimeService, StorageManager\n:::\n";
    if (true) {
      await this.setupCopyButton();
    }
      {
         const container = this.querySelector('[data-block-id="doc-block-1"]');
         if (container) {
            const code = await slice.build('CodeVisualizer', {
               value: "const bus = await slice.build('BroadcastService', {\n   singleton: true,\n   channel: 'my-app',\n   context: 'session',\n   contextKeys: ['theme', 'locale'],\n});\n\nbus.on('auth:logout', this, () => slice.router.navigate('/login'));\nbus.post('auth:logout', { reason: 'user-clicked' });",
               language: "javascript"
            });
            if ("Broadcast logout and sync a context across tabs") {
               const label = document.createElement('div');
               label.classList.add('code-block-title');
               label.textContent = "Broadcast logout and sync a context across tabs";
               container.appendChild(label);
            }
            container.appendChild(code);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-3"]');
         if (container) {
            let props = {};
            if ("{\"props\":[{\"path\":\"channel\",\"type\":\"string\",\"required\":false,\"default\":\"slice-app\",\"allowedValues\":[]},{\"path\":\"context\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"contextKeys\",\"type\":\"array\",\"required\":false,\"default\":\"[]\",\"allowedValues\":[]},{\"path\":\"storageKeyPrefix\",\"type\":\"string\",\"required\":false,\"default\":\"slice:broadcast:\",\"allowedValues\":[]}]}") {
               try {
                  props = JSON.parse("{\"props\":[{\"path\":\"channel\",\"type\":\"string\",\"required\":false,\"default\":\"slice-app\",\"allowedValues\":[]},{\"path\":\"context\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"contextKeys\",\"type\":\"array\",\"required\":false,\"default\":\"[]\",\"allowedValues\":[]},{\"path\":\"storageKeyPrefix\",\"type\":\"string\",\"required\":false,\"default\":\"slice:broadcast:\",\"allowedValues\":[]}]}");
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
      () => slice.build("BroadcastService", props),
      () => slice.build("Button", props)
    ];
  }
}

customElements.define('slice-broadcastservicedocumentation', BroadcastServiceDocumentation);
