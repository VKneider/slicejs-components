// Generic asynchronous operation queue with concurrency control, priority ordering,
// exponential backoff retries, optional offline auto-pause, and pluggable persistence.

let taskSeq = 0;

export default class TaskQueueService {
   static props = {
      concurrency: { type: 'number', default: 1 },
      maxRetries: { type: 'number', default: 3 },
      retryDelay: { type: 'number', default: 1000 },
      backoffFactor: { type: 'number', default: 2 },
      autoStart: { type: 'boolean', default: true },
      pauseWhenOffline: { type: 'boolean', default: false },
   };

   constructor(props = {}) {
      this._concurrencyVal = 1;
      this._maxRetriesVal = 3;
      this._retryDelayVal = 1000;
      this._backoffVal = 2;
      this._autoStartVal = true;
      this._pauseOfflineVal = false;

      this._handlers = new Map();
      this._queue = [];
      this._running = new Map();
      this._scheduledItems = new Set();
      this._failed = [];
      this._completedCount = 0;
      this._manualPaused = false;
      this._offlinePaused = false;
      this._storage = null;
      this._timers = new Set();
      this._watchers = new Set();
      this._drainWaiters = [];
      this._netListenersAttached = false;
      this._netEventSubs = [];
      this._destroyed = false;

      this._onOnline = this._onOnline.bind(this);
      this._onOffline = this._onOffline.bind(this);

      slice.controller.setComponentProps(this, props || {});
      this._manualPaused = !this._autoStartVal;
      if (this._pauseOfflineVal) this._attachNetworkListeners();
   }

   // ── Props ──────────────────────────────────────────────────────

   get concurrency() { return this._concurrencyVal; }
   set concurrency(v) {
      const n = Number(v);
      if (Number.isFinite(n) && n >= 1) {
         this._concurrencyVal = Math.floor(n);
         this._pump();
      }
   }

   get maxRetries() { return this._maxRetriesVal; }
   set maxRetries(v) {
      const n = Number(v);
      if (Number.isFinite(n) && n >= 0) this._maxRetriesVal = Math.floor(n);
   }

   get retryDelay() { return this._retryDelayVal; }
   set retryDelay(v) {
      const n = Number(v);
      if (Number.isFinite(n) && n >= 0) this._retryDelayVal = Math.floor(n);
   }

   get backoffFactor() { return this._backoffVal; }
   set backoffFactor(v) {
      const n = Number(v);
      if (Number.isFinite(n) && n >= 1) this._backoffVal = n;
   }

   get autoStart() { return this._autoStartVal; }
   set autoStart(v) { this._autoStartVal = v !== false; }

   get pauseWhenOffline() { return this._pauseOfflineVal; }
   set pauseWhenOffline(v) {
      const next = v === true;
      if (next === this._pauseOfflineVal) return;
      this._pauseOfflineVal = next;
      if (next) this._attachNetworkListeners();
      else {
         this._detachNetworkListeners();
         this._offlinePaused = false;
         this._pump();
      }
   }

   get paused() { return this._manualPaused || this._offlinePaused; }

   // ── Pluggable Persistence ──────────────────────────────────────

   async setStorage(adapter) {
      if (!adapter || typeof adapter.load !== 'function' || typeof adapter.save !== 'function') {
         this._storage = null;
         return;
      }
      this._storage = adapter;
      try {
         const saved = await adapter.load();
         if (this._destroyed) return;
         if (Array.isArray(saved) && saved.length > 0) {
            for (const item of saved) {
               if (!item || typeof item.type !== 'string') continue;
               this._insertSorted({
                  id: item.id || `task-${++taskSeq}`,
                  type: item.type,
                  payload: item.payload ?? null,
                  fn: null,
                  priority: Number(item.priority) || 0,
                  attempts: Number(item.attempts) || 0,
                  maxRetries: Number.isFinite(item.maxRetries) ? item.maxRetries : this._maxRetriesVal,
                  createdAt: item.createdAt || Date.now(),
                  resolve: null,
                  reject: null,
               });
            }
            this._notify('restored');
            this._pump();
         }
      } catch (err) {
         slice.logger?.logError?.('TaskQueueService', 'Storage load failed', err);
      }
   }

