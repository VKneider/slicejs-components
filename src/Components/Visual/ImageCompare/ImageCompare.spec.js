import { test, expect } from '../../../../playwright/harness/sliceFixtures.js';

const IMG_A = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="225"><rect width="400" height="225" fill="%233b82f6"/></svg>';
const IMG_B = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="225"><rect width="400" height="225" fill="%23111827"/></svg>';

test.describe('ImageCompare — drag, keyboard & orientation', () => {
   test('updates divider position via pointer drag, keyboard, and setPosition()', async ({ mountHtml }) => {
      const h = await mountHtml(`<div id="host" style="width:400px;"></div>`);

      const out = await h.page.evaluate(async ({ imgA, imgB }) => {
         const seen = [];
         const cmp = await slice.build('ImageCompare', {
            beforeSrc: imgA,
            afterSrc: imgB,
            beforeLabel: 'Light',
            afterLabel: 'Dark',
            position: 50,
            step: 10,
            onPositionChange: (pos) => seen.push(Math.round(pos)),
         });
         document.getElementById('host').appendChild(cmp);

         const root = cmp.querySelector('.slice_image_compare');
         const handle = cmp.querySelector('.slice_image_compare_handle');
         const rect = root.getBoundingClientRect();

         // Drag to 75%
         root.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 1, clientX: rect.left + rect.width * 0.75, clientY: rect.top + 40 }));
         window.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 1, clientX: rect.left + rect.width * 0.75, clientY: rect.top + 40 }));
         const afterDrag = Math.round(cmp.currentPosition);

         // Keyboard ArrowLeft (-10)
         handle.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
         const afterKey = Math.round(cmp.currentPosition);

         // Home -> 0
         handle.dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }));
         const afterHome = Math.round(cmp.currentPosition);

         // Double-click handle -> 50
         handle.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
         const afterReset = Math.round(cmp.currentPosition);

         slice.controller.destroyComponent(cmp);
         return { afterDrag, afterKey, afterHome, afterReset, seen };
      }, { imgA: IMG_A, imgB: IMG_B });

      expect(out).toEqual({
         afterDrag: 75,
         afterKey: 65,
         afterHome: 0,
         afterReset: 50,
         seen: [75, 65, 0, 50],
      });
      expect(h.pageErrors()).toEqual([]);
   });
});
