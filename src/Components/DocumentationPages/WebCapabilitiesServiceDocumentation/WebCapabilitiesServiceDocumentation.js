export default class WebCapabilitiesServiceDocumentation extends HTMLElement {
  constructor(props) {
    super();
    slice.attachTemplate(this);
    slice.controller.setComponentProps(this, props);
     this.debuggerProps = [];
     this._inlineLinks = [];
     this.scriptScenarios = [
    {
      label: "Inspect device capabilities and test share/haptics",
      expected: "View live capability detection and trigger Web Share (or clipboard fallback) and haptics",
      kind: "script",
      content: "const cap = await slice.build('WebCapabilitiesService', { sliceId: 'demo-web-cap' });\n\nconst pre = document.createElement('pre');\npre.style.cssText = 'margin:0 0 12px;padding:10px 12px;border-radius:8px;background:var(--secondary-background-color);border:1px solid var(--medium-color);font-size:.8rem;color:var(--font-primary-color);';\npre.textContent = JSON.stringify(cap.getCapabilities(), null, 2);\n\nconst status = document.createElement('p');\nstatus.style.cssText = 'margin:10px 0 0;font-size:.85rem;color:var(--font-secondary-color);';\nstatus.textContent = 'Ready.';\n\nconst row = document.createElement('div');\nrow.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';\n\nrow.appendChild(await slice.build('Button', {\n   value: 'Share / Copy Link',\n   onClick: async () => {\n      const res = await cap.share({ title: 'Slice.js Components', url: window.location.href });\n      status.textContent = `Share result: ${JSON.stringify(res)}`;\n   },\n}));\n\nrow.appendChild(await slice.build('Button', {\n   value: 'Haptic (success)',\n   variant: 'outlined',\n   onClick: () => {\n      const ok = cap.haptic('success');\n      status.textContent = ok ? 'Vibration triggered.' : 'Vibration not supported on this device.';\n   },\n}));\n\nconst wrap = document.createElement('div');\nwrap.appendChild(pre);\nwrap.appendChild(row);\nwrap.appendChild(status);\nreturn wrap;",
      run: async function (component, slice, document, mount) {
const cap = await slice.build('WebCapabilitiesService', { sliceId: 'demo-web-cap' });

const pre = document.createElement('pre');
pre.style.cssText = 'margin:0 0 12px;padding:10px 12px;border-radius:8px;background:var(--secondary-background-color);border:1px solid var(--medium-color);font-size:.8rem;color:var(--font-primary-color);';
pre.textContent = JSON.stringify(cap.getCapabilities(), null, 2);

const status = document.createElement('p');
status.style.cssText = 'margin:10px 0 0;font-size:.85rem;color:var(--font-secondary-color);';
status.textContent = 'Ready.';

const row = document.createElement('div');
row.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';

row.appendChild(await slice.build('Button', {
   value: 'Share / Copy Link',
   onClick: async () => {
      const res = await cap.share({ title: 'Slice.js Components', url: window.location.href });
      status.textContent = `Share result: ${JSON.stringify(res)}`;
   },
}));

row.appendChild(await slice.build('Button', {
   value: 'Haptic (success)',
   variant: 'outlined',
   onClick: () => {
      const ok = cap.haptic('success');
      status.textContent = ok ? 'Vibration triggered.' : 'Vibration not supported on this device.';
   },
}));

const wrap = document.createElement('div');
wrap.appendChild(pre);
wrap.appendChild(row);
wrap.appendChild(status);
return wrap;
}
    }
  ];
  }

  async init() {
    this.markdownPath = "web-capabilities-service.md";
    this.markdownContent = "---\ntitle: WebCapabilitiesService\nroute: /docs/services/web-capabilities-service\nnavLabel: WebCapabilitiesService\nsection: Services\ngroup: Interaction\norder: 66\ndescription: Unified wrapper for modern mobile & PWA browser APIs — install prompt, Web Share with clipboard fallback, Screen Wake Lock, and haptics.\ncomponent: WebCapabilitiesServiceDocumentation\ngenerate: true\ntags: [service, pwa, share, clipboard, wakelock, haptic, vibrate, mobile, install]\n---\n\n# WebCapabilitiesService\n\n## Overview\n\n`WebCapabilitiesService` wraps progressive mobile web APIs behind one consistent, safe interface with graceful fallbacks: PWA install prompt capture (`beforeinstallprompt`), native Web Share with automatic clipboard fallback, Screen Wake Lock with automatic re-acquisition on tab visibility, and tactile vibration presets.\n\n```javascript title=\"Build once as a singleton\"\nconst capabilities = await slice.build('WebCapabilitiesService', {\n   singleton: true,\n   onInstallAvailable: () => showInstallBanner(),\n});\n\nawait capabilities.share({ title: 'Invoice #42', url: window.location.href });\nawait capabilities.keepAwake(true);\ncapabilities.haptic('success');\n```\n\n## API\n\n- `getCapabilities()` — returns `{ share, clipboard, wakeLock, vibrate, installPrompt, standalone, notifications }`.\n- `canInstall` / `installed` / `wakeLockActive` — reactive state getters.\n- `promptInstall() -> Promise<{ supported, outcome }>` — triggers the deferred PWA install prompt.\n- `share({ title?, text?, url?, files? }) -> Promise<{ ok, method, cancelled? }>` — invokes `navigator.share` and falls back to copying to clipboard when unavailable.\n- `copyText(text) -> Promise<boolean>` — copies text via Clipboard API with a legacy fallback.\n- `keepAwake(enable?) -> Promise<boolean>` / `releaseWakeLock()` — manages `navigator.wakeLock` and re-acquires automatically when returning to the tab (`reacquireWakeLock: true`).\n- `haptic(pattern?) -> boolean` — triggers vibration presets (`'light'`, `'medium'`, `'heavy'`, `'success'`, `'warning'`, `'error'`) or custom vibration arrays.\n- `beforeDestroy()` — removes listeners and releases any active Screen Wake Lock.\n\n## Prop Scenarios\n\n:::script label=\"Inspect device capabilities and test share/haptics\" expected=\"View live capability detection and trigger Web Share (or clipboard fallback) and haptics\"\nconst cap = await slice.build('WebCapabilitiesService', { sliceId: 'demo-web-cap' });\n\nconst pre = document.createElement('pre');\npre.style.cssText = 'margin:0 0 12px;padding:10px 12px;border-radius:8px;background:var(--secondary-background-color);border:1px solid var(--medium-color);font-size:.8rem;color:var(--font-primary-color);';\npre.textContent = JSON.stringify(cap.getCapabilities(), null, 2);\n\nconst status = document.createElement('p');\nstatus.style.cssText = 'margin:10px 0 0;font-size:.85rem;color:var(--font-secondary-color);';\nstatus.textContent = 'Ready.';\n\nconst row = document.createElement('div');\nrow.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';\n\nrow.appendChild(await slice.build('Button', {\n   value: 'Share / Copy Link',\n   onClick: async () => {\n      const res = await cap.share({ title: 'Slice.js Components', url: window.location.href });\n      status.textContent = `Share result: ${JSON.stringify(res)}`;\n   },\n}));\n\nrow.appendChild(await slice.build('Button', {\n   value: 'Haptic (success)',\n   variant: 'outlined',\n   onClick: () => {\n      const ok = cap.haptic('success');\n      status.textContent = ok ? 'Vibration triggered.' : 'Vibration not supported on this device.';\n   },\n}));\n\nconst wrap = document.createElement('div');\nwrap.appendChild(pre);\nwrap.appendChild(row);\nwrap.appendChild(status);\nreturn wrap;\n:::\n\n## Best Practices\n\n- Build `WebCapabilitiesService` early during app startup so it catches `beforeinstallprompt` before the browser discards it.\n- Always release `keepAwake(false)` when leaving screens like QR tickets, timers, or checkout flows.\n\n:::related\nNetworkStatusService, GestureService, FileDownloadService, ToastProvider\n:::\n";
    if (true) {
      await this.setupCopyButton();
    }
      {
         const container = this.querySelector('[data-block-id="doc-block-1"]');
         if (container) {
            const code = await slice.build('CodeVisualizer', {
               value: "const capabilities = await slice.build('WebCapabilitiesService', {\n   singleton: true,\n   onInstallAvailable: () => showInstallBanner(),\n});\n\nawait capabilities.share({ title: 'Invoice #42', url: window.location.href });\nawait capabilities.keepAwake(true);\ncapabilities.haptic('success');",
               language: "javascript"
            });
            if ("Build once as a singleton") {
               const label = document.createElement('div');
               label.classList.add('code-block-title');
               label.textContent = "Build once as a singleton";
               container.appendChild(label);
            }
            container.appendChild(code);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-3"]');
         if (container) {
            let props = {};
            if ("{\"props\":[{\"path\":\"reacquireWakeLock\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"onInstallAvailable\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onInstalled\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}") {
               try {
                  props = JSON.parse("{\"props\":[{\"path\":\"reacquireWakeLock\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"onInstallAvailable\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onInstalled\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}");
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
      () => slice.build("WebCapabilitiesService", props)
    ];
  }
}

customElements.define('slice-webcapabilitiesservicedocumentation', WebCapabilitiesServiceDocumentation);
