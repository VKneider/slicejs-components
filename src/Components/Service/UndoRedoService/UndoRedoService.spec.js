import { test, expect } from '../../../../playwright/harness/sliceFixtures.js';

test.describe('UndoRedoService — snapshots, grouping & commands', () => {
   test('pushes immutable snapshots, undoes, redoes, and respects maxHistory', async ({ mountHtml }) => {
      const h = await mountHtml(`<div></div>`);

      const out = await h.page.evaluate(async () => {
         const history = await slice.build('UndoRedoService', {
            sliceId: 'ur-snap',
            maxHistory: 3,
         });

         history.initState({ count: 0 });
         history.push({ count: 1 }, { label: 'one' });
         history.push({ count: 2 }, { label: 'two' });
         history.push({ count: 3 }, { label: 'three' });
         history.push({ count: 4 }, { label: 'four' }); // trims count:0

         const undoCountAtMax = history.undoCount;
         const u1 = history.undo();
         const u2 = history.undo();
         const r1 = history.redo();

         // Pushing after undo clears redo branch
         history.push({ count: 99 });
         const canRedoAfterBranch = history.canRedo;

         slice.controller.destroyComponent(history);
         return { undoCountAtMax, u1, u2, r1, canRedoAfterBranch };
      });

      expect(out).toEqual({
         undoCountAtMax: 3,
         u1: { count: 3 },
         u2: { count: 2 },
         r1: { count: 3 },
         canRedoAfterBranch: false,
      });
      expect(h.pageErrors()).toEqual([]);
   });

   test('coalesces rapid pushes with the same groupKey and executes imperative commands', async ({ mountHtml }) => {
      const h = await mountHtml(`<div></div>`);

      const out = await h.page.evaluate(async () => {
         const history = await slice.build('UndoRedoService', {
            sliceId: 'ur-group',
            groupDelay: 500,
         });

         history.initState('a');
         history.push('ab', { groupKey: 'typing' });
         history.push('abc', { groupKey: 'typing' });
         history.push('abcd', { groupKey: 'typing' });

         const groupedUndoCount = history.undoCount;
         const afterUndo = history.undo();

         // Command mode
         const cmdHistory = await slice.build('UndoRedoService', { sliceId: 'ur-cmd' });
         let value = 10;
         cmdHistory.execute({
            label: 'add 5',
            do: () => { value += 5; return value; },
            undo: () => { value -= 5; return value; },
         });
         const afterDo = value;
         cmdHistory.undo();
         const afterCmdUndo = value;
         cmdHistory.redo();
         const afterCmdRedo = value;

         slice.controller.destroyComponent(history);
         slice.controller.destroyComponent(cmdHistory);
         return { groupedUndoCount, afterUndo, afterDo, afterCmdUndo, afterCmdRedo };
      });

      expect(out).toEqual({
         groupedUndoCount: 1,
         afterUndo: 'a',
         afterDo: 15,
         afterCmdUndo: 10,
         afterCmdRedo: 15,
      });
      expect(h.pageErrors()).toEqual([]);
   });
});
