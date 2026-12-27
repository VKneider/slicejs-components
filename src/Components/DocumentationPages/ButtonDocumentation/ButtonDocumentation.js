export default class ButtonDocumentation extends HTMLElement {
  constructor(props) {
    super();
    slice.attachTemplate(this);
    slice.controller.setComponentProps(this, props);
     this.debuggerProps = [];
     this._inlineLinks = [];
     this.scriptScenarios = [
    {
      label: "Sizes",
      expected: "a full-size and a compact button side by side",
      kind: "script",
      content: "const row = document.createElement('div');\nrow.style.cssText = 'display:flex;gap:10px;align-items:center;';\n\nconst big = await slice.build('Button', { value: 'Save changes' });\nconst small = await slice.build('Button', { value: 'Save', size: 'sm' });\nrow.appendChild(big);\nrow.appendChild(small);\nmount(row);",
      run: async function (component, slice, document, mount) {
const row = document.createElement('div');
row.style.cssText = 'display:flex;gap:10px;align-items:center;';

const big = await slice.build('Button', { value: 'Save changes' });
const small = await slice.build('Button', { value: 'Save', size: 'sm' });
row.appendChild(big);
row.appendChild(small);
mount(row);
}
    },
    {
      label: "Danger variant",
      expected: "a red destructive button",
      kind: "script",
      content: "const row = document.createElement('div');\nrow.style.cssText = 'display:flex;gap:10px;align-items:center;';\n\nconst save = await slice.build('Button', { value: 'Keep' });\nconst del = await slice.build('Button', {\n  value: 'Delete project',\n  variant: 'danger',\n  icon: { name: 'trash-bin', iconStyle: 'filled' }\n});\nrow.appendChild(save);\nrow.appendChild(del);\nmount(row);",
      run: async function (component, slice, document, mount) {
const row = document.createElement('div');
row.style.cssText = 'display:flex;gap:10px;align-items:center;';

const save = await slice.build('Button', { value: 'Keep' });
const del = await slice.build('Button', {
  value: 'Delete project',
  variant: 'danger',
  icon: { name: 'trash-bin', iconStyle: 'filled' }
});
row.appendChild(save);
row.appendChild(del);
mount(row);
}
    },
    {
      label: "Variants",
      expected: "filled, outlined, ghost and soft buttons",
      kind: "script",
      content: "const row = document.createElement('div');\nrow.style.cssText = 'display:flex;gap:10px;flex-wrap:wrap;align-items:center;';\n\nfor (const variant of ['filled', 'outlined', 'ghost', 'soft']) {\n  const btn = await slice.build('Button', { value: variant, variant });\n  row.appendChild(btn);\n}\n\nreturn row;",
      run: async function (component, slice, document, mount) {
const row = document.createElement('div');
row.style.cssText = 'display:flex;gap:10px;flex-wrap:wrap;align-items:center;';

for (const variant of ['filled', 'outlined', 'ghost', 'soft']) {
  const btn = await slice.build('Button', { value: variant, variant });
  row.appendChild(btn);
}

return row;
}
    },
    {
      label: "Loading state",
      expected: "static loading buttons and an interactive async action button",
      kind: "script",
      content: "const row = document.createElement('div');\nrow.style.cssText = 'display:flex;gap:10px;flex-wrap:wrap;align-items:center;';\n\nconst staticFilled = await slice.build('Button', {\n  value: 'Saving',\n  loading: true\n});\n\nconst staticOutlined = await slice.build('Button', {\n  value: 'Syncing',\n  variant: 'outlined',\n  loading: true\n});\n\nconst interactive = await slice.build('Button', {\n  value: 'Save changes',\n  onClick: async () => {\n    interactive.loading = true;\n    try {\n      await new Promise((resolve) => setTimeout(resolve, 1200));\n    } finally {\n      interactive.loading = false;\n    }\n  }\n});\n\nrow.appendChild(staticFilled);\nrow.appendChild(staticOutlined);\nrow.appendChild(interactive);\nreturn row;",
      run: async function (component, slice, document, mount) {
const row = document.createElement('div');
row.style.cssText = 'display:flex;gap:10px;flex-wrap:wrap;align-items:center;';

const staticFilled = await slice.build('Button', {
  value: 'Saving',
  loading: true
});

const staticOutlined = await slice.build('Button', {
  value: 'Syncing',
  variant: 'outlined',
  loading: true
});

const interactive = await slice.build('Button', {
  value: 'Save changes',
  onClick: async () => {
    interactive.loading = true;
    try {
      await new Promise((resolve) => setTimeout(resolve, 1200));
    } finally {
      interactive.loading = false;
    }
  }
});

row.appendChild(staticFilled);
row.appendChild(staticOutlined);
row.appendChild(interactive);
return row;
}
    },
    {
      label: "Primary and secondary variants",
      expected: "renders two styled action buttons",
      kind: "script",
      content: "const primary = await slice.build('Button', { value: 'Primary Action' });\nconst secondary = await slice.build('Button', {\n  value: 'Secondary Action',\n  customColor: { background: '#5468ff', text: '#ffffff' }\n});\n\nconst row = document.createElement('div');\nrow.appendChild(primary);\nrow.appendChild(secondary);\nreturn row;",
      run: async function (component, slice, document, mount) {
const primary = await slice.build('Button', { value: 'Primary Action' });
const secondary = await slice.build('Button', {
  value: 'Secondary Action',
  customColor: { background: '#5468ff', text: '#ffffff' }
});

const row = document.createElement('div');
row.appendChild(primary);
row.appendChild(secondary);
return row;
}
    },
    {
      label: "Button with callback state",
      expected: "click toggles button label",
      kind: "script",
      content: "const clickButton = await slice.build('Button', {\n  value: 'Click me',\n  onClick: () => {\n    clickButton.value = clickButton.value === 'Click me' ? 'Clicked' : 'Click me';\n  }\n});\n\nconst helper = document.createElement('p');\nhelper.textContent = 'Click the button to toggle its text.';\n\nconst wrapper = document.createElement('div');\nwrapper.appendChild(helper);\nwrapper.appendChild(clickButton);\nreturn wrapper;",
      run: async function (component, slice, document, mount) {
const clickButton = await slice.build('Button', {
  value: 'Click me',
  onClick: () => {
    clickButton.value = clickButton.value === 'Click me' ? 'Clicked' : 'Click me';
  }
});

const helper = document.createElement('p');
helper.textContent = 'Click the button to toggle its text.';

const wrapper = document.createElement('div');
wrapper.appendChild(helper);
wrapper.appendChild(clickButton);
return wrapper;
}
    },
    {
      label: "Icon + custom color use case",
      expected: "renders call-to-action button with icon",
      kind: "script",
      content: "const cta = await slice.build('Button', {\n  value: 'Download package',\n  icon: { name: 'download', iconStyle: 'filled' },\n  customColor: { background: '#16a34a', text: '#ffffff' }\n});\n\nconst text = document.createElement('p');\ntext.textContent = 'Typical CTA usage with icon and branded color.';\n\nconst block = document.createElement('div');\nblock.appendChild(text);\nblock.appendChild(cta);\nreturn block;",
      run: async function (component, slice, document, mount) {
const cta = await slice.build('Button', {
  value: 'Download package',
  icon: { name: 'download', iconStyle: 'filled' },
  customColor: { background: '#16a34a', text: '#ffffff' }
});

const text = document.createElement('p');
text.textContent = 'Typical CTA usage with icon and branded color.';

const block = document.createElement('div');
block.appendChild(text);
block.appendChild(cta);
return block;
}
    },
    {
      label: "Toolbar action group",
      expected: "renders a compact row of related actions",
      kind: "script",
      content: "const actions = [\n  { value: 'Edit', icon: { name: 'edit', iconStyle: 'filled' } },\n  { value: 'Share', icon: { name: 'share-nodes', iconStyle: 'filled' }, customColor: { background: '#2563eb', text: '#ffffff' } },\n  { value: 'Delete', icon: { name: 'trash-bin', iconStyle: 'filled' }, customColor: { background: '#dc2626', text: '#ffffff' } }\n];\n\nconst row = document.createElement('div');\n\nfor (const config of actions) {\n  const button = await slice.build('Button', config);\n  row.appendChild(button);\n}\n\nreturn row;",
      run: async function (component, slice, document, mount) {
const actions = [
  { value: 'Edit', icon: { name: 'edit', iconStyle: 'filled' } },
  { value: 'Share', icon: { name: 'share-nodes', iconStyle: 'filled' }, customColor: { background: '#2563eb', text: '#ffffff' } },
  { value: 'Delete', icon: { name: 'trash-bin', iconStyle: 'filled' }, customColor: { background: '#dc2626', text: '#ffffff' } }
];

const row = document.createElement('div');

for (const config of actions) {
  const button = await slice.build('Button', config);
  row.appendChild(button);
}

return row;
}
    },
    {
      label: "Button inside card footer",
      expected: "button used as secondary action in card",
      kind: "script",
      content: "const card = await slice.build('Card', {\n  title: 'Invoice #412',\n  text: 'Pending approval from accounting.',\n  variant: 'outlined'\n});\n\nconst approve = await slice.build('Button', {\n  value: 'Approve',\n  customColor: { background: '#15803d', text: '#ffffff' }\n});\n\nconst reject = await slice.build('Button', {\n  value: 'Reject',\n  customColor: { background: '#b91c1c', text: '#ffffff' }\n});\n\nconst footer = document.createElement('div');\nfooter.appendChild(approve);\nfooter.appendChild(reject);\n\nconst host = document.createElement('div');\nhost.appendChild(card);\nhost.appendChild(footer);\nreturn host;",
      run: async function (component, slice, document, mount) {
const card = await slice.build('Card', {
  title: 'Invoice #412',
  text: 'Pending approval from accounting.',
  variant: 'outlined'
});

const approve = await slice.build('Button', {
  value: 'Approve',
  customColor: { background: '#15803d', text: '#ffffff' }
});

const reject = await slice.build('Button', {
  value: 'Reject',
  customColor: { background: '#b91c1c', text: '#ffffff' }
});

const footer = document.createElement('div');
footer.appendChild(approve);
footer.appendChild(reject);

const host = document.createElement('div');
host.appendChild(card);
host.appendChild(footer);
return host;
}
    },
    {
      label: "Icon-only utility row",
      expected: "small icon buttons for quick actions",
      kind: "script",
      content: "const iconConfigs = [\n  { name: 'search', iconStyle: 'filled', size: '16px', color: '#0f172a' },\n  { name: 'download', iconStyle: 'filled', size: '16px', color: '#0f172a' },\n  { name: 'copy', iconStyle: 'filled', size: '16px', color: '#0f172a' }\n];\n\nconst row = document.createElement('div');\nrow.style.cssText = 'display:flex;gap:6px;';\n\nfor (const iconConfig of iconConfigs) {\n  const button = await slice.build('Button', {\n    value: '',\n    size: 'sm',\n    icon: iconConfig,\n    customColor: { background: '#e2e8f0', text: '#0f172a' }\n  });\n  row.appendChild(button);\n}\n\nreturn row;",
      run: async function (component, slice, document, mount) {
const iconConfigs = [
  { name: 'search', iconStyle: 'filled', size: '16px', color: '#0f172a' },
  { name: 'download', iconStyle: 'filled', size: '16px', color: '#0f172a' },
  { name: 'copy', iconStyle: 'filled', size: '16px', color: '#0f172a' }
];

const row = document.createElement('div');
row.style.cssText = 'display:flex;gap:6px;';

for (const iconConfig of iconConfigs) {
  const button = await slice.build('Button', {
    value: '',
    size: 'sm',
    icon: iconConfig,
    customColor: { background: '#e2e8f0', text: '#0f172a' }
  });
  row.appendChild(button);
}

return row;
}
    },
    {
      label: "async loading action",
      expected: "button reflects loading-like action flow",
      kind: "script",
      content: "const submit = await slice.build('Button', {\n  value: 'Submit',\n  onClick: async () => {\n    submit.value = 'Submitting...';\n    await new Promise((resolve) => setTimeout(resolve, 400));\n    submit.value = 'Submitted';\n  }\n});\n\nreturn submit;",
      run: async function (component, slice, document, mount) {
const submit = await slice.build('Button', {
  value: 'Submit',
  onClick: async () => {
    submit.value = 'Submitting...';
    await new Promise((resolve) => setTimeout(resolve, 400));
    submit.value = 'Submitted';
  }
});

return submit;
}
    }
  ];
  }

  async init() {
    this.markdownPath = "button.md";
    this.markdownContent = "---\ntitle: Button\nroute: /docs/input/button\nnavLabel: Button\nsection: Input Components\ngroup: Basic\norder: 10\ndescription: Button documentation with executable prop scenarios.\ncomponent: ButtonDocumentation\ngenerate: true\ntags: [button, input]\n---\n\n# Button\n\n## Overview\nThe `Button` component renders an action trigger and supports text, callback, icon and custom colors.\n\n## Core Behavior\n- `Button` dispatches action intent through `onClick` while keeping visual state driven by props.\n- The look is set with `variant` (`filled` · `outlined` · `ghost` · `soft` · `danger`), all derived from theme tokens; `customColor` overrides the colors when you need an exact value.\n- Density is set with `size` (`md` · `sm`); `sm` trims padding, type size and radius for toolbars and table rows.\n- `icon` takes either the object form `{ name, iconStyle }` or a bare name string, so `icon: 'trash-bin'` is enough when you do not need `iconStyle`.\n- `value: ''` with an `icon` makes an icon-only, square button; give it `ariaLabel` so it still has a name (and a [ToolTip](/docs/display/tooltip) to show it). `ariaLabel` also overrides the name of a labelled button.\n- `disabled: true` greys the button out, takes it out of the Tab order and ignores clicks. Set it again from code to turn the button back on, for example once a form is filled in.\n- `loading: true` shows a centered inline spinner, sets `aria-busy=\"true\"`, blocks reentrant clicks/activation, and preserves the button's exact width and height so toolbars and forms never jump during async mutations.\n- Use script scenarios below as the living behavior contract; static props are documented in the generated props section.\n\n## Live Preview\n:::component name=\"Button\"\n{\n  \"value\": \"Save changes\"\n}\n:::\n\n## Variants\nAll variants are built from the theme tokens, so they follow the active theme automatically.\nUse `danger` for destructive actions (delete, remove, revoke) — it reads as a distinct intent, where\n`customColor` only repaints a button that already looks like every other one.\n\n## Sizes\n`size: 'sm'` is the compact modifier for dense rows. The class swap is idempotent, so toggling\n`size` back to `'md'` (or an unknown value) removes the modifier.\n\n:::script label=\"Sizes\" expected=\"a full-size and a compact button side by side\"\nconst row = document.createElement('div');\nrow.style.cssText = 'display:flex;gap:10px;align-items:center;';\n\nconst big = await slice.build('Button', { value: 'Save changes' });\nconst small = await slice.build('Button', { value: 'Save', size: 'sm' });\nrow.appendChild(big);\nrow.appendChild(small);\nmount(row);\n:::\n\n## Destructive action\n:::script label=\"Danger variant\" expected=\"a red destructive button\"\nconst row = document.createElement('div');\nrow.style.cssText = 'display:flex;gap:10px;align-items:center;';\n\nconst save = await slice.build('Button', { value: 'Keep' });\nconst del = await slice.build('Button', {\n  value: 'Delete project',\n  variant: 'danger',\n  icon: { name: 'trash-bin', iconStyle: 'filled' }\n});\nrow.appendChild(save);\nrow.appendChild(del);\nmount(row);\n:::\n\n:::script label=\"Variants\" expected=\"filled, outlined, ghost and soft buttons\"\nconst row = document.createElement('div');\nrow.style.cssText = 'display:flex;gap:10px;flex-wrap:wrap;align-items:center;';\n\nfor (const variant of ['filled', 'outlined', 'ghost', 'soft']) {\n  const btn = await slice.build('Button', { value: variant, variant });\n  row.appendChild(btn);\n}\n\nreturn row;\n:::\n\n## Loading\nSet `loading: true` (or toggle `button.loading` during an async `onClick`) to show a centered inline spinner, set `aria-busy=\"true\"`, block reentrant clicks, and keep the button's dimensions stable.\n\n:::script label=\"Loading state\" expected=\"static loading buttons and an interactive async action button\"\nconst row = document.createElement('div');\nrow.style.cssText = 'display:flex;gap:10px;flex-wrap:wrap;align-items:center;';\n\nconst staticFilled = await slice.build('Button', {\n  value: 'Saving',\n  loading: true\n});\n\nconst staticOutlined = await slice.build('Button', {\n  value: 'Syncing',\n  variant: 'outlined',\n  loading: true\n});\n\nconst interactive = await slice.build('Button', {\n  value: 'Save changes',\n  onClick: async () => {\n    interactive.loading = true;\n    try {\n      await new Promise((resolve) => setTimeout(resolve, 1200));\n    } finally {\n      interactive.loading = false;\n    }\n  }\n});\n\nrow.appendChild(staticFilled);\nrow.appendChild(staticOutlined);\nrow.appendChild(interactive);\nreturn row;\n:::\n\n## Prop Scenarios\n:::script label=\"Primary and secondary variants\" expected=\"renders two styled action buttons\"\nconst primary = await slice.build('Button', { value: 'Primary Action' });\nconst secondary = await slice.build('Button', {\n  value: 'Secondary Action',\n  customColor: { background: '#5468ff', text: '#ffffff' }\n});\n\nconst row = document.createElement('div');\nrow.appendChild(primary);\nrow.appendChild(secondary);\nreturn row;\n:::\n\n:::script label=\"Button with callback state\" expected=\"click toggles button label\"\nconst clickButton = await slice.build('Button', {\n  value: 'Click me',\n  onClick: () => {\n    clickButton.value = clickButton.value === 'Click me' ? 'Clicked' : 'Click me';\n  }\n});\n\nconst helper = document.createElement('p');\nhelper.textContent = 'Click the button to toggle its text.';\n\nconst wrapper = document.createElement('div');\nwrapper.appendChild(helper);\nwrapper.appendChild(clickButton);\nreturn wrapper;\n:::\n\n:::script label=\"Icon + custom color use case\" expected=\"renders call-to-action button with icon\"\nconst cta = await slice.build('Button', {\n  value: 'Download package',\n  icon: { name: 'download', iconStyle: 'filled' },\n  customColor: { background: '#16a34a', text: '#ffffff' }\n});\n\nconst text = document.createElement('p');\ntext.textContent = 'Typical CTA usage with icon and branded color.';\n\nconst block = document.createElement('div');\nblock.appendChild(text);\nblock.appendChild(cta);\nreturn block;\n:::\n\n:::script label=\"Toolbar action group\" expected=\"renders a compact row of related actions\"\nconst actions = [\n  { value: 'Edit', icon: { name: 'edit', iconStyle: 'filled' } },\n  { value: 'Share', icon: { name: 'share-nodes', iconStyle: 'filled' }, customColor: { background: '#2563eb', text: '#ffffff' } },\n  { value: 'Delete', icon: { name: 'trash-bin', iconStyle: 'filled' }, customColor: { background: '#dc2626', text: '#ffffff' } }\n];\n\nconst row = document.createElement('div');\n\nfor (const config of actions) {\n  const button = await slice.build('Button', config);\n  row.appendChild(button);\n}\n\nreturn row;\n:::\n\n:::script label=\"Button inside card footer\" expected=\"button used as secondary action in card\"\nconst card = await slice.build('Card', {\n  title: 'Invoice #412',\n  text: 'Pending approval from accounting.',\n  variant: 'outlined'\n});\n\nconst approve = await slice.build('Button', {\n  value: 'Approve',\n  customColor: { background: '#15803d', text: '#ffffff' }\n});\n\nconst reject = await slice.build('Button', {\n  value: 'Reject',\n  customColor: { background: '#b91c1c', text: '#ffffff' }\n});\n\nconst footer = document.createElement('div');\nfooter.appendChild(approve);\nfooter.appendChild(reject);\n\nconst host = document.createElement('div');\nhost.appendChild(card);\nhost.appendChild(footer);\nreturn host;\n:::\n\n:::script label=\"Icon-only utility row\" expected=\"small icon buttons for quick actions\"\nconst iconConfigs = [\n  { name: 'search', iconStyle: 'filled', size: '16px', color: '#0f172a' },\n  { name: 'download', iconStyle: 'filled', size: '16px', color: '#0f172a' },\n  { name: 'copy', iconStyle: 'filled', size: '16px', color: '#0f172a' }\n];\n\nconst row = document.createElement('div');\nrow.style.cssText = 'display:flex;gap:6px;';\n\nfor (const iconConfig of iconConfigs) {\n  const button = await slice.build('Button', {\n    value: '',\n    size: 'sm',\n    icon: iconConfig,\n    customColor: { background: '#e2e8f0', text: '#0f172a' }\n  });\n  row.appendChild(button);\n}\n\nreturn row;\n:::\n\n:::script label=\"async loading action\" expected=\"button reflects loading-like action flow\"\nconst submit = await slice.build('Button', {\n  value: 'Submit',\n  onClick: async () => {\n    submit.value = 'Submitting...';\n    await new Promise((resolve) => setTimeout(resolve, 400));\n    submit.value = 'Submitted';\n  }\n});\n\nreturn submit;\n:::\n\n## Best Practices\n:::tip\nPrefer explicit `onClickCallback` instead of manually attaching listeners outside the component.\n:::\n\n## Pitfalls\n:::warning\nDo not pass non-object values into `customColor` or `icon`. Static props validation reports type warnings.\n:::\n\n:::related\n- [Form](/docs/input/form) - The submit button and its validation.\n- [Confirm action modal](/docs/display/confirm-action-modal) - The destructive variant, with a question first.\n- [Loading](/docs/feedback/loading) - The busy state of the button that was pressed.\n:::\n";
    if (true) {
      await this.setupCopyButton();
    }
      {
         const container = this.querySelector('[data-block-id="doc-block-1"]');
         if (container) {
            let props = {};
            if ("{\n  \"value\": \"Save changes\"\n}") {
               try {
                  props = JSON.parse("{\n  \"value\": \"Save changes\"\n}");
               } catch (error) {
                  console.warn('Invalid component props JSON:', error);
               }
            }
            const component = await slice.build('Button', props);
            container.appendChild(component);
         }
       }
      {
         const container = this.querySelector('[data-block-id="doc-block-13"]');
         if (container) {
            const body = document.createElement('div');
            body.className = 'doc-callout-body';
            body.innerHTML = "<p>Prefer explicit <code>onClickCallback</code> instead of manually attaching listeners outside the component.</p>";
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
         const container = this.querySelector('[data-block-id="doc-block-14"]');
         if (container) {
            const body = document.createElement('div');
            body.className = 'doc-callout-body';
            body.innerHTML = "<p>Do not pass non-object values into <code>customColor</code> or <code>icon</code>. Static props validation reports type warnings.</p>";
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
         const container = this.querySelector('[data-block-id="doc-block-15"]');
         if (container) {
            const items = [{"title":"Form","path":"/docs/input/form","text":"The submit button and its validation."},{"title":"Confirm action modal","path":"/docs/display/confirm-action-modal","text":"The destructive variant, with a question first."},{"title":"Loading","path":"/docs/feedback/loading","text":"The busy state of the button that was pressed."}];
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
         const container = this.querySelector('[data-block-id="doc-block-16"]');
         if (container) {
            let props = {};
            if ("{\"props\":[{\"path\":\"value\",\"type\":\"string\",\"required\":false,\"default\":\"Button\",\"allowedValues\":[]},{\"path\":\"variant\",\"type\":\"string\",\"required\":false,\"default\":\"filled\",\"allowedValues\":[\"filled\",\"outlined\",\"ghost\",\"soft\",\"danger\"]},{\"path\":\"size\",\"type\":\"string\",\"required\":false,\"default\":\"md\",\"allowedValues\":[\"sm\",\"md\",\"lg\"]},{\"path\":\"className\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"onClick\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onClickCallback\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"customColor\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"icon\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"disabled\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"loading\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"ariaLabel\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]}]}") {
               try {
                  props = JSON.parse("{\"props\":[{\"path\":\"value\",\"type\":\"string\",\"required\":false,\"default\":\"Button\",\"allowedValues\":[]},{\"path\":\"variant\",\"type\":\"string\",\"required\":false,\"default\":\"filled\",\"allowedValues\":[\"filled\",\"outlined\",\"ghost\",\"soft\",\"danger\"]},{\"path\":\"size\",\"type\":\"string\",\"required\":false,\"default\":\"md\",\"allowedValues\":[\"sm\",\"md\",\"lg\"]},{\"path\":\"className\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"onClick\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onClickCallback\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"customColor\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"icon\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"disabled\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"loading\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"ariaLabel\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]}]}");
               } catch (error) {
                  console.warn('Invalid component props JSON:', error);
               }
            }
            const component = await slice.build('PropsTable', props);
            container.appendChild(component);
         }
       }
      {
         const links = [{"text":"ToolTip","path":"/docs/display/tooltip"}];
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
      () => slice.build("Card", props)
    ];
  }
}

customElements.define('slice-buttondocumentation', ButtonDocumentation);
