export default class SwipeActionItemDocumentation extends HTMLElement {
  constructor(props) {
    super();
    slice.attachTemplate(this);
    slice.controller.setComponentProps(this, props);
     this.debuggerProps = [];
     this._inlineLinks = [];
     this.scriptScenarios = [
    {
      label: "Coordinated swipeable list",
      expected: "Drag any row left or right (or focus and press Arrow keys). Opening one row closes the others.",
      kind: "script",
      content: "const status = document.createElement('p');\nstatus.style.cssText = 'margin:0 0 10px;font-size:.85rem;color:var(--font-secondary-color);';\nstatus.textContent = 'Swipe a row left or right to trigger an action.';\n\nconst list = document.createElement('div');\nlist.style.cssText = 'display:flex;flex-direction:column;gap:8px;max-width:440px;';\n\nconst messages = [\n   'Deploy v2.2 to staging',\n   'Review PinInput & NetworkStatusService PR',\n   'Mobile gesture testing checklist',\n];\n\nfor (const msg of messages) {\n   const row = await slice.build('SwipeActionItem', {\n      group: 'demo-inbox',\n      content: msg,\n      leftActions: [{ id: 'archive', label: 'Archive', tone: 'success' }],\n      rightActions: [\n         { id: 'snooze', label: 'Snooze', tone: 'warning' },\n         { id: 'delete', label: 'Delete', tone: 'danger' },\n      ],\n      onAction: ({ action, fullSwipe }) => {\n         status.textContent = `Triggered \"${action.label}\" on \"${msg}\"${fullSwipe ? ' (full-swipe)' : ''}`;\n      },\n   });\n   list.appendChild(row);\n}\n\nconst wrap = document.createElement('div');\nwrap.append(status, list);\nreturn wrap;",
      run: async function (component, slice, document, mount) {
const status = document.createElement('p');
status.style.cssText = 'margin:0 0 10px;font-size:.85rem;color:var(--font-secondary-color);';
status.textContent = 'Swipe a row left or right to trigger an action.';

const list = document.createElement('div');
list.style.cssText = 'display:flex;flex-direction:column;gap:8px;max-width:440px;';

const messages = [
   'Deploy v2.2 to staging',
   'Review PinInput & NetworkStatusService PR',
   'Mobile gesture testing checklist',
];

for (const msg of messages) {
   const row = await slice.build('SwipeActionItem', {
      group: 'demo-inbox',
      content: msg,
      leftActions: [{ id: 'archive', label: 'Archive', tone: 'success' }],
      rightActions: [
         { id: 'snooze', label: 'Snooze', tone: 'warning' },
         { id: 'delete', label: 'Delete', tone: 'danger' },
      ],
      onAction: ({ action, fullSwipe }) => {
         status.textContent = `Triggered "${action.label}" on "${msg}"${fullSwipe ? ' (full-swipe)' : ''}`;
      },
   });
   list.appendChild(row);
}

const wrap = document.createElement('div');
wrap.append(status, list);
return wrap;
}
    }
  ];
  }

