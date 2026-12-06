import { test, expect } from '../../../../playwright/harness/sliceFixtures.js';

const image = '/images/mega-menu/technology.svg';
const items = [
   { id: 'build', title: 'Build a component', text: 'Use one native element.', image, imageAlt: 'Laptop', caption: 'A real preview' },
   { id: 'compose', title: 'Compose a page', text: 'Combine existing components.', image, imageAlt: 'Composition' },
   { id: 'ship', title: 'Ship the result', text: 'Keep the native browser.', image, imageAlt: 'Production' },
];
const chapters = '.slice-scroll-story__chapter';
const panels = '.slice-scroll-story__panel';

test.beforeEach(async ({ page }) => {
   await page.route('**/sliceConfig.json', async route => {
      const response = await route.fetch(); const config = await response.json();
      config.translator = { enabled: true, defaultLocale: 'en', fallbackLocale: 'en', locales: ['en', 'es'], path: '/locales' };
      await route.fulfill({ response, json: config });
   });
   await page.route('**/locales/*.json', route => route.fulfill({ json: {} }));
});

test('native chapters, image alternative, initial index and empty state', async ({ mount }) => {
   const c = await mount('ScrollStory', { items, activeIndex: 1, trackScroll: false, ariaLabel: 'How Slice works' });
   await expect(c.component).toHaveAttribute('data-layout', 'split');
   await expect(c.component).toHaveAccessibleName('How Slice works');
   await expect(c.component.getByRole('heading', { level: 3 })).toHaveCount(3);
   await expect(c.locator('.slice-scroll-story__copy').first()).toHaveAttribute('data-step', '01 / 03');
   await expect(c.locator('.slice-scroll-story__copy').last()).toHaveAttribute('data-step', '03 / 03');
   await expect(c.locator(panels).nth(1)).toBeVisible();
   await expect(c.locator(panels).nth(0)).toBeHidden();
   await expect(c.locator(chapters).nth(1)).toHaveAttribute('aria-current', 'step');
   await expect(c.component.getByRole('img', { name: 'Composition' })).toBeVisible();
   await c.component.evaluate(el => { el.items = []; });
   await expect(c.component.getByText('No chapters yet', { exact: true })).toBeVisible();
   await expect(c.locator(chapters)).toHaveCount(0);
   expect(c.pageErrors()).toEqual([]);
});

test('document scrolling selects a chapter without moving focus; preview stays sticky', async ({ mount, page }) => {
   await page.setViewportSize({ width: 1280, height: 800 });
   const c = await mount('ScrollStory', { items, stickyOffset: 32, stepHeight: '650px' }, { spies: ['onChange'] });
   await expect(c.component).toHaveAttribute('data-layout', 'split');
   await c.locator(chapters).first().focus();
   await page.evaluate(() => window.scrollTo(0, 650));
   await expect(c.locator(chapters).nth(1)).toHaveAttribute('aria-current', 'step');
   await expect(c.locator(chapters).first()).toBeFocused();
   const top = await c.locator('.slice-scroll-story__sticky').evaluate(el => el.getBoundingClientRect().top);
   expect(top).toBeGreaterThanOrEqual(31); expect(top).toBeLessThanOrEqual(33);
   expect((await c.eventArgs('onChange')).some(([index, meta]) => index === 1 && meta.source === 'scroll')).toBe(true);
   await page.evaluate(() => window.scrollTo(0, 0));
   await expect(c.locator(chapters).first()).toHaveAttribute('aria-current', 'step');
   expect(c.pageErrors()).toEqual([]);
});

test('navigation, keyboard, props and callback contract', async ({ mount, page }) => {
   await page.emulateMedia({ reducedMotion: 'reduce' });
   const c = await mount('ScrollStory', { items, trackScroll: false }, { spies: ['onChange'] });
   await expect(c.component).toHaveAttribute('data-layout', 'split');
   await c.locator(chapters).nth(1).click();
   await expect(c.locator(chapters).nth(1)).toBeFocused();
   expect((await c.eventArgs('onChange'))[0]).toMatchObject([1, { source: 'navigation', previousIndex: 0 }]);
   await c.locator(chapters).nth(1).press('End');
   await expect(c.locator(chapters).nth(2)).toBeFocused();
   await expect(c.locator(panels).nth(2)).toBeVisible();
   await c.locator(chapters).nth(2).press('Home');
   await expect(c.locator(chapters).first()).toBeFocused();
   const count = await c.events('onChange');
   await c.component.evaluate(el => { el.activeIndex = 99; el.mediaPosition = 'start'; el.animation = 'bad'; el.headingLevel = 2; });
   await expect(c.locator(panels).last()).toBeVisible();
   await expect(c.component.getByRole('heading', { level: 2 })).toHaveCount(3);
   expect(await c.events('onChange')).toBe(count);
   expect(await c.component.evaluate(el => el.animation)).toBe('fade');
   await expect(c.component).toHaveAttribute('data-media-position', 'start');
});

