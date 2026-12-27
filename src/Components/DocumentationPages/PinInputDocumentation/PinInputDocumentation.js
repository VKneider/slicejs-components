export default class PinInputDocumentation extends HTMLElement {
  constructor(props) {
    super();
    slice.attachTemplate(this);
    slice.controller.setComponentProps(this, props);
     this.debuggerProps = [];
     this._inlineLinks = [];
     this.scriptScenarios = [
    {
      label: "2FA verification inside a Form",
      expected: "a verification form with a grouped 6-digit PinInput (3-3) and a Verify button; submitting empty or partial shows validation feedback, completing or submitting all 6 digits shows a toast",
      kind: "script",
      content: "const toasts = await slice.build('ToastProvider', { singleton: true });\nconst form = await slice.build('Form', {\n  maxWidth: '440px',\n  submitText: 'Verify code',\n  schema: [\n    {\n      kind: 'field',\n      name: 'otp',\n      label: 'Authenticator code',\n      component: 'PinInput',\n      required: true,\n      props: {\n        length: 6,\n        groups: [3, 3],\n        clearable: true,\n        help: 'Try pasting \"482-910\" into any box.',\n        onComplete: (code) => toasts.show(`Code ${code} ready to verify.`),\n      },\n    },\n  ],\n  onSubmit: (values) => {\n    toasts.show(`Verified code: ${values.otp}`);\n  },\n});\nreturn form;",
      run: async function (component, slice, document, mount) {
const toasts = await slice.build('ToastProvider', { singleton: true });
const form = await slice.build('Form', {
  maxWidth: '440px',
  submitText: 'Verify code',
  schema: [
    {
      kind: 'field',
      name: 'otp',
      label: 'Authenticator code',
      component: 'PinInput',
      required: true,
      props: {
        length: 6,
        groups: [3, 3],
        clearable: true,
        help: 'Try pasting "482-910" into any box.',
        onComplete: (code) => toasts.show(`Code ${code} ready to verify.`),
      },
    },
  ],
  onSubmit: (values) => {
    toasts.show(`Verified code: ${values.otp}`);
  },
});
return form;
}
    },
    {
      label: "Alphanumeric license key with copy and paste",
      expected: "an 8-character uppercase alphanumeric PinInput grouped 4-4 with Copy and Clear buttons, prefilled with a sample key and a status line showing copy and completion events",
      kind: "script",
      content: "const box = document.createElement('div');\nbox.style.cssText = 'display:grid;gap:12px;width:100%;max-width:520px';\nconst status = document.createElement('p');\nstatus.style.cssText = 'margin:0;font-size:.875rem;opacity:.8';\nstatus.textContent = 'Use Copy or Ctrl+C to copy the full key, or paste a new 8-character code.';\n\nconst pin = await slice.build('PinInput', {\n  label: 'License key',\n  type: 'alphanumeric',\n  length: 8,\n  groups: [4, 4],\n  separator: '-',\n  caseTransform: 'upper',\n  value: 'SL4C2026',\n  copyable: true,\n  clearable: true,\n  onCopy: (code) => { status.textContent = `Copied full key: ${code}`; },\n  onComplete: (code) => { status.textContent = `Key complete: ${code}`; },\n});\n\nbox.append(pin, status);\nreturn box;",
      run: async function (component, slice, document, mount) {
const box = document.createElement('div');
box.style.cssText = 'display:grid;gap:12px;width:100%;max-width:520px';
const status = document.createElement('p');
status.style.cssText = 'margin:0;font-size:.875rem;opacity:.8';
status.textContent = 'Use Copy or Ctrl+C to copy the full key, or paste a new 8-character code.';

const pin = await slice.build('PinInput', {
  label: 'License key',
  type: 'alphanumeric',
  length: 8,
  groups: [4, 4],
  separator: '-',
  caseTransform: 'upper',
  value: 'SL4C2026',
  copyable: true,
  clearable: true,
  onCopy: (code) => { status.textContent = `Copied full key: ${code}`; },
  onComplete: (code) => { status.textContent = `Key complete: ${code}`; },
});

box.append(pin, status);
return box;
}
    },
    {
      label: "Masked PIN, variants and sizes",
      expected: "three PinInput controls: a 4-digit masked PIN in filled variant, a compact hex code in sm size, and a ghost underline 5-character code",
      kind: "script",
      content: "const box = document.createElement('div');\nbox.style.cssText = 'display:grid;gap:18px;width:100%';\nbox.append(\n  await slice.build('PinInput', {\n    label: 'Card PIN (masked)',\n    length: 4,\n    mask: true,\n    variant: 'filled',\n    value: '1357',\n  }),\n  await slice.build('PinInput', {\n    label: 'Hex device token (sm)',\n    type: 'hex',\n    length: 6,\n    caseTransform: 'upper',\n    size: 'sm',\n    value: 'A4F09C',\n    copyable: true,\n  }),\n  await slice.build('PinInput', {\n    label: 'Invite code (ghost)',\n    type: 'alphanumeric',\n    length: 5,\n    caseTransform: 'upper',\n    variant: 'ghost',\n    placeholder: '_',\n  })\n);\nreturn box;",
      run: async function (component, slice, document, mount) {
const box = document.createElement('div');
box.style.cssText = 'display:grid;gap:18px;width:100%';
box.append(
  await slice.build('PinInput', {
    label: 'Card PIN (masked)',
    length: 4,
    mask: true,
    variant: 'filled',
    value: '1357',
  }),
  await slice.build('PinInput', {
    label: 'Hex device token (sm)',
    type: 'hex',
    length: 6,
    caseTransform: 'upper',
    size: 'sm',
    value: 'A4F09C',
    copyable: true,
  }),
  await slice.build('PinInput', {
    label: 'Invite code (ghost)',
    type: 'alphanumeric',
    length: 5,
    caseTransform: 'upper',
    variant: 'ghost',
    placeholder: '_',
  })
);
return box;
}
    }
  ];
  }

  async init() {
    this.markdownPath = "pin-input.md";
    this.markdownContent = "---\ntitle: PinInput\nroute: /docs/input/pin-input\nnavLabel: PinInput\nsection: Input Components\ngroup: Basic\norder: 16\ndescription: Segmented character input for OTPs, 2FA tokens, PINs, invite codes and license keys — with variable length, alphanumeric/custom filtering, visual grouping, smart paste, full-code copy and Form integration.\ncomponent: PinInputDocumentation\ngenerate: true\ntags: [pin, otp, 2fa, code, verification, license, input, forms]\n---\n\n# PinInput\n\n## Overview\n`PinInput` captures fixed-length codes across individual character slots: 6-digit 2FA tokens, 4-digit PINs, alphanumeric invite codes, hex keys or grouped license keys (`ABCD-EF12-3456`).\n\nEach slot is a native `<input>` inside a `<fieldset role=\"group\">`, paired with a single hidden input so native `<form>` submissions and [Form](/docs/input/form) read one clean string in `value`. Pasting a formatted code (`482-910` or `ab12 cd34`) strips separators automatically, and pressing `Ctrl+C`/`Cmd+C` (or clicking the optional `copyable` button) copies the full code rather than a single slot.\n\n### When to use it\n- **Two-factor authentication and SMS/email OTPs** (`length: 6`, `type: 'numeric'`, `otp: true`).\n- **PINs and masked security codes** (`length: 4`, `mask: true`).\n- **Alphanumeric invite, voucher, recovery or license codes** (`type: 'alphanumeric'`, `groups: [4, 4]`, `caseTransform: 'upper'`, `copyable: true`).\n- **Custom-charset tokens** (`type: 'hex'` or a custom single-character `pattern`).\n\n### When not to use it\n- **Free-form text, emails or passwords of arbitrary length**: use [Input](/docs/input/input).\n- **Long multi-line keys or certificates (PEM, SSH keys)**: use [Textarea](/docs/input/textarea).\n- **Choosing from a predefined list of codes**: use [Select](/docs/input/select).\n\n## Core Behavior\n- **Variable length and grouping**: `length` supports 1 to 16 slots (default `6`). Pass `groups` (such as `[3, 3]` or `[4, 4, 4]`) and `separator` (default `'-'`) to insert visual separators between groups without polluting `value`.\n- **Character modes**: `type` accepts `'numeric'` (default), `'alphanumeric'`, `'alpha'`, `'hex'` or `'any'`. For custom rules, pass a single-character regex in `pattern` (e.g. `'^[A-F0-9]$'`). Combine with `caseTransform` (`'none'`, `'upper'`, `'lower'`) to normalize input automatically.\n- **Smart paste & OTP autofill**: pasting strips spaces and separators, filters disallowed characters, and distributes characters across slots (a full-length paste fills from slot 0 even if another slot was focused). When `otp` is `true` (default), slot 0 carries `autocomplete=\"one-time-code\"` for browser/SMS autofill.\n- **Full-code copy & clear**: `Ctrl+C` / `Cmd+C` on any slot copies the full `value` (disabled automatically when `mask` is `true` unless `copyable` is also set). Enable `copyable` or `clearable` to show inline action buttons, or call `copy()` and `clear()` imperatively.\n- **Events**: `onChange(value, { complete, chars })` fires on every user edit, `onComplete(value)` fires once when every slot is filled, and `onCopy(value)` fires when copied. A bubbling `change` event notifies [Form](/docs/input/form).\n- **Validation**: inside [Form](/docs/input/form), `required: true` blocks both empty and partially filled codes via `validationMessage`. Standalone, use `help` and `error` (rendered with `role=\"alert\"`).\n- **Built-in translations**: slot labels, button captions and live announcements ship in English and Spanish under `slice.pinInput.*` and can be overridden via `texts`.\n\n### Keyboard\n- **Typing** fills the focused slot and advances to the next slot; disallowed characters are ignored.\n- **Backspace** clears the current slot, or moves to the previous slot and clears it when the current slot is already empty.\n- **Delete** clears the current slot in place.\n- **ArrowLeft / ArrowRight** (RTL-aware), **Home** and **End** move focus across slots.\n- **Ctrl+C / Cmd+C** copies the full code; **Ctrl+V / Cmd+V** pastes and distributes across slots.\n\n## Looks\n- `size`: `'sm'`, `'md'` (default) or `'lg'`.\n- `variant`: `'outlined'` (default), `'filled'` or `'ghost'` (underline style).\n- CSS variables: `--slice-pin-slot-width`, `--slice-pin-slot-height`, `--slice-pin-font-size`, `--slice-pin-gap`, `--slice-pin-radius`, `--slice-pin-border`, `--slice-pin-bg`, `--slice-pin-accent`, `--slice-pin-danger`, `--slice-pin-success`.\n\n## Live Preview\n:::component name=\"PinInput\"\n{\n  \"label\": \"Verification code\",\n  \"length\": 6,\n  \"groups\": [3, 3],\n  \"placeholder\": \"○\",\n  \"clearable\": true,\n  \"help\": \"Enter or paste the 6-digit code sent to your device.\"\n}\n:::\n\n## Examples\n:::script label=\"2FA verification inside a Form\" expected=\"a verification form with a grouped 6-digit PinInput (3-3) and a Verify button; submitting empty or partial shows validation feedback, completing or submitting all 6 digits shows a toast\"\nconst toasts = await slice.build('ToastProvider', { singleton: true });\nconst form = await slice.build('Form', {\n  maxWidth: '440px',\n  submitText: 'Verify code',\n  schema: [\n    {\n      kind: 'field',\n      name: 'otp',\n      label: 'Authenticator code',\n      component: 'PinInput',\n      required: true,\n      props: {\n        length: 6,\n        groups: [3, 3],\n        clearable: true,\n        help: 'Try pasting \"482-910\" into any box.',\n        onComplete: (code) => toasts.show(`Code ${code} ready to verify.`),\n      },\n    },\n  ],\n  onSubmit: (values) => {\n    toasts.show(`Verified code: ${values.otp}`);\n  },\n});\nreturn form;\n:::\n\n:::script label=\"Alphanumeric license key with copy and paste\" expected=\"an 8-character uppercase alphanumeric PinInput grouped 4-4 with Copy and Clear buttons, prefilled with a sample key and a status line showing copy and completion events\"\nconst box = document.createElement('div');\nbox.style.cssText = 'display:grid;gap:12px;width:100%;max-width:520px';\nconst status = document.createElement('p');\nstatus.style.cssText = 'margin:0;font-size:.875rem;opacity:.8';\nstatus.textContent = 'Use Copy or Ctrl+C to copy the full key, or paste a new 8-character code.';\n\nconst pin = await slice.build('PinInput', {\n  label: 'License key',\n  type: 'alphanumeric',\n  length: 8,\n  groups: [4, 4],\n  separator: '-',\n  caseTransform: 'upper',\n  value: 'SL4C2026',\n  copyable: true,\n  clearable: true,\n  onCopy: (code) => { status.textContent = `Copied full key: ${code}`; },\n  onComplete: (code) => { status.textContent = `Key complete: ${code}`; },\n});\n\nbox.append(pin, status);\nreturn box;\n:::\n\n:::script label=\"Masked PIN, variants and sizes\" expected=\"three PinInput controls: a 4-digit masked PIN in filled variant, a compact hex code in sm size, and a ghost underline 5-character code\"\nconst box = document.createElement('div');\nbox.style.cssText = 'display:grid;gap:18px;width:100%';\nbox.append(\n  await slice.build('PinInput', {\n    label: 'Card PIN (masked)',\n    length: 4,\n    mask: true,\n    variant: 'filled',\n    value: '1357',\n  }),\n  await slice.build('PinInput', {\n    label: 'Hex device token (sm)',\n    type: 'hex',\n    length: 6,\n    caseTransform: 'upper',\n    size: 'sm',\n    value: 'A4F09C',\n    copyable: true,\n  }),\n  await slice.build('PinInput', {\n    label: 'Invite code (ghost)',\n    type: 'alphanumeric',\n    length: 5,\n    caseTransform: 'upper',\n    variant: 'ghost',\n    placeholder: '_',\n  })\n);\nreturn box;\n:::\n\n## Best Practices\n\n:::tip\nKeep `otp: true` (the default) on SMS and email verification flows so mobile browsers offer one-tap autofill directly into the slots.\n:::\n\nUse `groups` (`[3, 3]` or `[4, 4]`) for codes of 6 or more characters—chunking reduces transcription errors while keeping `value` clean and unformatted.\n\n## Pitfalls\n\n:::warning\nDo not set `mask: true` on non-sensitive one-time email codes; users need to inspect digits to catch typos. Reserve `mask` for reusable PINs and secrets.\n:::\n\n:::compare left=\"PinInput\" right=\"Input\"\nFixed-length codes where visual chunking, per-character filtering, smart paste and auto-advance help.\n---\nVariable-length strings, passphrases, emails or search queries.\n:::\n\n:::related\n- [Input](/docs/input/input) - Single-line text, password and number input.\n- [Form](/docs/input/form) - Schema-driven forms with validation and steps.\n- [Button](/docs/input/button) - Submit or resend-code actions.\n:::\n";
    if (true) {
      await this.setupCopyButton();
    }
      {
         const container = this.querySelector('[data-block-id="doc-block-1"]');
         if (container) {
            let props = {};
            if ("{\n  \"label\": \"Verification code\",\n  \"length\": 6,\n  \"groups\": [3, 3],\n  \"placeholder\": \"○\",\n  \"clearable\": true,\n  \"help\": \"Enter or paste the 6-digit code sent to your device.\"\n}") {
               try {
                  props = JSON.parse("{\n  \"label\": \"Verification code\",\n  \"length\": 6,\n  \"groups\": [3, 3],\n  \"placeholder\": \"○\",\n  \"clearable\": true,\n  \"help\": \"Enter or paste the 6-digit code sent to your device.\"\n}");
               } catch (error) {
                  console.warn('Invalid component props JSON:', error);
               }
            }
            const component = await slice.build('PinInput', props);
            container.appendChild(component);
         }
       }
      {
         const container = this.querySelector('[data-block-id="doc-block-5"]');
         if (container) {
            const body = document.createElement('div');
            body.className = 'doc-callout-body';
            body.innerHTML = "<p>Keep <code>otp: true</code> (the default) on SMS and email verification flows so mobile browsers offer one-tap autofill directly into the slots.</p>";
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
            body.innerHTML = "<p>Do not set <code>mask: true</code> on non-sensitive one-time email codes; users need to inspect digits to catch typos. Reserve <code>mask</code> for reusable PINs and secrets.</p>";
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
         const container = this.querySelector('[data-block-id="doc-block-7"]');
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
            const left = await buildSide({"title":"PinInput","tone":"success","html":"<p>Fixed-length codes where visual chunking, per-character filtering, smart paste and auto-advance help.</p>"});
            const right = await buildSide({"title":"Input","tone":"danger","html":"<p>Variable-length strings, passphrases, emails or search queries.</p>"});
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
         const container = this.querySelector('[data-block-id="doc-block-8"]');
         if (container) {
            const items = [{"title":"Input","path":"/docs/input/input","text":"Single-line text, password and number input."},{"title":"Form","path":"/docs/input/form","text":"Schema-driven forms with validation and steps."},{"title":"Button","path":"/docs/input/button","text":"Submit or resend-code actions."}];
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
         const container = this.querySelector('[data-block-id="doc-block-9"]');
         if (container) {
            let props = {};
            if ("{\"props\":[{\"path\":\"value\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"length\",\"type\":\"number\",\"required\":false,\"default\":\"6\",\"allowedValues\":[]},{\"path\":\"type\",\"type\":\"string\",\"required\":false,\"default\":\"numeric\",\"allowedValues\":[\"numeric\",\"alphanumeric\",\"alpha\",\"hex\",\"any\"]},{\"path\":\"pattern\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"caseTransform\",\"type\":\"string\",\"required\":false,\"default\":\"none\",\"allowedValues\":[\"none\",\"upper\",\"lower\"]},{\"path\":\"groups\",\"type\":\"array\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"separator\",\"type\":\"string\",\"required\":false,\"default\":\"-\",\"allowedValues\":[]},{\"path\":\"placeholder\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"mask\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"copyable\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"clearable\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"otp\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"autoFocus\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"label\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"ariaLabel\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"help\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"error\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"name\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"disabled\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"readOnly\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"required\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"size\",\"type\":\"string\",\"required\":false,\"default\":\"md\",\"allowedValues\":[\"sm\",\"md\",\"lg\"]},{\"path\":\"variant\",\"type\":\"string\",\"required\":false,\"default\":\"outlined\",\"allowedValues\":[\"outlined\",\"filled\",\"ghost\"]},{\"path\":\"onChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onComplete\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onCopy\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"texts\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}") {
               try {
                  props = JSON.parse("{\"props\":[{\"path\":\"value\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"length\",\"type\":\"number\",\"required\":false,\"default\":\"6\",\"allowedValues\":[]},{\"path\":\"type\",\"type\":\"string\",\"required\":false,\"default\":\"numeric\",\"allowedValues\":[\"numeric\",\"alphanumeric\",\"alpha\",\"hex\",\"any\"]},{\"path\":\"pattern\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"caseTransform\",\"type\":\"string\",\"required\":false,\"default\":\"none\",\"allowedValues\":[\"none\",\"upper\",\"lower\"]},{\"path\":\"groups\",\"type\":\"array\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"separator\",\"type\":\"string\",\"required\":false,\"default\":\"-\",\"allowedValues\":[]},{\"path\":\"placeholder\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"mask\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"copyable\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"clearable\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"otp\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"autoFocus\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"label\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"ariaLabel\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"help\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"error\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"name\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"disabled\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"readOnly\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"required\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"size\",\"type\":\"string\",\"required\":false,\"default\":\"md\",\"allowedValues\":[\"sm\",\"md\",\"lg\"]},{\"path\":\"variant\",\"type\":\"string\",\"required\":false,\"default\":\"outlined\",\"allowedValues\":[\"outlined\",\"filled\",\"ghost\"]},{\"path\":\"onChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onComplete\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onCopy\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"texts\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}");
               } catch (error) {
                  console.warn('Invalid component props JSON:', error);
               }
            }
            const component = await slice.build('PropsTable', props);
            container.appendChild(component);
         }
       }
      {
         const links = [{"text":"Form","path":"/docs/input/form"},{"text":"Input","path":"/docs/input/input"},{"text":"Textarea","path":"/docs/input/textarea"},{"text":"Select","path":"/docs/input/select"},{"text":"Form","path":"/docs/input/form"},{"text":"Form","path":"/docs/input/form"}];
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
      () => slice.build("PinInput", props),
      () => slice.build("ToastProvider", props)
    ];
  }
}

customElements.define('slice-pininputdocumentation', PinInputDocumentation);