  async init() {
    this.markdownPath = "swipe-action-item.md";
    this.markdownContent = "---\ntitle: SwipeActionItem\nroute: /docs/layout/swipe-action-item\nnavLabel: SwipeActionItem\nsection: Layout\ngroup: Containers\norder: 27\ndescription: Mobile swipeable list row with left/right action trays, rubber-band drag, full-swipe primary action, and list-group coordination.\ncomponent: SwipeActionItemDocumentation\ngenerate: true\ntags: [visual, swipe, mobile, list, actions, touch, drawer, row]\n---\n\n# SwipeActionItem\n\n## Overview\n\n`SwipeActionItem` brings native mobile swipe-to-act rows (like iOS Mail, WhatsApp, or Gmail) to Slice.js lists. Users can drag horizontally to reveal left or right action trays, perform a full-swipe to trigger the primary action immediately, or use Left/Right arrow keys on desktop.\n\n```javascript title=\"Build a swipeable inbox row\"\nconst row = await slice.build('SwipeActionItem', {\n   group: 'inbox',\n   content: 'Quarterly roadmap review',\n   leftActions: [{ id: 'archive', label: 'Archive', tone: 'success' }],\n   rightActions: [\n      { id: 'mute', label: 'Mute', tone: 'warning' },\n      { id: 'delete', label: 'Delete', tone: 'danger' },\n   ],\n   onAction: ({ action, fullSwipe }) => handleRowAction(action.id, fullSwipe),\n});\n```\n\n## API\n\n- `open(side)` — programmatically opens `'left'` or `'right'` tray.\n- `close()` — snaps the row back to neutral.\n- `setContent(nodeOrText)` — updates the row surface content.\n- `openSide` — currently open side (`'left'`, `'right'`, or `null`).\n\n## Prop Scenarios\n\n:::script label=\"Coordinated swipeable list\" expected=\"Drag any row left or right (or focus and press Arrow keys). Opening one row closes the others.\"\nconst status = document.createElement('p');\nstatus.style.cssText = 'margin:0 0 10px;font-size:.85rem;color:var(--font-secondary-color);';\nstatus.textContent = 'Swipe a row left or right to trigger an action.';\n\nconst list = document.createElement('div');\nlist.style.cssText = 'display:flex;flex-direction:column;gap:8px;max-width:440px;';\n\nconst messages = [\n   'Deploy v2.2 to staging',\n   'Review PinInput & NetworkStatusService PR',\n   'Mobile gesture testing checklist',\n];\n\nfor (const msg of messages) {\n   const row = await slice.build('SwipeActionItem', {\n      group: 'demo-inbox',\n      content: msg,\n      leftActions: [{ id: 'archive', label: 'Archive', tone: 'success' }],\n      rightActions: [\n         { id: 'snooze', label: 'Snooze', tone: 'warning' },\n         { id: 'delete', label: 'Delete', tone: 'danger' },\n      ],\n      onAction: ({ action, fullSwipe }) => {\n         status.textContent = `Triggered \"${action.label}\" on \"${msg}\"${fullSwipe ? ' (full-swipe)' : ''}`;\n      },\n   });\n   list.appendChild(row);\n}\n\nconst wrap = document.createElement('div');\nwrap.append(status, list);\nreturn wrap;\n:::\n\n## Best Practices\n\n- Assign the same `group` string to sibling rows in a list so only one row stays open at a time.\n- Limit each side to 1–3 concise actions so trays fit comfortably on narrow mobile viewports.\n\n:::related\nDataList, Modal, GestureService, ConfirmActionModal\n:::\n";
    if (true) {
      await this.setupCopyButton();
    }
      {
         const container = this.querySelector('[data-block-id="doc-block-1"]');
         if (container) {
            const code = await slice.build('CodeVisualizer', {
               value: "const row = await slice.build('SwipeActionItem', {\n   group: 'inbox',\n   content: 'Quarterly roadmap review',\n   leftActions: [{ id: 'archive', label: 'Archive', tone: 'success' }],\n   rightActions: [\n      { id: 'mute', label: 'Mute', tone: 'warning' },\n      { id: 'delete', label: 'Delete', tone: 'danger' },\n   ],\n   onAction: ({ action, fullSwipe }) => handleRowAction(action.id, fullSwipe),\n});",
               language: "javascript"
            });
            if ("Build a swipeable inbox row") {
               const label = document.createElement('div');
               label.classList.add('code-block-title');
               label.textContent = "Build a swipeable inbox row";
               container.appendChild(label);
            }
            container.appendChild(code);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-3"]');
         if (container) {
            let props = {};
            if ("{\"props\":[{\"path\":\"content\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"leftActions\",\"type\":\"array\",\"required\":false,\"default\":\"[]\",\"allowedValues\":[]},{\"path\":\"rightActions\",\"type\":\"array\",\"required\":false,\"default\":\"[]\",\"allowedValues\":[]},{\"path\":\"actionWidth\",\"type\":\"number\",\"required\":false,\"default\":\"76\",\"allowedValues\":[]},{\"path\":\"fullSwipe\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"fullSwipeRatio\",\"type\":\"number\",\"required\":false,\"default\":\"0.55\",\"allowedValues\":[]},{\"path\":\"group\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"disabled\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"onAction\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onOpenChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}") {
               try {
                  props = JSON.parse("{\"props\":[{\"path\":\"content\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"leftActions\",\"type\":\"array\",\"required\":false,\"default\":\"[]\",\"allowedValues\":[]},{\"path\":\"rightActions\",\"type\":\"array\",\"required\":false,\"default\":\"[]\",\"allowedValues\":[]},{\"path\":\"actionWidth\",\"type\":\"number\",\"required\":false,\"default\":\"76\",\"allowedValues\":[]},{\"path\":\"fullSwipe\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"fullSwipeRatio\",\"type\":\"number\",\"required\":false,\"default\":\"0.55\",\"allowedValues\":[]},{\"path\":\"group\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"disabled\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"onAction\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onOpenChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}");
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
      () => slice.build("SwipeActionItem", props)
    ];
  }
}

customElements.define('slice-swipeactionitemdocumentation', SwipeActionItemDocumentation);
