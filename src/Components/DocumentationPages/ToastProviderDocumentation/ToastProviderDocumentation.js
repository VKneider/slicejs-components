export default class ToastProviderDocumentation extends HTMLElement {
  constructor(props) {
    super();
    slice.attachTemplate(this);
    slice.controller.setComponentProps(this, props);
     this.debuggerProps = [];
     this._inlineLinks = [];
     this.scriptScenarios = [
    {
      label: "Run scenario",
      expected: "",
      kind: "script",
      content: "const provider = await slice.build('ToastProvider', { singleton: true });\nconst btn = await slice.build('Button', {\n  value: 'Show toast',\n  onClick: () => provider.show('Hello from ToastProvider!', { type: 'success' })\n});\nmount(btn);",
      run: async function (component, slice, document, mount) {
const provider = await slice.build('ToastProvider', { singleton: true });
const btn = await slice.build('Button', {
  value: 'Show toast',
  onClick: () => provider.show('Hello from ToastProvider!', { type: 'success' })
});
mount(btn);
}
    },
    {
      label: "Run scenario",
      expected: "",
      kind: "script",
      content: "const provider = await slice.build('ToastProvider', { singleton: true });\nconst container = document.createElement('div');\ncontainer.style.display = 'flex';\ncontainer.style.flexWrap = 'wrap';\ncontainer.style.gap = '0.5rem';\n\nconst types = [\n  { value: 'Success', type: 'success', message: 'Operation completed successfully' },\n  { value: 'Error', type: 'error', message: 'Something went wrong' },\n  { value: 'Warning', type: 'warning', message: 'Check your input' },\n  { value: 'Info', type: 'info', message: 'New version available' },\n  { value: 'Default', type: 'default', message: 'Plain notification' }\n];\n\nfor (const t of types) {\n  const btn = await slice.build('Button', {\n    value: t.value, onClick: () => provider.show(t.message, { type: t.type })\n  });\n  container.appendChild(btn);\n}\nmount(container);",
      run: async function (component, slice, document, mount) {
const provider = await slice.build('ToastProvider', { singleton: true });
const container = document.createElement('div');
container.style.display = 'flex';
container.style.flexWrap = 'wrap';
container.style.gap = '0.5rem';

const types = [
  { value: 'Success', type: 'success', message: 'Operation completed successfully' },
  { value: 'Error', type: 'error', message: 'Something went wrong' },
  { value: 'Warning', type: 'warning', message: 'Check your input' },
  { value: 'Info', type: 'info', message: 'New version available' },
  { value: 'Default', type: 'default', message: 'Plain notification' }
];

for (const t of types) {
  const btn = await slice.build('Button', {
    value: t.value, onClick: () => provider.show(t.message, { type: t.type })
  });
  container.appendChild(btn);
}
mount(container);
}
    },
    {
      label: "Run scenario",
      expected: "",
      kind: "script",
      content: "const provider = await slice.build('ToastProvider', { singleton: true });\nconst container = document.createElement('div');\ncontainer.style.display = 'flex';\ncontainer.style.flexWrap = 'wrap';\ncontainer.style.gap = '0.5rem';\n\nconst stickyBtn = await slice.build('Button', {\n  value: 'Sticky (stays open)', onClick: () => provider.show('Close me manually', { duration: 0 })\n});\ncontainer.appendChild(stickyBtn);\n\nconst shortBtn = await slice.build('Button', {\n  value: 'Short (1s)', onClick: () => provider.show('Quick toast!', { duration: 1000 })\n});\ncontainer.appendChild(shortBtn);\n\nmount(container);",
      run: async function (component, slice, document, mount) {
const provider = await slice.build('ToastProvider', { singleton: true });
const container = document.createElement('div');
container.style.display = 'flex';
container.style.flexWrap = 'wrap';
container.style.gap = '0.5rem';

const stickyBtn = await slice.build('Button', {
  value: 'Sticky (stays open)', onClick: () => provider.show('Close me manually', { duration: 0 })
});
container.appendChild(stickyBtn);

const shortBtn = await slice.build('Button', {
  value: 'Short (1s)', onClick: () => provider.show('Quick toast!', { duration: 1000 })
});
container.appendChild(shortBtn);

mount(container);
}
    },
    {
      label: "Run scenario",
      expected: "",
      kind: "script",
      content: "const provider = await slice.build('ToastProvider', { singleton: true });\nconst btn = await slice.build('Button', {\n  value: 'Non-dismissable toast',\n  onClick: () => provider.show('Auto-dismiss only — no close button', { dismissable: false, duration: 3000 })\n});\nmount(btn);",
      run: async function (component, slice, document, mount) {
const provider = await slice.build('ToastProvider', { singleton: true });
const btn = await slice.build('Button', {
  value: 'Non-dismissable toast',
  onClick: () => provider.show('Auto-dismiss only — no close button', { dismissable: false, duration: 3000 })
});
mount(btn);
}
    },
    {
      label: "Run scenario",
      expected: "",
      kind: "script",
      content: "const provider = await slice.build('ToastProvider', { singleton: true });\nconst btn = await slice.build('Button', {\n  value: 'Custom styled toast',\n  onClick: () => provider.show('Dark blue custom theme', {\n    type: 'info', duration: 0,\n    customColor: { background: '#1e3a5f', text: '#e0f2fe', accent: '#38bdf8' }\n  })\n});\nmount(btn);",
      run: async function (component, slice, document, mount) {
const provider = await slice.build('ToastProvider', { singleton: true });
const btn = await slice.build('Button', {
  value: 'Custom styled toast',
  onClick: () => provider.show('Dark blue custom theme', {
    type: 'info', duration: 0,
    customColor: { background: '#1e3a5f', text: '#e0f2fe', accent: '#38bdf8' }
  })
});
mount(btn);
}
    },
    {
      label: "Run scenario",
      expected: "",
      kind: "script",
      content: "const provider = await slice.build('ToastProvider', { singleton: true });\nlet lastId = null;\nconst showBtn = await slice.build('Button', {\n  value: 'Show toast',\n  onClick: async () => { lastId = await provider.show('Dismiss me with the button below', { duration: 0 }); }\n});\nconst dismissBtn = await slice.build('Button', {\n  value: 'Dismiss it',\n  onClick: () => { if (lastId) provider.dismiss(lastId); }\n});\nconst container = document.createElement('div');\ncontainer.style.display = 'flex';\ncontainer.style.gap = '0.5rem';\ncontainer.appendChild(showBtn);\ncontainer.appendChild(dismissBtn);\nmount(container);",
      run: async function (component, slice, document, mount) {
const provider = await slice.build('ToastProvider', { singleton: true });
let lastId = null;
const showBtn = await slice.build('Button', {
  value: 'Show toast',
  onClick: async () => { lastId = await provider.show('Dismiss me with the button below', { duration: 0 }); }
});
const dismissBtn = await slice.build('Button', {
  value: 'Dismiss it',
  onClick: () => { if (lastId) provider.dismiss(lastId); }
});
const container = document.createElement('div');
container.style.display = 'flex';
container.style.gap = '0.5rem';
container.appendChild(showBtn);
container.appendChild(dismissBtn);
mount(container);
}
    },
    {
      label: "Run scenario",
      expected: "",
      kind: "script",
      content: "const provider = await slice.build('ToastProvider', { singleton: true });\nconst container = document.createElement('div');\ncontainer.style.display = 'flex';\ncontainer.style.flexWrap = 'wrap';\ncontainer.style.gap = '0.5rem';\n\nconst showManyBtn = await slice.build('Button', {\n  value: 'Stack 3 toasts',\n  onClick: async () => {\n    await provider.show('Toast A', { type: 'info', duration: 0 });\n    await provider.show('Toast B', { type: 'warning', duration: 0 });\n    await provider.show('Toast C', { type: 'error', duration: 0 });\n  }\n});\ncontainer.appendChild(showManyBtn);\n\nconst clearBtn = await slice.build('Button', {\n  value: 'Clear all',\n  onClick: () => provider.clear()\n});\ncontainer.appendChild(clearBtn);\n\nmount(container);",
      run: async function (component, slice, document, mount) {
const provider = await slice.build('ToastProvider', { singleton: true });
const container = document.createElement('div');
container.style.display = 'flex';
container.style.flexWrap = 'wrap';
container.style.gap = '0.5rem';

const showManyBtn = await slice.build('Button', {
  value: 'Stack 3 toasts',
  onClick: async () => {
    await provider.show('Toast A', { type: 'info', duration: 0 });
    await provider.show('Toast B', { type: 'warning', duration: 0 });
    await provider.show('Toast C', { type: 'error', duration: 0 });
  }
});
container.appendChild(showManyBtn);

const clearBtn = await slice.build('Button', {
  value: 'Clear all',
  onClick: () => provider.clear()
});
container.appendChild(clearBtn);

mount(container);
}
    },
    {
      label: "Run scenario",
      expected: "",
      kind: "script",
      content: "const provider = await slice.build('ToastProvider', { singleton: true });\nconst container = document.createElement('div');\ncontainer.style.display = 'flex';\ncontainer.style.flexWrap = 'wrap';\ncontainer.style.gap = '0.5rem';\n\nconst positions = ['top-right', 'top-left', 'bottom-right', 'bottom-left', 'top-center', 'bottom-center'];\nfor (const pos of positions) {\n  const btn = await slice.build('Button', {\n    value: pos,\n    onClick: () => { provider.setPosition(pos); provider.show('Position: ' + pos, { type: 'info', duration: 1500 }); }\n  });\n  container.appendChild(btn);\n}\nmount(container);",
      run: async function (component, slice, document, mount) {
const provider = await slice.build('ToastProvider', { singleton: true });
const container = document.createElement('div');
container.style.display = 'flex';
container.style.flexWrap = 'wrap';
container.style.gap = '0.5rem';

const positions = ['top-right', 'top-left', 'bottom-right', 'bottom-left', 'top-center', 'bottom-center'];
for (const pos of positions) {
  const btn = await slice.build('Button', {
    value: pos,
    onClick: () => { provider.setPosition(pos); provider.show('Position: ' + pos, { type: 'info', duration: 1500 }); }
  });
  container.appendChild(btn);
}
mount(container);
}
    }
  ];
  }

  async init() {
    this.markdownPath = "toast-provider.md";
    this.markdownContent = "---\ntitle: ToastProvider\nroute: /docs/services/toast-provider\nnavLabel: ToastProvider\nsection: Services\ngroup: Feedback\norder: 50\ndescription: Singleton service for programmatic toast management — show, dismiss, clear, and position notifications.\ncomponent: ToastProviderDocumentation\ngenerate: true\ntags: [toast, provider, service, notification]\n---\n\n# ToastProvider\n\nToastProvider is a singleton **Service** that manages a stack of notifications.  \nUnlike manually placing `<slice-toast>` elements, it handles the container, queue limits, positioning, and cleanup for you.\n\n> See the [Toast](/docs/visual/toast) component for the visual building block.\n\n## Getting the instance\n\n`ToastProvider` is a `\"Service\"` type component. Build it with `{ singleton: true }`: every call then returns the same instance, so the whole app shares one stack of notifications.\n\n```js\nconst provider = await slice.build('ToastProvider', { singleton: true });\n```\n\nWithout `{ singleton: true }`, each `slice.build('ToastProvider')` creates a NEW provider, with its own container stacked over the others and its own pool. The provider logs a warning when that happens.\n\n## Memory: a pool of toasts\n\nThe provider does not build a new `Toast` for every notification. It keeps a small pool and reuses it:\n\n- When a toast finishes hiding (it expired, was closed, or was pushed out by a newer one), it goes back to the pool. The next `show()` takes it from there and resets it, instead of building another.\n- At most 5 toasts are on screen, and at most 5 wait in the pool. A page that shows a thousand notifications still owns about five `Toast` components.\n- One toast is built as soon as the provider is, so the first notification appears already styled.\n- `poolSize` tells you how many toasts the provider owns right now.\n- Destroying the provider destroys every toast it owns.\n\n`Toast` has a `reuse(props)` method that makes a used toast new again. It is what the pool uses, and it works the same way if you manage `<slice-toast>` elements yourself.\n\n## Basic usage\n\n:::script\nconst provider = await slice.build('ToastProvider', { singleton: true });\nconst btn = await slice.build('Button', {\n  value: 'Show toast',\n  onClick: () => provider.show('Hello from ToastProvider!', { type: 'success' })\n});\nmount(btn);\n:::\n\n## Toast types\n\nButtons for each type: success, error, warning, info, and default (no icon).\n\n:::script\nconst provider = await slice.build('ToastProvider', { singleton: true });\nconst container = document.createElement('div');\ncontainer.style.display = 'flex';\ncontainer.style.flexWrap = 'wrap';\ncontainer.style.gap = '0.5rem';\n\nconst types = [\n  { value: 'Success', type: 'success', message: 'Operation completed successfully' },\n  { value: 'Error', type: 'error', message: 'Something went wrong' },\n  { value: 'Warning', type: 'warning', message: 'Check your input' },\n  { value: 'Info', type: 'info', message: 'New version available' },\n  { value: 'Default', type: 'default', message: 'Plain notification' }\n];\n\nfor (const t of types) {\n  const btn = await slice.build('Button', {\n    value: t.value, onClick: () => provider.show(t.message, { type: t.type })\n  });\n  container.appendChild(btn);\n}\nmount(container);\n:::\n\n## Configuration\n\n| Config        | Type              | Default     | Description                     |\n|---------------|-------------------|-------------|---------------------------------|\n| `type`        | `string`          | `'default'` | `success`, `error`, `warning`, `info`, `default` |\n| `duration`    | `number`          | `4000`      | Auto-dismiss in ms. `0` = sticky |\n| `dismissable` | `boolean`         | `true`      | Show close button               |\n| `customColor` | `object \\| null`  | `null`      | `{ background, text, accent }`  |\n\n### Duration\n\nSticky toasts (`duration: 0`) stay until manually closed. Short durations auto-dismiss quickly.\n\n:::script\nconst provider = await slice.build('ToastProvider', { singleton: true });\nconst container = document.createElement('div');\ncontainer.style.display = 'flex';\ncontainer.style.flexWrap = 'wrap';\ncontainer.style.gap = '0.5rem';\n\nconst stickyBtn = await slice.build('Button', {\n  value: 'Sticky (stays open)', onClick: () => provider.show('Close me manually', { duration: 0 })\n});\ncontainer.appendChild(stickyBtn);\n\nconst shortBtn = await slice.build('Button', {\n  value: 'Short (1s)', onClick: () => provider.show('Quick toast!', { duration: 1000 })\n});\ncontainer.appendChild(shortBtn);\n\nmount(container);\n:::\n\n### Non-dismissable\n\nHide the close button for notifications that should auto-dismiss only.\n\n:::script\nconst provider = await slice.build('ToastProvider', { singleton: true });\nconst btn = await slice.build('Button', {\n  value: 'Non-dismissable toast',\n  onClick: () => provider.show('Auto-dismiss only — no close button', { dismissable: false, duration: 3000 })\n});\nmount(btn);\n:::\n\n### Custom color\n\nApply a custom background, text, and accent.\n\n:::script\nconst provider = await slice.build('ToastProvider', { singleton: true });\nconst btn = await slice.build('Button', {\n  value: 'Custom styled toast',\n  onClick: () => provider.show('Dark blue custom theme', {\n    type: 'info', duration: 0,\n    customColor: { background: '#1e3a5f', text: '#e0f2fe', accent: '#38bdf8' }\n  })\n});\nmount(btn);\n:::\n\n## Manual dismiss\n\n`show()` returns a unique id. Pass it to `dismiss(id)` to close a specific toast programmatically.\n\n:::script\nconst provider = await slice.build('ToastProvider', { singleton: true });\nlet lastId = null;\nconst showBtn = await slice.build('Button', {\n  value: 'Show toast',\n  onClick: async () => { lastId = await provider.show('Dismiss me with the button below', { duration: 0 }); }\n});\nconst dismissBtn = await slice.build('Button', {\n  value: 'Dismiss it',\n  onClick: () => { if (lastId) provider.dismiss(lastId); }\n});\nconst container = document.createElement('div');\ncontainer.style.display = 'flex';\ncontainer.style.gap = '0.5rem';\ncontainer.appendChild(showBtn);\ncontainer.appendChild(dismissBtn);\nmount(container);\n:::\n\n## Clear all\n\nRemove every visible toast at once.\n\n:::script\nconst provider = await slice.build('ToastProvider', { singleton: true });\nconst container = document.createElement('div');\ncontainer.style.display = 'flex';\ncontainer.style.flexWrap = 'wrap';\ncontainer.style.gap = '0.5rem';\n\nconst showManyBtn = await slice.build('Button', {\n  value: 'Stack 3 toasts',\n  onClick: async () => {\n    await provider.show('Toast A', { type: 'info', duration: 0 });\n    await provider.show('Toast B', { type: 'warning', duration: 0 });\n    await provider.show('Toast C', { type: 'error', duration: 0 });\n  }\n});\ncontainer.appendChild(showManyBtn);\n\nconst clearBtn = await slice.build('Button', {\n  value: 'Clear all',\n  onClick: () => provider.clear()\n});\ncontainer.appendChild(clearBtn);\n\nmount(container);\n:::\n\n## Positioning\n\nChange the position of the toast stack with `setPosition(position)`.\n\n| Position          | Description             |\n|-------------------|-------------------------|\n| `top-right`       | Top-right corner (default) |\n| `top-left`        | Top-left corner         |\n| `bottom-right`    | Bottom-right corner     |\n| `bottom-left`     | Bottom-left corner      |\n| `top-center`      | Top center              |\n| `bottom-center`   | Bottom center           |\n\n:::script\nconst provider = await slice.build('ToastProvider', { singleton: true });\nconst container = document.createElement('div');\ncontainer.style.display = 'flex';\ncontainer.style.flexWrap = 'wrap';\ncontainer.style.gap = '0.5rem';\n\nconst positions = ['top-right', 'top-left', 'bottom-right', 'bottom-left', 'top-center', 'bottom-center'];\nfor (const pos of positions) {\n  const btn = await slice.build('Button', {\n    value: pos,\n    onClick: () => { provider.setPosition(pos); provider.show('Position: ' + pos, { type: 'info', duration: 1500 }); }\n  });\n  container.appendChild(btn);\n}\nmount(container);\n:::\n\n## API\n\n| Method                                    | Returns    | Description                              |\n|-------------------------------------------|------------|------------------------------------------|\n| `show(message, config?)`                  | `string`   | Shows a toast, returns its unique id     |\n| `dismiss(id)`                             | `this`     | Dismisses the toast with the given id    |\n| `clear()`                                 | `this`     | Dismisses all visible toasts             |\n| `setPosition(position)`                   | `this`     | Changes the position                     |\n| `poolSize` (getter)                       | `number`   | Toasts owned: on screen plus pooled      |\n\n## Best practices\n\n- Always build the provider with `slice.build('ToastProvider', { singleton: true })`, so every part of the app shares one instance.\n- Use `clear()` before changing routes or views to avoid stale notifications.\n- Use `duration: 0` for toasts that require user action to dismiss.\n- All six positions work with the stack layout — toasts never overlap.\n\n:::related\n- [Toast](/docs/feedback/toast) - The visual component behind it.\n- [Alert](/docs/feedback/alert) - Messages that stay on the page.\n- [Modal](/docs/feedback/modal) - When the message needs an answer.\n:::\n";
    if (true) {
      await this.setupCopyButton();
    }
      {
         const container = this.querySelector('[data-block-id="doc-block-1"]');
         if (container) {
            const code = await slice.build('CodeVisualizer', {
               value: "const provider = await slice.build('ToastProvider', { singleton: true });",
               language: "js"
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
         const container = this.querySelector('[data-block-id="doc-block-4"]');
         if (container) {
            const lines = ["| Config        | Type              | Default     | Description                     |","|---------------|-------------------|-------------|---------------------------------|","| `type`        | `string`          | `'default'` | `success`, `error`, `warning`, `info`, `default` |","| `duration`    | `number`          | `4000`      | Auto-dismiss in ms. `0` = sticky |","| `dismissable` | `boolean`         | `true`      | Show close button               |","| `customColor` | `object \\| null`  | `null`      | `{ background, text, accent }`  |"];
            const clean = (line) => {
               let value = line.trim();
               if (value.startsWith('|')) {
                  value = value.slice(1);
               }
               if (value.endsWith('|')) {
                  value = value.slice(0, -1);
               }
               // An escaped pipe (|) is a character inside the cell - a union
               // type, a value in prose - not a column break. Splitting on it
               // dropped every column after it (the description, usually).
               // (No regex here: this code lives in a template string, so every
               // backslash would have to be doubled, and a missed one shipped a
               // broken regex that killed the whole page.)
               const ESCAPED_PIPE = String.fromCharCode(92) + '|';
               const MARK = String.fromCharCode(1);
               return value
                  .split(ESCAPED_PIPE)
                  .join(MARK)
                  .split('|')
                  .map((cell) => cell.split(MARK).join('|').trim());
            };

            const formatCell = (text) => {
               let output = text
                  .replace(/&/g, '&amp;')
                  .replace(/</g, '&lt;')
                  .replace(/>/g, '&gt;');

               const applyBold = (input) => {
                  let result = '';
                  let index = 0;
                  while (index < input.length) {
                     const start = input.indexOf('**', index);
                     if (start === -1) {
                        result += input.slice(index);
                        break;
                     }
                     const end = input.indexOf('**', start + 2);
                     if (end === -1) {
                        result += input.slice(index);
                        break;
                     }
                     result += input.slice(index, start) + '<strong>' + input.slice(start + 2, end) + '</strong>';
                     index = end + 2;
                  }
                  return result;
               };

               const applyInlineCode = (input) => {
                  const parts = input.split(String.fromCharCode(96));
                  if (parts.length === 1) return input;
                  return parts
                     .map((part, idx) => (idx % 2 === 1 ? '<code>' + part + '</code>' : part))
                     .join('');
               };

               output = applyBold(output);
               output = applyInlineCode(output);
               // Internal links arrived as tokens; turn them into the same
               // placeholders the page replaces with Link components.
               output = output.replace(/SLICE_INLINE_LINK_(\d+)_TOKEN/g, '<span data-inline-link="$1"></span>');
               // External/unsafe links left in the cell become plain anchors.
               output = output.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (match, label, href) => {
                  if (!/^(?:https?:\/\/|\/\/|\/|#|mailto:|tel:)/i.test(href)) return label;
                  const external = /^(?:https?:\/\/|\/\/)/i.test(href);
                  const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : '';
                  return '<a href="' + href.replace(/"/g, '&quot;') + '"' + attrs + '>' + label + '</a>';
               });
               return output;
            };

            const headers = lines.length > 0 ? clean(lines[0]) : [];
            // Cells carry trusted inline markup (code/bold) from the parser, so
            // they use Table's explicit { html } opt-in (Table escapes plain strings).
            const rows = lines.slice(2).map((line) => clean(line).map((cell) => ({ html: formatCell(cell) })));
            const table = await slice.build('Table', { headers, rows });
            container.appendChild(table);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-10"]');
         if (container) {
            const lines = ["| Position          | Description             |","|-------------------|-------------------------|","| `top-right`       | Top-right corner (default) |","| `top-left`        | Top-left corner         |","| `bottom-right`    | Bottom-right corner     |","| `bottom-left`     | Bottom-left corner      |","| `top-center`      | Top center              |","| `bottom-center`   | Bottom center           |"];
            const clean = (line) => {
               let value = line.trim();
               if (value.startsWith('|')) {
                  value = value.slice(1);
               }
               if (value.endsWith('|')) {
                  value = value.slice(0, -1);
               }
               // An escaped pipe (|) is a character inside the cell - a union
               // type, a value in prose - not a column break. Splitting on it
               // dropped every column after it (the description, usually).
               // (No regex here: this code lives in a template string, so every
               // backslash would have to be doubled, and a missed one shipped a
               // broken regex that killed the whole page.)
               const ESCAPED_PIPE = String.fromCharCode(92) + '|';
               const MARK = String.fromCharCode(1);
               return value
                  .split(ESCAPED_PIPE)
                  .join(MARK)
                  .split('|')
                  .map((cell) => cell.split(MARK).join('|').trim());
            };

            const formatCell = (text) => {
               let output = text
                  .replace(/&/g, '&amp;')
                  .replace(/</g, '&lt;')
                  .replace(/>/g, '&gt;');

               const applyBold = (input) => {
                  let result = '';
                  let index = 0;
                  while (index < input.length) {
                     const start = input.indexOf('**', index);
                     if (start === -1) {
                        result += input.slice(index);
                        break;
                     }
                     const end = input.indexOf('**', start + 2);
                     if (end === -1) {
                        result += input.slice(index);
                        break;
                     }
                     result += input.slice(index, start) + '<strong>' + input.slice(start + 2, end) + '</strong>';
                     index = end + 2;
                  }
                  return result;
               };

               const applyInlineCode = (input) => {
                  const parts = input.split(String.fromCharCode(96));
                  if (parts.length === 1) return input;
                  return parts
                     .map((part, idx) => (idx % 2 === 1 ? '<code>' + part + '</code>' : part))
                     .join('');
               };

               output = applyBold(output);
               output = applyInlineCode(output);
               // Internal links arrived as tokens; turn them into the same
               // placeholders the page replaces with Link components.
               output = output.replace(/SLICE_INLINE_LINK_(\d+)_TOKEN/g, '<span data-inline-link="$1"></span>');
               // External/unsafe links left in the cell become plain anchors.
               output = output.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (match, label, href) => {
                  if (!/^(?:https?:\/\/|\/\/|\/|#|mailto:|tel:)/i.test(href)) return label;
                  const external = /^(?:https?:\/\/|\/\/)/i.test(href);
                  const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : '';
                  return '<a href="' + href.replace(/"/g, '&quot;') + '"' + attrs + '>' + label + '</a>';
               });
               return output;
            };

            const headers = lines.length > 0 ? clean(lines[0]) : [];
            // Cells carry trusted inline markup (code/bold) from the parser, so
            // they use Table's explicit { html } opt-in (Table escapes plain strings).
            const rows = lines.slice(2).map((line) => clean(line).map((cell) => ({ html: formatCell(cell) })));
            const table = await slice.build('Table', { headers, rows });
            container.appendChild(table);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-12"]');
         if (container) {
            const lines = ["| Method                                    | Returns    | Description                              |","|-------------------------------------------|------------|------------------------------------------|","| `show(message, config?)`                  | `string`   | Shows a toast, returns its unique id     |","| `dismiss(id)`                             | `this`     | Dismisses the toast with the given id    |","| `clear()`                                 | `this`     | Dismisses all visible toasts             |","| `setPosition(position)`                   | `this`     | Changes the position                     |","| `poolSize` (getter)                       | `number`   | Toasts owned: on screen plus pooled      |"];
            const clean = (line) => {
               let value = line.trim();
               if (value.startsWith('|')) {
                  value = value.slice(1);
               }
               if (value.endsWith('|')) {
                  value = value.slice(0, -1);
               }
               // An escaped pipe (|) is a character inside the cell - a union
               // type, a value in prose - not a column break. Splitting on it
               // dropped every column after it (the description, usually).
               // (No regex here: this code lives in a template string, so every
               // backslash would have to be doubled, and a missed one shipped a
               // broken regex that killed the whole page.)
               const ESCAPED_PIPE = String.fromCharCode(92) + '|';
               const MARK = String.fromCharCode(1);
               return value
                  .split(ESCAPED_PIPE)
                  .join(MARK)
                  .split('|')
                  .map((cell) => cell.split(MARK).join('|').trim());
            };

            const formatCell = (text) => {
               let output = text
                  .replace(/&/g, '&amp;')
                  .replace(/</g, '&lt;')
                  .replace(/>/g, '&gt;');

               const applyBold = (input) => {
                  let result = '';
                  let index = 0;
                  while (index < input.length) {
                     const start = input.indexOf('**', index);
                     if (start === -1) {
                        result += input.slice(index);
                        break;
                     }
                     const end = input.indexOf('**', start + 2);
                     if (end === -1) {
                        result += input.slice(index);
                        break;
                     }
                     result += input.slice(index, start) + '<strong>' + input.slice(start + 2, end) + '</strong>';
                     index = end + 2;
                  }
                  return result;
               };

               const applyInlineCode = (input) => {
                  const parts = input.split(String.fromCharCode(96));
                  if (parts.length === 1) return input;
                  return parts
                     .map((part, idx) => (idx % 2 === 1 ? '<code>' + part + '</code>' : part))
                     .join('');
               };

               output = applyBold(output);
               output = applyInlineCode(output);
               // Internal links arrived as tokens; turn them into the same
               // placeholders the page replaces with Link components.
               output = output.replace(/SLICE_INLINE_LINK_(\d+)_TOKEN/g, '<span data-inline-link="$1"></span>');
               // External/unsafe links left in the cell become plain anchors.
               output = output.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (match, label, href) => {
                  if (!/^(?:https?:\/\/|\/\/|\/|#|mailto:|tel:)/i.test(href)) return label;
                  const external = /^(?:https?:\/\/|\/\/)/i.test(href);
                  const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : '';
                  return '<a href="' + href.replace(/"/g, '&quot;') + '"' + attrs + '>' + label + '</a>';
               });
               return output;
            };

            const headers = lines.length > 0 ? clean(lines[0]) : [];
            // Cells carry trusted inline markup (code/bold) from the parser, so
            // they use Table's explicit { html } opt-in (Table escapes plain strings).
            const rows = lines.slice(2).map((line) => clean(line).map((cell) => ({ html: formatCell(cell) })));
            const table = await slice.build('Table', { headers, rows });
            container.appendChild(table);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-13"]');
         if (container) {
            const items = [{"title":"Toast","path":"/docs/feedback/toast","text":"The visual component behind it."},{"title":"Alert","path":"/docs/feedback/alert","text":"Messages that stay on the page."},{"title":"Modal","path":"/docs/feedback/modal","text":"When the message needs an answer."}];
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
         const links = [{"text":"Toast","path":"/docs/visual/toast"}];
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
      () => slice.build("ToastProvider", props)
    ];
  }
}

customElements.define('slice-toastproviderdocumentation', ToastProviderDocumentation);