test('mobile and narrow containers put every preview next to its chapter without cloning nodes', async ({ mount, page }) => {
   const c = await mount('ScrollStory', { items, trackScroll: false });
   await expect(c.component).toHaveAttribute('data-layout', 'split');
   await c.component.evaluate(el => { window.storyImage = el.querySelector('img'); });
   await page.setViewportSize({ width: 390, height: 844 });
   await expect(c.component).toHaveAttribute('data-layout', 'stacked');
   await expect(c.locator('.slice-scroll-story__inline figure')).toHaveCount(3);
   for (let i = 0; i < 3; i++) await expect(c.locator(panels).nth(i)).toBeVisible();
   expect(await c.component.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
   await page.setViewportSize({ width: 1280, height: 800 });
   await expect(c.component).toHaveAttribute('data-layout', 'split');
   expect(await c.component.evaluate(el => el.querySelector('img') === window.storyImage)).toBe(true);
   await c.component.evaluate(el => { el.style.width = '600px'; });
   await expect(c.component).toHaveAttribute('data-layout', 'stacked');
});

test('scroll containers work independently of the document', async ({ mount, page }) => {
   const c = await mount('ScrollStory', { items, stepHeight: '500px', stickyOffset: 20 });
   await c.component.evaluate(el => {
      const shell = document.createElement('div'); shell.style.cssText = 'height:600px;overflow:auto;width:1100px;max-width:100%';
      el.before(shell); shell.append(el); window.storyShell = shell;
   });
   await expect(c.root.locator('slice-scroll-story')).toHaveAttribute('data-layout', 'split');
   await page.evaluate(() => { window.storyShell.scrollTop = 500; });
   await expect(c.locator(chapters).nth(1)).toHaveAttribute('aria-current', 'step');
   expect(await page.evaluate(() => window.scrollY)).toBe(0);
   await page.emulateMedia({ reducedMotion: 'reduce' });
   await c.locator(chapters).last().click();
   await expect.poll(() => page.evaluate(() => window.storyShell.scrollTop)).toBe(900);
});

test('reduced motion, invalid inputs, missing images and text safety', async ({ mount, page }) => {
   await page.emulateMedia({ reducedMotion: 'reduce' });
   const c = await mount('ScrollStory', { items, trackScroll: false, animation: 'slide' });
   await expect(c.component).toHaveAttribute('data-layout', 'split');
   await c.component.evaluate(el => {
      el.selectStep(1, { scroll: false }); el.stickyOffset = -1; el.mediaAspectRatio = '0'; el.stepHeight = 'bad';
      el.items = [{ id: 'x', title: '<img src=x>', text: '<b>Plain text</b>', image: 'javascript:alert(1)' }];
   });
   await expect(c.component.getByRole('heading')).toHaveText('<img src=x>');
   await expect(c.locator('.slice-scroll-story__image')).not.toHaveAttribute('src');
   await expect(c.component.getByText('Preview unavailable', { exact: true })).toBeVisible();
   await expect(c.locator('b, script')).toHaveCount(0);
   expect(await c.component.evaluate(el => el.getAnimations({ subtree: true }).length)).toBe(0);
   expect(await c.component.evaluate(el => [el.stickyOffset, el.mediaAspectRatio, el.stepHeight])).toEqual([80, '4 / 3', '65vh']);
   await c.component.evaluate(el => { el.items = [{ title: 'Broken', image: '/does-not-exist.jpg' }]; });
   await expect(c.component.getByText('Preview unavailable', { exact: true })).toBeVisible();
});

test('owned components survive updates, reordering, resize and temporary detach; replacements are destroyed', async ({ mount, page }) => {
   const c = await mount('ScrollStory', { items, trackScroll: false });
   const id = await c.component.evaluate(async el => {
      const input = await slice.build('Input', { placeholder: 'Try the preview' }); window.storyInput = input;
      el.items = [{ ...el.items[0], content: input }, ...el.items.slice(1)]; return input.sliceId;
   });
   await expect(c.component).toHaveAttribute('data-layout', 'split');
   const input = c.component.getByRole('textbox', { name: 'Try the preview' }); await input.fill('Kept'); await input.focus();
   await c.component.evaluate(el => { el.items = [...el.items].reverse(); });
   await expect(input).toHaveValue('Kept'); await expect(input).toBeFocused();
   expect(await c.component.evaluate(el => el.activeIndex)).toBe(2);
   await page.setViewportSize({ width: 390, height: 844 });
   await expect(c.component).toHaveAttribute('data-layout', 'stacked'); await expect(input).toBeFocused();
   await c.component.evaluate(el => { const parent = el.parentNode; el.remove(); parent.append(el); });
   expect(await page.evaluate(id => slice.getComponent(id) === window.storyInput, id)).toBe(true);
   await c.component.evaluate(el => { el.items = el.items.filter(item => item.id !== 'build'); });
   expect(await page.evaluate(id => !!slice.getComponent(id), id)).toBe(false);
   expect(c.pageErrors()).toEqual([]);
});

test('scroll never hides a focused interactive preview; explicit selection restores usable focus', async ({ mount, page }) => {
   const c = await mount('ScrollStory', { items, stepHeight: '650px' });
   await expect(c.component).toHaveAttribute('data-layout', 'split');
   await c.component.evaluate(el => {
      const input = document.createElement('input'); input.placeholder = 'Preview editor'; el.items = [{ ...el.items[0], content: input }, ...el.items.slice(1)];
   });
   await c.component.getByPlaceholder('Preview editor').focus();
   await page.evaluate(() => window.scrollTo(0, 650));
   await expect(c.locator(panels).first()).toBeVisible();
   await expect(c.component.getByPlaceholder('Preview editor')).toBeFocused();
   await c.component.evaluate(el => { el.selectStep(1, { scroll: false }); });
   await expect(c.locator(chapters).nth(1)).toBeFocused();
   await expect(c.locator(panels).first()).toBeHidden();
});

test('translation, live theme overrides and complete owned subtree teardown', async ({ mount, page }) => {
   const c = await mount('ScrollStory', { items: [], customColor: { accent: '#136b93' } });
   await page.evaluate(() => slice.translator.setLocale('es'));
   await expect(c.component.getByText('Aún no hay capítulos', { exact: true })).toBeVisible();
   await expect(c.component).toHaveAccessibleName('Historia');
   const ids = await c.component.evaluate(async el => {
      const input = await slice.build('Input', { placeholder: 'Nested' });
      const card = await slice.build('Card', { title: 'Real card', content: input });
      el.items = [{ id: 'card', title: 'Preview', content: card }];
      return [input.sliceId, card.sliceId, el.sliceId];
   });
   await expect(c.locator('.slice-scroll-story__navigation')).toHaveAccessibleName('Capítulos');
   await c.component.evaluate(el => { el.customColor = null; });
   expect(await c.component.evaluate(el => el.style.getPropertyValue('--slice-scroll-story-accent'))).toBe('');
   await c.component.evaluate(el => slice.controller.destroyComponent(el));
   expect(await page.evaluate(ids => ids.map(id => !!slice.getComponent(id)), ids)).toEqual([false, false, false]);
   await page.evaluate(() => { window.dispatchEvent(new Event('resize')); document.dispatchEvent(new Event('scroll')); });
   expect(c.pageErrors()).toEqual([]);
});

test('preview transitions are interruptible, absent on first render and canceled by reduced motion', async ({ mount, page }) => {
   await page.emulateMedia({ reducedMotion: 'no-preference' });
   const c = await mount('ScrollStory', { items, trackScroll: false, animation: 'slide' });
   await expect(c.component).toHaveAttribute('data-layout', 'split');
   expect(await c.locator(panels).first().evaluate(el => el.getAnimations().length)).toBe(0);
   const motion = await c.component.evaluate(el => {
      el.selectStep(1, { scroll: false });
      const animation = el.querySelectorAll('figure')[1].getAnimations()[0];
      animation.pause(); animation.currentTime = 100;
      const intermediate = getComputedStyle(el.querySelectorAll('figure')[1]).opacity;
      el.selectStep(2, { scroll: false });
      return { intermediate: Number(intermediate), previousState: animation.playState };
   });
   expect(motion.intermediate).toBeGreaterThan(0); expect(motion.intermediate).toBeLessThan(1);
   expect(motion.previousState).toBe('idle');
   const second = await c.component.evaluate(el => {
      const animation = el.querySelectorAll('figure')[2].getAnimations()[0];
      return { duration: animation.effect.getTiming().duration, easing: animation.effect.getTiming().easing };
   });
   expect(second.duration).toBe(340);
   expect(second.easing).toBe('cubic-bezier(0.2, 0.7, 0.2, 1)');
   await page.emulateMedia({ reducedMotion: 'reduce' });
   await expect.poll(() => c.component.evaluate(el => el.querySelectorAll('figure')[2].getAnimations().length)).toBe(0);
});

test('a focused mobile preview stays visible on desktop even when manual selection points elsewhere', async ({ mount, page }) => {
   await page.setViewportSize({ width: 390, height: 844 });
   const c = await mount('ScrollStory', { items, trackScroll: false });
   await c.component.evaluate(el => {
      const input = document.createElement('input'); input.setAttribute('aria-label', 'Last preview');
      el.items = el.items.map((item, i) => i === 2 ? { ...item, content: input } : item);
   });
   const input = c.component.getByRole('textbox', { name: 'Last preview' });
   await input.fill('Retained'); await input.focus();
   await page.setViewportSize({ width: 1280, height: 800 });
   await expect(c.component).toHaveAttribute('data-layout', 'split');
   await expect(input).toBeVisible(); await expect(input).toBeFocused(); await expect(input).toHaveValue('Retained');
   expect(await c.component.evaluate(el => el.activeIndex)).toBe(2);
});
