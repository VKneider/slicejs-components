import { test, expect } from '../../../../playwright/harness/sliceFixtures.js';
const items = [{ label: 'Devices', items: [{ label: 'Computers', items: [{ label: 'Laptops', path: '/laptops' }] }, { label: 'Phones', path: '/phones' }] }];
const level = (c, n) => c.locator(`.slice_dropbox[data-level="${n}"]`);

test('drilldown uses the parent position on desktop, hides ancestors and restores focus on Back', async ({ mount, page }) => {
   await page.emulateMedia({ reducedMotion: 'reduce' });
   const c = await mount('DropDown', { label: 'Browse', items, submenuMode: 'drilldown', placement: 'bottom-start' });
   await c.locator('.slice_dropdown').click();
   const root = await level(c, 0).boundingBox();
   await c.component.getByRole('menuitem', { name: 'Devices', exact: true }).click();
   await expect(level(c, 0)).toHaveAttribute('aria-hidden', 'true');
   await expect(level(c, 0)).toHaveAttribute('inert', '');
   await expect(level(c, 0)).toBeHidden();
   const sub = await level(c, 1).boundingBox();
   expect(Math.abs(sub.x - root.x)).toBeLessThan(2);
   expect(Math.abs(sub.y - root.y)).toBeLessThan(2);
   await level(c, 1).getByRole('menuitem', { name: 'Computers', exact: true }).click();
   await expect(level(c, 1)).toBeHidden();
   await level(c, 2).getByRole('menuitem', { name: 'Laptops', exact: true }).focus();
   await level(c, 2).getByRole('menuitem', { name: 'Laptops', exact: true }).press('ArrowLeft');
   await expect(level(c, 1)).toBeVisible();
   await expect(level(c, 1).getByRole('menuitem', { name: 'Computers', exact: true })).toBeFocused();
   await level(c, 1).locator('.slice_dropdown_back').click();
   await expect(level(c, 0)).toBeVisible();
   await expect(c.component.getByRole('menuitem', { name: 'Devices', exact: true })).toBeFocused();
   expect(c.pageErrors()).toEqual([]);
});

test('reactive mode changes preserve the root; invalid modes restore the automatic cascade', async ({ mount }) => {
   const c = await mount('DropDown', { label: 'Browse', items, submenuMode: 'drilldown', placement: 'bottom-start' });
   await c.locator('.slice_dropdown').click();
   await c.component.getByRole('menuitem', { name: 'Devices', exact: true }).click();
   await c.component.evaluate((el) => { el.submenuMode = 'invalid'; });
   await expect(level(c, 1)).toHaveCount(0);
   await expect(level(c, 0)).toBeVisible();
   expect(await c.component.evaluate((el) => el.submenuMode)).toBe('auto');
   await c.component.getByRole('menuitem', { name: 'Devices', exact: true }).click();
   await expect(level(c, 0)).toBeVisible();
   await expect(level(c, 1)).not.toHaveClass(/stacked/);
   await c.component.evaluate((el) => { el.disabled = true; });
   await expect(level(c, 0)).toBeHidden();
   await expect(level(c, 0)).not.toHaveAttribute('inert');
});

test('drilldown does not advance merely on hover; click still opens the next page', async ({ mount }) => {
   const c = await mount('DropDown', { label: 'Browse', items, submenuMode: 'drilldown', placement: 'bottom-start' });
   await c.locator('.slice_dropdown').click();
   await c.component.getByRole('menuitem', { name: 'Devices', exact: true }).hover();
   await c.component.evaluate(() => new Promise((resolve) => setTimeout(resolve, 160)));
   await expect(level(c, 1)).toHaveCount(0);
   await c.component.getByRole('menuitem', { name: 'Devices', exact: true }).click();
   await expect(level(c, 1)).toBeVisible();
});

test('async children replace the page with loading and stale answers do not reopen a closed menu', async ({ mount }) => {
   const c = await mount('DropDown', { label: 'Browse', submenuMode: 'drilldown' });
   await c.component.evaluate((el) => {
      el.items = [{ label: 'Recent', items: () => new Promise((resolve) => { window.resolveRecent = resolve; }) }];
   });
   await c.locator('.slice_dropdown').click();
   await c.component.getByRole('menuitem', { name: 'Recent', exact: true }).click();
   await expect(c.locator('.slice_dropdown_loading')).toBeVisible();
   await expect(level(c, 0)).toBeHidden();
   await c.component.evaluate((el) => { el.close(); window.resolveRecent([{ label: 'Late' }]); });
   await expect(level(c, 1)).toHaveCount(0);
   await expect(level(c, 0)).toBeHidden();
   expect(c.pageErrors()).toEqual([]);
});
