import { test, expect } from '../../../../playwright/harness/sliceFixtures.js';

const control = '.slice-animated-background__control';
const effects = '.slice-animated-background__effects';

test.beforeEach(async ({ page }) => {
   await page.emulateMedia({ reducedMotion: 'no-preference' });
   await page.route('**/sliceConfig.json', async route => {
      const response = await route.fetch(); const config = await response.json();
      config.translator = { enabled: true, defaultLocale: 'en', fallbackLocale: 'en', locales: ['en', 'es'], path: '/locales' };
      await route.fulfill({ response, json: config });
   });
   await page.route('**/locales/*.json', route => route.fulfill({ json: {} }));
});

test('content is immediately readable; decorative layers are inert and do not introduce a scroll container', async ({ mount }) => {
   const c = await mount('AnimatedBackground', { content: 'Native content <b>stays text</b>' });
   await expect(c.component.getByText('Native content <b>stays text</b>', { exact: true })).toBeVisible();
   await expect(c.locator('b')).toHaveCount(0);
   await expect(c.locator(effects)).toHaveAttribute('aria-hidden', 'true');
   await expect(c.locator(effects)).toHaveAttribute('inert', '');
   await expect(c.component).toHaveAttribute('data-effect', 'aurora');
   await expect(c.component).toHaveAttribute('data-running', 'true');
   expect(await c.component.evaluate(el => getComputedStyle(el).overflow)).toBe('visible');
   expect(await c.locator(effects).evaluate(el => getComputedStyle(el).overflow)).toBe('clip');
   expect(c.pageErrors()).toEqual([]);
});

test('pause/resume is keyboard accessible, preserves the animation phase and reports explicit changes only', async ({ mount, page }) => {
   const c = await mount('AnimatedBackground', { content: 'A product story' }, { spies: ['onPauseChange'] });
   await expect(c.component).toHaveAttribute('data-running', 'true');
   await c.locator(control).focus(); await c.locator(control).press('Enter');
   await expect(c.locator(control)).toHaveText('Resume animation');
   await expect(c.component).toHaveAttribute('data-running', 'false');
   const time = await c.locator(effects).evaluate(el => el.getAnimations({ subtree: true })[0].currentTime);
   await page.waitForTimeout(120);
   expect(await c.locator(effects).evaluate(el => el.getAnimations({ subtree: true })[0].currentTime)).toBe(time);
   await c.locator(control).press('Space');
   await expect(c.component).toHaveAttribute('data-running', 'true');
   await expect.poll(() => c.locator(effects).evaluate(el => el.getAnimations({ subtree: true })[0].currentTime)).toBeGreaterThan(time);
   expect(await c.eventArgs('onPauseChange')).toEqual([[true], [false]]);
   await c.component.evaluate(el => { el.paused = true; });
   expect(await c.events('onPauseChange')).toBe(2);
   await c.component.evaluate(el => { el.play(); el.play(); el.pause(); });
   expect(await c.eventArgs('onPauseChange')).toEqual([[true], [false], [false], [true]]);
});

test('offscreen suspension resumes only when visible and does not overwrite the requested pause', async ({ mount, page }) => {
   const c = await mount('AnimatedBackground', { content: 'Visible section' });
   await expect(c.component).toHaveAttribute('data-running', 'true');
   await c.component.evaluate(el => { el.style.marginTop = '1800px'; });
   await expect(c.component).toHaveAttribute('data-running', 'false');
   expect(await c.component.evaluate(el => el.paused)).toBe(false);
   await c.component.evaluate(el => { el.style.marginTop = '0'; });
   await expect(c.component).toHaveAttribute('data-running', 'true');
   await page.evaluate(() => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); });
   await expect(c.component).toHaveAttribute('data-running', 'false');
   await c.component.evaluate(el => el.pause());
   await page.evaluate(() => { delete document.hidden; document.dispatchEvent(new Event('visibilitychange')); });
   await expect(c.component).toHaveAttribute('data-running', 'false');
   await c.component.evaluate(el => el.play());
   await expect(c.component).toHaveAttribute('data-running', 'true');
});

test('reduced motion and forced colors preserve content and cannot be overridden with play()', async ({ mount, page }) => {
   await page.emulateMedia({ reducedMotion: 'reduce' });
   const c = await mount('AnimatedBackground', { content: 'Still readable' });
   await expect(c.component.getByText('Still readable', { exact: true })).toBeVisible();
   await expect(c.locator(control)).toHaveText('Animation paused'); await expect(c.locator(control)).toBeDisabled();
   await c.component.evaluate(el => el.play());
   await expect(c.component).toHaveAttribute('data-running', 'false');
   expect(await c.locator(effects).evaluate(el => el.getAnimations({ subtree: true }).length)).toBe(0);
   await page.emulateMedia({ reducedMotion: 'no-preference', forcedColors: 'active' });
   await expect(c.locator(effects)).toBeHidden();
   await expect(c.component).toHaveAttribute('data-running', 'false');
   await page.emulateMedia({ forcedColors: 'none' });
   await expect(c.component).toHaveAttribute('data-running', 'true');
});

