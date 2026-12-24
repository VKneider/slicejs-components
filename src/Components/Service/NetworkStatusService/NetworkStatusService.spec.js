import { test, expect } from '../../../../playwright/harness/sliceFixtures.js';

test.describe('NetworkStatusService — connectivity & watchers', () => {
   test('smoke: builds without errors and returns initial snapshot', async ({ mountHtml }) => {
      const h = await mountHtml(`<div></div>`, { services: ['NetworkStatusService'] });
      const status = await h.page.evaluate(() => {
         const net = window.__sliceServices.NetworkStatusService;
         return {
            exists: Boolean(net),
            expectedOnline: navigator.onLine,
            snapshot: net.getStatus(),
            onlineGetter: net.online,
            offlineGetter: net.offline,
            pendingCount: net.pendingCount,
         };
      });

      expect(status.exists).toBe(true);
      expect(status.onlineGetter).toBe(status.expectedOnline);
      expect(status.offlineGetter).toBe(!status.expectedOnline);
      expect(status.snapshot.online).toBe(status.expectedOnline);
      expect(['online', 'slow', 'offline']).toContain(status.snapshot.status);
      expect(status.pendingCount).toBe(0);
      expect(h.pageErrors()).toEqual([]);
   });

   test('tracks browser offline/online transitions and fires callbacks + slice.events', async ({ mountHtml }) => {
      const h = await mountHtml(`<div></div>`);

      const out = await h.page.evaluate(async () => {
         const log = [];
         const events = [];

         const subOff = window.slice.events.subscribe('network:offline', (s) => events.push(['offline', s.online]));
         const subOn = window.slice.events.subscribe('network:online', (s) => events.push(['online', s.online]));
         const subChange = window.slice.events.subscribe('network:change', (s) => events.push(['change', s.online]));

         const net = await slice.build('NetworkStatusService', {
            sliceId: 'net-transitions',
            onStatusChange: (cur, prev) => log.push(`change:${prev.online}->${cur.online}`),
            onOffline: () => log.push('offline'),
            onOnline: () => log.push('online'),
         });

         // Normalize starting state to online regardless of host navigator.onLine
         if (!net.online) {
            window.dispatchEvent(new Event('online'));
            log.length = 0;
            events.length = 0;
         }

         const watched = [];
         const unsub = net.watch((s) => watched.push(s.online));

         window.dispatchEvent(new Event('offline'));
         const whileOffline = {
            online: net.online,
            offline: net.offline,
            status: net.status,
            hasTs: typeof net.lastChangedAt === 'number',
         };

         window.dispatchEvent(new Event('online'));
         const afterOnline = { online: net.online, offline: net.offline };

         unsub();
         window.dispatchEvent(new Event('offline'));

         window.slice.events.unsubscribe('network:offline', subOff);
         window.slice.events.unsubscribe('network:online', subOn);
         window.slice.events.unsubscribe('network:change', subChange);
         slice.controller.destroyComponent(net);

         return { log, events, watched, whileOffline, afterOnline };
      });

      expect(out.whileOffline).toEqual({ online: false, offline: true, status: 'offline', hasTs: true });
      expect(out.afterOnline).toEqual({ online: true, offline: false });
      expect(out.watched).toEqual([true, false, true]);
      expect(out.log).toEqual([
         'change:true->false',
         'offline',
         'change:false->true',
         'online',
         'change:true->false',
         'offline',
      ]);
      expect(out.events).toEqual([
         ['change', false],
         ['offline', false],
         ['change', true],
         ['online', true],
         ['change', false],
         ['offline', false],
      ]);
      expect(h.pageErrors()).toEqual([]);
   });

   test('watch(component, fn) auto-prunes when the owner component is destroyed', async ({ mountHtml }) => {
      const h = await mountHtml(`<div></div>`, { services: ['NetworkStatusService'] });

      const calls = await h.page.evaluate(async () => {
         const net = window.__sliceServices.NetworkStatusService;
         if (!net.online) window.dispatchEvent(new Event('online'));

         const btn = await slice.build('Button', { value: 'Owner' });
         document.body.appendChild(btn);

         const seen = [];
         net.watch(btn, (s) => seen.push(s.online));

         window.dispatchEvent(new Event('offline'));
         slice.controller.destroyComponent(btn);
         window.dispatchEvent(new Event('online'));

         return seen;
      });

      // Immediate call (true) + offline (false); online after destroy is pruned.
      expect(calls).toEqual([true, false]);
      expect(h.pageErrors()).toEqual([]);
   });
});

