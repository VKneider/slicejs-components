import { test, expect } from '../../../../playwright/harness/sliceFixtures.js';

test.describe('BroadcastService', () => {
  test('delivers messages across two BroadcastService instances on the same channel without self-echo', async ({ mountHtml }) => {
    const h = await mountHtml('<div></div>');
    const { page } = h;

    const result = await page.evaluate(async () => {
      const a = await window.slice.build('BroadcastService', {
        sliceId: 'bc-a',
        channel: 'slice-test-chan',
      });
      const b = await window.slice.build('BroadcastService', {
        sliceId: 'bc-b',
        channel: 'slice-test-chan',
      });

      const receivedByA = [];
      const receivedByB = [];
      const wildcardB = [];

      a.on('auth:logout', (payload) => receivedByA.push(payload));
      b.on('auth:logout', (payload, meta) => receivedByB.push({ payload, senderId: meta.senderId }));
      b.on('*', (payload, meta) => wildcardB.push(meta.type));

      const posted = a.post('auth:logout', { reason: 'expired' });
      await new Promise((r) => setTimeout(r, 80));

      const transport = a.transport;
      const tabA = a.tabId;
      const tabB = b.tabId;

      window.slice.controller.destroyComponent(a);
      window.slice.controller.destroyComponent(b);

      return { posted, transport, sameTabId: tabA === tabB, receivedByA, receivedByB, wildcardB };
    });

    expect(result.posted).toBe(true);
    expect(result.transport).toBe('broadcast-channel');
    expect(result.sameTabId).toBe(false);
    expect(result.receivedByA).toEqual([]);
    expect(result.receivedByB).toHaveLength(1);
    expect(result.receivedByB[0].payload).toEqual({ reason: 'expired' });
    expect(result.wildcardB).toEqual(['auth:logout']);
  });

  test('syncContext mirrors broadcastContext patches to remote peers', async ({ mountHtml }) => {
    const h = await mountHtml('<div></div>');
    const { page } = h;

    const result = await page.evaluate(async () => {
      if (!window.slice.context.has('bc-theme')) {
        window.slice.context.create('bc-theme', { mode: 'light', density: 'comfortable' });
      }
      const sender = await window.slice.build('BroadcastService', {
        sliceId: 'bc-ctx-sender',
        channel: 'slice-ctx-chan',
      });
      const receiver = await window.slice.build('BroadcastService', {
        sliceId: 'bc-ctx-receiver',
        channel: 'slice-ctx-chan',
        context: 'bc-theme',
        contextKeys: ['mode'],
      });

      // Broadcast patch with both allowed ('mode') and filtered ('density') keys
      sender.broadcastContext('bc-theme', { mode: 'dark', density: 'compact' });
      await new Promise((r) => setTimeout(r, 80));

      const state = window.slice.context.getState('bc-theme');
      window.slice.controller.destroyComponent(sender);
      window.slice.controller.destroyComponent(receiver);
      return state;
    });

    expect(result.mode).toBe('dark');
  });

  test('syncContext broadcasts local slice.context.patch changes bidirectionally without echo loops', async ({ mountHtml }) => {
    const h = await mountHtml('<div></div>');
    const { page } = h;

    const result = await page.evaluate(async () => {
      if (!window.slice.context.has('bc-bidir')) {
        window.slice.context.create('bc-bidir', { theme: 'light', localOnly: 1 });
      }
      const tabA = await window.slice.build('BroadcastService', {
        sliceId: 'bc-bidir-a',
        channel: 'slice-bidir-chan',
        context: 'bc-bidir',
        contextKeys: ['theme'],
      });
      const tabB = await window.slice.build('BroadcastService', {
        sliceId: 'bc-bidir-b',
        channel: 'slice-bidir-chan',
      });

      const received = [];
      tabB.on('__slice_ctx__:bc-bidir', (payload) => received.push(payload));

      window.slice.context.patch('bc-bidir', { theme: 'dark', localOnly: 2 });
      await new Promise((r) => setTimeout(r, 80));

      window.slice.controller.destroyComponent(tabA);
      window.slice.controller.destroyComponent(tabB);
      return received;
    });

    expect(result).toEqual([{ theme: 'dark' }]);
  });
});
