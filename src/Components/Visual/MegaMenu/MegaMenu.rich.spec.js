import { test, expect } from '../../../../playwright/harness/sliceFixtures.js';

const image = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aU1sAAAAASUVORK5CYII=';
const items = [
   { id: 'tech', text: 'Technology', description: 'Tools for your day', image, imageAlt: 'A laptop', items: [
      { id: 'computers', text: 'Computers', description: 'Choose a format', badge: 'New', items: [
         { id: 'laptops', text: 'Laptops', items: [{ text: 'Ultrabooks', path: '/catalog/ultrabooks' }] },
         { text: 'Desktops', path: '/catalog/desktops' },
      ] },
      { text: 'Phones', path: '/catalog/phones' },
   ] },
   { id: 'home', text: 'Home', items: [{ text: 'Furniture', path: '/catalog/furniture' }] },
];
const panel = '.slice-mega-menu__panel';
const trigger = '.slice-mega-menu__trigger';

test('group images, descriptions and badges are safe, reactive and fall back on image errors', async ({ mount }) => {
   const c = await mount('MegaMenu', { items, open: true });
   const img = c.locator('.slice-mega-menu__image').first();
   await expect(img).toHaveAttribute('alt', 'A laptop');
   await expect(img).toBeVisible();
   await expect(c.locator('.slice-mega-menu__group-description').first()).toHaveText('Tools for your day');
   await expect(c.locator('.slice-mega-menu__badge')).toHaveText('New');
   await img.dispatchEvent('error');
   await expect(img).toBeHidden();
   await expect(c.component.getByRole('heading', { name: 'Technology' })).toBeVisible();
   await c.component.evaluate((el) => {
      el.items = [{ ...el.items[0], image: 'javascript:alert(1)', description: '<img src=x>', items: [{ text: 'Safe', badge: '<b>New</b>', path: '/safe' }] }];
   });
   await expect(img).not.toHaveAttribute('src');
   await expect(c.locator('.slice-mega-menu__group-description').first()).toHaveText('<img src=x>');
   await expect(c.locator('.slice-mega-menu__badge')).toHaveText('<b>New</b>');
   await expect(c.locator('b')).toHaveCount(0);
   expect(c.pageErrors()).toEqual([]);
});

test('featured Card is moved intact, survives layout changes and is destroyed when replaced', async ({ mount, page }) => {
   const c = await mount('MegaMenu', { items, layout: 'featured', open: true });
   const ids = await c.component.evaluate(async (el) => {
      const card = await slice.build('Card', { title: 'Featured product', icon: { name: 'rocket' } });
      const id = card.sliceId;
      el.featured = card;
      window.richCard = card;
      return { id };
   });
   await expect(c.locator('.slice-mega-menu__featured')).toBeVisible();
   await expect(c.component.getByText('Featured product', { exact: true })).toBeVisible();
   await c.component.evaluate((el) => { el.layout = 'columns'; });
   await expect(c.locator('.slice-mega-menu__featured')).toBeHidden();
   expect(await page.evaluate((id) => slice.getComponent(id) === window.richCard, ids.id)).toBe(true);
   await c.component.evaluate((el) => { el.layout = 'featured'; });
   expect(await c.component.evaluate((el) => el.featured === window.richCard)).toBe(true);
   await c.component.evaluate((el) => { el.featured = document.createTextNode('New campaign'); });
   expect(await page.evaluate((id) => !!slice.getComponent(id), ids.id)).toBe(false);
   await expect(c.locator('.slice-mega-menu__featured')).toHaveText('New campaign');
   await c.component.evaluate((el) => { el.featured = null; });
   await expect(c.locator('.slice-mega-menu__featured')).toBeHidden();
   await expect(c.locator('.slice-mega-menu__groups')).toBeVisible();
   expect(c.pageErrors()).toEqual([]);
});

test('sidebar selects groups by click and prop, reports user changes and handles removed groups', async ({ mount }) => {
   const c = await mount('MegaMenu', { items, layout: 'sidebar', open: true }, { spies: ['onGroupChange'] });
   const sidebar = c.locator('.slice-mega-menu__sidebar');
   await expect(sidebar.getByRole('button', { name: 'Technology', exact: true })).toHaveAttribute('aria-pressed', 'true');
   await expect(c.component.getByRole('link', { name: 'Furniture' })).toBeHidden();
   await sidebar.getByRole('button', { name: 'Home', exact: true }).click();
   await expect(c.component.getByRole('link', { name: 'Furniture' })).toBeVisible();
   expect((await c.eventArgs('onGroupChange'))[0][0].id).toBe('home');
   await c.component.evaluate((el) => { el.activeGroup = 'tech'; });
   await expect(sidebar.getByRole('button', { name: 'Technology', exact: true })).toHaveAttribute('aria-pressed', 'true');
   expect(await c.events('onGroupChange')).toBe(1);
   await c.component.evaluate((el) => { el.items = el.items.filter((group) => group.id === 'home'); });
   await expect(sidebar.getByRole('button', { name: 'Home', exact: true })).toHaveAttribute('aria-pressed', 'true');
   await c.component.evaluate((el) => { el.layout = 'unknown'; });
   await expect(c.component).toHaveAttribute('data-layout', 'columns');
   await expect(sidebar).toBeHidden();
});

