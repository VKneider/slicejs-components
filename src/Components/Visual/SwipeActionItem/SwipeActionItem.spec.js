import { test, expect } from '../../../../playwright/harness/sliceFixtures.js';

test.describe('SwipeActionItem — swipe actions & group coordination', () => {
   test('reveals actions, triggers onAction, and closes peers in the same group', async ({ mountHtml }) => {
      const h = await mountHtml(`<div id="list" style="width:360px;display:flex;flex-direction:column;gap:8px;"></div>`);

      const out = await h.page.evaluate(async () => {
         const triggered = [];
         const list = document.getElementById('list');

         const item1 = await slice.build('SwipeActionItem', {
            group: 'inbox',
            content: 'Message 1',
            leftActions: [{ id: 'archive', label: 'Archive', tone: 'success' }],
            rightActions: [{ id: 'delete', label: 'Delete', tone: 'danger' }],
            onAction: ({ side, action, fullSwipe }) => triggered.push(`${side}:${action.id}:${fullSwipe}`),
         });

         const item2 = await slice.build('SwipeActionItem', {
            group: 'inbox',
            content: 'Message 2',
            rightActions: [{ id: 'mute', label: 'Mute', tone: 'warning' }],
         });

         list.append(item1, item2);

         item1.open('right');
         const item1OpenBefore = item1.openSide;

         // Opening item2 must automatically close item1
         item2.open('right');
         const item1OpenAfterPeer = item1.openSide;
         const item2Open = item2.openSide;

         // Click delete button on item1
         item1.open('right');
         item1.querySelector('[data-action-id="delete"]').click();
         const item1OpenAfterClick = item1.openSide;

         slice.controller.destroyComponent(item1);
         slice.controller.destroyComponent(item2);
         return { item1OpenBefore, item1OpenAfterPeer, item2Open, item1OpenAfterClick, triggered };
      });

      expect(out).toEqual({
         item1OpenBefore: 'right',
         item1OpenAfterPeer: null,
         item2Open: 'right',
         item1OpenAfterClick: null,
         triggered: ['right:delete:false'],
      });
      expect(h.pageErrors()).toEqual([]);
   });

   test('supports pointer drag full-swipe to trigger primary action', async ({ mountHtml }) => {
      const h = await mountHtml(`<div id="list" style="width:300px;"></div>`);

      const out = await h.page.evaluate(async () => {
         const log = [];
         const item = await slice.build('SwipeActionItem', {
            content: 'Swipe me all the way right',
            fullSwipe: true,
            fullSwipeRatio: 0.45,
            leftActions: [{ id: 'pin', label: 'Pin', tone: 'primary' }],
            onAction: ({ action, fullSwipe }) => log.push({ id: action.id, fullSwipe }),
         });
         document.getElementById('list').appendChild(item);

         const surface = item.querySelector('.slice_swipe_surface');
         surface.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 1, clientX: 20, clientY: 20 }));
         window.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, pointerId: 1, clientX: 260, clientY: 22 }));
         window.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 1, clientX: 260, clientY: 22 }));

         slice.controller.destroyComponent(item);
         return log;
      });

      expect(out).toEqual([{ id: 'pin', fullSwipe: true }]);
      expect(h.pageErrors()).toEqual([]);
   });
});
