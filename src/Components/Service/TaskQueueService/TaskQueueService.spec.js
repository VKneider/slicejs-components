import { test, expect } from '../../../../playwright/harness/sliceFixtures.js';

test.describe('TaskQueueService', () => {
  test('respects priority, concurrency, retries with backoff, and drain()', async ({ mountHtml }) => {
    const h = await mountHtml('<div></div>');
    const { page } = h;

    const result = await page.evaluate(async () => {
      const q = await window.slice.build('TaskQueueService', {
        sliceId: 'queue-test-1',
        concurrency: 1,
        maxRetries: 2,
        retryDelay: 25,
        backoffFactor: 1.5,
        autoStart: false,
      });

      const order = [];
      let flakyAttempts = 0;

      const pLow = q.enqueue(async () => {
        order.push('low');
        return 'ok-low';
      }, { priority: 1 });

      const pHigh = q.enqueue(async () => {
        order.push('high');
        return 'ok-high';
      }, { priority: 10 });

      const pFlaky = q.enqueue(async () => {
        flakyAttempts += 1;
        if (flakyAttempts < 2) throw new Error('temporary error');
        order.push('flaky-recovered');
        return 'ok-flaky';
      }, { priority: 5 });

      q.resume();
      const values = await Promise.all([pLow, pHigh, pFlaky]);
      const stats = await q.drain();
      window.slice.controller.destroyComponent(q);

      return { order, values, flakyAttempts, stats };
    });

    expect(result.order).toEqual(['high', 'low', 'flaky-recovered']);
    expect(result.values).toEqual(['ok-low', 'ok-high', 'ok-flaky']);
    expect(result.flakyAttempts).toBe(2);
    expect(result.stats.completed).toBe(3);
    expect(result.stats.failed).toBe(0);
  });

  test('supports registered handlers and pluggable persistence adapter', async ({ mountHtml }) => {
    const h = await mountHtml('<div></div>');
    const { page } = h;

    const result = await page.evaluate(async () => {
      let persisted = [{ id: 'saved-1', type: 'sync', payload: { item: 42 }, priority: 5 }];
      const processed = [];

      const q = await window.slice.build('TaskQueueService', {
        sliceId: 'queue-test-storage',
        concurrency: 2,
      });

      q.register('sync', async (payload) => {
        processed.push(payload.item);
        return payload.item * 2;
      });

      await q.setStorage({
        load: () => persisted,
        save: (items) => { persisted = items; },
      });

      const direct = await q.enqueue('sync', { item: 7 });
      await q.drain();
      window.slice.controller.destroyComponent(q);

      return { processed, direct, remainingPersisted: persisted.length };
    });

    expect(result.processed).toContain(42);
    expect(result.processed).toContain(7);
    expect(result.direct).toBe(14);
    expect(result.remainingPersisted).toBe(0);
  });

  test('drain() waits for delayed tasks, keeps in-flight tasks persisted, and respects manual pause over online events', async ({ mountHtml }) => {
    const h = await mountHtml('<div></div>');
    const { page } = h;

    const result = await page.evaluate(async () => {
      let persistedSnapshots = [];
      const q = await window.slice.build('TaskQueueService', {
        sliceId: 'queue-test-hardened',
        concurrency: 1,
        maxRetries: 1,
        retryDelay: 30,
        pauseWhenOffline: true,
      });

      await q.setStorage({
        load: () => [],
        save: (items) => { persistedSnapshots.push(items.map((i) => i.id)); },
      });

      let ranDelayed = false;
      let snapshotDuringRun = [];
      q.register('job', async () => {
        snapshotDuringRun = persistedSnapshots[persistedSnapshots.length - 1] || [];
        await new Promise((r) => setTimeout(r, 20));
        ranDelayed = true;
        return 'done';
      });

      const taskPromise = q.enqueue('job', { n: 1 }, { id: 'delayed-job', delay: 40 });
      await q.drain();
      const val = await taskPromise;

      // Manual pause must stay paused even if browser fires online
      q.pause();
      window.dispatchEvent(new Event('offline'));
      window.dispatchEvent(new Event('online'));
      const stillPaused = q.paused;

      // Queued task on destroy must reject cleanly and drain must settle
      const doomed = q.enqueue(async () => 'never').then(() => 'resolved', () => 'rejected');
      const drainOnDestroy = q.drain();
      window.slice.controller.destroyComponent(q);
      const doomedResult = await doomed;
      const finalStats = await drainOnDestroy;

      return { ranDelayed, val, snapshotDuringRun, stillPaused, doomedResult, finalPending: finalStats.pending };
    });

    expect(result.ranDelayed).toBe(true);
    expect(result.val).toBe('done');
    expect(result.snapshotDuringRun).toContain('delayed-job');
    expect(result.stillPaused).toBe(true);
    expect(result.doomedResult).toBe('rejected');
    expect(result.finalPending).toBe(0);
  });

  test('composes with NetworkStatusService reachability events via slice.events when pauseWhenOffline is enabled', async ({ mountHtml }) => {
    const h = await mountHtml('<div></div>');
    const { page } = h;

    const result = await page.evaluate(async () => {
      const q = await window.slice.build('TaskQueueService', {
        sliceId: 'queue-net-compose',
        pauseWhenOffline: true,
      });

      let executed = 0;
      window.slice.events.emit('network:offline', { online: false });
      const pausedOnNetOffline = q.paused;

      const taskPromise = q.enqueue(async () => {
        executed += 1;
        return 'ran-after-probe-recovery';
      });
      await new Promise((r) => setTimeout(r, 30));
      const executedWhileOffline = executed;

      window.slice.events.emit('network:online', { online: true });
      const value = await taskPromise;
      const pausedAfterNetOnline = q.paused;

      window.slice.controller.destroyComponent(q);
      return { pausedOnNetOffline, executedWhileOffline, value, pausedAfterNetOnline };
    });

    expect(result).toEqual({
      pausedOnNetOffline: true,
      executedWhileOffline: 0,
      value: 'ran-after-probe-recovery',
      pausedAfterNetOnline: false,
    });
  });
});
