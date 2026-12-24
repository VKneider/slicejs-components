import { test, expect } from '../../../../playwright/harness/sliceFixtures.js';

test.describe('SignaturePad — drawing, undo/clear, export & validation', () => {
   test('captures pointer strokes, exports PNG & SVG, undoes, clears, and validates required', async ({ mountHtml }) => {
      const h = await mountHtml(`<div id="host" style="width:420px;"></div>`);

      const out = await h.page.evaluate(async () => {
         const changes = [];
         const pad = await slice.build('SignaturePad', {
            label: 'Customer Signature',
            required: true,
            height: 160,
            onChange: (info) => changes.push(info.strokeCount),
         });
         document.getElementById('host').appendChild(pad);

         const validWhenEmpty = pad.validate();
         const canvas = pad.querySelector('.slice_signature_canvas');
         const rect = canvas.getBoundingClientRect();

         const drawStroke = (x0, y0, x1, y1) => {
            canvas.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 1, clientX: rect.left + x0, clientY: rect.top + y0 }));
            window.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, pointerId: 1, clientX: rect.left + (x0 + x1) / 2, clientY: rect.top + (y0 + y1) / 2 }));
            window.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, pointerId: 1, clientX: rect.left + x1, clientY: rect.top + y1 }));
            window.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 1, clientX: rect.left + x1, clientY: rect.top + y1 }));
         };

         drawStroke(20, 60, 140, 80);
         drawStroke(150, 40, 220, 90);

         const countAfterDraw = pad.strokeCount;
         const validWhenSigned = pad.validate();
         const pngPrefix = pad.value.slice(0, 22);
         const svg = pad.toSVG();

         pad.undo();
         const countAfterUndo = pad.strokeCount;

         pad.clear();
         const emptyAfterClear = pad.empty;

         slice.controller.destroyComponent(pad);
         return {
            validWhenEmpty,
            countAfterDraw,
            validWhenSigned,
            pngPrefix,
            hasSvgPath: svg.includes('<svg') && svg.includes('<path'),
            countAfterUndo,
            emptyAfterClear,
            changes,
         };
      });

      expect(out).toEqual({
         validWhenEmpty: false,
         countAfterDraw: 2,
         validWhenSigned: true,
         pngPrefix: 'data:image/png;base64,',
         hasSvgPath: true,
         countAfterUndo: 1,
         emptyAfterClear: true,
         changes: [1, 2, 1, 0],
      });
      expect(h.pageErrors()).toEqual([]);
   });
});
