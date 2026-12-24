import { test, expect } from '../../../../playwright/harness/sliceFixtures.js';

test.describe('GestureService — pointer gestures', () => {
   test('recognizes tap, doubleTap, longPress, swipe, edgeSwipe, pan, pinch, and rotate', async ({ mountHtml }) => {
      const h = await mountHtml(`<div id="zone" style="width:300px;height:300px;touch-action:none;"></div>`, {
         services: ['GestureService'],
      });

      const out = await h.page.evaluate(async () => {
         const gestures = window.__sliceServices.GestureService;
         const zone = document.getElementById('zone');
         const rect = zone.getBoundingClientRect();
         const log = [];

         const fire = (type, init) => {
            zone.dispatchEvent(new PointerEvent(type, { bubbles: true, pointerId: 1, pointerType: 'touch', ...init }));
         };

         const handle = gestures.attach(zone, {
            onTap: () => log.push('tap'),
            onDoubleTap: () => log.push('doubleTap'),
            onLongPress: () => log.push('longPress'),
            onSwipe: (i) => log.push(`swipe:${i.direction}`),
            onEdgeSwipe: (i) => log.push(`edge:${i.edge}->${i.direction}`),
            onPanStart: () => log.push('pan:start'),
            onPanEnd: (i) => log.push(`pan:end:${Math.round(i.dx)}`),
            onPinch: (i) => log.push(`pinch:${i.phase}:${i.scale.toFixed(1)}`),
            onRotate: (i) => log.push(`rotate:${i.phase}:${Math.round(i.angle)}`),
         }, { longPressDelay: 60, swipeThreshold: 30, swipeVelocity: 0.1, edgeThreshold: 25 });

         // Edge swipe from left edge -> right (also triggers pan & swipe)
         fire('pointerdown', { clientX: rect.left + 8, clientY: rect.top + 100 });
         fire('pointermove', { clientX: rect.left + 128, clientY: rect.top + 100 });
         fire('pointerup', { clientX: rect.left + 128, clientY: rect.top + 100 });

         // Double tap (fires tap, tap, doubleTap)
         fire('pointerdown', { clientX: rect.left + 140, clientY: rect.top + 120 });
         fire('pointerup', { clientX: rect.left + 140, clientY: rect.top + 120 });
         fire('pointerdown', { clientX: rect.left + 142, clientY: rect.top + 121 });
         fire('pointerup', { clientX: rect.left + 142, clientY: rect.top + 121 });

         // Long press
         fire('pointerdown', { clientX: rect.left + 80, clientY: rect.top + 80 });
         await new Promise((r) => setTimeout(r, 90));
         fire('pointerup', { clientX: rect.left + 80, clientY: rect.top + 80 });

         // Two-finger pinch + 90-degree rotate
         // Start: p1=(100,100), p2=(200,100) -> dist=100, angle=0
         // Move:  p1=(100,100), p2=(100,300) -> dist=200 (scale 2.0), angle=+90
         fire('pointerdown', { pointerId: 1, clientX: rect.left + 100, clientY: rect.top + 100 });
         fire('pointerdown', { pointerId: 2, clientX: rect.left + 200, clientY: rect.top + 100 });
         fire('pointermove', { pointerId: 2, clientX: rect.left + 100, clientY: rect.top + 300 });
         fire('pointerup', { pointerId: 2, clientX: rect.left + 100, clientY: rect.top + 300 });
         fire('pointerup', { pointerId: 1, clientX: rect.left + 100, clientY: rect.top + 100 });

         const countBefore = gestures.activeCount;
         handle.detach();
         const countAfter = gestures.activeCount;

         return { log, countBefore, countAfter };
      });

      expect(out.log).toEqual([
         'pan:start',
         'pan:end:120',
         'swipe:right',
         'edge:left->right',
         'tap',
         'tap',
         'doubleTap',
         'longPress',
         'pinch:start:1.0',
         'rotate:start:0',
         'pinch:move:2.0',
         'rotate:move:90',
         'pinch:end:2.0',
         'rotate:end:90',
      ]);
      expect(out.countBefore).toBe(1);
      expect(out.countAfter).toBe(0);
      expect(h.pageErrors()).toEqual([]);
   });

   test('auto-prunes bindings when owner component is destroyed and cleans up on beforeDestroy()', async ({ mountHtml }) => {
      const h = await mountHtml(`<div></div>`);

      const out = await h.page.evaluate(async () => {
         const gestures = await slice.build('GestureService', { sliceId: 'g-teardown' });
         const btn = await slice.build('Button', { value: 'Target' });
         document.body.appendChild(btn);

         let swipes = 0;
         gestures.attach(btn, { onSwipe: () => { swipes += 1; } }, { owner: btn, swipeThreshold: 20, swipeVelocity: 0.05 });

         const fireSwipe = () => {
            btn.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 1, clientX: 10, clientY: 10 }));
            btn.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 1, clientX: 90, clientY: 10 }));
         };

         fireSwipe();
         slice.controller.destroyComponent(btn);
         fireSwipe();

         const activeAfterOwnerDestroy = gestures.activeCount;
         slice.controller.destroyComponent(gestures);
         return { swipes, activeAfterOwnerDestroy };
      });

      expect(out).toEqual({ swipes: 1, activeAfterOwnerDestroy: 0 });
      expect(h.pageErrors()).toEqual([]);
   });

   test('cleans up pointers when pointerup fires on window outside the target element', async ({ mountHtml }) => {
      const h = await mountHtml(`<div id="zone" style="width:120px;height:120px;touch-action:none;"></div>`, {
         services: ['GestureService'],
      });

      const out = await h.page.evaluate(() => {
         const gestures = window.__sliceServices.GestureService;
         const zone = document.getElementById('zone');
         const events = [];

         gestures.attach(zone, {
            onPanStart: () => events.push('pan:start'),
            onPanEnd: () => events.push('pan:end'),
            onPinchStart: () => events.push('pinch:start'),
            onTap: () => events.push('tap'),
         });

         // Start drag inside zone, move and release outside on window
         zone.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 10, clientX: 20, clientY: 20 }));
         window.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, pointerId: 10, clientX: 180, clientY: 20 }));
         window.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 10, clientX: 180, clientY: 20 }));

         // Next single tap must NOT trigger a phantom 2-finger pinch
         zone.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 11, clientX: 30, clientY: 30 }));
         zone.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 11, clientX: 30, clientY: 30 }));

         return events;
      });

      expect(out).toEqual(['pan:start', 'pan:end', 'tap']);
      expect(h.pageErrors()).toEqual([]);
   });
});
