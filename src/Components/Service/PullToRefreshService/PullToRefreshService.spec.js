import { test, expect } from '../../../../playwright/harness/sliceFixtures.js';

test.describe('PullToRefreshService', () => {
  test('triggers onPull and onRefresh when pulled past threshold at scrollTop 0, and cleans up on detach', async ({ mountHtml }) => {
    const h = await mountHtml('<div></div>');
    const { page } = h;

    const result = await page.evaluate(async () => {
      const box = document.createElement('div');
      box.style.cssText = 'width:300px;height:260px;overflow:auto;position:relative;';
      const content = document.createElement('div');
      content.style.height = '600px';
      content.textContent = 'Feed items';
      box.appendChild(content);
      document.body.appendChild(box);

      const svc = await window.slice.build('PullToRefreshService', {
        sliceId: 'ptr-test-1',
        threshold: 50,
        resistance: 0.5,
      });

      const phases = [];
      let refreshes = 0;

      const handle = svc.attach(box, {
        onPull: ({ state }) => {
          if (phases[phases.length - 1] !== state) phases.push(state);
        },
        onRefresh: async () => {
          refreshes += 1;
          await new Promise((r) => setTimeout(r, 40));
        },
      });

      const hasIndicator = Boolean(box.querySelector('.slice-ptr-indicator'));
      const countBefore = svc.activeCount;

      // Simulate pointer pull of 140px raw * 0.5 resistance = 70px >= 50px threshold
      box.dispatchEvent(new PointerEvent('pointerdown', { pointerId: 1, clientX: 100, clientY: 50, button: 0, bubbles: true }));
      window.dispatchEvent(new PointerEvent('pointermove', { pointerId: 1, clientX: 100, clientY: 110, bubbles: true }));
      window.dispatchEvent(new PointerEvent('pointermove', { pointerId: 1, clientX: 100, clientY: 190, bubbles: true }));
      window.dispatchEvent(new PointerEvent('pointerup', { pointerId: 1, clientX: 100, clientY: 190, bubbles: true }));

      await new Promise((r) => setTimeout(r, 90));

      handle.detach();
      const hasIndicatorAfter = Boolean(box.querySelector('.slice-ptr-indicator'));
      const countAfter = svc.activeCount;

      window.slice.controller.destroyComponent(svc);
      box.remove();

      return { hasIndicator, hasIndicatorAfter, countBefore, countAfter, refreshes, phases };
    });

    expect(result.hasIndicator).toBe(true);
    expect(result.hasIndicatorAfter).toBe(false);
    expect(result.countBefore).toBe(1);
    expect(result.countAfter).toBe(0);
    expect(result.refreshes).toBe(1);
    expect(result.phases).toContain('pulling');
    expect(result.phases).toContain('ready');
    expect(result.phases).toContain('refreshing');
    expect(result.phases).toContain('done');
  });

  test('ignores pull when scrolled down and supports headless mode (indicator: false)', async ({ mountHtml }) => {
    const h = await mountHtml('<div></div>');
    const { page } = h;

    const result = await page.evaluate(async () => {
      const box = document.createElement('div');
      box.style.cssText = 'width:300px;height:200px;overflow:auto;';
      const content = document.createElement('div');
      content.style.height = '800px';
      box.appendChild(content);
      document.body.appendChild(box);
      box.scrollTop = 120;

      const svc = await window.slice.build('PullToRefreshService', {
        sliceId: 'ptr-test-headless',
        indicator: false,
      });

      let refreshes = 0;
      svc.attach(box, {
        onRefresh: () => { refreshes += 1; },
      });

      const hasIndicator = Boolean(box.querySelector('.slice-ptr-indicator'));

      box.dispatchEvent(new PointerEvent('pointerdown', { pointerId: 2, clientX: 80, clientY: 40, button: 0, bubbles: true }));
      window.dispatchEvent(new PointerEvent('pointermove', { pointerId: 2, clientX: 80, clientY: 240, bubbles: true }));
      window.dispatchEvent(new PointerEvent('pointerup', { pointerId: 2, clientX: 80, clientY: 240, bubbles: true }));

      await new Promise((r) => setTimeout(r, 40));

      window.slice.controller.destroyComponent(svc);
      box.remove();
      return { hasIndicator, refreshes };
    });

    expect(result.hasIndicator).toBe(false);
    expect(result.refreshes).toBe(0);
  });

  test('sets overscrollBehaviorY contain while attached and restores it on detach', async ({ mountHtml }) => {
    const h = await mountHtml('<div></div>');
    const { page } = h;

    const result = await page.evaluate(async () => {
      const box = document.createElement('div');
      box.style.cssText = 'width:300px;height:200px;overflow:auto;';
      document.body.appendChild(box);

      const svc = await window.slice.build('PullToRefreshService', { sliceId: 'ptr-overscroll' });
      const handle = svc.attach(box, { onRefresh: () => {} });
      const whileAttached = box.style.overscrollBehaviorY;

      handle.detach();
      const afterDetach = box.style.overscrollBehaviorY;

      window.slice.controller.destroyComponent(svc);
      box.remove();
      return { whileAttached, afterDetach };
    });

    expect(result.whileAttached).toBe('contain');
    expect(result.afterDetach).toBe('');
  });
});
