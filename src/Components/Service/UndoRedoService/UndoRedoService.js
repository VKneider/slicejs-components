// UndoRedoService — bounded undo/redo history supporting both state snapshots
// (with optional rapid-edit grouping) and imperative do/undo commands.
//
//   const history = await slice.build('UndoRedoService', { maxHistory: 50 });
//   history.initState({ title: 'Draft' });
//   history.push({ title: 'Final' }, { label: 'Rename' });
//   history.undo(); // -> { title: 'Draft' }
//   history.redo(); // -> { title: 'Final' }

function cloneValue(value) {
   if (value === null || value === undefined || typeof value !== 'object') return value;
   if (typeof structuredClone === 'function') {
      try {
         return structuredClone(value);
      } catch {
         // Fall back to shallow copy for non-cloneable objects.
      }
   }
   return Array.isArray(value) ? [...value] : { ...value };
}

export default class UndoRedoService {
   static props = {
      maxHistory: { type: 'number', default: 100 },
      groupDelay: { type: 'number', default: 0 },
      onChange: { type: 'function', default: null },
   };

   constructor(props = {}) {
      slice.controller.setComponentProps(this, props);

      this._past = [];
      this._future = [];
      this._present = undefined;
      this._hasPresent = false;
      this._lastLabel = '';
      this._lastGroupKey = null;
      this._lastPushAt = 0;
      this._watchers = new Set();
      this._destroyed = false;
   }

   async init() {
      // Ready on construction.
   }

   beforeDestroy() {
      this._destroyed = true;
      this._past.length = 0;
      this._future.length = 0;
      this._watchers.clear();
   }

   // ------------------------------------------------------------------ getters

   get canUndo() {
      return this._past.length > 0;
   }

   get canRedo() {
      return this._future.length > 0;
   }

   get undoCount() {
      return this._past.length;
   }

   get redoCount() {
      return this._future.length;
   }

   get current() {
      return cloneValue(this._present);
   }

   get lastLabel() {
      return this._lastLabel;
   }

   // ------------------------------------------------------------------ public

   getSnapshot() {
      return {
         current: this.current,
         canUndo: this.canUndo,
         canRedo: this.canRedo,
         undoCount: this.undoCount,
         redoCount: this.redoCount,
         lastLabel: this._lastLabel,
      };
   }

   /**
    * Set the baseline state without creating an undo entry.
    */
   initState(initialState, options = {}) {
      this._past.length = 0;
      this._future.length = 0;
      this._present = cloneValue(initialState);
      this._hasPresent = true;
      this._lastLabel = options.label || '';
      this._lastGroupKey = null;
      this._lastPushAt = 0;
      this._notify('init');
      return this.current;
   }

   /**
    * Push a new state snapshot onto the history stack.
    *
    * When `groupKey` matches the previous push within `groupDelay` ms, the
    * current state is updated in place without adding a redundant undo step.
    */
   push(nextState, options = {}) {
      if (this._destroyed) return this.current;
      const opts = options && typeof options === 'object' ? options : {};
      const now = Date.now();
      const groupKey = typeof opts.groupKey === 'string' && opts.groupKey ? opts.groupKey : null;
      const delay = Number.isFinite(opts.groupDelay) ? opts.groupDelay : Number(this.groupDelay);

      const shouldGroup =
         this._hasPresent &&
         groupKey &&
         groupKey === this._lastGroupKey &&
         delay > 0 &&
         (now - this._lastPushAt) <= delay;

      if (this._hasPresent && !shouldGroup) {
         this._past.push({
            kind: 'snapshot',
            value: cloneValue(this._present),
            label: this._lastLabel,
         });
         this._trimPast();
      }

      this._present = cloneValue(nextState);
      this._hasPresent = true;
      this._future.length = 0;
      this._lastLabel = opts.label || '';
      this._lastGroupKey = groupKey;
      this._lastPushAt = now;

      this._notify('push');
      return this.current;
   }

