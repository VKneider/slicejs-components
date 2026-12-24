import { test, expect } from '../../../../playwright/harness/sliceFixtures.js';

test.describe('ViewportService', () => {
  test('tracks viewport dimensions, breakpoints, orientation, and emits change events on resize', async ({ mountHtml }) => {
    const h = await mountHtml('<div></div>');
    const { page } = h;

    await page.setViewportSize({ width: 1200, height: 800 });

    const initial = await page.evaluate(async () => {
      window.__vpChanges = [];
      window.__vpBpEvents = [];
      window.__vpSub = window.slice.events.subscribe('viewport:breakpoint', (payload) => {
        window.__vpBpEvents.push(payload);
      });

      window.__vpSvc = await window.slice.build('ViewportService', {
        sliceId: 'viewport-test-1',
        throttle: 0,
        onBreakpointChange: (next, prev) => window.__vpChanges.push(`${prev}->${next}`),
      });

      return {
        snapshot: window.__vpSvc.getSnapshot(),
        isLg: window.__vpSvc.is('lg'),
        upMd: window.__vpSvc.isAtLeast('md'),
        downXl: window.__vpSvc.isBelow('xl'),
        betweenMdXl: window.__vpSvc.between('md', 'xl'),
      };
    });

    expect(initial.snapshot.width).toBe(1200);
    expect(initial.snapshot.height).toBe(800);
    expect(initial.snapshot.breakpoint).toBe('lg');
    expect(initial.snapshot.orientation).toBe('landscape');
    expect(initial.isLg).toBe(true);
    expect(initial.upMd).toBe(true);
    expect(initial.downXl).toBe(true);
    expect(initial.betweenMdXl).toBe(true);

    // Resize to mobile portrait
    await page.setViewportSize({ width: 390, height: 844 });

    const afterResize = await page.evaluate(async () => {
      await new Promise((r) => setTimeout(r, 50));
      const snap = window.__vpSvc.getSnapshot();
      const changes = [...window.__vpChanges];
      const bpEvents = [...window.__vpBpEvents];

      window.slice.events.unsubscribe('viewport:breakpoint', window.__vpSub);
      window.slice.controller.destroyComponent(window.__vpSvc);
      return { snap, changes, bpEvents };
    });

    expect(afterResize.snap.width).toBe(390);
    expect(afterResize.snap.breakpoint).toBe('xs');
    expect(afterResize.snap.orientation).toBe('portrait');
    expect(afterResize.changes).toContain('lg->xs');
    expect(afterResize.bpEvents.length).toBeGreaterThanOrEqual(1);
    expect(afterResize.bpEvents[afterResize.bpEvents.length - 1].breakpoint).toBe('xs');
  });

  test('observeResize and observeIntersection report element changes and clean up on destroy', async ({ mountHtml }) => {
    const h = await mountHtml(`
      <div id="box" style="width: 120px; height: 60px;"></div>
      <div id="target" style="width: 100px; height: 100px; margin-top: 20px;"></div>
    `);
    const { page } = h;

    const result = await page.evaluate(async () => {
      const svc = await window.slice.build('ViewportService', {
        sliceId: 'viewport-test-obs',
        throttle: 0,
      });

      const widths = [];
      const intersections = [];

      const box = document.getElementById('box');
      const target = document.getElementById('target');

      const stopResize = svc.observeResize(box, ({ width }) => widths.push(Math.round(width)));
      const stopInt = svc.observeIntersection(target, ({ isIntersecting }) => {
        intersections.push(isIntersecting);
      }, { once: true });

      const mq = svc.matchMedia('(min-width: 100px)');

      await new Promise((r) => setTimeout(r, 80));
      box.style.width = '240px';
      await new Promise((r) => setTimeout(r, 80));

      stopResize();
      stopInt();
      mq.unwatch();

      // Further resize after stop should not record
      const countAfterStop = widths.length;
      box.style.width = '300px';
      await new Promise((r) => setTimeout(r, 80));

      window.slice.controller.destroyComponent(svc);

      return {
        widths,
        countAfterStop,
        finalCount: widths.length,
        intersections,
        mqMatches: mq.matches,
      };
    });

    expect(result.widths).toContain(240);
    expect(result.finalCount).toBe(result.countAfterStop);
    expect(result.intersections).toContain(true);
    expect(result.mqMatches).toBe(true);
  });

  test('watch(component, fn, opts) supports canonical owner-scoped signature and auto-prunes', async ({ mountHtml }) => {
    const h = await mountHtml('<div></div>');
    const { page } = h;

    const result = await page.evaluate(async () => {
      const svc = await window.slice.build('ViewportService', { sliceId: 'viewport-watch-owner', throttle: 0 });
      const owner = await window.slice.build('Button', { value: 'Owner' });
      document.body.appendChild(owner);

      const calls = [];
      svc.watch(owner, (snap) => calls.push(snap.breakpoint), { immediate: true });
      const afterImmediate = calls.length;

      window.slice.controller.destroyComponent(owner);
      svc.breakpoints = { xs: 0, huge: 9999 };
      const afterOwnerDestroy = calls.length;

      window.slice.controller.destroyComponent(svc);
      return { afterImmediate, afterOwnerDestroy };
    });

    expect(result.afterImmediate).toBe(1);
    expect(result.afterOwnerDestroy).toBe(1);
  });
});
