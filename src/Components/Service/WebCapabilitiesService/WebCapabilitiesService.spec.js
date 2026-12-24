import { test, expect } from '../../../../playwright/harness/sliceFixtures.js';

test.describe('WebCapabilitiesService — PWA & device APIs', () => {
   test('reports capabilities, handles Web Share + clipboard fallback, and haptic presets', async ({ mountHtml }) => {
      const h = await mountHtml(`<div></div>`, { services: ['WebCapabilitiesService'] });

      const out = await h.page.evaluate(async () => {
         const cap = window.__sliceServices.WebCapabilitiesService;
         const info = cap.getCapabilities();

         // Stub navigator.share
         const sharedPayloads = [];
         const origShare = navigator.share;
         Object.defineProperty(navigator, 'share', {
            configurable: true,
            value: async (data) => { sharedPayloads.push(data); },
         });

         const shareRes = await cap.share({ title: 'Slice.js', url: 'https://slicejs.com' });

         // Remove navigator.share to verify clipboard fallback
         Object.defineProperty(navigator, 'share', { configurable: true, value: undefined });
         let copied = '';
         const origClipboard = navigator.clipboard;
         Object.defineProperty(navigator, 'clipboard', {
            configurable: true,
            value: { writeText: async (text) => { copied = text; } },
         });

         const fallbackRes = await cap.share({ title: 'Slice.js', url: 'https://slicejs.com/docs' });

         // Stub navigator.vibrate
         const vibrated = [];
         Object.defineProperty(navigator, 'vibrate', {
            configurable: true,
            value: (pattern) => { vibrated.push(pattern); return true; },
         });
         const h1 = cap.haptic('success');
         const h2 = cap.haptic([15, 30]);

         Object.defineProperty(navigator, 'share', { configurable: true, value: origShare });
         Object.defineProperty(navigator, 'clipboard', { configurable: true, value: origClipboard });

         return { infoKeys: Object.keys(info).sort(), shareRes, sharedPayloads, fallbackRes, copied, h1, h2, vibrated };
      });

      expect(out.infoKeys).toEqual(['clipboard', 'installPrompt', 'notifications', 'share', 'standalone', 'vibrate', 'wakeLock']);
      expect(out.shareRes).toEqual({ ok: true, method: 'web-share' });
      expect(out.sharedPayloads).toEqual([{ title: 'Slice.js', url: 'https://slicejs.com' }]);
      expect(out.fallbackRes).toEqual({ ok: true, method: 'clipboard' });
      expect(out.copied).toBe('https://slicejs.com/docs');
      expect(out.h1).toBe(true);
      expect(out.h2).toBe(true);
      expect(out.vibrated).toEqual([[12, 40, 20], [15, 30]]);
      expect(h.pageErrors()).toEqual([]);
   });

   test('captures beforeinstallprompt, handles wakeLock, and cleans up in beforeDestroy()', async ({ mountHtml }) => {
      const h = await mountHtml(`<div></div>`);

      const out = await h.page.evaluate(async () => {
         let availableCount = 0;
         let released = false;

         const origWakeLock = navigator.wakeLock;
         Object.defineProperty(navigator, 'wakeLock', {
            configurable: true,
            value: {
               request: async () => ({
                  released: false,
                  addEventListener() {},
                  release: async () => { released = true; },
               }),
            },
         });

         const cap = await slice.build('WebCapabilitiesService', {
            sliceId: 'cap-install',
            onInstallAvailable: () => { availableCount += 1; },
         });

         const evt = new Event('beforeinstallprompt', { cancelable: true });
         evt.prompt = async () => {};
         evt.userChoice = Promise.resolve({ outcome: 'accepted' });
         window.dispatchEvent(evt);

         const canInstallBefore = cap.canInstall;
         const installRes = await cap.promptInstall();
         const canInstallAfter = cap.canInstall;

         const awake = await cap.keepAwake(true);
         const activeBeforeDestroy = cap.wakeLockActive;

         slice.controller.destroyComponent(cap);
         window.dispatchEvent(new Event('beforeinstallprompt'));

         Object.defineProperty(navigator, 'wakeLock', { configurable: true, value: origWakeLock });
         return { availableCount, canInstallBefore, installRes, canInstallAfter, awake, activeBeforeDestroy, released };
      });

      expect(out).toEqual({
         availableCount: 1,
         canInstallBefore: true,
         installRes: { supported: true, outcome: 'accepted' },
         canInstallAfter: false,
         awake: true,
         activeBeforeDestroy: true,
         released: true,
      });
      expect(h.pageErrors()).toEqual([]);
   });
});
