import { test, expect } from '../../../../playwright/harness/sliceFixtures.js';
const items = [{ id: 'one', text: 'Navbar' }, { id: 'two', text: 'SideMenu' }, { id: 'three', text: 'Card' }, { id: 'four', text: 'ScrollStory' }];
const control = '.slice-marquee__control';
const source = '.slice-marquee__source';
const track = '.slice-marquee__track';
const copies = '.slice-marquee__copies';

test.beforeEach(async ({ page }) => {
   await page.emulateMedia({ reducedMotion: 'no-preference' });
   await page.route('**/sliceConfig.json', async route => {
      const response = await route.fetch(), config = await response.json();
      config.translator = { enabled: true, defaultLocale: 'en', fallbackLocale: 'en', locales: ['en', 'es'], path: '/locales' };
      await route.fulfill({ response, json: config });
   });
   await page.route('**/locales/*.json', route => route.fulfill({ json: {} }));
});

test('one semantic list and inert native visual copies fill a seamless loop', async ({ mount }) => {
   const c = await mount('Marquee', { items, ariaLabel: 'Slice components', itemWidth: '180px' });
   await expect(c.component).toHaveAttribute('data-running', 'true');
   await expect(c.component).toHaveAccessibleName('Slice components');
   await expect(c.component.getByRole('list')).toHaveCount(1);
   await expect(c.component.getByRole('listitem')).toHaveCount(4);
   await expect(c.locator(copies)).toHaveAttribute('aria-hidden', 'true'); await expect(c.locator(copies)).toHaveAttribute('inert', '');
   const geometry = await c.component.evaluate(el => {
      const track = el.querySelector('.slice-marquee__track'), source = el.querySelector('.slice-marquee__source'), viewport = el.querySelector('.slice-marquee__viewport');
      const distance = source.getBoundingClientRect().width + 24;
      track.getAnimations()[0].pause(); track.getAnimations()[0].currentTime = distance * 999;
      const groups = [...track.querySelectorAll('ul')].map(node => node.getBoundingClientRect());
      return { viewport: viewport.getBoundingClientRect().right, right: Math.max(...groups.map(node => node.right)), gaps: groups.slice(1).map((node, i) => node.left - groups[i].right) };
   });
   expect(geometry.right).toBeGreaterThanOrEqual(geometry.viewport - 1);
   for (const gap of geometry.gaps) expect(gap).toBeCloseTo(24, 0);
   expect(c.pageErrors()).toEqual([]);
});

test('pause/resume preserves phase; speed changes preserve the current position', async ({ mount, page }) => {
   const c = await mount('Marquee', { items, pauseOnHover: false }, { spies: ['onPauseChange'] });
   await expect(c.component).toHaveAttribute('data-running', 'true');
   await c.locator(control).focus(); await c.locator(control).press('Enter');
   await expect(c.locator(control)).toHaveText('Resume movement');
   const before = await c.locator(track).evaluate(el => el.getAnimations()[0].currentTime);
   await page.waitForTimeout(100);
   expect(await c.locator(track).evaluate(el => el.getAnimations()[0].currentTime)).toBe(before);
   await c.component.evaluate(el => { el.speed = 90; });
   expect(await c.locator(track).evaluate(el => el.getAnimations()[0].currentTime)).toBe(before);
   await c.locator(control).press('Space');
   await expect.poll(() => c.locator(track).evaluate(el => el.getAnimations()[0].currentTime)).toBeGreaterThan(before);
   expect(await c.eventArgs('onPauseChange')).toEqual([[true], [false]]);
   await c.component.evaluate(el => { el.paused = true; });
   expect(await c.events('onPauseChange')).toBe(2);
});

test('hover, offscreen and page visibility suspension do not overwrite a requested pause', async ({ mount, page }) => {
   const c = await mount('Marquee', { items });
   await expect(c.component).toHaveAttribute('data-running', 'true');
   await c.locator('.slice-marquee__viewport').hover(); await expect(c.component).toHaveAttribute('data-running', 'false');
   await page.mouse.move(0, 0); await expect(c.component).toHaveAttribute('data-running', 'true');
   await c.component.evaluate(el => { el.style.marginTop = '1800px'; }); await expect(c.component).toHaveAttribute('data-running', 'false');
   await c.component.evaluate(el => { el.style.marginTop = '0'; }); await expect(c.component).toHaveAttribute('data-running', 'true');
   await page.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); });
   await expect(c.component).toHaveAttribute('data-running', 'false');
   await c.component.evaluate(el => el.pause());
   await page.evaluate(() => { delete document.hidden; document.dispatchEvent(new Event('visibilitychange')); });
   await expect(c.component).toHaveAttribute('data-running', 'false');
   expect(await c.component.evaluate(el => el.paused)).toBe(true);
});