test('column menus keep their panel height through nested navigation', async ({ mount }) => {
   const c = await mount('MegaMenu', { items, open: true, width: '820px' });
   const root = (await c.locator(panel).boundingBox()).height;
   await c.component.getByRole('button', { name: /^Computers/ }).click();
   const first = (await c.locator(panel).boundingBox()).height;
   await c.component.getByRole('button', { name: 'Laptops', exact: true }).click();
   const second = (await c.locator(panel).boundingBox()).height;
   expect(Math.abs(first - root)).toBeLessThanOrEqual(1);
   expect(Math.abs(second - root)).toBeLessThanOrEqual(1);
});

test('sidebar categories and nested pages keep a stable panel height', async ({ mount }) => {
   const c = await mount('MegaMenu', { items, layout: 'sidebar', open: true });
   const root = (await c.locator(panel).boundingBox()).height;
   await c.locator('.slice-mega-menu__sidebar').getByRole('button', { name: 'Home', exact: true }).click();
   const selected = (await c.locator(panel).boundingBox()).height;
   await c.locator('.slice-mega-menu__sidebar').getByRole('button', { name: 'Technology', exact: true }).click();
   await c.component.getByRole('button', { name: /^Computers/ }).click();
   const detail = (await c.locator(panel).boundingBox()).height;
   expect(Math.abs(selected - root)).toBeLessThanOrEqual(1);
   expect(Math.abs(detail - root)).toBeLessThanOrEqual(1);
});

test('inline mode renders the panel without a trigger and remains visible', async ({ mount }) => {
   const c = await mount('MegaMenu', { items, layout: 'sidebar', mode: 'inline' }, { spies: ['onOpen', 'onClose'] });
   await expect(c.locator(trigger)).toBeHidden();
   await expect(c.locator(panel)).toBeVisible();
   await expect(c.locator('.slice-mega-menu__close')).toBeHidden();
   expect(await c.component.evaluate((el) => el.open)).toBe(true);
   await c.component.getByRole('button', { name: /^Computers/ }).click();
   await expect(c.locator('.slice-mega-menu__detail')).toBeVisible();
   await c.component.getByRole('button', { name: 'Laptops', exact: true }).press('Escape');
   await expect(c.locator(panel)).toBeVisible();
   await c.component.evaluate((el) => { el.closeMenu(); el.open = false; el.toggleMenu(); });
   await expect(c.locator(panel)).toBeVisible();
   expect(await c.events('onOpen')).toBe(0);
   expect(await c.events('onClose')).toBe(0);
   await c.component.evaluate((el) => { el.mode = 'disclosure'; });
   await expect(c.locator(trigger)).toBeVisible();
   await expect(c.locator(panel)).toBeHidden();
});

test('nested navigation replaces the page, Escape goes back once and restores opener focus', async ({ mount, page }) => {
   await page.setViewportSize({ width: 390, height: 844 });
   const c = await mount('MegaMenu', { items, open: true }, { spies: ['onSelect', 'onClose'] });
   await c.component.getByRole('button', { name: 'Computers' }).click();
   await expect(c.locator('.slice-mega-menu__groups')).toBeHidden();
   await expect(c.component.getByRole('button', { name: 'Laptops', exact: true })).toBeFocused();
   await c.component.getByRole('button', { name: 'Laptops', exact: true }).click();
   await expect(c.component.getByRole('link', { name: 'Ultrabooks' })).toBeFocused();
   await expect(c.locator('.slice-mega-menu__trail')).toHaveText('Computers / Laptops');
   await c.component.getByRole('link', { name: 'Ultrabooks' }).press('Escape');
   await expect(c.component.getByRole('button', { name: 'Laptops', exact: true })).toBeFocused();
   await expect(c.locator(panel)).toBeVisible();
   await c.component.getByRole('button', { name: 'Back', exact: true }).click();
   await expect(c.component.getByRole('button', { name: 'Computers' })).toBeFocused();
   expect(await c.events('onSelect')).toBe(0);
   expect(await c.events('onClose')).toBe(0);
   await c.component.getByRole('button', { name: 'Computers' }).press('Escape');
   await expect(c.locator(panel)).toBeHidden();
   await expect(c.locator(trigger)).toBeFocused();
});

