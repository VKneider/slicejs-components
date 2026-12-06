import { test, expect } from '../../../../playwright/harness/sliceFixtures.js';

const items = [
   { id: 'tech', text: 'Technology', icon: { name: 'desktop-pc' }, items: [
      { id: 'laptops', text: 'Laptops', path: '/catalog/laptops' },
      { text: 'Phones', path: '/catalog/phones' },
      { text: 'Coming soon', path: '/catalog/soon', disabled: true },
      { text: 'Secret', path: '/secret', hidden: true },
   ] },
   { id: 'home', text: 'Home & kitchen', items: [{ text: 'Furniture', path: '/catalog/furniture' }] },
];
const trigger = '.slice-mega-menu__trigger';
const panel = '.slice-mega-menu__panel';

test.describe('MegaMenu', () => {
   test('builds a closed, labelled navigation disclosure with real links', async ({ mount }) => {
      const c = await mount('MegaMenu', { label: 'All categories', items });
      await expect(c.locator(trigger)).toHaveText('All categories');
      await expect(c.locator(trigger)).toHaveAttribute('aria-expanded', 'false');
      await expect(c.locator(panel)).toBeHidden();
      await expect(c.locator('a').first()).toHaveAttribute('href', '/catalog/laptops');
      await expect(c.locator('.slice-mega-menu__group')).toHaveCount(2);
      await expect(c.locator('slice-icon')).toHaveCount(1);
      await expect(c.component.getByText('Secret')).toHaveCount(0);
      expect(c.pageErrors()).toEqual([]);
   });

   test('click, Escape, explicit close and outside click report transitions once', async ({ mount, page }) => {
      const c = await mount('MegaMenu', { items }, { spies: ['onOpen', 'onClose'] });
      await c.locator(trigger).click();
      await expect(c.locator(panel)).toBeVisible();
      await expect(c.locator(trigger)).toHaveAttribute('aria-expanded', 'true');
      await c.locator(trigger).press('Escape');
      await expect(c.locator(panel)).toBeHidden();
      await expect(c.locator(trigger)).toBeFocused();
      await c.locator(trigger).click();
      await c.component.getByRole('button', { name: 'Close navigation' }).click();
      await expect(c.locator(trigger)).toBeFocused();
      await c.locator(trigger).click();
      await page.mouse.click(2, 2);
      await expect(c.locator(panel)).toBeHidden();
      expect(await c.events('onOpen')).toBe(3);
      expect(await c.events('onClose')).toBe(3);
   });

   test('arrows, Home/End and Escape operate links, skipping disabled items', async ({ mount }) => {
      const c = await mount('MegaMenu', { items });
      await c.locator(trigger).focus();
      await c.locator(trigger).press('ArrowDown');
      const links = c.component.getByRole('link');
      await expect(links.nth(0)).toBeFocused();
      await links.nth(0).press('ArrowDown');
      await expect(links.nth(1)).toBeFocused();
      await links.nth(1).press('ArrowDown');
      await expect(links.nth(3)).toBeFocused();
      await links.nth(3).press('Home');
      await expect(links.nth(0)).toBeFocused();
      await links.nth(0).press('End');
      await expect(links.nth(3)).toBeFocused();
      await links.nth(3).press('Escape');
      await expect(c.locator(trigger)).toBeFocused();
      await c.locator(trigger).press('ArrowUp');
      await expect(links.nth(3)).toBeFocused();
   });

   test('Tab leaves naturally and closes when focus leaves the component', async ({ mount, page }) => {
      const c = await mount('MegaMenu', { items });
      await page.evaluate(() => {
         const button = document.createElement('button'); button.textContent = 'After navigation';
         document.querySelector('[data-test-root]').appendChild(button);
      });
      await c.locator(trigger).press('ArrowUp');
      await c.component.getByRole('link', { name: 'Furniture' }).press('Tab');
      await expect(page.getByRole('button', { name: 'After navigation' })).toBeFocused();
      await expect(c.locator(panel)).toBeHidden();
   });

   test('open prop works on first mount and disables immediately', async ({ mount }) => {
      const c = await mount('MegaMenu', { open: true, items }, { spies: ['onOpen', 'onClose'] });
      await expect(c.locator(panel)).toBeVisible();
      expect(await c.events('onOpen')).toBe(1);
      await c.component.evaluate((el) => { el.disabled = true; el.openMenu(); });
      await expect(c.locator(panel)).toBeHidden();
      await expect(c.locator(trigger)).toBeDisabled();
      expect(await c.events('onClose')).toBe(1);
   });

   test('reactive setters update looks, footer, label and content; keeps surviving links focused', async ({ mount }) => {
      const c = await mount('MegaMenu', { items, open: true });
      const link = c.component.getByRole('link', { name: 'Laptops' });
      await link.focus();
      await c.component.evaluate((el) => {
         window.savedMegaLink = el.querySelector('a');
         el.items = [{ ...el.items[0], text: 'Devices', items: [{ id: 'laptops', text: 'Notebooks', path: '/catalog/laptops' }] }];
         el.label = 'Browse devices'; el.variant = 'soft'; el.size = 'sm'; el.columns = 2;
         el.width = '760px'; el.align = 'end';
         el.footer = { description: 'Delivery available', text: 'Offers', path: '/offers' };
      });
      await expect(c.component.getByRole('link', { name: 'Notebooks' })).toBeFocused();
      expect(await c.component.evaluate((el) => el.querySelector('a') === window.savedMegaLink)).toBe(true);
      await expect(c.locator('.slice-mega-menu__group')).toHaveCount(1);
      await expect(c.locator(trigger)).toContainText('Browse devices');
      await expect(c.component).toHaveAttribute('data-variant', 'soft');
      await expect(c.component).toHaveAttribute('data-size', 'sm');
      await expect(c.locator('.slice-mega-menu__footer')).toBeVisible();
      await expect(c.locator('.slice-mega-menu__footer')).toHaveText('Delivery available Offers');
      await expect(c.component.getByRole('link', { name: 'Offers' })).toHaveAttribute('href', '/offers');
      await c.component.evaluate((el) => { el.footer = null; el.variant = 'bad'; el.size = 'bad'; el.align = 'bad'; });
      await expect(c.locator('.slice-mega-menu__footer')).toBeHidden();
      await expect(c.component).toHaveAttribute('data-variant', 'ghost');
      await expect(c.component).toHaveAttribute('data-size', 'md');
   });

   test('actions take precedence over paths and callback gets item and group', async ({ mount }) => {
      const c = await mount('MegaMenu', {}, { spies: ['onSelect'] });
      await c.component.evaluate((el) => {
         window.megaActions = 0;
         el.items = [{ text: 'Actions', items: [{ text: 'Refresh', path: '/must-not-navigate', onClick: () => window.megaActions++ }] }];
      });
      await c.locator(trigger).click();
      await c.component.getByRole('button', { name: 'Refresh' }).click();
      expect(await c.component.evaluate(() => window.megaActions)).toBe(1);
      expect(await c.events('onSelect')).toBe(1);
      const args = await c.eventArgs('onSelect');
      expect(args[0][0].text).toBe('Refresh');
      expect(args[0][1].group.text).toBe('Actions');
      await expect(c.locator(panel)).toBeHidden();
   });

   test('internal plain clicks use router; modifier and external links retain native behaviour', async ({ mount, page }) => {
      const c = await mount('MegaMenu', { items, closeOnSelect: false });
      await page.evaluate(() => { window.megaRoutes = []; window.slice.router.navigate = (path) => window.megaRoutes.push(path); });
      await c.locator(trigger).click();
      await c.component.getByRole('link', { name: 'Laptops' }).click();
      expect(await page.evaluate(() => window.megaRoutes)).toEqual(['/catalog/laptops']);
      await expect(c.locator(panel)).toBeVisible();
      const prevented = await c.component.getByRole('link', { name: 'Phones' }).evaluate((el) => {
         const event = new MouseEvent('click', { bubbles: true, cancelable: true, ctrlKey: true });
         // Stop the browser opening a tab after recording whether the component intercepted it.
         let value; document.addEventListener('click', (e) => { value = e.defaultPrevented; e.preventDefault(); }, { once: true });
         el.dispatchEvent(event); return value;
      });
      expect(prevented).toBe(false);
      expect(await page.evaluate(() => window.megaRoutes)).toEqual(['/catalog/laptops']);
   });

   test('unsafe URLs and markup stay inert; disabled entries do not activate', async ({ mount }) => {
      const c = await mount('MegaMenu', { items: [{ text: '<img src=x>', items: [
         { text: '<script>bad()</script>', href: 'javascript:alert(1)' },
         { text: 'Disabled', path: '/disabled', disabled: true },
      ] }] }, { spies: ['onSelect'] });
      await c.locator(trigger).click();
      // Legitimate category image placeholders are now part of the template;
      // text still cannot inject markup or introduce an image source.
      await expect(c.locator('img[src], script')).toHaveCount(0);
      await expect(c.locator('.slice-mega-menu__heading img')).toHaveCount(0);
      await expect(c.locator('a[href^="javascript:"]')).toHaveCount(0);
      await c.component.getByRole('link', { name: 'Disabled' }).dispatchEvent('click');
      expect(await c.events('onSelect')).toBe(0);
   });

   test('multiple instances have unique ARIA IDs and opening the second dismisses the first', async ({ mount, page }) => {
      const first = await mount('MegaMenu', { label: 'First', items });
      await page.evaluate(async () => document.querySelector('[data-test-root]').appendChild(await slice.build('MegaMenu', { label: 'Second' })));
      await page.getByRole('button', { name: 'First', exact: true }).click();
      await page.getByRole('button', { name: 'Second', exact: true }).click();
      await expect(page.locator('slice-mega-menu').first().locator(panel)).toBeHidden();
      const ids = await page.locator('slice-mega-menu .slice-mega-menu__trigger').evaluateAll((nodes) => nodes.map((node) => node.getAttribute('aria-controls')));
      expect(new Set(ids).size).toBe(2);
   });

   test('narrow viewport stacks groups and keeps a tall panel inside the viewport', async ({ mount, page }) => {
      await page.setViewportSize({ width: 375, height: 667 });
      const c = await mount('MegaMenu', { items: [...items, ...items.map((g) => ({ ...g, id: `${g.id}2` }))] });
      await c.locator(trigger).click();
      const box = await c.locator(panel).boundingBox();
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(375);
      expect(box.y + box.height).toBeLessThanOrEqual(667);
      const groups = await c.locator('.slice-mega-menu__group').evaluateAll((nodes) => nodes.map((node) => node.getBoundingClientRect().x));
      expect(new Set(groups).size).toBe(1);
   });

   test('top-layer panel escapes a clipping ancestor and flips above a low trigger', async ({ mount, page }) => {
      const c = await mount('MegaMenu', { items, width: '800px' });
      await c.component.evaluate((el) => {
         const root = el.parentElement; root.style.cssText = 'overflow:hidden;height:50px;position:fixed;bottom:10px;left:10px;width:220px;transform:translateX(0)';
      });
      await c.locator(trigger).click();
      expect(await c.locator(panel).evaluate((el) => el.matches(':popover-open'))).toBe(true);
      const box = await c.locator(panel).boundingBox();
      const button = await c.locator(trigger).boundingBox();
      expect(box.width).toBeGreaterThan(220);
      expect(box.y + box.height).toBeLessThan(button.y);
      expect(await page.evaluate(({ x, y }) => !!document.elementFromPoint(x, y)?.closest('slice-mega-menu'), { x: box.x + 300, y: box.y + 60 })).toBe(true);
   });


   test('reordering keyed groups keeps the focused link and panel open', async ({ mount }) => {
      const c = await mount('MegaMenu', { items, open: true });
      await c.component.getByRole('link', { name: 'Furniture' }).focus();
      await c.component.evaluate((el) => { el.items = [...el.items].reverse(); });
      await expect(c.component.getByRole('link', { name: 'Furniture' })).toBeFocused();
      await expect(c.locator(panel)).toBeVisible();
      await expect(c.locator('.slice-mega-menu__heading').first()).toHaveText('Home & kitchen');
   });

   test('customColor overrides and resets the instance tokens', async ({ mount }) => {
      const c = await mount('MegaMenu', { customColor: { background: '#102030', text: '#fefefe', accent: '#ff5500' } });
      expect(await c.component.evaluate((el) => el.style.getPropertyValue('--slice-mega-menu-accent'))).toBe('#ff5500');
      await c.component.evaluate((el) => { el.customColor = null; });
      expect(await c.component.evaluate((el) => el.style.getPropertyValue('--slice-mega-menu-accent'))).toBe('');
   });

   test('composes as a Navbar action on desktop and in its mobile drawer', async ({ mount, page }) => {
      const c = await mount('Navbar', { variant: 'surface', brand: { text: 'Northwind' } });
      await c.component.evaluate(async (el) => {
         const menu = await slice.build('MegaMenu', {
            label: 'Solutions', width: '700px',
            items: [{ text: 'Build', items: [{ text: 'Applications', href: 'https://slicejs.com' }] }],
         });
         el.actions = [menu];
      });
      const button = c.component.getByRole('button', { name: 'Solutions', exact: true });
      await button.click();
      await expect(c.component.getByRole('link', { name: 'Applications' })).toBeVisible();
      await button.press('Escape');
      await page.setViewportSize({ width: 390, height: 800 });
      // Resizing queues the matchMedia callback; wait for the actual mobile
      // affordance instead of calling openMenu before Navbar knows it is mobile.
      await c.component.getByRole('button', { name: 'Open menu', exact: true }).click();
      await button.click();
      await expect(c.component.getByRole('link', { name: 'Applications' })).toBeVisible();
      await c.component.getByRole('link', { name: 'Applications' }).press('Escape');
      await expect(button).toBeFocused();
      // Escape closes the inner disclosure first; the mobile Navbar stays open.
      expect(await c.component.evaluate((el) => el.isMenuOpen)).toBe(true);
      await c.component.evaluate((el) => slice.controller.destroyComponent(el));
      await expect(page.locator('slice-mega-menu')).toHaveCount(0);
      expect(c.pageErrors()).toEqual([]);
   });

   test('temporary detach and reattach keeps the instance usable', async ({ mount }) => {
      const c = await mount('MegaMenu', { items, open: true });
      await c.component.evaluate((el) => {
         const parent = el.parentElement;
         el.remove(); parent.appendChild(el);
      });
      await expect(c.locator(panel)).toBeVisible();
      await expect(c.locator(trigger)).toHaveAttribute('aria-expanded', 'true');
      await c.locator(trigger).click();
      await expect(c.locator(panel)).toBeHidden();
      await c.locator(trigger).click();
      await expect(c.locator(panel)).toBeVisible();
      expect(c.pageErrors()).toEqual([]);
   });

   test('destroy removes icon children, global listeners and top-layer panel; no late update leaks', async ({ mount, page }) => {
      const c = await mount('MegaMenu', { items, open: true });
      const result = await c.component.evaluate(async (el) => {
         const id = el.sliceId;
         const icons = [...el.querySelectorAll('slice-icon')].map((node) => node.sliceId);
         el.items = [{ text: 'New', icon: { name: 'rocket' }, items: [] }];
         slice.controller.destroyComponent(el);
         await new Promise((resolve) => setTimeout(resolve, 100));
         document.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
         window.dispatchEvent(new Event('resize'));
         return { parent: !!slice.getComponent(id), children: icons.some((key) => !!slice.getComponent(key)), panels: document.querySelectorAll('.slice-mega-menu__panel:popover-open').length };
      });
      expect(result).toEqual({ parent: false, children: false, panels: 0 });
      expect(c.pageErrors()).toEqual([]);
      expect(await page.locator('slice-mega-menu').count()).toBe(0);
   });
});