   _persist() {
      if (!this._storage) return;
      // Persist in-flight, scheduled (delay/backoff), and queued tasks so a reload
      // mid-execution or mid-backoff never silently drops durable tasks.
      const seen = new Set();
      const all = [
         ...this._running.values(),
         ...this._scheduledItems,
         ...this._queue,
      ];
      const serializable = [];
      for (const item of all) {
         if (seen.has(item.id)) continue;
         if (typeof item.type !== 'string' || item.type.length === 0) continue;
         seen.add(item.id);
         serializable.push({
            id: item.id,
            type: item.type,
            payload: item.payload,
            priority: item.priority,
            attempts: item.attempts,
            maxRetries: item.maxRetries,
            createdAt: item.createdAt,
         });
      }
      try {
         Promise.resolve(this._storage.save(serializable)).catch(() => {});
      } catch { /* ignore sync storage errors */ }
   }

   // ── Registration & Enqueue ─────────────────────────────────────

   register(type, handler) {
      if (typeof type !== 'string' || !type || typeof handler !== 'function') return () => {};
      this._handlers.set(type, handler);
      this._pump();
      return () => {
         if (this._handlers.get(type) === handler) this._handlers.delete(type);
      };
   }

   enqueue(fnOrType, payload = null, options = {}) {
      if (this._destroyed) return Promise.reject(new Error('TaskQueueService has been destroyed'));
      const isFn = typeof fnOrType === 'function';
      const opts = isFn ? (payload && typeof payload === 'object' ? payload : {}) : (options || {});

      if (!isFn && (typeof fnOrType !== 'string' || !fnOrType)) {
         return Promise.reject(new Error('enqueue expects a function or a registered task type string'));
      }

      const id = opts.id || `task-${++taskSeq}`;
      return new Promise((resolve, reject) => {
         const item = {
            id,
            type: isFn ? '' : fnOrType,
            payload: isFn ? null : payload,
            fn: isFn ? fnOrType : null,
            priority: Number(opts.priority) || 0,
            attempts: 0,
            maxRetries: Number.isFinite(opts.maxRetries) ? opts.maxRetries : this._maxRetriesVal,
            createdAt: Date.now(),
            resolve,
            reject,
         };

         const push = () => {
            this._scheduledItems.delete(item);
            if (this._destroyed) {
               reject(new Error('TaskQueueService destroyed before task ran'));
               return;
            }
            this._insertSorted(item);
            this._persist();
            this._notify('enqueued', item);
            slice.events?.emit?.('queue:enqueued', { id: item.id, type: item.type, stats: this.getStats() });
            this._pump();
         };

         if (Number(opts.delay) > 0) {
            this._scheduledItems.add(item);
            this._persist();
            const timer = setTimeout(() => {
               this._timers.delete(timer);
               push();
            }, Number(opts.delay));
            this._timers.add(timer);
         } else {
            push();
         }
      });
   }

   _insertSorted(item) {
      // Higher priority runs first; equal priority preserves FIFO order.
      let idx = this._queue.length;
      for (let i = 0; i < this._queue.length; i++) {
         if (item.priority > this._queue[i].priority) {
            idx = i;
            break;
         }
      }
      this._queue.splice(idx, 0, item);
   }

   // ── Queue Control ──────────────────────────────────────────────

   pause() {
      this._manualPaused = true;
      this._notify('paused');
   }

   resume() {
      if (this._destroyed) return;
      this._manualPaused = false;
      this._notify('resumed');
      this._pump();
   }