test('refresh keeps a valid nested path and returns to the root if that path disappears', async ({ mount }) => {
   const c = await mount('MegaMenu', { items, open: true });
   await c.component.getByRole('button', { name: 'Computers' }).click();
   await c.component.evaluate((el) => {
      const group = el.items[0];
      el.items = [{ ...group, items: [{ ...group.items[0], text: 'Computing', items: [{ text: 'Workstations', path: '/workstations' }] }] }];
   });
   await expect(c.locator('.slice-mega-menu__trail')).toHaveText('Computing');
   await expect(c.component.getByRole('link', { name: 'Workstations' })).toBeVisible();
   await c.component.evaluate((el) => { el.items = []; });
   await expect(c.locator('.slice-mega-menu__detail')).toBeHidden();
   await expect(c.locator('.slice-mega-menu__back')).toBeHidden();
   await expect(c.locator(panel)).toBeVisible();
});

test('empty nested pages have an explicit state, and actions take precedence over children', async ({ mount }) => {
   const c = await mount('MegaMenu', { items: [{ text: 'Groups', items: [{ text: 'Empty category', items: [] }] }], open: true });
   await c.component.getByRole('button', { name: 'Empty category' }).click();
   await expect(c.locator('.slice-mega-menu__empty')).toHaveText('No destinations');
   await expect(c.locator('.slice-mega-menu__empty')).toBeVisible();
   await c.component.evaluate((el) => {
      el.goBack(); window.richActions = 0;
      el.items = [{ text: 'Groups', items: [{ text: 'Run', items: [], onClick: () => window.richActions++ }] }];
   });
   await c.component.getByRole('button', { name: 'Run', exact: true }).click();
   expect(await c.component.evaluate(() => window.richActions)).toBe(1);
   await expect(c.locator(panel)).toBeHidden();
});

test('featured and sidebar layouts fit narrow viewports', async ({ mount, page }) => {
   await page.setViewportSize({ width: 375, height: 700 });
   const c = await mount('MegaMenu', { items, layout: 'featured', open: true });
   await c.component.evaluate((el) => { el.featured = document.createTextNode('Campaign'); });
   const columns = await c.locator('.slice-mega-menu__body').evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' ').length);
   expect(columns).toBe(1);
   const box = await c.locator(panel).boundingBox();
   expect(box.x + box.width).toBeLessThanOrEqual(375);
   await c.component.evaluate((el) => { el.layout = 'sidebar'; });
   await expect(c.locator('.slice-mega-menu__sidebar')).toBeVisible();
   expect(await c.locator('.slice-mega-menu__sidebar').evaluate((el) => getComputedStyle(el).flexDirection)).toBe('row');
   const rootBox = await c.locator(panel).boundingBox();
   expect(rootBox.height).toBeLessThanOrEqual(450);
   expect(rootBox.width).toBeLessThanOrEqual(351);
   expect(await c.locator(panel).evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
   await c.component.getByRole('button', { name: /^Computers/ }).click();
   const detailBox = await c.locator(panel).boundingBox();
   expect(Math.abs(detailBox.height - rootBox.height)).toBeLessThanOrEqual(1);
   expect(await c.locator('.slice-mega-menu__detail').evaluate((el) => el.scrollHeight >= el.clientHeight)).toBe(true);
});

test('destroying a featured menu destroys its adopted Card and nested controls', async ({ mount, page }) => {
   const c = await mount('MegaMenu', { layout: 'featured', open: true });
   const id = await c.component.evaluate(async (el) => {
      const input = await slice.build('Input', { label: 'Campaign search' });
      el.featured = await slice.build('Card', { title: 'Featured', content: input });
      window.richOwned = [input.sliceId, el.featured.sliceId];
      return el.sliceId;
   });
   await page.evaluate((id) => slice.controller.destroyComponent(id), id);
   expect(await page.evaluate(() => window.richOwned.some((id) => !!slice.getComponent(id)))).toBe(false);
   expect(c.pageErrors()).toEqual([]);
});

test('featured composites are owned as a unit; a descendant cannot replace its owning Card', async ({ mount, page }) => {
   const c = await mount('MegaMenu', { layout: 'featured', open: true });
   const ids = await c.component.evaluate(async (el) => {
      const input = await slice.build('Input', { label: 'Find a product' });
      const card = await slice.build('Card', { content: input });
      el.featured = card;
      window.survivingInput = input;
      return { card: card.sliceId, input: input.sliceId };
   });
   await c.component.getByRole('textbox').fill('typed query');
   await c.component.evaluate((el) => { el.featured = window.survivingInput; });
   await expect(c.component.getByRole('textbox')).toBeFocused();
   await expect(c.component.getByRole('textbox')).toHaveValue('typed query');
   expect(await page.evaluate((ids) => ({ card: !!slice.getComponent(ids.card), input: slice.getComponent(ids.input) === window.survivingInput }), ids)).toEqual({ card: true, input: true });
   await expect(c.locator(panel)).toBeVisible();
});
