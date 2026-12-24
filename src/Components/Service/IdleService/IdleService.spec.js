import { test, expect } from '../../../../playwright/harness/sliceFixtures.js';

test.describe('IdleService', () => {
  test('transitions active -> warning -> idle -> active on reset', async ({ mountHtml }) => {
    const h = await mountHtml('<div></div>');
    const { page } = h;

    const result = await page.evaluate(async () => {
      const states = [];
      const events = [];
      const subWarn = window.slice.events.subscribe('idle:warning', () => events.push('warning'));
      const subIdle = window.slice.events.subscribe('idle:idle', () => events.push('idle'));
      const subActive = window.slice.events.subscribe('idle:active', () => events.push('active'));

      const svc = await window.slice.build('IdleService', {
        sliceId: 'idle-test-1',
        timeout: 220,
        warningBefore: 100,
        throttle: 0,
        onWarning: () => states.push('cb:warning'),
        onIdle: () => states.push('cb:idle'),
        onActive: () => states.push('cb:active'),
      });

      const unwatch = svc.watch((s) => states.push(`watch:${s.state}`));

      await new Promise((r) => setTimeout(r, 150));
      const midWarning = svc.warning;
      const midIdle = svc.idle;

      await new Promise((r) => setTimeout(r, 120));
      const afterIdle = svc.idle;

      svc.reset();
      const afterResetIdle = svc.idle;

      unwatch();
      window.slice.events.unsubscribe('idle:warning', subWarn);
      window.slice.events.unsubscribe('idle:idle', subIdle);
      window.slice.events.unsubscribe('idle:active', subActive);
      window.slice.controller.destroyComponent(svc);

      return { midWarning, midIdle, afterIdle, afterResetIdle, states, events };
    });

    expect(result.midWarning).toBe(true);
    expect(result.midIdle).toBe(false);
    expect(result.afterIdle).toBe(true);
    expect(result.afterResetIdle).toBe(false);
    expect(result.events).toEqual(['warning', 'idle', 'active']);
    expect(result.states).toContain('cb:warning');
    expect(result.states).toContain('cb:idle');
    expect(result.states).toContain('cb:active');
    expect(result.states).toContain('watch:idle');
  });

  test('stop() halts timers and prevents idle transition', async ({ mountHtml }) => {
    const h = await mountHtml('<div></div>');
    const { page } = h;

    const result = await page.evaluate(async () => {
      const svc = await window.slice.build('IdleService', {
        sliceId: 'idle-test-stop',
        timeout: 120,
      });
      svc.stop();
      await new Promise((r) => setTimeout(r, 180));
      const status = svc.getStatus();
      window.slice.controller.destroyComponent(svc);
      return status;
    });

    expect(result.running).toBe(false);
    expect(result.idle).toBe(false);
  });
});
