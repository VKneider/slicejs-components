export default class ConfirmActionModalDocumentation extends HTMLElement {
  constructor(props) {
    super();
    slice.attachTemplate(this);
    slice.controller.setComponentProps(this, props);
     this.debuggerProps = [];
     this._inlineLinks = [];
     this.scriptScenarios = [
    {
      label: "Yes / no",
      expected: "the flow stops at the dialog until you answer; try Escape and the backdrop too",
      kind: "script",
      content: "const confirm = await slice.build('ConfirmActionModal', { sliceId: 'demo-confirm' });\n\n// It has to be IN the document. The Modal is built inside this element, and\n// showModal() on a detached <dialog> is a silent no-op - nothing appears and\n// the promise still settles, so the failure looks like \"the button is dead\".\ndocument.body.appendChild(confirm);\n\nconst log = document.createElement('p');\nlog.style.cssText = 'font-family:system-ui,sans-serif;font-size:.85rem;color:var(--font-secondary-color);margin:0 0 10px;';\nlog.textContent = 'Nothing decided yet.';\n\nconst ask = async () => {\n   const ok = await confirm.ask({\n      title: 'Delete “Quarterly report”?',\n      message: 'It moves to trash, where it stays for 30 days.',\n      confirmLabel: 'Delete',\n      danger: true,\n   });\n   log.textContent = ok ? 'Deleted.' : 'Kept.';\n};\n\nconst row = document.createElement('div');\nrow.style.cssText = 'display:flex;gap:10px;flex-wrap:wrap;';\n\nrow.appendChild(await slice.build('Button', { value: 'Delete the report', variant: 'danger', onClick: ask }));\nrow.appendChild(await slice.build('Button', {\n   value: 'Rename instead',\n   variant: 'outlined',\n   onClick: async () => {\n      const name = await confirm.prompt({\n         title: 'Rename report',\n         inputLabel: 'New name',\n         inputValue: 'Quarterly report',\n         required: true,\n      });\n      log.textContent = name === null ? 'Renaming cancelled.' : `Renamed to “${name}”.`;\n   },\n}));\n\nconst wrap = document.createElement('div');\nwrap.appendChild(log);\nwrap.appendChild(row);\nmount(wrap);",
      run: async function (component, slice, document, mount) {
const confirm = await slice.build('ConfirmActionModal', { sliceId: 'demo-confirm' });

// It has to be IN the document. The Modal is built inside this element, and
// showModal() on a detached <dialog> is a silent no-op - nothing appears and
// the promise still settles, so the failure looks like "the button is dead".
document.body.appendChild(confirm);

const log = document.createElement('p');
log.style.cssText = 'font-family:system-ui,sans-serif;font-size:.85rem;color:var(--font-secondary-color);margin:0 0 10px;';
log.textContent = 'Nothing decided yet.';

const ask = async () => {
   const ok = await confirm.ask({
      title: 'Delete “Quarterly report”?',
      message: 'It moves to trash, where it stays for 30 days.',
      confirmLabel: 'Delete',
      danger: true,
   });
   log.textContent = ok ? 'Deleted.' : 'Kept.';
};

const row = document.createElement('div');
row.style.cssText = 'display:flex;gap:10px;flex-wrap:wrap;';

row.appendChild(await slice.build('Button', { value: 'Delete the report', variant: 'danger', onClick: ask }));
row.appendChild(await slice.build('Button', {
   value: 'Rename instead',
   variant: 'outlined',
   onClick: async () => {
      const name = await confirm.prompt({
         title: 'Rename report',
         inputLabel: 'New name',
         inputValue: 'Quarterly report',
         required: true,
      });
      log.textContent = name === null ? 'Renaming cancelled.' : `Renamed to “${name}”.`;
   },
}));

const wrap = document.createElement('div');
wrap.appendChild(log);
wrap.appendChild(row);
mount(wrap);
}
    },
    {
      label: "Through the event manager",
      expected: "the buttons never touch the component — they just emit on the channel",
      kind: "script",
      content: "// A different channel, because the demo above already built a modal on the\n// default one and EVERY instance subscribes. Two on one page, one channel,\n// means one question opens two dialogs — which is exactly the footgun this\n// component has.\nconst confirm = await slice.build('ConfirmActionModal', {\n   sliceId: 'demo-confirm-evt',\n   eventName: 'demo:confirm:request',\n});\ndocument.body.appendChild(confirm);\n\nconst log = document.createElement('p');\nlog.style.cssText = 'font-family:system-ui,sans-serif;font-size:.85rem;color:var(--font-secondary-color);margin:0 0 10px;';\nlog.textContent = 'Nothing emitted yet.';\n\n// A stand-in for a call site with no reference to the component: a save\n// routine, a store subscriber, a keyboard shortcut.\nconst emitFromAnywhere = (payload) => {\n   log.textContent = 'Asked. Answer in the dialog…';\n   slice.events.emit('demo:confirm:request', payload);\n};\n\nconst row = document.createElement('div');\nrow.style.cssText = 'display:flex;gap:10px;flex-wrap:wrap;';\n\nrow.appendChild(await slice.build('Button', {\n   value: 'Emit a question',\n   variant: 'danger',\n   onClick: () => emitFromAnywhere({\n      title: 'Discard 3 unsent responses?',\n      message: 'They will not be recoverable.',\n      danger: true,\n      onConfirm: () => { log.textContent = 'Emitter heard: yes.'; },\n      onCancel: () => { log.textContent = 'Emitter heard: no.'; },\n   }),\n}));\n\nrow.appendChild(await slice.build('Button', {\n   value: 'Emit a prompt',\n   variant: 'outlined',\n   onClick: () => emitFromAnywhere({\n      title: 'Your name',\n      inputLabel: 'Name',\n      inputValue: 'Ana',\n      onConfirm: (name) => { log.textContent = `Emitter heard: “${name}”.`; },\n   }),\n}));\n\nconst wrap = document.createElement('div');\nwrap.appendChild(log);\nwrap.appendChild(row);\nmount(wrap);",
      run: async function (component, slice, document, mount) {
// A different channel, because the demo above already built a modal on the
// default one and EVERY instance subscribes. Two on one page, one channel,
// means one question opens two dialogs — which is exactly the footgun this
// component has.
const confirm = await slice.build('ConfirmActionModal', {
   sliceId: 'demo-confirm-evt',
   eventName: 'demo:confirm:request',
});
document.body.appendChild(confirm);

const log = document.createElement('p');
log.style.cssText = 'font-family:system-ui,sans-serif;font-size:.85rem;color:var(--font-secondary-color);margin:0 0 10px;';
log.textContent = 'Nothing emitted yet.';

// A stand-in for a call site with no reference to the component: a save
// routine, a store subscriber, a keyboard shortcut.
const emitFromAnywhere = (payload) => {
   log.textContent = 'Asked. Answer in the dialog…';
   slice.events.emit('demo:confirm:request', payload);
};

const row = document.createElement('div');
row.style.cssText = 'display:flex;gap:10px;flex-wrap:wrap;';

row.appendChild(await slice.build('Button', {
   value: 'Emit a question',
   variant: 'danger',
   onClick: () => emitFromAnywhere({
      title: 'Discard 3 unsent responses?',
      message: 'They will not be recoverable.',
      danger: true,
      onConfirm: () => { log.textContent = 'Emitter heard: yes.'; },
      onCancel: () => { log.textContent = 'Emitter heard: no.'; },
   }),
}));

row.appendChild(await slice.build('Button', {
   value: 'Emit a prompt',
   variant: 'outlined',
   onClick: () => emitFromAnywhere({
      title: 'Your name',
      inputLabel: 'Name',
      inputValue: 'Ana',
      onConfirm: (name) => { log.textContent = `Emitter heard: “${name}”.`; },
   }),
}));

const wrap = document.createElement('div');
wrap.appendChild(log);
wrap.appendChild(row);
mount(wrap);
}
    }
  ];
  }

  async init() {
    this.markdownPath = "confirm-action-modal.md";
    this.markdownContent = "---\ntitle: ConfirmActionModal\nroute: /docs/display/confirm-action-modal\nnavLabel: ConfirmActionModal\nsection: Display\ngroup: Feedback\norder: 32\ndescription: Promise-based \"are you sure?\" modal and single-value prompt, built on Modal, with an event-manager channel.\ncomponent: ConfirmActionModalDocumentation\ngenerate: true\ntags: [modal, confirm, alert, prompt, danger, confirmation, dialog, events]\n---\n\n# ConfirmActionModal\n\n## Overview\n\nThe \"are you sure?\" modal, and the single-value prompt. Built on\n[`Modal`](/docs/display/modal), so scroll-lock, focus, `Escape` and backdrop\ndismissal are already handled — this only owns the copy, the header mark, the\ntwo buttons and the answer.\n\nBuild it **once**, near your composition root, and recover it anywhere else:\n\n```javascript title=\"Build it once\"\nconst confirm = slice.getComponent('ConfirmActionModal');\n```\n\n:::warning\nIt must be **in the document**. The Modal is built inside the component, and `showModal()` on a detached `<dialog>` is a silent no-op: nothing appears, the promise still settles, and it looks like the button is dead. Append it somewhere real — `document.body` is the usual choice — and the component logs a warning if you forget.\n:::\n\nBuild exactly one. Unlike a `Service`, a Visual component is not a singleton: a second instance also subscribes to `confirm:request`, so every question would open two dialogs.\n\n## The two ways in\n\n### 1. A promise — when the answer decides what happens next\n\n```javascript\nif (!await confirm.ask({ title: 'Delete project?', danger: true })) return;\nawait deleteProject();\n```\n\nThis is the better default and the one to reach for first. The alternative — a\nbare event plus callbacks — makes every call site juggle two async channels and\na \"did this already fire?\" flag, and a caller that returns early leaves the\nevent unfired. With a promise the control flow is linear and cannot get wrong.\n\n### 2. The event manager — when the emitter cannot hold a reference\n\nSome call sites genuinely cannot reach the component: a deep save routine, a\nstore subscriber, a keyboard shortcut, a third-party callback. Emitting is then\nthe sane move, and `confirm:request` is subscribed for you:\n\n```javascript title=\"No reference needed\"\nslice.events.emit('confirm:request', {\n   title: 'Discard unsaved draft?',\n   message: 'Three responses have not been sent.',\n   danger: true,\n});\n```\n\nNobody is waiting on the answer, so this is fire-and-forget: it opens, the user\nanswers, the modal closes.\n\nAdd `onConfirm` / `onCancel` if the emitter does need the verdict:\n\n```javascript\nslice.events.emit('confirm:request', {\n   title: 'Publish?',\n   onConfirm: () => publish(),\n   onCancel: () => console.log('left it'),\n});\n```\n\nAn `inputLabel` in the payload makes it a **prompt**, and `onConfirm` receives\nthe typed value:\n\n```javascript\nslice.events.emit('confirm:request', {\n   title: 'Your name',\n   inputLabel: 'Name',\n   inputValue: 'Ana',\n   onConfirm: (name) => save({ name }),\n});\n```\n\nIf two independently-built modals would collide, give one of them a different\nchannel:\n\n```javascript\nconst admin = await slice.build('ConfirmActionModal', {\n   sliceId: 'admin-confirm',\n   eventName: 'admin:confirm:request',\n});\n```\n\n## API\n\n- `ask(options) -> Promise<boolean>` — `true` confirmed, `false` cancelled or dismissed.\n- `prompt(options) -> Promise<string|null>` — the value, or `null` if cancelled.\n- `isOpen` (boolean) — whether a question is currently on screen.\n\nOptions for both (all optional):\n\n| Option | Default | Notes |\n| --- | --- | --- |\n| `title` | `''` | |\n| `message` | `''` | hidden when empty |\n| `icon` | by `danger` | any Icon name; `false` hides the mark |\n| `confirmLabel` | `'Confirm'` | |\n| `cancelLabel` | `'Cancel'` | |\n| `danger` | `false` | confirm button becomes the `danger` variant |\n| `confirmVariant` | `'filled'` | used when `danger` is false |\n| `inputLabel` / `inputPlaceholder` / `inputValue` | `''` | `prompt()` only |\n| `inputType` | `'text'` | `'email'` adds native validation |\n| `required` | `false` | `prompt()` only; blocks confirm while empty |\n\nProps set once on the component and overridden per call: `confirmLabel`,\n`cancelLabel`, `confirmVariant`, `eventName`.\n\n## The header mark\n\nThe icon in the header follows `danger` so a destructive question never looks\nlike a routine one: `exclamation-circle` for danger, `question-circle`\notherwise. Override it with any Icon name, or pass `icon: false` to show no\nmark at all.\n\n## The one invariant\n\n**Every `ask()`/`prompt()` resolves exactly once.** A dialog that could be\ndismissed without settling would leave the awaiting caller hanging for the life\nof the page, so `Escape`, the backdrop, the X button, a second question arriving\nwhile one is open, and destroying the component all resolve — as cancellations.\nThere is a spec for each of those.\n\n## Prop Scenarios\n\n:::script label=\"Yes / no\" expected=\"the flow stops at the dialog until you answer; try Escape and the backdrop too\"\nconst confirm = await slice.build('ConfirmActionModal', { sliceId: 'demo-confirm' });\n\n// It has to be IN the document. The Modal is built inside this element, and\n// showModal() on a detached <dialog> is a silent no-op - nothing appears and\n// the promise still settles, so the failure looks like \"the button is dead\".\ndocument.body.appendChild(confirm);\n\nconst log = document.createElement('p');\nlog.style.cssText = 'font-family:system-ui,sans-serif;font-size:.85rem;color:var(--font-secondary-color);margin:0 0 10px;';\nlog.textContent = 'Nothing decided yet.';\n\nconst ask = async () => {\n   const ok = await confirm.ask({\n      title: 'Delete “Quarterly report”?',\n      message: 'It moves to trash, where it stays for 30 days.',\n      confirmLabel: 'Delete',\n      danger: true,\n   });\n   log.textContent = ok ? 'Deleted.' : 'Kept.';\n};\n\nconst row = document.createElement('div');\nrow.style.cssText = 'display:flex;gap:10px;flex-wrap:wrap;';\n\nrow.appendChild(await slice.build('Button', { value: 'Delete the report', variant: 'danger', onClick: ask }));\nrow.appendChild(await slice.build('Button', {\n   value: 'Rename instead',\n   variant: 'outlined',\n   onClick: async () => {\n      const name = await confirm.prompt({\n         title: 'Rename report',\n         inputLabel: 'New name',\n         inputValue: 'Quarterly report',\n         required: true,\n      });\n      log.textContent = name === null ? 'Renaming cancelled.' : `Renamed to “${name}”.`;\n   },\n}));\n\nconst wrap = document.createElement('div');\nwrap.appendChild(log);\nwrap.appendChild(row);\nmount(wrap);\n:::\n\n:::script label=\"Through the event manager\" expected=\"the buttons never touch the component — they just emit on the channel\"\n// A different channel, because the demo above already built a modal on the\n// default one and EVERY instance subscribes. Two on one page, one channel,\n// means one question opens two dialogs — which is exactly the footgun this\n// component has.\nconst confirm = await slice.build('ConfirmActionModal', {\n   sliceId: 'demo-confirm-evt',\n   eventName: 'demo:confirm:request',\n});\ndocument.body.appendChild(confirm);\n\nconst log = document.createElement('p');\nlog.style.cssText = 'font-family:system-ui,sans-serif;font-size:.85rem;color:var(--font-secondary-color);margin:0 0 10px;';\nlog.textContent = 'Nothing emitted yet.';\n\n// A stand-in for a call site with no reference to the component: a save\n// routine, a store subscriber, a keyboard shortcut.\nconst emitFromAnywhere = (payload) => {\n   log.textContent = 'Asked. Answer in the dialog…';\n   slice.events.emit('demo:confirm:request', payload);\n};\n\nconst row = document.createElement('div');\nrow.style.cssText = 'display:flex;gap:10px;flex-wrap:wrap;';\n\nrow.appendChild(await slice.build('Button', {\n   value: 'Emit a question',\n   variant: 'danger',\n   onClick: () => emitFromAnywhere({\n      title: 'Discard 3 unsent responses?',\n      message: 'They will not be recoverable.',\n      danger: true,\n      onConfirm: () => { log.textContent = 'Emitter heard: yes.'; },\n      onCancel: () => { log.textContent = 'Emitter heard: no.'; },\n   }),\n}));\n\nrow.appendChild(await slice.build('Button', {\n   value: 'Emit a prompt',\n   variant: 'outlined',\n   onClick: () => emitFromAnywhere({\n      title: 'Your name',\n      inputLabel: 'Name',\n      inputValue: 'Ana',\n      onConfirm: (name) => { log.textContent = `Emitter heard: “${name}”.`; },\n   }),\n}));\n\nconst wrap = document.createElement('div');\nwrap.appendChild(log);\nwrap.appendChild(row);\nmount(wrap);\n:::\n\n## Best Practices\n\n:::tip\nPut the consequence in `message`, not in the title. The title says what is being asked; the message says what happens if the answer is yes. \"This cannot be undone\" is worth more than \"Confirm\".\n:::\n\nUse `danger: true` for anything irreversible: it swaps the confirm button, the header mark and the badge behind it in one property.\n\n:::compare left=\"Await the promise\" right=\"Listen to the event\"\n`const ok = await confirm.ask({ … })` — the caller keeps the reference and reads the answer in the next line.\n---\n`confirm:request` — for an emitter that genuinely has no reference to the component. Not because callbacks read nicely at the call site.\n:::\n\n## Pitfalls\n\n:::warning\nDo not pass `singleton: true`. That flag is only for components registered as `\"Service\"`, and `slice.build` returns **`null`** for a Visual component built with it — so `confirm.ask` is then \"not a function\". Build the modal once and share it with `slice.getComponent`.\n:::\n\nA prompt's field is focused when it opens, so `Enter` confirms. If the answer is not something a user should be able to submit with a single keystroke, do not put a prompt on that action.\n\n`required` blocks the confirm button and paints an error, but it does not disable it. That is deliberate: a permanently greyed-out button tells the user nothing about why. If the empty case should not even be reachable, validate before opening the modal.\n\n`ask()` cannot prevent the modal from being dismissed — `Escape` and the backdrop always count as \"no\". If the answer must be explicit, accept that a stray Escape reads as a refusal.\n\n## Language\n\nThe built-in texts are `slice.confirmAction.*` keys with English and Spanish defaults, registered by\n`shared/text/texts.js` in the translator's lowest layer: an app dictionary always wins, and the\ncomponent keeps its English text when the translator is off.\n`confirmLabel` and `cancelLabel` still win over the dictionary.\nKeys: `confirmLabel`, `cancelLabel`, `confirmVariant`, `eventName`.\n\n:::related\n- [Modal](/docs/feedback/modal) - The dialog underneath.\n- [Button](/docs/input/button) - The action that asks the question.\n- [Unsaved changes guard](/docs/services/unsaved-changes-guard) - The other way to ask before losing work.\n:::\n";
    if (true) {
      await this.setupCopyButton();
    }
      {
         const container = this.querySelector('[data-block-id="doc-block-1"]');
         if (container) {
            const code = await slice.build('CodeVisualizer', {
               value: "const confirm = slice.getComponent('ConfirmActionModal');",
               language: "javascript"
            });
            if ("Build it once") {
               const label = document.createElement('div');
               label.classList.add('code-block-title');
               label.textContent = "Build it once";
               container.appendChild(label);
            }
            container.appendChild(code);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-2"]');
         if (container) {
            const body = document.createElement('div');
            body.className = 'doc-callout-body';
            body.innerHTML = "<p>It must be <strong>in the document</strong>. The Modal is built inside the component, and <code>showModal()</code> on a detached <code>&lt;dialog&gt;</code> is a silent no-op: nothing appears, the promise still settles, and it looks like the button is dead. Append it somewhere real — <code>document.body</code> is the usual choice — and the component logs a warning if you forget.</p>";
            const callout = await slice.build('Callout', {
               tone: "warning",
               variant: "soft",
               title: "Warning",
               content: Array.from(body.childNodes)
            });
            container.appendChild(callout || body);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-3"]');
         if (container) {
            const code = await slice.build('CodeVisualizer', {
               value: "if (!await confirm.ask({ title: 'Delete project?', danger: true })) return;\nawait deleteProject();",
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
         const container = this.querySelector('[data-block-id="doc-block-4"]');
         if (container) {
            const code = await slice.build('CodeVisualizer', {
               value: "slice.events.emit('confirm:request', {\n   title: 'Discard unsaved draft?',\n   message: 'Three responses have not been sent.',\n   danger: true,\n});",
               language: "javascript"
            });
            if ("No reference needed") {
               const label = document.createElement('div');
               label.classList.add('code-block-title');
               label.textContent = "No reference needed";
               container.appendChild(label);
            }
            container.appendChild(code);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-5"]');
         if (container) {
            const code = await slice.build('CodeVisualizer', {
               value: "slice.events.emit('confirm:request', {\n   title: 'Publish?',\n   onConfirm: () => publish(),\n   onCancel: () => console.log('left it'),\n});",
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
         const container = this.querySelector('[data-block-id="doc-block-6"]');
         if (container) {
            const code = await slice.build('CodeVisualizer', {
               value: "slice.events.emit('confirm:request', {\n   title: 'Your name',\n   inputLabel: 'Name',\n   inputValue: 'Ana',\n   onConfirm: (name) => save({ name }),\n});",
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
         const container = this.querySelector('[data-block-id="doc-block-7"]');
         if (container) {
            const code = await slice.build('CodeVisualizer', {
               value: "const admin = await slice.build('ConfirmActionModal', {\n   sliceId: 'admin-confirm',\n   eventName: 'admin:confirm:request',\n});",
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
         const container = this.querySelector('[data-block-id="doc-block-8"]');
         if (container) {
            const lines = ["| Option | Default | Notes |","| --- | --- | --- |","| `title` | `''` | |","| `message` | `''` | hidden when empty |","| `icon` | by `danger` | any Icon name; `false` hides the mark |","| `confirmLabel` | `'Confirm'` | |","| `cancelLabel` | `'Cancel'` | |","| `danger` | `false` | confirm button becomes the `danger` variant |","| `confirmVariant` | `'filled'` | used when `danger` is false |","| `inputLabel` / `inputPlaceholder` / `inputValue` | `''` | `prompt()` only |","| `inputType` | `'text'` | `'email'` adds native validation |","| `required` | `false` | `prompt()` only; blocks confirm while empty |"];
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
         const container = this.querySelector('[data-block-id="doc-block-11"]');
         if (container) {
            const body = document.createElement('div');
            body.className = 'doc-callout-body';
            body.innerHTML = "<p>Put the consequence in <code>message</code>, not in the title. The title says what is being asked; the message says what happens if the answer is yes. \"This cannot be undone\" is worth more than \"Confirm\".</p>";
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
         const container = this.querySelector('[data-block-id="doc-block-12"]');
         if (container) {
            const buildSide = async (side) => {
               const body = document.createElement('div');
               body.className = 'doc-callout-body';
               body.innerHTML = side.html;
               const callout = await slice.build('Callout', {
                  tone: side.tone,
                  title: side.title,
                  content: Array.from(body.childNodes)
               });
               return callout || body;
            };
            const left = await buildSide({"title":"Await the promise","tone":"success","html":"<p><code>const ok = await confirm.ask({ … })</code> — the caller keeps the reference and reads the answer in the next line.</p>"});
            const right = await buildSide({"title":"Listen to the event","tone":"danger","html":"<p><code>confirm:request</code> — for an emitter that genuinely has no reference to the component. Not because callbacks read nicely at the call site.</p>"});
            const grid = await slice.build('Grid', {
               columns: 2,
               gap: '14px',
               items: [left, right]
            });
            if (grid) container.appendChild(grid);
            else {
               container.appendChild(left);
               container.appendChild(right);
            }
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-13"]');
         if (container) {
            const body = document.createElement('div');
            body.className = 'doc-callout-body';
            body.innerHTML = "<p>Do not pass <code>singleton: true</code>. That flag is only for components registered as <code>\"Service\"</code>, and <code>slice.build</code> returns <strong><code>null</code></strong> for a Visual component built with it — so <code>confirm.ask</code> is then \"not a function\". Build the modal once and share it with <code>slice.getComponent</code>.</p>";
            const callout = await slice.build('Callout', {
               tone: "warning",
               variant: "soft",
               title: "Warning",
               content: Array.from(body.childNodes)
            });
            container.appendChild(callout || body);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-14"]');
         if (container) {
            const items = [{"title":"Modal","path":"/docs/feedback/modal","text":"The dialog underneath."},{"title":"Button","path":"/docs/input/button","text":"The action that asks the question."},{"title":"Unsaved changes guard","path":"/docs/services/unsaved-changes-guard","text":"The other way to ask before losing work."}];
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
         const container = this.querySelector('[data-block-id="doc-block-15"]');
         if (container) {
            let props = {};
            if ("{\"props\":[{\"path\":\"confirmLabel\",\"type\":\"string\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"cancelLabel\",\"type\":\"string\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"confirmVariant\",\"type\":\"string\",\"required\":false,\"default\":\"filled\",\"allowedValues\":[]},{\"path\":\"eventName\",\"type\":\"string\",\"required\":false,\"default\":\"confirm:request\",\"allowedValues\":[]}]}") {
               try {
                  props = JSON.parse("{\"props\":[{\"path\":\"confirmLabel\",\"type\":\"string\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"cancelLabel\",\"type\":\"string\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"confirmVariant\",\"type\":\"string\",\"required\":false,\"default\":\"filled\",\"allowedValues\":[]},{\"path\":\"eventName\",\"type\":\"string\",\"required\":false,\"default\":\"confirm:request\",\"allowedValues\":[]}]}");
               } catch (error) {
                  console.warn('Invalid component props JSON:', error);
               }
            }
            const component = await slice.build('PropsTable', props);
            container.appendChild(component);
         }
       }
      {
         const links = [{"text":"`Modal`","path":"/docs/display/modal"}];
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
      () => slice.build("ConfirmActionModal", props)
    ];
  }
}

customElements.define('slice-confirmactionmodaldocumentation', ConfirmActionModalDocumentation);