   cancel(id) {
      const idx = this._queue.findIndex((t) => t.id === id);
      if (idx === -1) return false;
      const [removed] = this._queue.splice(idx, 1);
      this._persist();
      removed.reject?.(new Error(`Task "${id}" cancelled`));
      this._notify('cancelled', removed);
      this._checkDrain();
      return true;
   }

   retryFailed() {
      if (this._failed.length === 0) return 0;
      const items = this._failed.splice(0, this._failed.length);
      for (const item of items) {
         item.attempts = 0;
         this._insertSorted(item);
      }
      this._persist();
      this._notify('retried');
      this._pump();
      return items.length;
   }

   clear() {
      for (const timer of this._timers) clearTimeout(timer);
      this._timers.clear();
      const scheduled = [...this._scheduledItems];
      this._scheduledItems.clear();
      const dropped = [...scheduled, ...this._queue.splice(0, this._queue.length)];
      this._failed = [];
      for (const t of dropped) {
         t.reject?.(new Error('TaskQueueService cleared'));
      }
      this._persist();
      this._notify('cleared');
      this._checkDrain();
   }

   drain() {
      if (this._queue.length === 0 && this._running.size === 0 && this._timers.size === 0) {
         return Promise.resolve(this.getStats());
      }
      return new Promise((resolve) => {
         this._drainWaiters.push(resolve);
      });
   }

   getStats() {
      return {
         pending: this._queue.length + this._scheduledItems.size,
         running: this._running.size,
         completed: this._completedCount,
         failed: this._failed.length,
         paused: this.paused,
         total: this._queue.length + this._scheduledItems.size + this._running.size + this._completedCount + this._failed.length,
      };
   }

   getFailed() {
      return this._failed.map(({ id, type, payload, attempts, lastError }) => ({
         id, type, payload, attempts, lastError,
      }));
   }

   watch(componentOrFn, maybeFn) {
      let owner = null;
      let fn = null;
      if (typeof componentOrFn === 'function') fn = componentOrFn;
      else if (componentOrFn && typeof maybeFn === 'function') {
         owner = componentOrFn;
         fn = maybeFn;
      }
      if (!fn) return () => {};
      const entry = { owner, fn };
      this._watchers.add(entry);
      return () => { this._watchers.delete(entry); };
   }

   // ── Execution Engine ───────────────────────────────────────────

   _pump() {
      if (this._destroyed || this.paused) return;
      while (this._running.size < this._concurrencyVal && this._queue.length > 0) {
         // Find first runnable task (inline fn or registered handler)
         const idx = this._queue.findIndex((item) => item.fn || this._handlers.has(item.type));
         if (idx === -1) break;
         const [item] = this._queue.splice(idx, 1);
         this._execute(item);
      }
      this._checkDrain();
   }

   async _execute(item) {
      this._running.set(item.id, item);
      item.attempts += 1;
      this._persist();
      this._notify('started', item);
      slice.events?.emit?.('queue:started', { id: item.id, type: item.type, attempt: item.attempts });

      try {
         const runner = item.fn || this._handlers.get(item.type);
         const result = await runner(item.payload, {
            id: item.id,
            type: item.type,
            attempt: item.attempts,
            maxRetries: item.maxRetries,
         });
         this._running.delete(item.id);
         this._completedCount += 1;
         this._persist();
         item.resolve?.(result);
         this._notify('completed', item);
         slice.events?.emit?.('queue:completed', { id: item.id, type: item.type, stats: this.getStats() });
      } catch (err) {
         this._running.delete(item.id);
         if (!this._destroyed && item.attempts <= item.maxRetries) {
            const delay = Math.round(this._retryDelayVal * Math.pow(this._backoffVal, item.attempts - 1));
            this._scheduledItems.add(item);
            this._persist();
            const timer = setTimeout(() => {
               this._timers.delete(timer);
               this._scheduledItems.delete(item);
               if (this._destroyed) return;
               this._insertSorted(item);
               this._persist();
               this._pump();
            }, delay);
            this._timers.add(timer);
            this._notify('retrying', item);
         } else {
            item.lastError = err?.message || String(err);
            this._failed.push(item);
            this._persist();
            item.reject?.(err);
            this._notify('failed', item);
            slice.events?.emit?.('queue:failed', { id: item.id, type: item.type, error: item.lastError, stats: this.getStats() });
         }
      } finally {
         this._pump();
      }
   }

