export default class NetworkStatusServiceDocumentation extends HTMLElement {
  constructor(props) {
    super();
    slice.attachTemplate(this);
    slice.controller.setComponentProps(this, props);
     this.debuggerProps = [];
     this._inlineLinks = [];
     this.scriptScenarios = [
    {
      label: "Live status monitor and offline queue",
      expected: "Toggle offline mode to queue actions, deduplicate by key, and watch them auto-flush when back online",
      kind: "script",
      content: "const net = await slice.build('NetworkStatusService', {\n   sliceId: 'demo-net-queue',\n   autoFlush: true,\n});\n\nconst badge = document.createElement('div');\nbadge.style.cssText = 'display:inline-flex;align-items:center;gap:8px;padding:6px 12px;border-radius:999px;font-size:.85rem;font-weight:600;border:1px solid var(--medium-color);margin-bottom:12px;';\n\nconst logBox = document.createElement('pre');\nlogBox.style.cssText = 'margin:10px 0 0;padding:10px 12px;border-radius:8px;background:var(--secondary-background-color);border:1px solid var(--medium-color);font-size:.8rem;line-height:1.45;max-height:150px;overflow:auto;color:var(--font-primary-color);';\n\nconst entries = [];\nconst appendLog = (line) => {\n   entries.unshift(`[${new Date().toLocaleTimeString()}] ${line}`);\n   logBox.textContent = entries.slice(0, 8).join('\\n');\n};\n\nconst renderBadge = (s) => {\n   const color = s.online ? 'var(--success-color)' : 'var(--danger-color)';\n   badge.style.borderColor = color;\n   badge.style.color = color;\n   badge.textContent = `${s.online ? 'ONLINE' : 'OFFLINE'} · status: ${s.status} · queued: ${s.pendingCount}`;\n};\n\nnet.watch((s) => renderBadge(s));\n\nlet counter = 0;\nconst controls = document.createElement('div');\ncontrols.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';\n\ncontrols.appendChild(await slice.build('Button', {\n   value: 'Simulate Offline',\n   variant: 'outlined',\n   onClick: () => {\n      window.dispatchEvent(new Event('offline'));\n      appendLog('Simulated browser offline event.');\n   },\n}));\n\ncontrols.appendChild(await slice.build('Button', {\n   value: 'Enqueue Draft Save',\n   onClick: () => {\n      const version = ++counter;\n      appendLog(`Enqueued draft v${version} (key: \"draft\").`);\n      net.enqueue(async () => {\n         appendLog(`Executed draft v${version}!`);\n         return version;\n      }, { key: 'draft' });\n      renderBadge(net.getStatus());\n   },\n}));\n\ncontrols.appendChild(await slice.build('Button', {\n   value: 'Simulate Online (Auto-Flush)',\n   onClick: () => {\n      window.dispatchEvent(new Event('online'));\n      appendLog('Simulated browser online event — draining queue...');\n   },\n}));\n\nconst wrap = document.createElement('div');\nwrap.appendChild(badge);\nwrap.appendChild(controls);\nwrap.appendChild(logBox);\nreturn wrap;",
      run: async function (component, slice, document, mount) {
const net = await slice.build('NetworkStatusService', {
   sliceId: 'demo-net-queue',
   autoFlush: true,
});

const badge = document.createElement('div');
badge.style.cssText = 'display:inline-flex;align-items:center;gap:8px;padding:6px 12px;border-radius:999px;font-size:.85rem;font-weight:600;border:1px solid var(--medium-color);margin-bottom:12px;';

const logBox = document.createElement('pre');
logBox.style.cssText = 'margin:10px 0 0;padding:10px 12px;border-radius:8px;background:var(--secondary-background-color);border:1px solid var(--medium-color);font-size:.8rem;line-height:1.45;max-height:150px;overflow:auto;color:var(--font-primary-color);';

const entries = [];
const appendLog = (line) => {
   entries.unshift(`[${new Date().toLocaleTimeString()}] ${line}`);
   logBox.textContent = entries.slice(0, 8).join('\n');
};

const renderBadge = (s) => {
   const color = s.online ? 'var(--success-color)' : 'var(--danger-color)';
   badge.style.borderColor = color;
   badge.style.color = color;
   badge.textContent = `${s.online ? 'ONLINE' : 'OFFLINE'} · status: ${s.status} · queued: ${s.pendingCount}`;
};

net.watch((s) => renderBadge(s));

let counter = 0;
const controls = document.createElement('div');
controls.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';

controls.appendChild(await slice.build('Button', {
   value: 'Simulate Offline',
   variant: 'outlined',
   onClick: () => {
      window.dispatchEvent(new Event('offline'));
      appendLog('Simulated browser offline event.');
   },
}));

controls.appendChild(await slice.build('Button', {
   value: 'Enqueue Draft Save',
   onClick: () => {
      const version = ++counter;
      appendLog(`Enqueued draft v${version} (key: "draft").`);
      net.enqueue(async () => {
         appendLog(`Executed draft v${version}!`);
         return version;
      }, { key: 'draft' });
      renderBadge(net.getStatus());
   },
}));

controls.appendChild(await slice.build('Button', {
   value: 'Simulate Online (Auto-Flush)',
   onClick: () => {
      window.dispatchEvent(new Event('online'));
      appendLog('Simulated browser online event — draining queue...');
   },
}));

const wrap = document.createElement('div');
wrap.appendChild(badge);
wrap.appendChild(controls);
wrap.appendChild(logBox);
return wrap;
}
    },
    {
      label: "On-demand reachability check",
      expected: "Run checkNow() to inspect the current connectivity snapshot and timestamp",
      kind: "script",
      content: "const net = await slice.build('NetworkStatusService', {\n   sliceId: 'demo-net-check',\n});\n\nconst pre = document.createElement('pre');\npre.style.cssText = 'margin:10px 0 0;padding:10px 12px;border-radius:8px;background:var(--secondary-background-color);border:1px solid var(--medium-color);font-size:.8rem;color:var(--font-primary-color);';\npre.textContent = JSON.stringify(net.getStatus(), null, 2);\n\nconst btn = await slice.build('Button', {\n   value: 'Run checkNow()',\n   onClick: async () => {\n      const snapshot = await net.checkNow();\n      pre.textContent = JSON.stringify(snapshot, null, 2);\n   },\n});\n\nconst wrap = document.createElement('div');\nwrap.appendChild(btn);\nwrap.appendChild(pre);\nreturn wrap;",
      run: async function (component, slice, document, mount) {
const net = await slice.build('NetworkStatusService', {
   sliceId: 'demo-net-check',
});

const pre = document.createElement('pre');
pre.style.cssText = 'margin:10px 0 0;padding:10px 12px;border-radius:8px;background:var(--secondary-background-color);border:1px solid var(--medium-color);font-size:.8rem;color:var(--font-primary-color);';
pre.textContent = JSON.stringify(net.getStatus(), null, 2);

const btn = await slice.build('Button', {
   value: 'Run checkNow()',
   onClick: async () => {
      const snapshot = await net.checkNow();
      pre.textContent = JSON.stringify(snapshot, null, 2);
   },
});

const wrap = document.createElement('div');
wrap.appendChild(btn);
wrap.appendChild(pre);
return wrap;
}
    }
  ];
  }