test('reduced motion and forced colors present the complete static list without copies', async ({ mount, page }) => {
   await page.setViewportSize({ width: 390, height: 844 }); await page.emulateMedia({ reducedMotion: 'reduce' });
   const c = await mount('Marquee', { items, itemWidth: '200px' });
   await expect(c.component).toHaveAttribute('data-mode', 'static'); await expect(c.locator(control)).toBeDisabled();
   await expect(c.component.getByRole('listitem')).toHaveCount(4); await expect(c.locator(copies).locator(':scope > *')).toHaveCount(0);
   expect(await c.component.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
   await c.component.evaluate(el => el.play()); await expect(c.component).toHaveAttribute('data-running', 'false');
   await page.emulateMedia({ reducedMotion: 'no-preference' }); await expect(c.component).toHaveAttribute('data-mode', 'moving');
   await page.emulateMedia({ forcedColors: 'active' }); await expect(c.component).toHaveAttribute('data-mode', 'static');
});

test('live Cards are never cloned as custom elements or registered twice; nested icons survive teardown', async ({ mount, page }) => {
   const c = await mount('Marquee', { items: [], itemWidth: '260px' });
   const ids = await c.component.evaluate(async el => {
      const card = await slice.build('Card', { title: 'Persistent preview', text: 'A real component', icon: { name: 'rocket' } }); window.marqueeCard = card;
      el.items = [card, { text: 'Native pieces' }]; window.marqueeCount = slice.controller.activeComponents.size;
      return [card.sliceId, card.querySelector('slice-icon').sliceId];
   });
   await expect(c.component).toHaveAttribute('data-mode', 'moving');
   expect(await page.evaluate(() => slice.controller.activeComponents.size)).toBe(await page.evaluate(() => window.marqueeCount));
   await expect(c.locator(copies).locator('slice-card,slice-icon,[slice-id],[id]')).toHaveCount(0);
   await expect(c.locator(copies).locator('svg')).not.toHaveCount(0);
   await c.component.evaluate(el => { el.gap = 40; el.style.width = '750px'; });
   expect(await page.evaluate(() => slice.controller.activeComponents.size)).toBe(await page.evaluate(() => window.marqueeCount));
   expect(await c.component.evaluate(el => el.items[0] === window.marqueeCard)).toBe(true);
   await c.component.evaluate(el => slice.controller.destroyComponent(el));
   expect(await page.evaluate(ids => ids.map(id => !!slice.getComponent(id)), ids)).toEqual([false, false]);
   expect(c.pageErrors()).toEqual([]);
});

test('links and interactive previews stay static, preserve focus and retain native actions', async ({ mount, page }) => {
   const c = await mount('Marquee', { items: [{ id: 'docs', text: 'Documentation', href: '/docs' }], itemWidth: '260px' });
   await expect(c.component).toHaveAttribute('data-mode', 'static');
   await expect(c.component.getByRole('link', { name: 'Documentation' })).toHaveAttribute('href', '/docs');
   const id = await c.component.evaluate(async el => {
      const input = await slice.build('Input', { label: 'Project name' }); window.marqueeInput = input; el.items = [input]; return input.sliceId;
   });
   const input = c.component.getByRole('textbox', { name: 'Project name' }); await input.fill('Slice'); await input.focus();
   await c.component.evaluate(el => { el.gap = 12; el.items = [...el.items]; });
   await expect(input).toBeFocused(); await expect(input).toHaveValue('Slice'); await expect(c.locator(copies).locator(':scope > *')).toHaveCount(0);
   await c.component.evaluate(el => { el.items = []; });
   expect(await page.evaluate(id => !!slice.getComponent(id), id)).toBe(false);
});

test('reverse and RTL motion, resizing and dynamic source updates are reconciled', async ({ mount, page }) => {
   const c = await mount('Marquee', { items, itemWidth: '220px', paused: true });
   await expect(c.component).toHaveAttribute('data-mode', 'moving');
   await c.component.evaluate(el => { el.direction = 'reverse'; el.dir = 'rtl'; });
   await expect.poll(() => c.locator(track).evaluate(el => el.getAnimations()[0].effect.getKeyframes().at(-1).transform)).toMatch(/translateX\([0-9]/);
   expect(await c.locator(track).evaluate(el => el.getAnimations()[0].effect.getTiming().direction)).toBe('reverse');
   await page.setViewportSize({ width: 390, height: 844 });
   expect(await c.component.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
   await c.component.evaluate(el => { el.items = [{ id: 'one', text: 'Updated chapter' }, ...el.items.slice(1)]; });
   await expect(c.locator(source).getByText('Updated chapter', { exact: true })).toBeVisible();
   await expect(c.locator(copies).getByText('Updated chapter', { exact: true }).first()).toBeAttached();
});

test('empty states, bounded props, safe text/images and translation overrides', async ({ mount, page }) => {
   const c = await mount('Marquee', { items: [] });
   await expect(c.component.getByText('No items yet', { exact: true })).toBeVisible();
   await page.evaluate(() => slice.translator.setLocale('es'));
   await expect(c.component.getByText('Aún no hay elementos', { exact: true })).toBeVisible();
   await c.component.evaluate(el => { el.items = [{ text: '<b>Literal</b>', image: 'javascript:alert(1)' }, ...[{ text: 'Other' }]]; el.speed = -1; el.direction = 'bad'; el.gap = 999; el.itemWidth = 'bad'; });
   await expect(c.component).toHaveAttribute('data-mode', 'moving');
   await expect(c.locator(source).getByText('<b>Literal</b>', { exact: true })).toBeVisible();
   await expect(c.locator('b,script')).toHaveCount(0); await expect(c.locator(source).locator('img').first()).not.toHaveAttribute('src');
   expect(await c.component.evaluate(el => [el.speed, el.direction, el.gap, el.itemWidth])).toEqual([1, 'normal', 200, '']);
   await c.component.evaluate(el => { el.pause(); el.texts = { play: 'Continuar' }; el.controls = false; });
   await expect(c.locator(control)).toHaveText('Continuar'); await expect(c.locator(control)).toBeHidden();
});

test('temporary detach resumes observation and complex SVG/media stays original-only', async ({ mount, page }) => {
   const c = await mount('Marquee', { items }); await expect(c.component).toHaveAttribute('data-running', 'true');
   await c.component.evaluate(el => { const parent = el.parentNode; el.remove(); parent.append(el); });
   await expect(c.component).toHaveAttribute('data-running', 'true');
   await c.component.evaluate(el => { const media = document.createElement('video'); media.controls = true; el.items = [media]; });
   await expect(c.component).toHaveAttribute('data-mode', 'static'); await expect(c.locator('video')).toHaveCount(1);
   await c.component.evaluate(el => slice.controller.destroyComponent(el));
   await page.evaluate(() => { document.dispatchEvent(new Event('visibilitychange')); window.dispatchEvent(new Event('resize')); });
   expect(c.pageErrors()).toEqual([]);
});

test('broken-image fallback survives refresh and image links retain their source when the tag changes', async ({ mount }) => {
   const c = await mount('Marquee', { items: [{ id: 'image', image: '/missing-image.png', imageAlt: 'Preview' }] });
   await expect(c.locator(source).getByText('Preview', { exact: true })).toBeVisible();
   await c.component.evaluate(el => { el.items = [...el.items]; });
   await expect(c.locator(source).locator('img')).toBeHidden();
   await c.component.evaluate(el => { el.items = [{ id: 'image', image: '/images/mega-menu/home.svg', imageAlt: 'Home' }]; });
   await expect(c.locator(source).getByRole('img', { name: 'Home' })).toBeVisible();
   await c.component.evaluate(el => { el.items = [{ ...el.items[0], href: '/docs' }]; });
   await expect(c.component).toHaveAttribute('data-mode', 'static');
   await expect(c.component.getByRole('img', { name: 'Home' })).toHaveAttribute('src', '/images/mega-menu/home.svg');
});

test('large source lists use a bounded static presentation', async ({ mount }) => {
   const c = await mount('Marquee', { items: Array.from({ length: 220 }, (_, i) => `Entry ${i}`) });
   await expect(c.component).toHaveAttribute('data-mode', 'static');
   await expect(c.component.getByRole('listitem')).toHaveCount(220);
   await expect(c.locator(copies).locator(':scope > *')).toHaveCount(0);
   expect(c.pageErrors()).toEqual([]);
});

test('reversing direction preserves the visible position instead of jumping to the opposite phase', async ({ mount }) => {
   const c = await mount('Marquee', { items, paused: true, itemWidth: '180px' });
   await expect(c.component).toHaveAttribute('data-mode', 'moving');
   const before = await c.locator(track).evaluate(el => {
      const animation = el.getAnimations()[0]; animation.currentTime = animation.effect.getTiming().duration * .2;
      return new DOMMatrix(getComputedStyle(el).transform).m41;
   });
   await c.component.evaluate(el => { el.direction = 'reverse'; });
   await expect.poll(() => c.locator(track).evaluate(el => el.getAnimations()[0].effect.getTiming().direction)).toBe('reverse');
   const after = await c.locator(track).evaluate(el => new DOMMatrix(getComputedStyle(el).transform).m41);
   expect(after).toBeCloseTo(before, 0);
});

test('third-party closed-shadow elements stay original-only and are not constructed twice', async ({ mount, page }) => {
   const c = await mount('Marquee', { items: [] });
   await c.component.evaluate(el => {
      window.foreignMarqueeCount = 0;
      customElements.define('opaque-marquee-item', class extends HTMLElement {
         constructor() { super(); window.foreignMarqueeCount++; const button = document.createElement('button'); button.textContent = 'Private action'; this.attachShadow({ mode: 'closed' }).append(button); }
      });
      el.items = [document.createElement('opaque-marquee-item')];
   });
   await expect(c.component).toHaveAttribute('data-mode', 'static');
   expect(await page.evaluate(() => window.foreignMarqueeCount)).toBe(1);
   await expect(c.locator(copies).locator(':scope > *')).toHaveCount(0);
});

test('static mobile image links and long labels stay inside a constrained item width', async ({ mount, page }) => {
   await page.setViewportSize({ width: 390, height: 844 });
   const c = await mount('Marquee', { itemWidth: '260px', items: [{ text: 'LongLabel'.repeat(20), image: '/images/mega-menu/home.svg', imageAlt: 'Home', href: '/docs' }] });
   await expect(c.component).toHaveAttribute('data-mode', 'static');
   expect(await c.component.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
});