   _checkDrain() {
      if (this._queue.length === 0 && this._running.size === 0 && this._timers.size === 0) {
         const stats = this.getStats();
         if (this._drainWaiters.length > 0) {
            const waiters = this._drainWaiters.splice(0, this._drainWaiters.length);
            for (const resolve of waiters) resolve(stats);
         }
         slice.events?.emit?.('queue:drained', stats);
      }
   }

   // ── Network & Watchers ─────────────────────────────────────────

   _attachNetworkListeners() {
      if (this._netListenersAttached) return;
      this._netListenersAttached = true;

      if (typeof window !== 'undefined') {
         window.addEventListener('online', this._onOnline);
         window.addEventListener('offline', this._onOffline);
      }

      // Also compose with NetworkStatusService's real reachability probes via slice.events.
      if (slice.events && typeof slice.events.subscribe === 'function') {
         const offId = slice.events.subscribe('network:offline', this._onOffline);
         const onId = slice.events.subscribe('network:online', this._onOnline);
         this._netEventSubs.push(['network:offline', offId], ['network:online', onId]);
      }

      if (typeof navigator !== 'undefined' && navigator.onLine === false) {
         this._offlinePaused = true;
      }
   }

   _detachNetworkListeners() {
      if (!this._netListenersAttached) return;
      this._netListenersAttached = false;

      if (typeof window !== 'undefined') {
         window.removeEventListener('online', this._onOnline);
         window.removeEventListener('offline', this._onOffline);
      }

      if (this._netEventSubs.length > 0 && slice.events && typeof slice.events.unsubscribe === 'function') {
         for (const [eventName, subId] of this._netEventSubs) {
            try {
               slice.events.unsubscribe(eventName, subId);
            } catch { /* already unsubscribed */ }
         }
      }
      this._netEventSubs = [];
   }

   _onOffline() {
      if (this._destroyed || this._offlinePaused) return;
      const wasPaused = this.paused;
      this._offlinePaused = true;
      if (!wasPaused) this._notify('paused');
   }

   _onOnline() {
      if (this._destroyed || !this._offlinePaused) return;
      this._offlinePaused = false;
      if (!this._manualPaused) {
         this._notify('resumed');
         this._pump();
      }
   }

   _isOwnerAlive(owner) {
      if (!owner) return true;
      if (owner instanceof Node && !owner.isConnected) return false;
      if (owner.sliceId && slice.controller?.activeComponents && !slice.controller.activeComponents.has(owner.sliceId)) {
         return false;
      }
      return true;
   }

   _notify(event, item = null) {
      const stats = this.getStats();
      for (const entry of [...this._watchers]) {
         if (!this._isOwnerAlive(entry.owner)) {
            this._watchers.delete(entry);
            continue;
         }
         try {
            entry.fn({ event, id: item?.id || null, type: item?.type || '', stats });
         } catch (err) {
            slice.logger?.logError?.('TaskQueueService', 'Watcher threw', err);
         }
      }
   }

   beforeDestroy() {
      this._destroyed = true;
      this._detachNetworkListeners();
      for (const timer of this._timers) clearTimeout(timer);
      this._timers.clear();

      const pending = [...this._scheduledItems, ...this._queue.splice(0, this._queue.length)];
      this._scheduledItems.clear();
      for (const t of pending) {
         t.reject?.(new Error('TaskQueueService destroyed'));
      }

      const waiters = this._drainWaiters.splice(0, this._drainWaiters.length);
      const stats = this.getStats();
      for (const resolve of waiters) resolve(stats);

      this._watchers.clear();
      this._handlers.clear();
   }
}
