import { test, expect } from '../../../../playwright/harness/sliceFixtures.js';

// PinInput contract:
//   - fieldset[role=group] of native <input> slots (default 6, configurable 1..16)
//   - types: numeric, alphanumeric, alpha, hex, any, plus custom regex `pattern` and `caseTransform`
//   - variable length + visual `groups` / `separator`
//   - smart multi-character paste (strips separators/spaces, fills from slot 0 when full)
//   - full-code copy via Ctrl/Cmd+C (unless masked without copyable) and `copyable` button
//   - keyboard navigation: Backspace, Delete, ArrowLeft/ArrowRight, Home, End
//   - works in native <form> (single hidden input) and Slice Form (required + partial validation)

const slots = (c) => c.locator('.slice-pin-input__slot');
const value = (c) => c.component.evaluate((el) => el.value);
const complete = (c) => c.component.evaluate((el) => el.complete);

test.describe('PinInput', () => {
   test('smoke: renders six numeric slots with one-time-code on the first slot', async ({ mount }) => {
      const c = await mount('PinInput', { ariaLabel: 'Verification code' });
      expect(c.pageErrors()).toEqual([]);
      await expect(slots(c)).toHaveCount(6);
      expect(await value(c)).toBe('');
      expect(await complete(c)).toBe(false);
      await expect(slots(c).first()).toHaveAttribute('autocomplete', 'one-time-code');
      await expect(slots(c).first()).toHaveAttribute('inputmode', 'numeric');
      await expect(slots(c).nth(1)).toHaveAttribute('autocomplete', 'off');
   });

   test('a11y: fieldset group named by label or ariaLabel, slots numbered, error uses alert', async ({ mount }) => {
      const c = await mount('PinInput', {
         label: 'Security code',
         length: 4,
         help: 'Check your authenticator app.',
      });
      await expect(c.component.getByRole('group', { name: 'Security code' })).toBeVisible();
      await expect(slots(c).first()).toHaveAttribute('aria-label', 'Digit 1 of 4');
      await expect(slots(c).nth(3)).toHaveAttribute('aria-label', 'Digit 4 of 4');
      await expect(c.locator('.slice-pin-input__help')).toHaveText('Check your authenticator app.');

      await c.component.evaluate((el) => {
         el.label = '';
         el.ariaLabel = 'OTP code';
         el.error = 'Code expired';
      });
      await expect(c.component.getByRole('group', { name: 'OTP code' })).toBeVisible();
      await expect(c.component.getByRole('alert')).toHaveText('Code expired');
      await expect(slots(c).first()).toHaveAttribute('aria-invalid', 'true');
   });

   test('typing auto-advances, filters disallowed characters, and fires onChange + onComplete', async ({ mount, page }) => {
      const c = await mount('PinInput', {
         ariaLabel: 'PIN',
         length: 4,
      }, { spies: ['onChange', 'onComplete'] });

      await slots(c).first().click();
      await page.keyboard.type('1a2b34');
      expect(await value(c)).toBe('1234');
      expect(await complete(c)).toBe(true);
      await expect.poll(() => c.events('onChange')).toBe(4);
      await expect.poll(() => c.events('onComplete')).toBe(1);
      expect((await c.eventArgs('onComplete'))[0][0]).toBe('1234');
   });

   test('alphanumeric, uppercase transform, variable length and visual groups', async ({ mount, page }) => {
      const c = await mount('PinInput', {
         ariaLabel: 'Invite code',
         type: 'alphanumeric',
         length: 8,
         groups: [4, 4],
         separator: '-',
         caseTransform: 'upper',
      }, { spies: ['onComplete'] });

      await expect(slots(c)).toHaveCount(8);
      await expect(c.locator('.slice-pin-input__sep')).toHaveCount(1);
      await expect(c.locator('.slice-pin-input__sep')).toHaveText('-');
      await expect(slots(c).first()).toHaveAttribute('aria-label', 'Character 1 of 8');

      await slots(c).first().click();
      await page.keyboard.type('ab12cd34');
      expect(await value(c)).toBe('AB12CD34');
      await expect.poll(() => c.events('onComplete')).toBe(1);
      expect((await c.eventArgs('onComplete'))[0][0]).toBe('AB12CD34');
   });

   test('custom pattern filters characters and dynamic length preserves existing value', async ({ mount, page }) => {
      const c = await mount('PinInput', {
         ariaLabel: 'Hex token',
         type: 'hex',
         length: 6,
         caseTransform: 'upper',
      });
      await slots(c).first().click();
      await page.keyboard.type('af09gz12');
      expect(await value(c)).toBe('AF0912');

      await c.component.evaluate((el) => { el.length = 4; });
      await expect(slots(c)).toHaveCount(4);
      expect(await value(c)).toBe('AF09');

      await c.component.evaluate((el) => { el.pattern = '^[XYZ]$'; el.value = 'XA1Y'; });
      expect(await value(c)).toBe('XY');
   });

   test('paste strips separators and distributes across slots from start when full', async ({ mount }) => {
      const c = await mount('PinInput', {
         ariaLabel: 'License key',
         type: 'alphanumeric',
         length: 6,
         groups: [3, 3],
         caseTransform: 'upper',
      }, { spies: ['onComplete'] });

      // Paste while focused on slot 2: a full-length formatted code replaces from slot 0.
      await slots(c).nth(2).evaluate((el) => {
         el.focus();
         const dt = new DataTransfer();
         dt.setData('text/plain', 'ab1-cd2');
         el.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
      });

      expect(await value(c)).toBe('AB1CD2');
      expect(await complete(c)).toBe(true);
      await expect.poll(() => c.events('onComplete')).toBe(1);

      // Partial paste fills from the focused slot forward.
      await c.component.evaluate((el) => { el.value = 'AA0000'; });
      await slots(c).nth(2).evaluate((el) => {
         el.focus();
         const dt = new DataTransfer();
         dt.setData('text/plain', '99');
         el.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
      });
      expect(await value(c)).toBe('AA9900');
   });

   test('copy event writes the full code and copyable button copies + announces', async ({ mount }) => {
      const c = await mount('PinInput', {
         ariaLabel: 'Recovery code',
         type: 'alphanumeric',
         length: 6,
         value: 'K9P4M2',
         copyable: true,
         clearable: true,
      }, { spies: ['onCopy', 'onChange'] });

      const copiedViaEvent = await slots(c).nth(1).evaluate((el) => {
         const dt = new DataTransfer();
         el.dispatchEvent(new ClipboardEvent('copy', { clipboardData: dt, bubbles: true, cancelable: true }));
         return dt.getData('text/plain');
      });
      expect(copiedViaEvent).toBe('K9P4M2');
      await expect.poll(() => c.events('onCopy')).toBe(1);
      expect((await c.eventArgs('onCopy'))[0][0]).toBe('K9P4M2');

      const copyBtn = c.locator('.slice-pin-input__copy');
      await expect(copyBtn).toHaveText('Copied');
      await expect(c.locator('.slice-pin-input__live')).toHaveText('Code copied');

      await c.locator('.slice-pin-input__clear').click();
      expect(await value(c)).toBe('');
      await expect(c.locator('.slice-pin-input__live')).toHaveText('Code cleared');
      await expect(copyBtn).toBeDisabled();
   });

   test('keyboard navigation: arrows, Home/End, Backspace and Delete', async ({ mount, page }) => {
      const c = await mount('PinInput', { ariaLabel: 'Code', length: 4, value: '1234' });
      await slots(c).nth(2).click();
      await page.keyboard.press('ArrowLeft');
      await expect(slots(c).nth(1)).toBeFocused();
      await page.keyboard.press('End');
      await expect(slots(c).nth(3)).toBeFocused();
      await page.keyboard.press('Backspace');
      expect(await value(c)).toBe('123');
      // Backspace on empty slot 3 moves back and clears slot 2.
      await page.keyboard.press('Backspace');
      expect(await value(c)).toBe('12');
      await expect(slots(c).nth(2)).toBeFocused();
      await page.keyboard.press('Home');
      await expect(slots(c).first()).toBeFocused();
      await page.keyboard.press('Delete');
      expect(await value(c)).toBe('2');
   });

   test('mask uses password inputs and does not leak via copy when copyable is false', async ({ mount }) => {
      const c = await mount('PinInput', { ariaLabel: 'Secret PIN', length: 4, value: '7391', mask: true });
      await expect(slots(c).first()).toHaveAttribute('type', 'password');
      const copied = await slots(c).first().evaluate((el) => {
         const dt = new DataTransfer();
         el.dispatchEvent(new ClipboardEvent('copy', { clipboardData: dt, bubbles: true, cancelable: true }));
         return dt.getData('text/plain');
      });
      expect(copied).toBe('');
   });

   test('disabled, readOnly and custom texts overrides', async ({ mount }) => {
      const c = await mount('PinInput', {
         ariaLabel: 'Código',
         length: 4,
         disabled: true,
         texts: { digitSlot: 'Dígito {index} de {length}' },
      });
      await expect(slots(c).first()).toBeDisabled();
      await expect(slots(c).first()).toHaveAttribute('aria-label', 'Dígito 1 de 4');
      await c.component.evaluate((el) => { el.disabled = false; el.readOnly = true; });
      await expect(slots(c).first()).toHaveAttribute('readonly', '');
   });

   test('submits a single value in a native form', async ({ mount }) => {
      const c = await mount('PinInput', { ariaLabel: 'OTP', name: 'otp', length: 6, value: '482910' });
      const sent = await c.component.evaluate((el) => {
         const form = document.createElement('form');
         el.replaceWith(form);
         form.append(el);
         return new FormData(form).get('otp');
      });
      expect(sent).toBe('482910');
   });

   test('inside a Form: required blocks empty and partial codes, allows complete codes', async ({ mount, page }) => {
      const c = await mount('Form', {
         schema: [
            {
               kind: 'field',
               name: 'code',
               label: 'Verification code',
               component: 'PinInput',
               required: true,
               props: { length: 4 },
            },
         ],
      }, { spies: ['onSubmit'] });

      const pin = c.component.locator('slice-pin-input');
      // Empty blocks submit.
      expect(await c.component.evaluate((f) => f.submit())).toBe(false);

      // Partial code (2 of 4) also blocks submit via validationMessage.
      await pin.locator('.slice-pin-input__slot').first().click();
      await page.keyboard.type('42');
      expect(await c.component.evaluate((f) => f.submit())).toBe(false);

      // Complete code passes submit and reports the string value.
      await page.keyboard.type('89');
      expect(await c.component.evaluate((f) => f.getValues().code)).toBe('4289');
      expect(await c.component.evaluate((f) => f.submit())).toBe(true);
   });
});
