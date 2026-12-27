export default class FormDocumentation extends HTMLElement {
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
      content: "// Live: add and remove phone numbers.\nconst form = await slice.build('Form', {\n  maxWidth: '460px',\n  nextText: 'Save',\n  schema: [\n    { kind: 'field', name: 'email', label: 'Email', component: 'Input', required: true },\n    {\n      kind: 'group',\n      name: 'phones',\n      label: 'Phone numbers',\n      itemLabel: 'Phone',\n      min: 1,\n      max: 4,\n      description: 'At least one. We only use these for delivery.',\n      fields: [\n        { name: 'number', label: 'Number', component: 'Input', required: true },\n        { name: 'note', label: 'Note', component: 'Input' },\n      ],\n    },\n  ],\n});\n\nreturn form;",
      run: async function (component, slice, document, mount) {
// Live: add and remove phone numbers.
const form = await slice.build('Form', {
  maxWidth: '460px',
  nextText: 'Save',
  schema: [
    { kind: 'field', name: 'email', label: 'Email', component: 'Input', required: true },
    {
      kind: 'group',
      name: 'phones',
      label: 'Phone numbers',
      itemLabel: 'Phone',
      min: 1,
      max: 4,
      description: 'At least one. We only use these for delivery.',
      fields: [
        { name: 'number', label: 'Number', component: 'Input', required: true },
        { name: 'note', label: 'Note', component: 'Input' },
      ],
    },
  ],
});

return form;
}
    },
    {
      label: "Account form with sections, description & validation",
      expected: "validates required + email on submit",
      kind: "script",
      content: "const form = await slice.build('Form', {\n  submitText: 'Create account',\n  resetText: 'Reset',\n  // Two columns: short fields share a row, long ones opt out with full: true.\n  columns: 2,\n  schema: [\n    { kind: 'section', title: 'Account', description: 'How you sign in' },\n    { kind: 'field', name: 'firstName', label: 'First name', component: 'Input', required: true },\n    { kind: 'field', name: 'lastName', label: 'Last name', component: 'Input', required: true },\n    { kind: 'field', name: 'email', label: 'Email', component: 'Input', required: true,\n      description: 'We never share it.',\n      validate: (v) => (/\\S+@\\S+\\.\\S+/.test(v) ? null : 'Enter a valid email') },\n    { kind: 'field', name: 'password', label: 'Password', component: 'Input',\n      required: true, props: { secret: true } },\n    { kind: 'separator' },\n    { kind: 'section', title: 'Preferences' },\n    { kind: 'field', name: 'newsletter', label: 'Email me product news',\n      component: 'Switch', valueProp: 'checked', value: true, full: true },\n    { kind: 'field', name: 'role', label: 'Role', component: 'Select', full: true,\n      props: { visibleProp: 'label', options: [{ label: 'Owner', value: 'owner' }, { label: 'Member', value: 'member' }] } }\n  ],\n  onSubmit: (values) => console.log('submit', values)\n});\n\nreturn form;",
      run: async function (component, slice, document, mount) {
const form = await slice.build('Form', {
  submitText: 'Create account',
  resetText: 'Reset',
  // Two columns: short fields share a row, long ones opt out with full: true.
  columns: 2,
  schema: [
    { kind: 'section', title: 'Account', description: 'How you sign in' },
    { kind: 'field', name: 'firstName', label: 'First name', component: 'Input', required: true },
    { kind: 'field', name: 'lastName', label: 'Last name', component: 'Input', required: true },
    { kind: 'field', name: 'email', label: 'Email', component: 'Input', required: true,
      description: 'We never share it.',
      validate: (v) => (/\S+@\S+\.\S+/.test(v) ? null : 'Enter a valid email') },
    { kind: 'field', name: 'password', label: 'Password', component: 'Input',
      required: true, props: { secret: true } },
    { kind: 'separator' },
    { kind: 'section', title: 'Preferences' },
    { kind: 'field', name: 'newsletter', label: 'Email me product news',
      component: 'Switch', valueProp: 'checked', value: true, full: true },
    { kind: 'field', name: 'role', label: 'Role', component: 'Select', full: true,
      props: { visibleProp: 'label', options: [{ label: 'Owner', value: 'owner' }, { label: 'Member', value: 'member' }] } }
  ],
  onSubmit: (values) => console.log('submit', values)
});

return form;
}
    },
    {
      label: "Form inside a Modal",
      expected: "the form lives in the modal body",
      kind: "script",
      content: "// variant: 'plain' — the Modal body is already a surface, so a card inside\n// it would be a box in a box.\nconst form = await slice.build('Form', {\n  submitText: 'Save',\n  variant: 'plain',\n  schema: [\n    { kind: 'field', name: 'title', label: 'Title', component: 'Input', required: true },\n    { kind: 'field', name: 'pinned', label: 'Pin to top', component: 'Checkbox', valueProp: 'checked' }\n  ],\n  onSubmit: (values) => { console.log(values); modal.close(); }\n});\n\nconst modal = await slice.build('Modal', { title: 'New note', open: true });\nmodal.appendBody(form);\nreturn modal;",
      run: async function (component, slice, document, mount) {
// variant: 'plain' — the Modal body is already a surface, so a card inside
// it would be a box in a box.
const form = await slice.build('Form', {
  submitText: 'Save',
  variant: 'plain',
  schema: [
    { kind: 'field', name: 'title', label: 'Title', component: 'Input', required: true },
    { kind: 'field', name: 'pinned', label: 'Pin to top', component: 'Checkbox', valueProp: 'checked' }
  ],
  onSubmit: (values) => { console.log(values); modal.close(); }
});

const modal = await slice.build('Modal', { title: 'New note', open: true });
modal.appendBody(form);
return modal;
}
    },
    {
      label: "Profile form — Input + Select + Switch",
      expected: "mixed components, valueProp for the switch",
      kind: "script",
      content: "const form = await slice.build('Form', {\n  submitText: 'Save profile',\n  schema: [\n    { kind: 'section', title: 'Profile' },\n    { kind: 'field', name: 'fullName', label: 'Full name', component: 'Input', required: true },\n    { kind: 'field', name: 'role', label: 'Role', component: 'Select', required: true,\n      props: {\n        visibleProp: 'label',\n        searchable: true,\n        options: [\n          { label: 'Owner', value: 'owner' },\n          { label: 'Editor', value: 'editor' },\n          { label: 'Viewer', value: 'viewer' }\n        ]\n      } },\n    { kind: 'separator' },\n    { kind: 'field', name: 'twoFactor', label: 'Enable two-factor auth',\n      component: 'Switch', valueProp: 'checked', value: false }\n  ],\n  onSubmit: (values) => console.log('profile', values)\n});\n\nreturn form;",
      run: async function (component, slice, document, mount) {
const form = await slice.build('Form', {
  submitText: 'Save profile',
  schema: [
    { kind: 'section', title: 'Profile' },
    { kind: 'field', name: 'fullName', label: 'Full name', component: 'Input', required: true },
    { kind: 'field', name: 'role', label: 'Role', component: 'Select', required: true,
      props: {
        visibleProp: 'label',
        searchable: true,
        options: [
          { label: 'Owner', value: 'owner' },
          { label: 'Editor', value: 'editor' },
          { label: 'Viewer', value: 'viewer' }
        ]
      } },
    { kind: 'separator' },
    { kind: 'field', name: 'twoFactor', label: 'Enable two-factor auth',
      component: 'Switch', valueProp: 'checked', value: false }
  ],
  onSubmit: (values) => console.log('profile', values)
});

return form;
}
    },
    {
      label: "Cross-field validation (confirm password)",
      expected: "confirm must match password",
      kind: "script",
      content: "const form = await slice.build('Form', {\n  submitText: 'Set password',\n  schema: [\n    { kind: 'field', name: 'password', label: 'Password', component: 'Input',\n      required: true, props: { secret: true } },\n    { kind: 'field', name: 'confirm', label: 'Confirm password', component: 'Input',\n      required: true, props: { secret: true },\n      // the second arg is every current value — use it for cross-field rules\n      validate: (value, values) => (value === values.password ? null : 'Passwords do not match') }\n  ],\n  onSubmit: (values) => console.log('ok', values)\n});\n\nreturn form;",
      run: async function (component, slice, document, mount) {
const form = await slice.build('Form', {
  submitText: 'Set password',
  schema: [
    { kind: 'field', name: 'password', label: 'Password', component: 'Input',
      required: true, props: { secret: true } },
    { kind: 'field', name: 'confirm', label: 'Confirm password', component: 'Input',
      required: true, props: { secret: true },
      // the second arg is every current value — use it for cross-field rules
      validate: (value, values) => (value === values.password ? null : 'Passwords do not match') }
  ],
  onSubmit: (values) => console.log('ok', values)
});

return form;
}
    },
    {
      label: "Server-side errors via setError()",
      expected: "onSubmit can flag a field after an async check",
      kind: "script",
      content: "const form = await slice.build('Form', {\n  submitText: 'Claim username',\n  schema: [\n    { kind: 'field', name: 'username', label: 'Username', component: 'Input', required: true,\n      description: 'Try \"admin\" to see a server-side error.' }\n  ],\n  onSubmit: async (values) => {\n    // pretend to hit an API\n    const taken = values.username.toLowerCase() === 'admin';\n    if (taken) {\n      form.setError('username', 'That username is already taken');\n    } else {\n      console.log('available', values.username);\n    }\n  }\n});\n\nreturn form;",
      run: async function (component, slice, document, mount) {
const form = await slice.build('Form', {
  submitText: 'Claim username',
  schema: [
    { kind: 'field', name: 'username', label: 'Username', component: 'Input', required: true,
      description: 'Try "admin" to see a server-side error.' }
  ],
  onSubmit: async (values) => {
    // pretend to hit an API
    const taken = values.username.toLowerCase() === 'admin';
    if (taken) {
      form.setError('username', 'That username is already taken');
    } else {
      console.log('available', values.username);
    }
  }
});

return form;
}
    },
    {
      label: "Settings form with multiple sections",
      expected: "grouped fields with separators",
      kind: "script",
      content: "const form = await slice.build('Form', {\n  submitText: 'Apply settings',\n  resetText: 'Reset',\n  schema: [\n    { kind: 'section', title: 'Notifications', description: 'How we reach you' },\n    { kind: 'field', name: 'emailNotifs', label: 'Email notifications',\n      component: 'Checkbox', valueProp: 'checked', value: true },\n    { kind: 'field', name: 'smsNotifs', label: 'SMS notifications',\n      component: 'Checkbox', valueProp: 'checked', value: false },\n    { kind: 'separator' },\n    { kind: 'section', title: 'Display' },\n    { kind: 'field', name: 'density', label: 'Density', component: 'Select',\n      props: {\n        visibleProp: 'label',\n        options: [\n          { label: 'Comfortable', value: 'comfortable' },\n          { label: 'Compact', value: 'compact' }\n        ]\n      } }\n  ],\n  onSubmit: (values) => console.log('settings', values)\n});\n\nreturn form;",
      run: async function (component, slice, document, mount) {
const form = await slice.build('Form', {
  submitText: 'Apply settings',
  resetText: 'Reset',
  schema: [
    { kind: 'section', title: 'Notifications', description: 'How we reach you' },
    { kind: 'field', name: 'emailNotifs', label: 'Email notifications',
      component: 'Checkbox', valueProp: 'checked', value: true },
    { kind: 'field', name: 'smsNotifs', label: 'SMS notifications',
      component: 'Checkbox', valueProp: 'checked', value: false },
    { kind: 'separator' },
    { kind: 'section', title: 'Display' },
    { kind: 'field', name: 'density', label: 'Density', component: 'Select',
      props: {
        visibleProp: 'label',
        options: [
          { label: 'Comfortable', value: 'comfortable' },
          { label: 'Compact', value: 'compact' }
        ]
      } }
  ],
  onSubmit: (values) => console.log('settings', values)
});

return form;
}
    },
    {
      label: "Multi-page onboarding",
      expected: "try Next with the fields empty — it refuses and tells you why",
      kind: "script",
      content: "const log = document.createElement('p');\nlog.style.cssText = 'font-family:system-ui,sans-serif;font-size:.8em;color:var(--font-secondary-color);margin:0';\n\nconst form = await slice.build('Form', {\n  columns: 2,\n  submitText: 'Create account',\n  nextText: 'Next',\n  schema: [\n    {\n      kind: 'step',\n      label: 'Account',\n      description: 'Where we send your sign-in link.',\n      schema: [\n        { kind: 'field', name: 'email', label: 'Email', component: 'Input', required: true,\n          props: { type: 'email' } },\n        { kind: 'field', name: 'password', label: 'Password', component: 'Input',\n          required: true, props: { secret: true } },\n      ],\n    },\n    {\n      kind: 'step',\n      label: 'Profile',\n      description: 'How people see you.',\n      schema: [\n        { kind: 'field', name: 'firstName', label: 'First name', component: 'Input', required: true },\n        { kind: 'field', name: 'lastName', label: 'Last name', component: 'Input', required: true },\n        { kind: 'field', name: 'bio', label: 'Bio', component: 'Input', full: true,\n          description: 'Optional. Shown under your name.' },\n      ],\n    },\n    {\n      kind: 'step',\n      label: 'Preferences',\n      description: 'You can change these later.',\n      schema: [\n        { kind: 'field', name: 'newsletter', label: 'Email me product news',\n          component: 'Switch', valueProp: 'checked', full: true },\n        { kind: 'field', name: 'role', label: 'Role', component: 'Select', full: true,\n          props: { visibleProp: 'label', options: [\n            { label: 'Owner', value: 'owner' },\n            { label: 'Member', value: 'member' },\n          ] } },\n      ],\n    },\n  ],\n  onSubmit: (values) => {\n    log.textContent = 'Submitted: ' + Object.keys(values).join(', ');\n    console.log('submit', values);\n  },\n});\n\nconst wrap = document.createElement('div');\nwrap.appendChild(form);\nwrap.appendChild(log);\nreturn wrap;",
      run: async function (component, slice, document, mount) {
const log = document.createElement('p');
log.style.cssText = 'font-family:system-ui,sans-serif;font-size:.8em;color:var(--font-secondary-color);margin:0';

const form = await slice.build('Form', {
  columns: 2,
  submitText: 'Create account',
  nextText: 'Next',
  schema: [
    {
      kind: 'step',
      label: 'Account',
      description: 'Where we send your sign-in link.',
      schema: [
        { kind: 'field', name: 'email', label: 'Email', component: 'Input', required: true,
          props: { type: 'email' } },
        { kind: 'field', name: 'password', label: 'Password', component: 'Input',
          required: true, props: { secret: true } },
      ],
    },
    {
      kind: 'step',
      label: 'Profile',
      description: 'How people see you.',
      schema: [
        { kind: 'field', name: 'firstName', label: 'First name', component: 'Input', required: true },
        { kind: 'field', name: 'lastName', label: 'Last name', component: 'Input', required: true },
        { kind: 'field', name: 'bio', label: 'Bio', component: 'Input', full: true,
          description: 'Optional. Shown under your name.' },
      ],
    },
    {
      kind: 'step',
      label: 'Preferences',
      description: 'You can change these later.',
      schema: [
        { kind: 'field', name: 'newsletter', label: 'Email me product news',
          component: 'Switch', valueProp: 'checked', full: true },
        { kind: 'field', name: 'role', label: 'Role', component: 'Select', full: true,
          props: { visibleProp: 'label', options: [
            { label: 'Owner', value: 'owner' },
            { label: 'Member', value: 'member' },
          ] } },
      ],
    },
  ],
  onSubmit: (values) => {
    log.textContent = 'Submitted: ' + Object.keys(values).join(', ');
    console.log('submit', values);
  },
});

const wrap = document.createElement('div');
wrap.appendChild(form);
wrap.appendChild(log);
return wrap;
}
    }
  ];
  }

  async init() {
    this.markdownPath = "form.md";
    this.markdownContent = "---\ntitle: Form\nroute: /docs/input/form\nnavLabel: Form\nsection: Input Components\ngroup: Basic\norder: 5\ndescription: Declarative forms with sections, descriptions and validation, composed from Slice components.\ncomponent: FormDocumentation\ngenerate: true\ntags: [form, forms, validation, input]\n---\n\n# Form\n\n## Overview\n`Form` builds a form from a **schema** and composes the library's own components (`Input`, `Select`,\n`Checkbox`, `Switch`, …). It renders sections, separators, per-field labels/descriptions and validation\nerrors, reads the values back, and validates on submit. It is a plain Visual — drop it in a view or a\n`Modal` body.\n\n## Schema\nEach item is discriminated by `kind`:\n\n| `kind` | Fields | Renders |\n| --- | --- | --- |\n| `'section'` | `title`, `description` | a section header |\n| `'separator'` | — | a divider |\n| `'group'` | see below | a repeatable set of items |\n| `'field'` (default) | see below | a labelled field wrapping a built component |\n\n**Field item:**\n- `name` — key in the values object.\n- `label`, `description` — field chrome rendered by the Form.\n- `component` — a Slice component name, built via `slice.build`.\n- `props` — props passed to that component.\n- `valueProp` — which prop holds the value (default `'value'`; use `'checked'` for `Checkbox`/`Switch`).\n- `value` — initial value (merged into `props` under `valueProp`).\n- `required` — `true` or a custom message.\n- `validate(value, values)` — returns an error string (falsy when valid). Runs on submit.\n\n## Steps\n\nA schema item may be a `step`, with its own nested `schema`:\n\n```javascript\nschema: [\n  { kind: 'step', label: 'Account', description: 'Where we sign you in', schema: [\n      { kind: 'field', name: 'email', label: 'Email', component: 'Input', required: true },\n  ] },\n  { kind: 'step', label: 'Profile', schema: [\n      { kind: 'field', name: 'nickname', label: 'Nickname', component: 'Input' },\n  ] },\n]\n```\n\n- **Values live in one Form.** Every step's controls stay built, so what you typed on\n  step 1 is still there after three Nexts. That is the thing wizards usually get wrong.\n- **Next validates the steps behind you**, not just the current one, and refuses to move\n  while any of them is invalid — painting the errors in place.\n- **Back never validates.** Leaving a half-filled step is allowed; only moving on is gated.\n- **The progress indicator cannot skip validation.** Clicking a step ahead is refused\n  exactly as Next would be, so the indicator is a shortcut and not a hole.\n- The last step's button is the **Submit** button, and says `submitText`.\n- **A failed Submit cannot strand you.** Submit checks every step; if the first problem is on a step you already left, the form goes back to that step and focuses the field instead of printing its message on a hidden one.\n- A schema with no `step` is one implicit step: no progress bar, no Back, no Next.\n\n`stepIndex`, `stepCount`, `isStepped`, `nextStep()`, `prevStep()` and `gotoStep(i)`\nare public. `nextText` sets the label of the advance button.\n\n:::compare left=\"Two or three short steps\" right=\"Anything longer\"\nA Modal with one group of fields per step. It has no URL, so there is nothing to link to and nothing for the back button to go back to.\n---\nA route per step: each step has an address, the back button works, and a reload lands on the step people were on.\n:::\n\n## Groups\n\nA `group` is a set of fields the user can add as many of as they need — phone\nnumbers, addresses, team members. Without it, no flat schema can express \"however\nmany of these do you have?\".\n\n```javascript\nschema: [{\n  kind: 'group',\n  name: 'phones',\n  label: 'Phone numbers',\n  itemLabel: 'Phone',       // singular, used in the item tag and buttons\n  min: 1,\n  max: 3,\n  fields: [                  // the repeated sub-schema\n    { name: 'number', label: 'Number', component: 'Input', required: true },\n    { name: 'note',   label: 'Note',   component: 'Input' },\n  ],\n}]\n```\n\n- `name` is required — without it the items could not be keyed at all.\n- `min` and `max` bound the item count; the Remove buttons disappear at `min`\n  and the Add button hides at `max`. Omit `min` and a group starts with one item.\n- `value` seeds the first item, and `reset()` restores it.\n- Each item's fields are stored internally as `phones[0].number`, so\n  `setValue('phones[1].number', x)` and `setError(...)` work on them with no\n  special cases.\n- **`getValues()` hands the array back nested** — `{ phones: [{ number, note }] }`\n  — which is the shape you declared. Flattening is an implementation detail you\n  never see.\n- Items are added and removed **in place**; the form is not re-rendered, so\n  nothing typed elsewhere in it moves or is lost.\n- `required` applies to every item, so an empty second phone blocks submit.\n\n:::script\n// Live: add and remove phone numbers.\nconst form = await slice.build('Form', {\n  maxWidth: '460px',\n  nextText: 'Save',\n  schema: [\n    { kind: 'field', name: 'email', label: 'Email', component: 'Input', required: true },\n    {\n      kind: 'group',\n      name: 'phones',\n      label: 'Phone numbers',\n      itemLabel: 'Phone',\n      min: 1,\n      max: 4,\n      description: 'At least one. We only use these for delivery.',\n      fields: [\n        { name: 'number', label: 'Number', component: 'Input', required: true },\n        { name: 'note', label: 'Note', component: 'Input' },\n      ],\n    },\n  ],\n});\n\nreturn form;\n:::\n\n## Layout\n\nThree presentation props, and one per-field opt-out.\n\n| Prop | Default | What it does |\n| --- | --- | --- |\n| `variant` | `'card'` | `'card'` draws a raised surface. `'plain'` is rhythm only - use it when the form already sits inside one, such as a Modal body or a Card. |\n| `columns` | `1` | Field grid columns. `2` is what makes a form read as designed rather than dumped. |\n| `maxWidth` | `'40rem'` | Caps the form's width, so a single text field is not as wide as its container. |\n\n```javascript\nawait slice.build('Form', {\n  columns: 2,\n  schema: [\n    { kind: 'field', name: 'first', label: 'First name', component: 'Input' },\n    { kind: 'field', name: 'last',  label: 'Last name',  component: 'Input' },\n    // full width - an address or a textarea reads badly at half width\n    { kind: 'field', name: 'bio', label: 'Bio', component: 'Textarea', full: true },\n  ],\n});\n```\n\n`full: true` on a **field** keeps it out of a shared grid row. Sections and\nseparators always span the full row.\n\nThe container owns the spacing, not the controls. `Input`, `Select` and `Textarea` carry no vertical\nmargin of their own, so a form's rhythm is decided in one place; set `--control-margin-block` on the\nhost if you need the old standalone spacing.\n\n## Text fields\n`Input` and `Textarea` know they are inside a Form and step aside for it:\n\n- **The label is the Form's.** The field is set to `labelPlacement: 'above'` with no label of its own, so the Form's label is the only one. The field takes it as its accessible name, and clicking the label focuses the field.\n- **The error is the Form's.** The field does not show its own messages (`validateOn: 'manual'`); the Form prints one message under it, in the same style for every kind of control. The field still draws its own red border, so there is one red edge in the field's own shape.\n- **Its rules count.** After the schema's `required` and `validate`, the Form asks the field for its own verdict, so `type: 'email'`, `min`, `max`, `minlength` or a field `validator` set in `props` work without repeating them in the schema.\n- **Errors follow the value.** A field with an error on screen is checked again as it is edited, so the message goes away as soon as it is fixed instead of waiting for the next Submit.\n- **A failed Submit takes you there.** Focus moves to the first field with a problem.\n\nAnything you pass in a field's `props` wins over these defaults.\n\n## Methods\n| Method | Description |\n| --- | --- |\n| `submit()` | Validates every step; calls `onSubmit(values)` and returns `true` if valid. On a failure it reveals the step owning the first error and focuses the field. |\n| `validate()` | Runs validation, shows errors, reveals + focuses the first invalid field, returns a boolean. |\n| `getValues()` | `{ name: value }` read from each field's component. |\n| `setValue(name, value)` / `setError(name, msg)` / `clearErrors()` / `reset()` | Programmatic helpers. |\n\n## Prop Scenarios\n:::script label=\"Account form with sections, description & validation\" expected=\"validates required + email on submit\"\nconst form = await slice.build('Form', {\n  submitText: 'Create account',\n  resetText: 'Reset',\n  // Two columns: short fields share a row, long ones opt out with full: true.\n  columns: 2,\n  schema: [\n    { kind: 'section', title: 'Account', description: 'How you sign in' },\n    { kind: 'field', name: 'firstName', label: 'First name', component: 'Input', required: true },\n    { kind: 'field', name: 'lastName', label: 'Last name', component: 'Input', required: true },\n    { kind: 'field', name: 'email', label: 'Email', component: 'Input', required: true,\n      description: 'We never share it.',\n      validate: (v) => (/\\S+@\\S+\\.\\S+/.test(v) ? null : 'Enter a valid email') },\n    { kind: 'field', name: 'password', label: 'Password', component: 'Input',\n      required: true, props: { secret: true } },\n    { kind: 'separator' },\n    { kind: 'section', title: 'Preferences' },\n    { kind: 'field', name: 'newsletter', label: 'Email me product news',\n      component: 'Switch', valueProp: 'checked', value: true, full: true },\n    { kind: 'field', name: 'role', label: 'Role', component: 'Select', full: true,\n      props: { visibleProp: 'label', options: [{ label: 'Owner', value: 'owner' }, { label: 'Member', value: 'member' }] } }\n  ],\n  onSubmit: (values) => console.log('submit', values)\n});\n\nreturn form;\n:::\n\n:::script label=\"Form inside a Modal\" expected=\"the form lives in the modal body\"\n// variant: 'plain' — the Modal body is already a surface, so a card inside\n// it would be a box in a box.\nconst form = await slice.build('Form', {\n  submitText: 'Save',\n  variant: 'plain',\n  schema: [\n    { kind: 'field', name: 'title', label: 'Title', component: 'Input', required: true },\n    { kind: 'field', name: 'pinned', label: 'Pin to top', component: 'Checkbox', valueProp: 'checked' }\n  ],\n  onSubmit: (values) => { console.log(values); modal.close(); }\n});\n\nconst modal = await slice.build('Modal', { title: 'New note', open: true });\nmodal.appendBody(form);\nreturn modal;\n:::\n\n:::script label=\"Profile form — Input + Select + Switch\" expected=\"mixed components, valueProp for the switch\"\nconst form = await slice.build('Form', {\n  submitText: 'Save profile',\n  schema: [\n    { kind: 'section', title: 'Profile' },\n    { kind: 'field', name: 'fullName', label: 'Full name', component: 'Input', required: true },\n    { kind: 'field', name: 'role', label: 'Role', component: 'Select', required: true,\n      props: {\n        visibleProp: 'label',\n        searchable: true,\n        options: [\n          { label: 'Owner', value: 'owner' },\n          { label: 'Editor', value: 'editor' },\n          { label: 'Viewer', value: 'viewer' }\n        ]\n      } },\n    { kind: 'separator' },\n    { kind: 'field', name: 'twoFactor', label: 'Enable two-factor auth',\n      component: 'Switch', valueProp: 'checked', value: false }\n  ],\n  onSubmit: (values) => console.log('profile', values)\n});\n\nreturn form;\n:::\n\n:::script label=\"Cross-field validation (confirm password)\" expected=\"confirm must match password\"\nconst form = await slice.build('Form', {\n  submitText: 'Set password',\n  schema: [\n    { kind: 'field', name: 'password', label: 'Password', component: 'Input',\n      required: true, props: { secret: true } },\n    { kind: 'field', name: 'confirm', label: 'Confirm password', component: 'Input',\n      required: true, props: { secret: true },\n      // the second arg is every current value — use it for cross-field rules\n      validate: (value, values) => (value === values.password ? null : 'Passwords do not match') }\n  ],\n  onSubmit: (values) => console.log('ok', values)\n});\n\nreturn form;\n:::\n\n:::script label=\"Server-side errors via setError()\" expected=\"onSubmit can flag a field after an async check\"\nconst form = await slice.build('Form', {\n  submitText: 'Claim username',\n  schema: [\n    { kind: 'field', name: 'username', label: 'Username', component: 'Input', required: true,\n      description: 'Try \"admin\" to see a server-side error.' }\n  ],\n  onSubmit: async (values) => {\n    // pretend to hit an API\n    const taken = values.username.toLowerCase() === 'admin';\n    if (taken) {\n      form.setError('username', 'That username is already taken');\n    } else {\n      console.log('available', values.username);\n    }\n  }\n});\n\nreturn form;\n:::\n\n:::script label=\"Settings form with multiple sections\" expected=\"grouped fields with separators\"\nconst form = await slice.build('Form', {\n  submitText: 'Apply settings',\n  resetText: 'Reset',\n  schema: [\n    { kind: 'section', title: 'Notifications', description: 'How we reach you' },\n    { kind: 'field', name: 'emailNotifs', label: 'Email notifications',\n      component: 'Checkbox', valueProp: 'checked', value: true },\n    { kind: 'field', name: 'smsNotifs', label: 'SMS notifications',\n      component: 'Checkbox', valueProp: 'checked', value: false },\n    { kind: 'separator' },\n    { kind: 'section', title: 'Display' },\n    { kind: 'field', name: 'density', label: 'Density', component: 'Select',\n      props: {\n        visibleProp: 'label',\n        options: [\n          { label: 'Comfortable', value: 'comfortable' },\n          { label: 'Compact', value: 'compact' }\n        ]\n      } }\n  ],\n  onSubmit: (values) => console.log('settings', values)\n});\n\nreturn form;\n:::\n\n:::script label=\"Multi-page onboarding\" expected=\"try Next with the fields empty — it refuses and tells you why\"\nconst log = document.createElement('p');\nlog.style.cssText = 'font-family:system-ui,sans-serif;font-size:.8em;color:var(--font-secondary-color);margin:0';\n\nconst form = await slice.build('Form', {\n  columns: 2,\n  submitText: 'Create account',\n  nextText: 'Next',\n  schema: [\n    {\n      kind: 'step',\n      label: 'Account',\n      description: 'Where we send your sign-in link.',\n      schema: [\n        { kind: 'field', name: 'email', label: 'Email', component: 'Input', required: true,\n          props: { type: 'email' } },\n        { kind: 'field', name: 'password', label: 'Password', component: 'Input',\n          required: true, props: { secret: true } },\n      ],\n    },\n    {\n      kind: 'step',\n      label: 'Profile',\n      description: 'How people see you.',\n      schema: [\n        { kind: 'field', name: 'firstName', label: 'First name', component: 'Input', required: true },\n        { kind: 'field', name: 'lastName', label: 'Last name', component: 'Input', required: true },\n        { kind: 'field', name: 'bio', label: 'Bio', component: 'Input', full: true,\n          description: 'Optional. Shown under your name.' },\n      ],\n    },\n    {\n      kind: 'step',\n      label: 'Preferences',\n      description: 'You can change these later.',\n      schema: [\n        { kind: 'field', name: 'newsletter', label: 'Email me product news',\n          component: 'Switch', valueProp: 'checked', full: true },\n        { kind: 'field', name: 'role', label: 'Role', component: 'Select', full: true,\n          props: { visibleProp: 'label', options: [\n            { label: 'Owner', value: 'owner' },\n            { label: 'Member', value: 'member' },\n          ] } },\n      ],\n    },\n  ],\n  onSubmit: (values) => {\n    log.textContent = 'Submitted: ' + Object.keys(values).join(', ');\n    console.log('submit', values);\n  },\n});\n\nconst wrap = document.createElement('div');\nwrap.appendChild(form);\nwrap.appendChild(log);\nreturn wrap;\n:::\n\n## Best Practices\n\nLet the Form own the field's `label`/`description`; don't also set the component's own `label` in\n`props` or it doubles up (for `Checkbox`/`Switch` you may prefer the component's inline label — then omit\nthe field `label`).\n\n`validate(value, values)` receives **all** current values as its second argument — use it for cross-field\nrules (confirm-password, date ranges). For server-side errors, call `form.setError(name, message)` from an\nasync `onSubmit`.\n\n## Pitfalls\n\n:::warning\nA field whose `component` is missing — or names something that is not registered — renders **nothing**\nwhere the control should be. It is left visible as a dashed marker naming the problem, and the Form logs\na warning naming the field, but the field contributes **no key** to `getValues()`.\n\nThat is worth knowing at submit time: a broken field does not block the form, it just quietly\ndisappears from the payload. If a field is required, the usual validation is what catches it.\n:::\n\n:::warning\nThe Form **builds** its field + button components with `slice.build` and destroys them in\n`beforeDestroy()`. Components built with `slice.build` are not auto-destroyed by a parent — so destroy\nthe `Form` itself through `slice.controller.destroyComponent(form)` / `destroyByContainer(node)` when you\ntear down whatever hosts it (a view). A [Modal](/docs/feedback/modal) destroys what is in its body when\nit is destroyed, so a Form in a Modal with `destroyOnClose: true` is taken care of.\n:::\n\n## Language\n\nThe built-in texts are `slice.form.*` keys with English and Spanish defaults, registered by\n`shared/text/texts.js` in the translator's lowest layer: an app dictionary always wins, and the\ncomponent keeps its English text when the translator is off.\nThe text prop `texts` still wins over the dictionary.\nKeys: `submit`, `next`, `back`, `remove`, `removeItem`, `add`, `item`, `itemNumber`, `required`, `progress`, `step`, `stepOf`.\n\n:::related\n- [Input](/docs/input/input) - The field used most.\n- [Select](/docs/input/select) - Picking from a list.\n- [Unsaved changes guard](/docs/services/unsaved-changes-guard) - Warning before the work is lost.\n- [Modal](/docs/feedback/modal) - A form in a dialog, and its destroy lifecycle.\n:::\n";
    if (true) {
      await this.setupCopyButton();
    }
      {
         const container = this.querySelector('[data-block-id="doc-block-1"]');
         if (container) {
            const lines = ["| `kind` | Fields | Renders |","| --- | --- | --- |","| `'section'` | `title`, `description` | a section header |","| `'separator'` | — | a divider |","| `'group'` | see below | a repeatable set of items |","| `'field'` (default) | see below | a labelled field wrapping a built component |"];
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
         const container = this.querySelector('[data-block-id="doc-block-2"]');
         if (container) {
            const code = await slice.build('CodeVisualizer', {
               value: "schema: [\n  { kind: 'step', label: 'Account', description: 'Where we sign you in', schema: [\n      { kind: 'field', name: 'email', label: 'Email', component: 'Input', required: true },\n  ] },\n  { kind: 'step', label: 'Profile', schema: [\n      { kind: 'field', name: 'nickname', label: 'Nickname', component: 'Input' },\n  ] },\n]",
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
         const container = this.querySelector('[data-block-id="doc-block-3"]');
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
            const left = await buildSide({"title":"Two or three short steps","tone":"success","html":"<p>A Modal with one group of fields per step. It has no URL, so there is nothing to link to and nothing for the back button to go back to.</p>"});
            const right = await buildSide({"title":"Anything longer","tone":"danger","html":"<p>A route per step: each step has an address, the back button works, and a reload lands on the step people were on.</p>"});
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
         const container = this.querySelector('[data-block-id="doc-block-4"]');
         if (container) {
            const code = await slice.build('CodeVisualizer', {
               value: "schema: [{\n  kind: 'group',\n  name: 'phones',\n  label: 'Phone numbers',\n  itemLabel: 'Phone',       // singular, used in the item tag and buttons\n  min: 1,\n  max: 3,\n  fields: [                  // the repeated sub-schema\n    { name: 'number', label: 'Number', component: 'Input', required: true },\n    { name: 'note',   label: 'Note',   component: 'Input' },\n  ],\n}]",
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
            const lines = ["| Prop | Default | What it does |","| --- | --- | --- |","| `variant` | `'card'` | `'card'` draws a raised surface. `'plain'` is rhythm only - use it when the form already sits inside one, such as a Modal body or a Card. |","| `columns` | `1` | Field grid columns. `2` is what makes a form read as designed rather than dumped. |","| `maxWidth` | `'40rem'` | Caps the form's width, so a single text field is not as wide as its container. |"];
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
         const container = this.querySelector('[data-block-id="doc-block-7"]');
         if (container) {
            const code = await slice.build('CodeVisualizer', {
               value: "await slice.build('Form', {\n  columns: 2,\n  schema: [\n    { kind: 'field', name: 'first', label: 'First name', component: 'Input' },\n    { kind: 'field', name: 'last',  label: 'Last name',  component: 'Input' },\n    // full width - an address or a textarea reads badly at half width\n    { kind: 'field', name: 'bio', label: 'Bio', component: 'Textarea', full: true },\n  ],\n});",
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
            const lines = ["| Method | Description |","| --- | --- |","| `submit()` | Validates every step; calls `onSubmit(values)` and returns `true` if valid. On a failure it reveals the step owning the first error and focuses the field. |","| `validate()` | Runs validation, shows errors, reveals + focuses the first invalid field, returns a boolean. |","| `getValues()` | `{ name: value }` read from each field's component. |","| `setValue(name, value)` / `setError(name, msg)` / `clearErrors()` / `reset()` | Programmatic helpers. |"];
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
         const container = this.querySelector('[data-block-id="doc-block-16"]');
         if (container) {
            const body = document.createElement('div');
            body.className = 'doc-callout-body';
            body.innerHTML = "<p>A field whose <code>component</code> is missing — or names something that is not registered — renders <strong>nothing</strong> where the control should be. It is left visible as a dashed marker naming the problem, and the Form logs a warning naming the field, but the field contributes <strong>no key</strong> to <code>getValues()</code>.</p><p>That is worth knowing at submit time: a broken field does not block the form, it just quietly disappears from the payload. If a field is required, the usual validation is what catches it.</p>";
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
         const container = this.querySelector('[data-block-id="doc-block-17"]');
         if (container) {
            const body = document.createElement('div');
            body.className = 'doc-callout-body';
            body.innerHTML = "<p>The Form <strong>builds</strong> its field + button components with <code>slice.build</code> and destroys them in <code>beforeDestroy()</code>. Components built with <code>slice.build</code> are not auto-destroyed by a parent — so destroy the <code>Form</code> itself through <code>slice.controller.destroyComponent(form)</code> / <code>destroyByContainer(node)</code> when you tear down whatever hosts it (a view). A <span data-inline-link=\"0\"></span> destroys what is in its body when it is destroyed, so a Form in a Modal with <code>destroyOnClose: true</code> is taken care of.</p>";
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
         const container = this.querySelector('[data-block-id="doc-block-18"]');
         if (container) {
            const items = [{"title":"Input","path":"/docs/input/input","text":"The field used most."},{"title":"Select","path":"/docs/input/select","text":"Picking from a list."},{"title":"Unsaved changes guard","path":"/docs/services/unsaved-changes-guard","text":"Warning before the work is lost."},{"title":"Modal","path":"/docs/feedback/modal","text":"A form in a dialog, and its destroy lifecycle."}];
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
         const container = this.querySelector('[data-block-id="doc-block-19"]');
         if (container) {
            let props = {};
            if ("{\"props\":[{\"path\":\"schema\",\"type\":\"array\",\"required\":false,\"default\":\"[]\",\"allowedValues\":[]},{\"path\":\"submitText\",\"type\":\"string\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"resetText\",\"type\":\"string\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onSubmit\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"nextText\",\"type\":\"string\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"variant\",\"type\":\"string\",\"required\":false,\"default\":\"card\",\"allowedValues\":[]},{\"path\":\"columns\",\"type\":\"number\",\"required\":false,\"default\":\"1\",\"allowedValues\":[]},{\"path\":\"maxWidth\",\"type\":\"string\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"texts\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}") {
               try {
                  props = JSON.parse("{\"props\":[{\"path\":\"schema\",\"type\":\"array\",\"required\":false,\"default\":\"[]\",\"allowedValues\":[]},{\"path\":\"submitText\",\"type\":\"string\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"resetText\",\"type\":\"string\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onSubmit\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"nextText\",\"type\":\"string\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"variant\",\"type\":\"string\",\"required\":false,\"default\":\"card\",\"allowedValues\":[]},{\"path\":\"columns\",\"type\":\"number\",\"required\":false,\"default\":\"1\",\"allowedValues\":[]},{\"path\":\"maxWidth\",\"type\":\"string\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"texts\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}");
               } catch (error) {
                  console.warn('Invalid component props JSON:', error);
               }
            }
            const component = await slice.build('PropsTable', props);
            container.appendChild(component);
         }
       }
      {
         const links = [{"text":"Modal","path":"/docs/feedback/modal"}];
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
      () => slice.build("Form", props),
      () => slice.build("Modal", props)
    ];
  }
}

customElements.define('slice-formdocumentation', FormDocumentation);
