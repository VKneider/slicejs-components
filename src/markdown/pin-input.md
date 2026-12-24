---
title: PinInput
route: /docs/input/pin-input
navLabel: PinInput
section: Input Components
group: Basic
order: 16
description: Segmented character input for OTPs, 2FA tokens, PINs, invite codes and license keys — with variable length, alphanumeric/custom filtering, visual grouping, smart paste, full-code copy and Form integration.
component: PinInputDocumentation
generate: true
tags: [pin, otp, 2fa, code, verification, license, input, forms]
---

# PinInput

## Overview
`PinInput` captures fixed-length codes across individual character slots: 6-digit 2FA tokens, 4-digit PINs, alphanumeric invite codes, hex keys or grouped license keys (`ABCD-EF12-3456`).

Each slot is a native `<input>` inside a `<fieldset role="group">`, paired with a single hidden input so native `<form>` submissions and [Form](/docs/input/form) read one clean string in `value`. Pasting a formatted code (`482-910` or `ab12 cd34`) strips separators automatically, and pressing `Ctrl+C`/`Cmd+C` (or clicking the optional `copyable` button) copies the full code rather than a single slot.

### When to use it
- **Two-factor authentication and SMS/email OTPs** (`length: 6`, `type: 'numeric'`, `otp: true`).
- **PINs and masked security codes** (`length: 4`, `mask: true`).
- **Alphanumeric invite, voucher, recovery or license codes** (`type: 'alphanumeric'`, `groups: [4, 4]`, `caseTransform: 'upper'`, `copyable: true`).
- **Custom-charset tokens** (`type: 'hex'` or a custom single-character `pattern`).

### When not to use it
- **Free-form text, emails or passwords of arbitrary length**: use [Input](/docs/input/input).
- **Long multi-line keys or certificates (PEM, SSH keys)**: use [Textarea](/docs/input/textarea).
- **Choosing from a predefined list of codes**: use [Select](/docs/input/select).

## Core Behavior
- **Variable length and grouping**: `length` supports 1 to 16 slots (default `6`). Pass `groups` (such as `[3, 3]` or `[4, 4, 4]`) and `separator` (default `'-'`) to insert visual separators between groups without polluting `value`.
- **Character modes**: `type` accepts `'numeric'` (default), `'alphanumeric'`, `'alpha'`, `'hex'` or `'any'`. For custom rules, pass a single-character regex in `pattern` (e.g. `'^[A-F0-9]$'`). Combine with `caseTransform` (`'none'`, `'upper'`, `'lower'`) to normalize input automatically.
- **Smart paste & OTP autofill**: pasting strips spaces and separators, filters disallowed characters, and distributes characters across slots (a full-length paste fills from slot 0 even if another slot was focused). When `otp` is `true` (default), slot 0 carries `autocomplete="one-time-code"` for browser/SMS autofill.
- **Full-code copy & clear**: `Ctrl+C` / `Cmd+C` on any slot copies the full `value` (disabled automatically when `mask` is `true` unless `copyable` is also set). Enable `copyable` or `clearable` to show inline action buttons, or call `copy()` and `clear()` imperatively.
- **Events**: `onChange(value, { complete, chars })` fires on every user edit, `onComplete(value)` fires once when every slot is filled, and `onCopy(value)` fires when copied. A bubbling `change` event notifies [Form](/docs/input/form).
- **Validation**: inside [Form](/docs/input/form), `required: true` blocks both empty and partially filled codes via `validationMessage`. Standalone, use `help` and `error` (rendered with `role="alert"`).
- **Built-in translations**: slot labels, button captions and live announcements ship in English and Spanish under `slice.pinInput.*` and can be overridden via `texts`.

### Keyboard
- **Typing** fills the focused slot and advances to the next slot; disallowed characters are ignored.
- **Backspace** clears the current slot, or moves to the previous slot and clears it when the current slot is already empty.
- **Delete** clears the current slot in place.
- **ArrowLeft / ArrowRight** (RTL-aware), **Home** and **End** move focus across slots.
- **Ctrl+C / Cmd+C** copies the full code; **Ctrl+V / Cmd+V** pastes and distributes across slots.

## Looks
- `size`: `'sm'`, `'md'` (default) or `'lg'`.
- `variant`: `'outlined'` (default), `'filled'` or `'ghost'` (underline style).
- CSS variables: `--slice-pin-slot-width`, `--slice-pin-slot-height`, `--slice-pin-font-size`, `--slice-pin-gap`, `--slice-pin-radius`, `--slice-pin-border`, `--slice-pin-bg`, `--slice-pin-accent`, `--slice-pin-danger`, `--slice-pin-success`.

## Live Preview
:::component name="PinInput"
{
  "label": "Verification code",
  "length": 6,
  "groups": [3, 3],
  "placeholder": "○",
  "clearable": true,
  "help": "Enter or paste the 6-digit code sent to your device."
}
:::

## Examples
:::script label="2FA verification inside a Form" expected="a verification form with a grouped 6-digit PinInput (3-3) and a Verify button; submitting empty or partial shows validation feedback, completing or submitting all 6 digits shows a toast"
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
:::

:::script label="Alphanumeric license key with copy and paste" expected="an 8-character uppercase alphanumeric PinInput grouped 4-4 with Copy and Clear buttons, prefilled with a sample key and a status line showing copy and completion events"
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
:::

:::script label="Masked PIN, variants and sizes" expected="three PinInput controls: a 4-digit masked PIN in filled variant, a compact hex code in sm size, and a ghost underline 5-character code"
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
:::

## Best Practices

:::tip
Keep `otp: true` (the default) on SMS and email verification flows so mobile browsers offer one-tap autofill directly into the slots.
:::

Use `groups` (`[3, 3]` or `[4, 4]`) for codes of 6 or more characters—chunking reduces transcription errors while keeping `value` clean and unformatted.

## Pitfalls

:::warning
Do not set `mask: true` on non-sensitive one-time email codes; users need to inspect digits to catch typos. Reserve `mask` for reusable PINs and secrets.
:::

:::compare left="PinInput" right="Input"
Fixed-length codes where visual chunking, per-character filtering, smart paste and auto-advance help.
---
Variable-length strings, passphrases, emails or search queries.
:::

:::related
- [Input](/docs/input/input) - Single-line text, password and number input.
- [Form](/docs/input/form) - Schema-driven forms with validation and steps.
- [Button](/docs/input/button) - Submit or resend-code actions.
:::
