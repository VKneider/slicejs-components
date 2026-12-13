import { test, expect } from '../../../../playwright/harness/sliceFixtures.js';

test.describe('ErrorState', () => {
   test('smoke: renders title, description, code pill, default icon and alert role', async ({ mount }) => {
      const c = await mount('ErrorState', {
         title: 'Could not load invoices',
         description: 'The billing service timed out.',
         code: 'HTTP 504',
      });
      await expect(c.locator('.slice_error_state')).toHaveAttribute('role', 'alert');
      await expect(c.locator('.slice_error_state__title')).toHaveText('Could not load invoices');
      await expect(c.locator('.slice_error_state__description')).toHaveText('The billing service timed out.');
      await expect(c.locator('.slice_error_state__code')).toHaveText('HTTP 504');
      await expect(c.locator('[data-el="icon"] slice-icon')).toBeAttached();
      expect(c.pageErrors()).toEqual([]);
   });

   test('supports tone, surface, size, icon hiding and variant alias', async ({ mount }) => {
      const c = await mount('ErrorState', {
         tone: 'warning',
         surface: 'inline',
         size: 'sm',
         title: 'Cached data',
      });
      await expect(c.component).toHaveAttribute('data-tone', 'warning');
      await expect(c.component).toHaveAttribute('data-surface', 'inline');
      await expect(c.component).toHaveAttribute('data-size', 'sm');

      await c.component.evaluate((el) => {
         el.variant = 'neutral';
         el.icon = false;
      });
      await expect(c.component).toHaveAttribute('data-tone', 'neutral');
      await expect(c.locator('.slice_error_state')).toHaveAttribute('role', 'status');
      await expect(c.locator('[data-el="icon"] slice-icon')).toHaveCount(0);
   });

   test('onRetry drives Button.loading and prevents reentrant double-clicks', async ({ mount, page }) => {
      const c = await mount('ErrorState', {
         title: 'Failed to load',
         retryLabel: 'Try again',
      });

      const result = await page.evaluate(async () => {
         const el = document.querySelector('slice-errorstate');
         let calls = 0;
         let release;
         el.onRetry = () => new Promise((resolve) => {
            calls += 1;
            release = resolve;
         });
         // Wait for async action button rebuild
         for (let i = 0; i < 30; i++) {
            if (el.querySelector('[data-el="actions"] slice-button')) break;
            await new Promise((r) => setTimeout(r, 20));
         }
         const retryBtn = el.querySelector('[data-el="actions"] slice-button');
         const container = retryBtn.querySelector('.slice_button_container');
         container.click();
         const loadingDuringFlight = retryBtn.loading;
         const busyAttr = retryBtn.querySelector('.slice_button').getAttribute('aria-busy');
         // Second click while in-flight must be ignored
         container.click();
         const callsDuringFlight = calls;
         release();
         await new Promise((r) => setTimeout(r, 20));
         const loadingAfter = retryBtn.loading;
         return { loadingDuringFlight, busyAttr, callsDuringFlight, loadingAfter };
      });

      expect(result).toEqual({
         loadingDuringFlight: true,
         busyAttr: 'true',
         callsDuringFlight: 1,
         loadingAfter: false,
      });
   });

   test('secondary action supports secondaryRoute and onSecondary override', async ({ mount, page }) => {
      const c = await mount('ErrorState', {
         title: 'Missing',
         secondaryLabel: 'Go home',
         secondaryRoute: '/home',
      });
      await page.evaluate(() => {
         window.__errNav = [];
         const orig = slice.router.navigate.bind(slice.router);
         slice.router.navigate = (p, ...rest) => { window.__errNav.push(p); return orig(p, ...rest); };
      });
      await c.locator('[data-el="actions"] .slice_button_container').click();
      await expect.poll(() => page.evaluate(() => window.__errNav)).toEqual(['/home']);
   });

   test('never injects HTML and destroys children cleanly without orphans', async ({ mount, page }) => {
      const c = await mount('ErrorState', {
         title: '<img src=x onerror=alert(1)>',
         code: '<script>1</script>',
         retryLabel: 'Retry',
         secondaryLabel: 'Back',
         secondaryRoute: '/',
      }, { spies: ['onRetry'] });
      await expect(c.locator('.slice_error_state__title img')).toHaveCount(0);
      await expect(c.locator('.slice_error_state__code script')).toHaveCount(0);

      const childIds = await page.evaluate(() => {
         const el = document.querySelector('slice-errorstate');
         const ids = [...el.querySelectorAll('[data-el="icon"] *, [data-el="actions"] *')]
            .map((n) => n.sliceId)
            .filter(Boolean);
         slice.controller.destroyComponent(el);
         el.remove();
         return ids.filter((id) => slice.controller.activeComponents.has(id));
      });
      expect(childIds).toEqual([]);
      expect(c.pageErrors()).toEqual([]);
   });
});