  async init() {
    this.markdownPath = "network-status-service.md";
    this.markdownContent = "---\ntitle: NetworkStatusService\nroute: /docs/services/network-status-service\nnavLabel: NetworkStatusService\nsection: Services\ngroup: Networking\norder: 33\ndescription: Reactive connectivity monitor, real HTTP reachability probes, and an offline task queue with automatic reconnect flushing.\ncomponent: NetworkStatusServiceDocumentation\ngenerate: true\ntags: [service, network, offline, online, connectivity, queue, ping, sync, toast]\n---\n\n# NetworkStatusService\n\n## Overview\n\n`NetworkStatusService` tracks browser connectivity (`online`, `offline`, and Network Information API metrics), verifies real reachability with cache-busted HTTP probes, and queues deferred tasks while offline so they flush automatically once the connection returns.\n\n```javascript title=\"Build once as a singleton\"\nconst net = await slice.build('NetworkStatusService', {\n   singleton: true,\n   pingUrl: '/health',\n   notifyToast: true,\n});\n```\n\n```javascript title=\"Watch status and queue offline work\"\nnet.watch(this, (status) => {\n   this.$banner.hidden = status.online;\n});\n\nawait net.enqueue(() => fetch('/api/draft', { method: 'POST', body }), {\n   key: 'save-draft',\n   retries: 2,\n});\n```\n\n## API\n\n- `getStatus()` — returns `{ online, status, effectiveType, downlink, rtt, saveData, pendingCount, lastChangedAt, lastCheckedAt }`.\n- `online` / `offline` / `status` — reactive getters (`status` is `'online'`, `'slow'`, or `'offline'`).\n- `watch(component, callback, { immediate })` or `watch(callback, { immediate })` — subscribes to status changes and returns an unsubscribe function. Passing a Slice component auto-prunes the subscription when that component is destroyed.\n- `checkNow(url?) -> Promise<Snapshot>` — runs a real `HEAD`/`GET` reachability probe with an `AbortController` timeout (or re-reads `navigator.onLine` if no URL is configured).\n- `startPolling(intervalMs?)` / `stopPolling()` — starts or stops periodic reachability checks.\n- `enqueue(task, { key?, runIfOnline?, retries?, queueOnError? }) -> Promise<any>` — executes immediately when online, or queues while offline. Tasks sharing the same `key` replace older queued entries so only the latest payload runs on reconnect.\n- `flush() -> Promise<{ total, succeeded, failed, remaining, results }>` — drains queued tasks sequentially while online.\n- `clearQueue() -> number` — discards all pending tasks safely.\n- `beforeDestroy()` — removes `window` and `navigator.connection` listeners, stops polling, aborts any in-flight probe, and clears watchers and pending tasks.\n\n### Slice Events & Context Sync\n\nEvery connectivity change emits global events through `slice.events`:\n\n- `network:change` — emitted on any connectivity or Network Information change.\n- `network:online` — emitted when transitioning from offline to online.\n- `network:offline` — emitted when transitioning from online to offline.\n- `network:flush` — emitted after the offline queue completes a flush pass.\n\nPass `context` and `contextPath` (default `'network'`) to mirror the status snapshot into a `slice.context` store automatically.\n\n## Prop Scenarios\n\n:::script label=\"Live status monitor and offline queue\" expected=\"Toggle offline mode to queue actions, deduplicate by key, and watch them auto-flush when back online\"\nconst net = await slice.build('NetworkStatusService', {\n   sliceId: 'demo-net-queue',\n   autoFlush: true,\n});\n\nconst badge = document.createElement('div');\nbadge.style.cssText = 'display:inline-flex;align-items:center;gap:8px;padding:6px 12px;border-radius:999px;font-size:.85rem;font-weight:600;border:1px solid var(--medium-color);margin-bottom:12px;';\n\nconst logBox = document.createElement('pre');\nlogBox.style.cssText = 'margin:10px 0 0;padding:10px 12px;border-radius:8px;background:var(--secondary-background-color);border:1px solid var(--medium-color);font-size:.8rem;line-height:1.45;max-height:150px;overflow:auto;color:var(--font-primary-color);';\n\nconst entries = [];\nconst appendLog = (line) => {\n   entries.unshift(`[${new Date().toLocaleTimeString()}] ${line}`);\n   logBox.textContent = entries.slice(0, 8).join('\\n');\n};\n\nconst renderBadge = (s) => {\n   const color = s.online ? 'var(--success-color)' : 'var(--danger-color)';\n   badge.style.borderColor = color;\n   badge.style.color = color;\n   badge.textContent = `${s.online ? 'ONLINE' : 'OFFLINE'} · status: ${s.status} · queued: ${s.pendingCount}`;\n};\n\nnet.watch((s) => renderBadge(s));\n\nlet counter = 0;\nconst controls = document.createElement('div');\ncontrols.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';\n\ncontrols.appendChild(await slice.build('Button', {\n   value: 'Simulate Offline',\n   variant: 'outlined',\n   onClick: () => {\n      window.dispatchEvent(new Event('offline'));\n      appendLog('Simulated browser offline event.');\n   },\n}));\n\ncontrols.appendChild(await slice.build('Button', {\n   value: 'Enqueue Draft Save',\n   onClick: () => {\n      const version = ++counter;\n      appendLog(`Enqueued draft v${version} (key: \"draft\").`);\n      net.enqueue(async () => {\n         appendLog(`Executed draft v${version}!`);\n         return version;\n      }, { key: 'draft' });\n      renderBadge(net.getStatus());\n   },\n}));\n\ncontrols.appendChild(await slice.build('Button', {\n   value: 'Simulate Online (Auto-Flush)',\n   onClick: () => {\n      window.dispatchEvent(new Event('online'));\n      appendLog('Simulated browser online event — draining queue...');\n   },\n}));\n\nconst wrap = document.createElement('div');\nwrap.appendChild(badge);\nwrap.appendChild(controls);\nwrap.appendChild(logBox);\nreturn wrap;\n:::\n\n:::script label=\"On-demand reachability check\" expected=\"Run checkNow() to inspect the current connectivity snapshot and timestamp\"\nconst net = await slice.build('NetworkStatusService', {\n   sliceId: 'demo-net-check',\n});\n\nconst pre = document.createElement('pre');\npre.style.cssText = 'margin:10px 0 0;padding:10px 12px;border-radius:8px;background:var(--secondary-background-color);border:1px solid var(--medium-color);font-size:.8rem;color:var(--font-primary-color);';\npre.textContent = JSON.stringify(net.getStatus(), null, 2);\n\nconst btn = await slice.build('Button', {\n   value: 'Run checkNow()',\n   onClick: async () => {\n      const snapshot = await net.checkNow();\n      pre.textContent = JSON.stringify(snapshot, null, 2);\n   },\n});\n\nconst wrap = document.createElement('div');\nwrap.appendChild(btn);\nwrap.appendChild(pre);\nreturn wrap;\n:::\n\n## Best Practices\n\n- Build `NetworkStatusService` once with `{ singleton: true }` at app startup so every view shares the same connectivity state and offline queue.\n- Pass `this` as the first argument to `watch(this, fn)` inside visual components so subscriptions are pruned automatically when the component is destroyed.\n- Use `key` on `enqueue(task, { key: 'save-profile' })` for idempotent saves so repeated offline edits collapse into a single request on reconnect.\n\n:::tip\n`navigator.onLine` can still report `true` when the device is connected to a Wi-Fi router without upstream internet. Configure `pingUrl` pointing to a lightweight same-origin endpoint (such as `/health`) and call `checkNow()` before critical operations.\n:::\n\n:::note\n**Choosing between `NetworkStatusService` and `TaskQueueService`:** Use `NetworkStatusService.enqueue(task, { key })` as a lightweight, in-memory shortcut when you only need to run an action immediately or collapse repeated offline edits (such as auto-saving a draft) until reconnect. For concurrency limits, priorities, exponential backoff, or durable persistence across page reloads, use [TaskQueueService](/docs/services/task-queue-service) with `pauseWhenOffline: true` — it automatically listens to `network:offline` and `network:online` emitted by `NetworkStatusService`.\n:::\n\n## Common Pitfalls\n\n- **Waiting on `checkNow()` inside `init()`**: Never `await` network probes during route initialization; let the page mount immediately and react via `watch()`.\n- **Using non-idempotent tasks with `retries`**: Only set `retries > 0` on tasks that are safe to repeat if a previous attempt timed out after reaching the server.\n\n:::related\nTaskQueueService, FetchManager, QueryService, RealtimeService, ToastProvider\n:::\n";
    if (true) {
      await this.setupCopyButton();
    }
      {
         const container = this.querySelector('[data-block-id="doc-block-1"]');
         if (container) {
            const code = await slice.build('CodeVisualizer', {
               value: "const net = await slice.build('NetworkStatusService', {\n   singleton: true,\n   pingUrl: '/health',\n   notifyToast: true,\n});",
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
         const container = this.querySelector('[data-block-id="doc-block-2"]');
         if (container) {
            const code = await slice.build('CodeVisualizer', {
               value: "net.watch(this, (status) => {\n   this.$banner.hidden = status.online;\n});\n\nawait net.enqueue(() => fetch('/api/draft', { method: 'POST', body }), {\n   key: 'save-draft',\n   retries: 2,\n});",
               language: "javascript"
            });
            if ("Watch status and queue offline work") {
               const label = document.createElement('div');
               label.classList.add('code-block-title');
               label.textContent = "Watch status and queue offline work";
               container.appendChild(label);
            }
            container.appendChild(code);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-5"]');
         if (container) {
            const body = document.createElement('div');
            body.className = 'doc-callout-body';
            body.innerHTML = "<p><code>navigator.onLine</code> can still report <code>true</code> when the device is connected to a Wi-Fi router without upstream internet. Configure <code>pingUrl</code> pointing to a lightweight same-origin endpoint (such as <code>/health</code>) and call <code>checkNow()</code> before critical operations.</p>";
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
         const container = this.querySelector('[data-block-id="doc-block-6"]');
         if (container) {
            const body = document.createElement('div');
            body.className = 'doc-callout-body';
            body.innerHTML = "<p><strong>Choosing between <code>NetworkStatusService</code> and <code>TaskQueueService</code>:</strong> Use <code>NetworkStatusService.enqueue(task, { key })</code> as a lightweight, in-memory shortcut when you only need to run an action immediately or collapse repeated offline edits (such as auto-saving a draft) until reconnect. For concurrency limits, priorities, exponential backoff, or durable persistence across page reloads, use <span data-inline-link=\"0\"></span> with <code>pauseWhenOffline: true</code> — it automatically listens to <code>network:offline</code> and <code>network:online</code> emitted by <code>NetworkStatusService</code>.</p>";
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
         const container = this.querySelector('[data-block-id="doc-block-7"]');
         if (container) {
            let props = {};
            if ("{\"props\":[{\"path\":\"pingUrl\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"pingMethod\",\"type\":\"string\",\"required\":false,\"default\":\"HEAD\",\"allowedValues\":[\"HEAD\",\"GET\"]},{\"path\":\"pingTimeout\",\"type\":\"number\",\"required\":false,\"default\":\"5000\",\"allowedValues\":[]},{\"path\":\"pingInterval\",\"type\":\"number\",\"required\":false,\"default\":\"0\",\"allowedValues\":[]},{\"path\":\"notifyToast\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"autoFlush\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"maxQueueSize\",\"type\":\"number\",\"required\":false,\"default\":\"100\",\"allowedValues\":[]},{\"path\":\"context\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"contextPath\",\"type\":\"string\",\"required\":false,\"default\":\"network\",\"allowedValues\":[]},{\"path\":\"texts\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onStatusChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onOnline\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onOffline\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onFlush\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}") {
               try {
                  props = JSON.parse("{\"props\":[{\"path\":\"pingUrl\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"pingMethod\",\"type\":\"string\",\"required\":false,\"default\":\"HEAD\",\"allowedValues\":[\"HEAD\",\"GET\"]},{\"path\":\"pingTimeout\",\"type\":\"number\",\"required\":false,\"default\":\"5000\",\"allowedValues\":[]},{\"path\":\"pingInterval\",\"type\":\"number\",\"required\":false,\"default\":\"0\",\"allowedValues\":[]},{\"path\":\"notifyToast\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"autoFlush\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"maxQueueSize\",\"type\":\"number\",\"required\":false,\"default\":\"100\",\"allowedValues\":[]},{\"path\":\"context\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"contextPath\",\"type\":\"string\",\"required\":false,\"default\":\"network\",\"allowedValues\":[]},{\"path\":\"texts\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onStatusChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onOnline\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onOffline\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onFlush\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}");
               } catch (error) {
                  console.warn('Invalid component props JSON:', error);
               }
            }
            const component = await slice.build('PropsTable', props);
            container.appendChild(component);
         }
       }
      {
         const links = [{"text":"TaskQueueService","path":"/docs/services/task-queue-service"}];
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
      () => slice.build("Button", props),
      () => slice.build("NetworkStatusService", props)
    ];
  }
}

customElements.define('slice-networkstatusservicedocumentation', NetworkStatusServiceDocumentation);