test.describe('NetworkStatusService — reachability probe (checkNow)', () => {
   test('checkNow() detects unreachable endpoint, 5xx errors, and recovery', async ({ mountHtml }) => {
      const h = await mountHtml(`<div></div>`);

      const out = await h.page.evaluate(async () => {
         const originalFetch = window.fetch;
         let mode = 'fail';
         window.fetch = async (url, init) => {
            if (mode === 'fail') throw new TypeError('Failed to fetch');
            if (mode === '503') return new Response('', { status: 503 });
            if (mode === 'timeout') {
               return new Promise((_, reject) => {
                  init.signal.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError')));
               });
            }
            return new Response(null, { status: 204 });
         };

         try {
            const net = await slice.build('NetworkStatusService', {
               sliceId: 'net-probe',
               pingUrl: '/__health',
               pingTimeout: 80,
            });

            mode = 'fail';
            const r1 = await net.checkNow();

            mode = 'ok';
            const r2 = await net.checkNow();

            mode = '503';
            const r3 = await net.checkNow();

            mode = 'ok';
            await net.checkNow();

            mode = 'timeout';
            const r4 = await net.checkNow();

            slice.controller.destroyComponent(net);
            return {
               failOnline: r1.online,
               okOnline: r2.online,
               err503Online: r3.online,
               timeoutOnline: r4.online,
               hasCheckedAt: typeof r4.lastCheckedAt === 'number',
            };
         } finally {
            window.fetch = originalFetch;
         }
      });

      expect(out).toEqual({
         failOnline: false,
         okOnline: true,
         err503Online: false,
         timeoutOnline: false,
         hasCheckedAt: true,
      });
      expect(h.pageErrors()).toEqual([]);
   });
});

