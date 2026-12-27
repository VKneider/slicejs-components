export default class UndoRedoServiceDocumentation extends HTMLElement {
  constructor(props) {
    super();
    slice.attachTemplate(this);
    slice.controller.setComponentProps(this, props);
     this.debuggerProps = [];
     this._inlineLinks = [];
     this.scriptScenarios = [
    {
      label: "Interactive undo/redo text history",
      expected: "Type or click preset actions, then Undo and Redo through the history stack",
      kind: "script",
      content: "const history = await slice.build('UndoRedoService', { sliceId: 'demo-undoredo', maxHistory: 20 });\nhistory.initState('Initial draft');\n\nconst display = document.createElement('div');\ndisplay.style.cssText = 'padding:12px;border-radius:8px;border:1px solid var(--medium-color);background:var(--secondary-background-color);font-weight:600;margin-bottom:10px;color:var(--font-primary-color);';\n\nconst meta = document.createElement('p');\nmeta.style.cssText = 'margin:0 0 10px;font-size:.82rem;color:var(--font-secondary-color);';\n\nconst row = document.createElement('div');\nrow.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';\n\nlet step = 1;\nconst addBtn = await slice.build('Button', {\n   value: 'Append Revision',\n   onClick: () => history.push(`Revision #${step++}`, { label: `Rev ${step - 1}` }),\n});\nconst undoBtn = await slice.build('Button', {\n   value: 'Undo',\n   variant: 'outlined',\n   onClick: () => history.undo(),\n});\nconst redoBtn = await slice.build('Button', {\n   value: 'Redo',\n   variant: 'outlined',\n   onClick: () => history.redo(),\n});\n\nhistory.watch((snap) => {\n   display.textContent = String(snap.current ?? '');\n   meta.textContent = `Undo steps: ${snap.undoCount} · Redo steps: ${snap.redoCount}`;\n   undoBtn.disabled = !snap.canUndo;\n   redoBtn.disabled = !snap.canRedo;\n});\n\nrow.append(addBtn, undoBtn, redoBtn);\nconst wrap = document.createElement('div');\nwrap.append(display, meta, row);\nreturn wrap;",
      run: async function (component, slice, document, mount) {
const history = await slice.build('UndoRedoService', { sliceId: 'demo-undoredo', maxHistory: 20 });
history.initState('Initial draft');

const display = document.createElement('div');
display.style.cssText = 'padding:12px;border-radius:8px;border:1px solid var(--medium-color);background:var(--secondary-background-color);font-weight:600;margin-bottom:10px;color:var(--font-primary-color);';

const meta = document.createElement('p');
meta.style.cssText = 'margin:0 0 10px;font-size:.82rem;color:var(--font-secondary-color);';

const row = document.createElement('div');
row.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';

let step = 1;
const addBtn = await slice.build('Button', {
   value: 'Append Revision',
   onClick: () => history.push(`Revision #${step++}`, { label: `Rev ${step - 1}` }),
});
const undoBtn = await slice.build('Button', {
   value: 'Undo',
   variant: 'outlined',
   onClick: () => history.undo(),
});
const redoBtn = await slice.build('Button', {
   value: 'Redo',
   variant: 'outlined',
   onClick: () => history.redo(),
});

history.watch((snap) => {
   display.textContent = String(snap.current ?? '');
   meta.textContent = `Undo steps: ${snap.undoCount} · Redo steps: ${snap.redoCount}`;
   undoBtn.disabled = !snap.canUndo;
   redoBtn.disabled = !snap.canRedo;
});

row.append(addBtn, undoBtn, redoBtn);
const wrap = document.createElement('div');
wrap.append(display, meta, row);
return wrap;
}
    }
  ];
  }

  async init() {
    this.markdownPath = "undo-redo-service.md";
    this.markdownContent = "---\ntitle: UndoRedoService\nroute: /docs/services/undo-redo-service\nnavLabel: UndoRedoService\nsection: Services\ngroup: Storage\norder: 25\ndescription: Bounded undo/redo history supporting immutable state snapshots, rapid-edit grouping, and imperative do/undo commands.\ncomponent: UndoRedoServiceDocumentation\ngenerate: true\ntags: [service, undo, redo, history, command, state, editor]\n---\n\n# UndoRedoService\n\n## Overview\n\n`UndoRedoService` manages undo and redo stacks for editors, forms, drawing tools, and interactive workflows. It works in both **state snapshot mode** (`initState` / `push`) and **command mode** (`execute({ do, undo })`), with optional rapid-edit coalescing via `groupKey` and `groupDelay`.\n\n```javascript title=\"Snapshot mode with rapid-edit grouping\"\nconst history = await slice.build('UndoRedoService', {\n   maxHistory: 50,\n   groupDelay: 400,\n});\n\nhistory.initState({ text: '' });\nhistory.push({ text: 'Hello' }, { groupKey: 'typing', label: 'Edit text' });\nconst previous = history.undo();\nconst next = history.redo();\n```\n\n## API\n\n- `initState(state, { label? })` — sets the initial baseline state and resets both stacks.\n- `push(state, { label?, groupKey?, groupDelay? })` — records a new state snapshot (or coalesces into the current step when `groupKey` repeats within `groupDelay` ms).\n- `execute({ do, undo, label? })` — runs an imperative command and records it on the undo stack.\n- `undo()` / `redo()` — steps backward or forward and returns the restored state or command result.\n- `canUndo` / `canRedo` / `undoCount` / `redoCount` / `current` / `getSnapshot()`.\n- `watch(component, fn)` or `watch(fn)` — subscribes to history changes with automatic cleanup when a Slice component is destroyed.\n- `clear()` / `beforeDestroy()`.\n\n## Prop Scenarios\n\n:::script label=\"Interactive undo/redo text history\" expected=\"Type or click preset actions, then Undo and Redo through the history stack\"\nconst history = await slice.build('UndoRedoService', { sliceId: 'demo-undoredo', maxHistory: 20 });\nhistory.initState('Initial draft');\n\nconst display = document.createElement('div');\ndisplay.style.cssText = 'padding:12px;border-radius:8px;border:1px solid var(--medium-color);background:var(--secondary-background-color);font-weight:600;margin-bottom:10px;color:var(--font-primary-color);';\n\nconst meta = document.createElement('p');\nmeta.style.cssText = 'margin:0 0 10px;font-size:.82rem;color:var(--font-secondary-color);';\n\nconst row = document.createElement('div');\nrow.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';\n\nlet step = 1;\nconst addBtn = await slice.build('Button', {\n   value: 'Append Revision',\n   onClick: () => history.push(`Revision #${step++}`, { label: `Rev ${step - 1}` }),\n});\nconst undoBtn = await slice.build('Button', {\n   value: 'Undo',\n   variant: 'outlined',\n   onClick: () => history.undo(),\n});\nconst redoBtn = await slice.build('Button', {\n   value: 'Redo',\n   variant: 'outlined',\n   onClick: () => history.redo(),\n});\n\nhistory.watch((snap) => {\n   display.textContent = String(snap.current ?? '');\n   meta.textContent = `Undo steps: ${snap.undoCount} · Redo steps: ${snap.redoCount}`;\n   undoBtn.disabled = !snap.canUndo;\n   redoBtn.disabled = !snap.canRedo;\n});\n\nrow.append(addBtn, undoBtn, redoBtn);\nconst wrap = document.createElement('div');\nwrap.append(display, meta, row);\nreturn wrap;\n:::\n\n## Best Practices\n\n- Combine `UndoRedoService` with `ShortcutService` to bind `mod+z` and `mod+shift+z` globally.\n- Use `groupKey` + `groupDelay` (e.g. `400` ms) for text inputs or sliders so every keystroke does not create a separate undo step.\n\n:::related\nShortcutService, StorageService, SignaturePad, UnsavedChangesGuard\n:::\n";
    if (true) {
      await this.setupCopyButton();
    }
      {
         const container = this.querySelector('[data-block-id="doc-block-1"]');
         if (container) {
            const code = await slice.build('CodeVisualizer', {
               value: "const history = await slice.build('UndoRedoService', {\n   maxHistory: 50,\n   groupDelay: 400,\n});\n\nhistory.initState({ text: '' });\nhistory.push({ text: 'Hello' }, { groupKey: 'typing', label: 'Edit text' });\nconst previous = history.undo();\nconst next = history.redo();",
               language: "javascript"
            });
            if ("Snapshot mode with rapid-edit grouping") {
               const label = document.createElement('div');
               label.classList.add('code-block-title');
               label.textContent = "Snapshot mode with rapid-edit grouping";
               container.appendChild(label);
            }
            container.appendChild(code);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-3"]');
         if (container) {
            let props = {};
            if ("{\"props\":[{\"path\":\"maxHistory\",\"type\":\"number\",\"required\":false,\"default\":\"100\",\"allowedValues\":[]},{\"path\":\"groupDelay\",\"type\":\"number\",\"required\":false,\"default\":\"0\",\"allowedValues\":[]},{\"path\":\"onChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}") {
               try {
                  props = JSON.parse("{\"props\":[{\"path\":\"maxHistory\",\"type\":\"number\",\"required\":false,\"default\":\"100\",\"allowedValues\":[]},{\"path\":\"groupDelay\",\"type\":\"number\",\"required\":false,\"default\":\"0\",\"allowedValues\":[]},{\"path\":\"onChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}");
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
      () => slice.build("UndoRedoService", props)
    ];
  }
}

customElements.define('slice-undoredoservicedocumentation', UndoRedoServiceDocumentation);