   /**
    * Execute an imperative command `{ do, undo, label? }` and push it onto the
    * undo stack.
    */
   execute(command) {
      if (this._destroyed) return undefined;
      if (!command || typeof command.do !== 'function' || typeof command.undo !== 'function') {
         throw new Error('UndoRedoService.execute() requires { do: Function, undo: Function }.');
      }

      const result = command.do();
      this._past.push({
         kind: 'command',
         do: command.do,
         undo: command.undo,
         label: command.label || '',
      });
      this._trimPast();
      this._future.length = 0;
      this._lastLabel = command.label || '';
      this._lastGroupKey = null;
      this._lastPushAt = 0;

      this._notify('execute');
      return result;
   }

   /**
    * Step backward one entry.
    */
   undo() {
      if (!this.canUndo || this._destroyed) return this.current;

      const entry = this._past.pop();
      this._lastGroupKey = null;
      this._lastPushAt = 0;

      if (entry.kind === 'command') {
         const result = entry.undo();
         this._future.push(entry);
         this._lastLabel = entry.label || '';
         this._notify('undo');
         return result;
      }

      this._future.push({
         kind: 'snapshot',
         value: cloneValue(this._present),
         label: this._lastLabel,
      });
      this._present = cloneValue(entry.value);
      this._lastLabel = entry.label || '';
      this._notify('undo');
      return this.current;
   }

   /**
    * Step forward one entry.
    */
   redo() {
      if (!this.canRedo || this._destroyed) return this.current;

      const entry = this._future.pop();
      this._lastGroupKey = null;
      this._lastPushAt = 0;

      if (entry.kind === 'command') {
         const result = entry.do();
         this._past.push(entry);
         this._trimPast();
         this._lastLabel = entry.label || '';
         this._notify('redo');
         return result;
      }

      this._past.push({
         kind: 'snapshot',
         value: cloneValue(this._present),
         label: this._lastLabel,
      });
      this._trimPast();
      this._present = cloneValue(entry.value);
      this._lastLabel = entry.label || '';
      this._notify('redo');
      return this.current;
   }

   /**
    * Clear all undo/redo stacks while keeping the current state.
    */
   clear() {
      this._past.length = 0;
      this._future.length = 0;
      this._lastGroupKey = null;
      this._lastPushAt = 0;
      this._notify('clear');
      return this;
   }

   /**
    * Subscribe to history changes (`watch(component, fn)` or `watch(fn)`).
    */
   watch(componentOrCallback, callbackOrOptions, maybeOptions) {
      let owner = null;
      let callback = null;
      let options = {};

      if (typeof componentOrCallback === 'function') {
         callback = componentOrCallback;
         options = callbackOrOptions && typeof callbackOrOptions === 'object' ? callbackOrOptions : {};
      } else {
         owner = componentOrCallback;
         callback = callbackOrOptions;
         options = maybeOptions && typeof maybeOptions === 'object' ? maybeOptions : {};
      }

      if (typeof callback !== 'function') {
         throw new Error('UndoRedoService.watch() requires a callback function.');
      }

      const watcher = { owner, callback };
      this._watchers.add(watcher);

      if (options.immediate !== false) {
         try {
            callback(this.getSnapshot(), 'init');
         } catch (err) {
            slice.logger?.logError?.('UndoRedoService', 'Error in watch callback', err);
         }
      }

      return () => {
         this._watchers.delete(watcher);
      };
   }

   // ---------------------------------------------------------------- internals

   _trimPast() {
      const limit = Number.isFinite(this.maxHistory) && this.maxHistory > 0
         ? Math.floor(this.maxHistory)
         : 100;
      while (this._past.length > limit) {
         this._past.shift();
      }
   }

   _alive(owner) {
      if (!owner || !owner.sliceId) return true;
      return slice.controller?.activeComponents?.get(owner.sliceId) === owner;
   }

   _notify(action) {
      const snapshot = this.getSnapshot();
      for (const watcher of [...this._watchers]) {
         if (!this._alive(watcher.owner)) {
            this._watchers.delete(watcher);
            continue;
         }
         try {
            watcher.callback(snapshot, action);
         } catch (err) {
            slice.logger?.logError?.('UndoRedoService', 'Error in watch callback', err);
         }
      }
      if (typeof this.onChange === 'function') {
         try {
            this.onChange(snapshot, action);
         } catch (err) {
            slice.logger?.logError?.('UndoRedoService', 'Error in onChange callback', err);
         }
      }
   }
}
