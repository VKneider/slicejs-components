export default class TaskQueueServiceDocumentation extends HTMLElement {
  constructor(props) {
    super();
    slice.attachTemplate(this);
    slice.controller.setComponentProps(this, props);
     this.debuggerProps = [];
     this._inlineLinks = [];
     this.scriptScenarios = [
    {
      label: "Live prioritized queue runner",
      expected: "Enqueue normal or high-priority tasks and watch concurrency, progress, and stats update in real time",
      kind: "script",
      content: "const queue = await slice.build('TaskQueueService', {\n   sliceId: 'demo-task-queue',\n   concurrency: 2,\n   maxRetries: 1,\n   retryDelay: 300,\n});\n\nconst wrap = document.createElement('div');\nwrap.style.cssText = 'display:flex;flex-direction:column;gap:12px;max-width:520px;width:100%;';\n\nconst statsBar = document.createElement('div');\nstatsBar.style.cssText = 'padding:10px 14px;border-radius:12px;border:1px solid var(--medium-color);background:var(--secondary-background-color);font-family:monospace;font-size:.82rem;';\n\nconst updateStats = () => {\n   const s = queue.getStats();\n   statsBar.textContent = `pending: ${s.pending} · running: ${s.running} · completed: ${s.completed} · failed: ${s.failed} · ${s.paused ? 'PAUSED' : 'ACTIVE'}`;\n};\nupdateStats();\nqueue.watch(updateStats);\n\nconst row = document.createElement('div');\nrow.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';\n\nconst addNormal = await slice.build('Button', {\n   value: 'Enqueue Task',\n   variant: 'outlined',\n   onClick: () => {\n      queue.enqueue(() => new Promise((r) => setTimeout(r, 700)), { priority: 1 });\n   },\n});\n\nconst addUrgent = await slice.build('Button', {\n   value: 'Enqueue Urgent (P10)',\n   onClick: () => {\n      queue.enqueue(() => new Promise((r) => setTimeout(r, 500)), { priority: 10 });\n   },\n});\n\nconst togglePause = await slice.build('Button', {\n   value: 'Pause / Resume',\n   variant: 'outlined',\n   onClick: () => {\n      if (queue.paused) queue.resume();\n      else queue.pause();\n   },\n});\n\nrow.append(addNormal, addUrgent, togglePause);\nwrap.append(row, statsBar);\nreturn wrap;",
      run: async function (component, slice, document, mount) {
const queue = await slice.build('TaskQueueService', {
   sliceId: 'demo-task-queue',
   concurrency: 2,
   maxRetries: 1,
   retryDelay: 300,
});

const wrap = document.createElement('div');
wrap.style.cssText = 'display:flex;flex-direction:column;gap:12px;max-width:520px;width:100%;';

const statsBar = document.createElement('div');
statsBar.style.cssText = 'padding:10px 14px;border-radius:12px;border:1px solid var(--medium-color);background:var(--secondary-background-color);font-family:monospace;font-size:.82rem;';

const updateStats = () => {
   const s = queue.getStats();
   statsBar.textContent = `pending: ${s.pending} · running: ${s.running} · completed: ${s.completed} · failed: ${s.failed} · ${s.paused ? 'PAUSED' : 'ACTIVE'}`;
};
updateStats();
queue.watch(updateStats);

const row = document.createElement('div');
row.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';

const addNormal = await slice.build('Button', {
   value: 'Enqueue Task',
   variant: 'outlined',
   onClick: () => {
      queue.enqueue(() => new Promise((r) => setTimeout(r, 700)), { priority: 1 });
   },
});

const addUrgent = await slice.build('Button', {
   value: 'Enqueue Urgent (P10)',
   onClick: () => {
      queue.enqueue(() => new Promise((r) => setTimeout(r, 500)), { priority: 10 });
   },
});

const togglePause = await slice.build('Button', {
   value: 'Pause / Resume',
   variant: 'outlined',
   onClick: () => {
      if (queue.paused) queue.resume();
      else queue.pause();
   },
});

row.append(addNormal, addUrgent, togglePause);
wrap.append(row, statsBar);
return wrap;
}
    }
  ];
  }

  async init() {
    this.markdownPath = "task-queue-service.md";
    this.markdownContent = "---\ntitle: TaskQueueService\nroute: /docs/services/task-queue-service\nnavLabel: TaskQueueService\nsection: Services\ngroup: Networking\norder: 35\ndescription: Generic asynchronous operation queue with concurrency limits, priority ordering, exponential backoff retries, optional offline pause, and pluggable persistence.\ncomponent: TaskQueueServiceDocumentation\ngenerate: true\ntags: [service, queue, tasks, async, concurrency, retry, backoff, offline, sync, storage]\n---\n\n# TaskQueueService\n\n## Overview\n\n`TaskQueueService` is a generic asynchronous operation queue you can reuse across any workflow—API mutations, file uploads, background sync, batch processing, or offline outboxes. It runs in memory by default and accepts any pluggable `{ load, save }` persistence adapter (such as `StorageService` or `IndexedDbManager`) when tasks need to survive page reloads.\n\n```javascript title=\"Enqueue prioritized operations with retry and optional persistence\"\nconst queue = await slice.build('TaskQueueService', {\n   singleton: true,\n   concurrency: 2,\n   maxRetries: 3,\n   retryDelay: 1000,\n   pauseWhenOffline: true,\n});\n\nqueue.register('upload-photo', async (payload) => api.upload(payload));\nawait queue.enqueue('upload-photo', { fileId: 'img-42' }, { priority: 10 });\n```\n\n## API\n\n- `register(type, handler) -> unsubscribe` — registers an async `(payload, ctx) => result` handler for named, persistable tasks.\n- `enqueue(fnOrType, payload?, options?) -> Promise<result>` — enqueues either an inline async function or a named task (`{ priority, maxRetries, id, delay }`).\n- `setStorage(adapter)` — connects a pluggable `{ load(), save(items) }` persistence layer and restores pending tasks.\n- `pause()` / `resume()` / `cancel(id)` / `retryFailed()` / `clear()` / `drain()`.\n- `getStats()` — returns `{ pending, running, completed, failed, paused, total }`.\n- `getFailed()` — returns failed task metadata and error messages.\n- `watch(componentOrFn, fn?) -> unsubscribe` — observes queue lifecycle events (`enqueued`, `started`, `completed`, `retrying`, `failed`, `paused`, `resumed`).\n- Slice events: emits `queue:enqueued`, `queue:started`, `queue:completed`, `queue:failed`, and `queue:drained` on `slice.events`.\n- `beforeDestroy()` — detaches network listeners, clears pending retry timers, and clears watchers synchronously.\n\n## Prop Scenarios\n\n:::script label=\"Live prioritized queue runner\" expected=\"Enqueue normal or high-priority tasks and watch concurrency, progress, and stats update in real time\"\nconst queue = await slice.build('TaskQueueService', {\n   sliceId: 'demo-task-queue',\n   concurrency: 2,\n   maxRetries: 1,\n   retryDelay: 300,\n});\n\nconst wrap = document.createElement('div');\nwrap.style.cssText = 'display:flex;flex-direction:column;gap:12px;max-width:520px;width:100%;';\n\nconst statsBar = document.createElement('div');\nstatsBar.style.cssText = 'padding:10px 14px;border-radius:12px;border:1px solid var(--medium-color);background:var(--secondary-background-color);font-family:monospace;font-size:.82rem;';\n\nconst updateStats = () => {\n   const s = queue.getStats();\n   statsBar.textContent = `pending: ${s.pending} · running: ${s.running} · completed: ${s.completed} · failed: ${s.failed} · ${s.paused ? 'PAUSED' : 'ACTIVE'}`;\n};\nupdateStats();\nqueue.watch(updateStats);\n\nconst row = document.createElement('div');\nrow.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';\n\nconst addNormal = await slice.build('Button', {\n   value: 'Enqueue Task',\n   variant: 'outlined',\n   onClick: () => {\n      queue.enqueue(() => new Promise((r) => setTimeout(r, 700)), { priority: 1 });\n   },\n});\n\nconst addUrgent = await slice.build('Button', {\n   value: 'Enqueue Urgent (P10)',\n   onClick: () => {\n      queue.enqueue(() => new Promise((r) => setTimeout(r, 500)), { priority: 10 });\n   },\n});\n\nconst togglePause = await slice.build('Button', {\n   value: 'Pause / Resume',\n   variant: 'outlined',\n   onClick: () => {\n      if (queue.paused) queue.resume();\n      else queue.pause();\n   },\n});\n\nrow.append(addNormal, addUrgent, togglePause);\nwrap.append(row, statsBar);\nreturn wrap;\n:::\n\n## Best Practices\n\n- Register named handlers with `register(type, fn)` instead of inline closures whenever you attach a persistence adapter so tasks remain serializable across reloads.\n- Enable `pauseWhenOffline: true` when queuing network mutations so retries wait for connectivity instead of burning attempts while offline. When paired with [NetworkStatusService](/docs/services/network-status-service), `TaskQueueService` also reacts to `network:offline` and `network:online` events from real `checkNow()` reachability probes.\n\n:::note\n**Choosing between `TaskQueueService` and `NetworkStatusService`:** Use `TaskQueueService` whenever you need concurrency caps, priority ordering, exponential backoff, delayed jobs, or reload-safe persistence via `setStorage()`. If you only need a lightweight, in-memory shortcut that deduplicates repeated offline saves by `key`, `NetworkStatusService.enqueue(task, { key })` is enough on its own.\n:::\n\n:::related\nNetworkStatusService, FetchManager, IndexedDbManager, StorageService\n:::\n";
    if (true) {
      await this.setupCopyButton();
    }
      {
         const container = this.querySelector('[data-block-id="doc-block-1"]');
         if (container) {
            const code = await slice.build('CodeVisualizer', {
               value: "const queue = await slice.build('TaskQueueService', {\n   singleton: true,\n   concurrency: 2,\n   maxRetries: 3,\n   retryDelay: 1000,\n   pauseWhenOffline: true,\n});\n\nqueue.register('upload-photo', async (payload) => api.upload(payload));\nawait queue.enqueue('upload-photo', { fileId: 'img-42' }, { priority: 10 });",
               language: "javascript"
            });
            if ("Enqueue prioritized operations with retry and optional persistence") {
               const label = document.createElement('div');
               label.classList.add('code-block-title');
               label.textContent = "Enqueue prioritized operations with retry and optional persistence";
               container.appendChild(label);
            }
            container.appendChild(code);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-3"]');
         if (container) {
            const body = document.createElement('div');
            body.className = 'doc-callout-body';
            body.innerHTML = "<p><strong>Choosing between <code>TaskQueueService</code> and <code>NetworkStatusService</code>:</strong> Use <code>TaskQueueService</code> whenever you need concurrency caps, priority ordering, exponential backoff, delayed jobs, or reload-safe persistence via <code>setStorage()</code>. If you only need a lightweight, in-memory shortcut that deduplicates repeated offline saves by <code>key</code>, <code>NetworkStatusService.enqueue(task, { key })</code> is enough on its own.</p>";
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
         const container = this.querySelector('[data-block-id="doc-block-4"]');
         if (container) {
            let props = {};
            if ("{\"props\":[{\"path\":\"concurrency\",\"type\":\"number\",\"required\":false,\"default\":\"1\",\"allowedValues\":[]},{\"path\":\"maxRetries\",\"type\":\"number\",\"required\":false,\"default\":\"3\",\"allowedValues\":[]},{\"path\":\"retryDelay\",\"type\":\"number\",\"required\":false,\"default\":\"1000\",\"allowedValues\":[]},{\"path\":\"backoffFactor\",\"type\":\"number\",\"required\":false,\"default\":\"2\",\"allowedValues\":[]},{\"path\":\"autoStart\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"pauseWhenOffline\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]}]}") {
               try {
                  props = JSON.parse("{\"props\":[{\"path\":\"concurrency\",\"type\":\"number\",\"required\":false,\"default\":\"1\",\"allowedValues\":[]},{\"path\":\"maxRetries\",\"type\":\"number\",\"required\":false,\"default\":\"3\",\"allowedValues\":[]},{\"path\":\"retryDelay\",\"type\":\"number\",\"required\":false,\"default\":\"1000\",\"allowedValues\":[]},{\"path\":\"backoffFactor\",\"type\":\"number\",\"required\":false,\"default\":\"2\",\"allowedValues\":[]},{\"path\":\"autoStart\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"pauseWhenOffline\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]}]}");
               } catch (error) {
                  console.warn('Invalid component props JSON:', error);
               }
            }
            const component = await slice.build('PropsTable', props);
            container.appendChild(component);
         }
       }
      {
         const links = [{"text":"NetworkStatusService","path":"/docs/services/network-status-service"}];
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
      () => slice.build("TaskQueueService", props)
    ];
  }
}

customElements.define('slice-taskqueueservicedocumentation', TaskQueueServiceDocumentation);