test.describe('NetworkStatusService — offline queue & flush', () => {
   test('queues tasks while offline, deduplicates by key, and auto-flushes on reconnect', async ({ mountHtml }) => {
      const h = await mountHtml(`<div></div>`);

      const out = await h.page.evaluate(async () => {
         let flushSummary = null;
         const net = await slice.build('NetworkStatusService', {
            sliceId: 'net-queue',
            onFlush: (summary) => { flushSummary = summary; },
         });

         if (!net.online) window.dispatchEvent(new Event('online'));

         // Runs immediately when online
         const immediate = await net.enqueue(() => 'now');

         // Go offline
         window.dispatchEvent(new Event('offline'));

         const executed = [];
         const p1 = net.enqueue(async () => { executed.push('first'); return 1; });
         const p2Old = net.enqueue(async () => { executed.push('draft-v1'); return 'v1'; }, { key: 'draft' });
         const p2New = net.enqueue(async () => { executed.push('draft-v2'); return 'v2'; }, { key: 'draft' });

         const pendingWhileOffline = net.pendingCount;

         // Come back online — triggers autoFlush
         window.dispatchEvent(new Event('online'));

         const [r1, r2Old, r2New] = await Promise.all([p1, p2Old, p2New]);
         await new Promise((r) => setTimeout(r, 10));

         const pendingAfterFlush = net.pendingCount;
         slice.controller.destroyComponent(net);

         return {
            immediate,
            executed,
            pendingWhileOffline,
            pendingAfterFlush,
            r1,
            r2Old,
            r2New,
            flushSucceeded: flushSummary?.succeeded,
            flushTotal: flushSummary?.total,
         };
      });

      expect(out.immediate).toBe('now');
      expect(out.pendingWhileOffline).toBe(2);
      expect(out.pendingAfterFlush).toBe(0);
      expect(out.executed).toEqual(['first', 'draft-v2']);
      expect(out.r1).toBe(1);
      expect(out.r2Old).toEqual({ superseded: true });
      expect(out.r2New).toBe('v2');
      expect(out.flushTotal).toBe(2);
      expect(out.flushSucceeded).toBe(2);
      expect(h.pageErrors()).toEqual([]);
   });

   test('supports task retries and clearQueue()', async ({ mountHtml }) => {
      const h = await mountHtml(`<div></div>`);

      const out = await h.page.evaluate(async () => {
         const net = await slice.build('NetworkStatusService', {
            sliceId: 'net-retry',
            autoFlush: false,
         });

         if (!net.online) window.dispatchEvent(new Event('online'));
         window.dispatchEvent(new Event('offline'));

         let attempts = 0;
         const retryPromise = net.enqueue(async () => {
            attempts += 1;
            if (attempts < 2) throw new Error('transient');
            return 'recovered';
         }, { retries: 2 });

         window.dispatchEvent(new Event('online'));
         const summary = await net.flush();
         const value = await retryPromise;

         // Test clearQueue while offline
         window.dispatchEvent(new Event('offline'));
         const cancelledPromise = net.enqueue(() => 'never');
         const cleared = net.clearQueue();
         const cancelledResult = await cancelledPromise;

         slice.controller.destroyComponent(net);
         return { attempts, value, summarySucceeded: summary.succeeded, cleared, cancelledResult };
      });

      expect(out).toEqual({
         attempts: 2,
         value: 'recovered',
         summarySucceeded: 1,
         cleared: 1,
         cancelledResult: { cancelled: true },
      });
      expect(h.pageErrors()).toEqual([]);
   });

   test('re-queues a failing task instead of rejecting if connection drops mid-flush', async ({ mountHtml }) => {
      const h = await mountHtml(`<div></div>`);

      const out = await h.page.evaluate(async () => {
         const net = await slice.build('NetworkStatusService', {
            sliceId: 'net-requeue-offline',
            autoFlush: false,
         });

         if (!net.online) window.dispatchEvent(new Event('online'));
         window.dispatchEvent(new Event('offline'));

         let runs = 0;
         const promise = net.enqueue(async () => {
            runs += 1;
            if (runs === 1) {
               window.dispatchEvent(new Event('offline'));
               throw new Error('network dropped');
            }
            return 'synced-after-reconnect';
         }, { retries: 1, retryDelay: 5 });

         window.dispatchEvent(new Event('online'));
         const firstSummary = await net.flush();
         const pendingAfterDrop = net.pendingCount;

         window.dispatchEvent(new Event('online'));
         const secondSummary = await net.flush();
         const finalValue = await promise;

         slice.controller.destroyComponent(net);
         return {
            runs,
            firstFailed: firstSummary.failed,
            pendingAfterDrop,
            secondSucceeded: secondSummary.succeeded,
            finalValue,
         };
      });

      expect(out).toEqual({
         runs: 2,
         firstFailed: 0,
         pendingAfterDrop: 1,
         secondSucceeded: 1,
         finalValue: 'synced-after-reconnect',
      });
      expect(h.pageErrors()).toEqual([]);
   });
});

test.describe('NetworkStatusService — context sync & teardown', () => {
   test('syncs status into slice.context and cleans up listeners on beforeDestroy()', async ({ mountHtml }) => {
      const h = await mountHtml(`<div></div>`);

      const out = await h.page.evaluate(async () => {
         slice.context.create('appNet', { network: null });

         let changes = 0;
         const net = await slice.build('NetworkStatusService', {
            sliceId: 'net-ctx',
            context: 'appNet',
            contextPath: 'network',
            onStatusChange: () => { changes += 1; },
         });

         if (!net.online) {
            window.dispatchEvent(new Event('online'));
            changes = 0;
         }

         const onlineCtx = slice.context.getState('appNet')?.network;

         window.dispatchEvent(new Event('offline'));
         const offlineCtx = slice.context.getState('appNet')?.network;

         // Destroy service — subsequent window events must NOT fire callbacks
         slice.controller.destroyComponent(net);
         window.dispatchEvent(new Event('online'));
         window.dispatchEvent(new Event('offline'));

         return {
            onlineCtx: onlineCtx?.online,
            offlineCtx: offlineCtx?.online,
            changesAfterDestroy: changes,
         };
      });

      expect(out).toEqual({
         onlineCtx: true,
         offlineCtx: false,
         changesAfterDestroy: 1,
      });
      expect(h.pageErrors()).toEqual([]);
   });
});