test('effects, palette and bounded values update in place; intensity zero suspends invisible motion', async ({ mount }) => {
   const c = await mount('AnimatedBackground', { content: 'A stable foreground', colors: ['#123456', 'bad-color', 'url(https://example.com)', '#abcdef'], speed: 2 });
   await expect(c.component).toHaveAttribute('data-running', 'true');
   expect(await c.component.evaluate(el => el.colors)).toEqual(['#123456', '#abcdef']);
   expect(await c.locator('.slice-animated-background__shape').first().evaluate(el => getComputedStyle(el).animationDuration)).toBe('12s');
   for (const effect of ['mesh', 'orbs', 'beams', 'grid', 'waves', 'spotlight', 'aurora']) {
      await c.component.evaluate((el, effect) => { el.effect = effect; }, effect);
      await expect(c.component).toHaveAttribute('data-effect', effect);
      expect(await c.locator('.slice-animated-background__shape').first().evaluate(el => getComputedStyle(el).animationName)).toContain(effect);
   }
   await c.component.evaluate(el => { el.effect = 'invalid'; el.speed = 99; el.overlay = -1; el.minHeight = 'bad'; el.colors = []; el.intensity = 0; });
   expect(await c.component.evaluate(el => [el.effect, el.speed, el.overlay, el.minHeight])).toEqual(['aurora', 3, 0, '360px']);
   expect(await c.component.evaluate(el => el.style.getPropertyValue('--slice-animated-background-color-1'))).toBe('');
   await expect(c.component).toHaveAttribute('data-running', 'false'); await expect(c.locator(control)).toBeDisabled();
});

test('live content retains focus and state across effects; wrapping an existing child does not destroy it', async ({ mount, page }) => {
   const c = await mount('AnimatedBackground');
   const inputId = await c.component.evaluate(async el => {
      const input = await slice.build('Input', { label: 'Project' }); el.content = input; window.backgroundInput = input; return input.sliceId;
   });
   const input = c.component.getByRole('textbox', { name: 'Project' }); await input.fill('Slice.js'); await input.focus();
   await c.component.evaluate(el => { el.effect = 'mesh'; el.colors = ['#265288']; el.speed = .8; el.paused = true; });
   await expect(input).toBeFocused(); await expect(input).toHaveValue('Slice.js');
   const cardId = await c.component.evaluate(async el => {
      const card = await slice.build('Card', { title: 'A live preview', content: window.backgroundInput }); el.content = card; window.backgroundCard = card; return card.sliceId;
   });
   expect(await page.evaluate(id => !!slice.getComponent(id), inputId)).toBe(true);
   await expect(input).toHaveValue('Slice.js');
   await c.component.evaluate(el => { el.content = window.backgroundInput; });
   expect(await c.component.evaluate(el => el.content === window.backgroundCard)).toBe(true);
   await c.component.evaluate(el => { el.content = 'New content'; });
   expect(await page.evaluate(ids => ids.map(id => !!slice.getComponent(id)), [inputId, cardId])).toEqual([false, false]);
   expect(c.pageErrors()).toEqual([]);
});

test('temporary detach reconnects without losing content; destruction clears the owned subtree', async ({ mount, page }) => {
   const c = await mount('AnimatedBackground');
   const childId = await c.component.evaluate(async el => {
      const child = await slice.build('Button', { value: 'Owned button' }); el.content = child; window.backgroundParent = el.parentNode; el.remove(); return child.sliceId;
   });
   expect(await page.evaluate(id => !!slice.getComponent(id), childId)).toBe(true);
   await page.evaluate(() => window.backgroundParent.append(window.__sliceMounted));
   await expect(c.component).toHaveAttribute('data-running', 'true');
   await expect(c.component.getByRole('button', { name: 'Owned button', exact: true })).toBeVisible();
   await c.component.evaluate(el => slice.controller.destroyComponent(el));
   expect(await page.evaluate(id => !!slice.getComponent(id), childId)).toBe(false);
   await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
   expect(c.pageErrors()).toEqual([]);
});

test('translations, text overrides, optional external controls and theme resets', async ({ mount, page }) => {
   const c = await mount('AnimatedBackground', { content: 'Slice.js', customColor: { background: '#fff', text: '#123456', accent: '#123456' } });
   await page.evaluate(() => slice.translator.setLocale('es'));
   await expect(c.locator(control)).toHaveText('Pausar animación');
   await c.locator(control).click(); await expect(c.locator(control)).toHaveText('Reanudar animación');
   await c.component.evaluate(el => { el.texts = { play: '<b>Continue</b>' }; el.customColor = null; el.controls = false; });
   await expect(c.locator(control)).toHaveText('<b>Continue</b>'); await expect(c.locator(control)).toBeHidden();
   await expect(c.locator('b')).toHaveCount(0);
   expect(await c.component.evaluate(el => el.style.getPropertyValue('--slice-animated-background-base'))).toBe('');
   await c.component.evaluate(el => { el.controls = true; el.texts = null; });
   await expect(c.locator(control)).toHaveText('Reanudar animación');
});

test('mobile long content wraps and leaves a usable control; RTL follows logical positioning', async ({ mount, page }) => {
   await page.setViewportSize({ width: 390, height: 844 });
   const c = await mount('AnimatedBackground', { content: 'A'.repeat(160), minHeight: '220px' });
   await expect(c.component).toHaveAttribute('data-running', 'true');
   expect(await c.component.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
   const box = await c.locator(control).boundingBox(); expect(box.height).toBeGreaterThanOrEqual(44);
   await c.component.evaluate(el => { el.dir = 'rtl'; });
   const placement = await c.component.evaluate(el => { const root = el.getBoundingClientRect(), button = el.querySelector('button').getBoundingClientRect(); return button.left - root.left; });
   expect(placement).toBeGreaterThanOrEqual(11); expect(placement).toBeLessThanOrEqual(13);
   await c.locator(control).click(); await expect(c.component).toHaveAttribute('data-running', 'false');
});
