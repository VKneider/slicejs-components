// NetworkStatusService — reactive connectivity monitoring, real reachability
// probes, and an offline task queue with automatic reconnect flushing.
//
//   const net = await slice.build('NetworkStatusService', {
//      singleton: true,
//      notifyToast: true,
//      pingUrl: '/health',
//   });
//
//   net.watch(this, (status) => {
//      this.$badge.textContent = status.online ? 'Online' : 'Offline';
//   });
//
//   net.enqueue(() => fetch('/api/draft', { method: 'POST', body }), {
//      key: 'save-draft',
//   });

import { texts } from '../../shared/text/texts.js';

const t = texts('slice.networkStatus', {
   en: {
      offline: 'You are offline',
      online: 'Back online',
      slow: 'Slow connection detected',
   },
   es: {
      offline: 'Sin conexión a internet',
      online: 'Conexión restablecida',
      slow: 'Conexión lenta detectada',
   },
});

const SLOW_EFFECTIVE_TYPES = new Set(['slow-2g', '2g']);

function readConnectionInfo() {
   const nav = typeof navigator !== 'undefined' ? navigator : null;
   const conn = nav && (nav.connection || nav.mozConnection || nav.webkitConnection);
   return {
      effectiveType: typeof conn?.effectiveType === 'string' ? conn.effectiveType : null,
      downlink: Number.isFinite(conn?.downlink) ? conn.downlink : null,
      rtt: Number.isFinite(conn?.rtt) ? conn.rtt : null,
      saveData: conn?.saveData === true,
   };
}

function getConnectionObject() {
   if (typeof navigator === 'undefined') return null;
   return navigator.connection || navigator.mozConnection || navigator.webkitConnection || null;
}

export default class NetworkStatusService {
   static props = {
      pingUrl: { type: 'string', default: '' },
      pingMethod: { type: 'string', default: 'HEAD', allowedValues: ['HEAD', 'GET'] },
      pingTimeout: { type: 'number', default: 5000 },
      pingInterval: { type: 'number', default: 0 },
      notifyToast: { type: 'boolean', default: false },
      autoFlush: { type: 'boolean', default: true },
      maxQueueSize: { type: 'number', default: 100 },
      context: { type: 'string', default: '' },
      contextPath: { type: 'string', default: 'network' },
      texts: { type: 'object', default: null },
      onStatusChange: { type: 'function', default: null },
      onOnline: { type: 'function', default: null },
      onOffline: { type: 'function', default: null },
      onFlush: { type: 'function', default: null },
   };

   constructor(props = {}) {
      slice.controller.setComponentProps(this, props);

      const initialOnline = typeof navigator !== 'undefined' && typeof navigator.onLine === 'boolean'
         ? navigator.onLine
         : true;
      const connInfo = readConnectionInfo();

      this._state = {
         online: initialOnline,
         effectiveType: connInfo.effectiveType,
         downlink: connInfo.downlink,
         rtt: connInfo.rtt,
         saveData: connInfo.saveData,
         lastChangedAt: null,
         lastCheckedAt: null,
      };

      this._watchers = new Set();
      this._queue = [];
      this._flushPromise = null;
      this._pingTimer = null;
      this._pingController = null;
      this._installed = false;
      this._destroyed = false;
      this._toastProvider = null;

      this._boundOnline = this._handleBrowserOnline.bind(this);
      this._boundOffline = this._handleBrowserOffline.bind(this);
      this._boundConnectionChange = this._handleConnectionChange.bind(this);
   }

   async init() {
      if (this._destroyed) return;
      this._installListeners();
      this._syncContext();

      if (this.pingUrl && Number(this.pingInterval) > 0) {
         this.startPolling(Number(this.pingInterval));
      }
   }

   beforeDestroy() {
      this._destroyed = true;
      this.stopPolling();
      this._abortPing();
      this._uninstallListeners();
      this._watchers.clear();
      this.clearQueue();
   }

   // ------------------------------------------------------------------ getters

   get online() {
      return this._state.online;
   }

   get offline() {
      return !this._state.online;
   }

   get status() {
      if (!this._state.online) return 'offline';
      if (this._state.saveData || (this._state.effectiveType && SLOW_EFFECTIVE_TYPES.has(this._state.effectiveType))) {
         return 'slow';
      }
      return 'online';
   }

   get effectiveType() {
      return this._state.effectiveType;
   }

   get downlink() {
      return this._state.downlink;
   }

   get rtt() {
      return this._state.rtt;
   }

   get saveData() {
      return this._state.saveData;
   }

   get lastChangedAt() {
      return this._state.lastChangedAt;
   }

   get pendingCount() {
      return this._queue.length;
   }

   // ------------------------------------------------------------------ public

   /**
    * Return a plain snapshot of the current connectivity state.
    */
   getStatus() {
      return {
         online: this._state.online,
         status: this.status,
         effectiveType: this._state.effectiveType,
         downlink: this._state.downlink,
         rtt: this._state.rtt,
         saveData: this._state.saveData,
         pendingCount: this._queue.length,
         lastChangedAt: this._state.lastChangedAt,
         lastCheckedAt: this._state.lastCheckedAt,
      };
   }

   /**
    * Subscribe to connectivity changes.
    *
    * Supports two call signatures:
    *   watch(component, callback, { immediate = true })
    *   watch(callback, { immediate = true })
    *
    * When a Slice component is passed as the first argument, the subscription is
    * automatically pruned once that component is destroyed.
    *
    * @returns {() => void} unsubscribe function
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
         throw new Error('NetworkStatusService.watch() requires a callback function.');
      }

      const watcher = { owner, callback };
      this._watchers.add(watcher);

      if (options.immediate !== false) {
         try {
            callback(this.getStatus(), null);
         } catch (err) {
            slice.logger?.logError?.('NetworkStatusService', 'Error in watch callback', err);
         }
      }

      return () => {
         this._watchers.delete(watcher);
      };
   }

   /**
    * Verify real network reachability.
    *
    * When `url` or `pingUrl` is provided, sends a cache-busted HTTP request with
    * an AbortController timeout. Otherwise, re-reads `navigator.onLine` and
    * `navigator.connection`.
    *
    * @param {string} [url]
    * @returns {Promise<ReturnType<NetworkStatusService['getStatus']>>}
    */
   async checkNow(url) {
      if (this._destroyed) return this.getStatus();

      const targetUrl = typeof url === 'string' && url.trim() ? url.trim() : (this.pingUrl || '').trim();
      const connInfo = readConnectionInfo();

      if (!targetUrl) {
         const browserOnline = typeof navigator !== 'undefined' && typeof navigator.onLine === 'boolean'
            ? navigator.onLine
            : this._state.online;
         this._state.lastCheckedAt = Date.now();
         this._applyState({ online: browserOnline, ...connInfo });
         return this.getStatus();
      }

      this._abortPing();
      const controller = new AbortController();
      this._pingController = controller;

      const timeoutMs = Number.isFinite(this.pingTimeout) && this.pingTimeout > 0 ? this.pingTimeout : 5000;
      const timer = setTimeout(() => controller.abort(), timeoutMs);

      let reachable = false;
      try {
         const response = await fetch(targetUrl, {
            method: this.pingMethod === 'GET' ? 'GET' : 'HEAD',
            cache: 'no-store',
            signal: controller.signal,
         });
         // Any HTTP response below 500 proves the endpoint is reachable.
         reachable = Boolean(response) && (response.ok || response.type === 'opaque' || response.status < 500);
      } catch {
         reachable = false;
      } finally {
         clearTimeout(timer);
         if (this._pingController === controller) {
            this._pingController = null;
         }
      }

      if (this._destroyed) return this.getStatus();

      this._state.lastCheckedAt = Date.now();
      this._applyState({ online: reachable, ...connInfo });
      return this.getStatus();
   }

   /**
    * Start periodic reachability checks using `pingUrl`.
    * @param {number} [intervalMs]
    */
   startPolling(intervalMs) {
      this.stopPolling();
      if (this._destroyed) return this;

      const interval = Number.isFinite(intervalMs) ? intervalMs : Number(this.pingInterval);
      if (!interval || interval <= 0) return this;

      this._pingTimer = setInterval(() => {
         if (this._destroyed) {
            this.stopPolling();
            return;
         }
         this.checkNow();
      }, interval);

      return this;
   }

   /**
    * Stop periodic reachability checks.
    */
   stopPolling() {
      if (this._pingTimer !== null) {
         clearInterval(this._pingTimer);
         this._pingTimer = null;
      }
      return this;
   }

   /**
    * Queue a task to execute once online (or run immediately if online and
    * `runIfOnline` is not false).
    *
    * @param {() => any | Promise<any>} task
    * @param {{ key?: string, runIfOnline?: boolean, retries?: number, queueOnError?: boolean }} [options]
    * @returns {Promise<any>}
    */
   enqueue(task, options = {}) {
      if (typeof task !== 'function') {
         return Promise.reject(new Error('NetworkStatusService.enqueue() requires a task function.'));
      }
      if (this._destroyed) {
         return Promise.resolve({ cancelled: true });
      }

      const opts = options && typeof options === 'object' ? options : {};
      const runIfOnline = opts.runIfOnline !== false;
      const retries = Number.isFinite(opts.retries) && opts.retries > 0 ? Math.floor(opts.retries) : 0;
      const retryDelay = Number.isFinite(opts.retryDelay) && opts.retryDelay >= 0 ? Math.floor(opts.retryDelay) : 50;
      const key = typeof opts.key === 'string' && opts.key.length > 0 ? opts.key : null;

      if (runIfOnline && this._state.online && !this._flushPromise && this._queue.length === 0) {
         return Promise.resolve()
            .then(() => task())
            .catch((err) => {
               if (opts.queueOnError) {
                  return this._pushQueueEntry(task, { key, retries, retryDelay });
               }
               throw err;
            });
      }

      return this._pushQueueEntry(task, { key, retries, retryDelay });
   }

   /**
    * Execute all queued offline tasks sequentially while online.
    * @returns {Promise<{ total: number, succeeded: number, failed: number, remaining: number, results: Array<any> }>}
    */
   flush() {
      if (this._flushPromise) return this._flushPromise;

      const run = async () => {
         const summary = {
            total: this._queue.length,
            succeeded: 0,
            failed: 0,
            remaining: this._queue.length,
            results: [],
         };

         if (!this._state.online || this._queue.length === 0 || this._destroyed) {
            return summary;
         }

         while (this._queue.length > 0 && this._state.online && !this._destroyed) {
            const entry = this._queue.shift();
            let completed = false;
            let requeuedOffline = false;
            let lastError = null;
            let value;

            const maxAttempts = 1 + (entry.retries || 0);
            for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
               if (this._destroyed) break;
               if (!this._state.online) {
                  requeuedOffline = true;
                  break;
               }
               if (attempt > 0 && entry.retryDelay > 0) {
                  await new Promise((r) => setTimeout(r, entry.retryDelay * attempt));
                  if (this._destroyed) break;
                  if (!this._state.online) {
                     requeuedOffline = true;
                     break;
                  }
               }
               try {
                  value = await entry.task();
                  completed = true;
                  break;
               } catch (err) {
                  lastError = err;
                  if (!this._state.online) {
                     requeuedOffline = true;
                     break;
                  }
               }
            }

            if (requeuedOffline && !this._destroyed) {
               // Connection dropped mid-flush: keep the task at the head of the queue
               // so it runs cleanly once online again.
               this._queue.unshift(entry);
               this._syncContext();
               break;
            }

            if (completed) {
               summary.succeeded += 1;
               summary.results.push({ key: entry.key, ok: true, value });
               entry.resolve(value);
            } else {
               summary.failed += 1;
               summary.results.push({ key: entry.key, ok: false, error: lastError });
               entry.reject(lastError);
            }

            this._syncContext();
         }

         summary.remaining = this._queue.length;
         this._emit('network:flush', summary);
         if (typeof this.onFlush === 'function') {
            try {
               this.onFlush(summary);
            } catch (err) {
               slice.logger?.logError?.('NetworkStatusService', 'Error in onFlush callback', err);
            }
         }
         this._notifyWatchers(this.getStatus(), null);
         return summary;
      };

      this._flushPromise = run().finally(() => {
         this._flushPromise = null;
      });
      return this._flushPromise;
   }

   /**
    * Discard all pending tasks in the offline queue.
    * @returns {number} number of discarded tasks
    */
   clearQueue() {
      const count = this._queue.length;
      if (count === 0) return 0;

      const items = this._queue.splice(0, count);
      for (const entry of items) {
         entry.resolve({ cancelled: true });
      }
      this._syncContext();
      return count;
   }

   // ---------------------------------------------------------------- internals

   _text(key) {
      if (this.texts && typeof this.texts[key] === 'string') {
         return this.texts[key];
      }
      return t(key);
   }

   _pushQueueEntry(task, { key, retries, retryDelay = 50 }) {
      let resolveFn;
      let rejectFn;
      const promise = new Promise((resolve, reject) => {
         resolveFn = resolve;
         rejectFn = reject;
      });

      if (key) {
         const existingIdx = this._queue.findIndex((item) => item.key === key);
         if (existingIdx !== -1) {
            const [replaced] = this._queue.splice(existingIdx, 1);
            replaced.resolve({ superseded: true });
         }
      }

      const limit = Number.isFinite(this.maxQueueSize) && this.maxQueueSize > 0
         ? Math.floor(this.maxQueueSize)
         : 100;

      while (this._queue.length >= limit) {
         const dropped = this._queue.shift();
         dropped?.resolve({ dropped: true });
      }

      this._queue.push({
         key,
         task,
         retries,
         retryDelay,
         resolve: resolveFn,
         reject: rejectFn,
      });

      this._syncContext();
      return promise;
   }

   _installListeners() {
      if (this._installed) return;
      this._installed = true;

      if (typeof window !== 'undefined') {
         window.addEventListener('online', this._boundOnline);
         window.addEventListener('offline', this._boundOffline);
      }

      const conn = getConnectionObject();
      if (conn && typeof conn.addEventListener === 'function') {
         conn.addEventListener('change', this._boundConnectionChange);
      }
   }

   _uninstallListeners() {
      if (!this._installed) return;
      this._installed = false;

      if (typeof window !== 'undefined') {
         window.removeEventListener('online', this._boundOnline);
         window.removeEventListener('offline', this._boundOffline);
      }

      const conn = getConnectionObject();
      if (conn && typeof conn.removeEventListener === 'function') {
         conn.removeEventListener('change', this._boundConnectionChange);
      }
   }

   _abortPing() {
      if (this._pingController) {
         this._pingController.abort();
         this._pingController = null;
      }
   }

   _handleBrowserOnline() {
      if (this._destroyed) return;
      this._applyState({ online: true, ...readConnectionInfo() });
   }

   _handleBrowserOffline() {
      if (this._destroyed) return;
      this._applyState({ online: false, ...readConnectionInfo() });
   }

   _handleConnectionChange() {
      if (this._destroyed) return;
      const online = typeof navigator !== 'undefined' && typeof navigator.onLine === 'boolean'
         ? navigator.onLine
         : this._state.online;
      this._applyState({ online, ...readConnectionInfo() });
   }

   _applyState(next) {
      const prev = this.getStatus();
      const onlineChanged = prev.online !== next.online;
      const metaChanged =
         prev.effectiveType !== next.effectiveType ||
         prev.downlink !== next.downlink ||
         prev.rtt !== next.rtt ||
         prev.saveData !== next.saveData;

      if (!onlineChanged && !metaChanged) return;

      this._state.online = next.online;
      this._state.effectiveType = next.effectiveType;
      this._state.downlink = next.downlink;
      this._state.rtt = next.rtt;
      this._state.saveData = next.saveData;
      if (onlineChanged) {
         this._state.lastChangedAt = Date.now();
      }

      const current = this.getStatus();
      this._syncContext();
      this._notifyWatchers(current, prev);
      this._emit('network:change', current);

      if (typeof this.onStatusChange === 'function') {
         try {
            this.onStatusChange(current, prev);
         } catch (err) {
            slice.logger?.logError?.('NetworkStatusService', 'Error in onStatusChange callback', err);
         }
      }

      if (onlineChanged) {
         if (current.online) {
            this._emit('network:online', current);
            if (typeof this.onOnline === 'function') {
               try {
                  this.onOnline(current);
               } catch (err) {
                  slice.logger?.logError?.('NetworkStatusService', 'Error in onOnline callback', err);
               }
            }
            if (this.notifyToast) {
               this._showToast(this._text('online'), 'success');
            }
            if (this.autoFlush && this._queue.length > 0) {
               this.flush();
            }
         } else {
            this._emit('network:offline', current);
            if (typeof this.onOffline === 'function') {
               try {
                  this.onOffline(current);
               } catch (err) {
                  slice.logger?.logError?.('NetworkStatusService', 'Error in onOffline callback', err);
               }
            }
            if (this.notifyToast) {
               this._showToast(this._text('offline'), 'warning');
            }
         }
      }
   }

   _alive(owner) {
      if (!owner) return true;
      if (!owner.sliceId) return true;
      return slice.controller?.activeComponents?.get(owner.sliceId) === owner;
   }

   _notifyWatchers(current, prev) {
      for (const watcher of [...this._watchers]) {
         if (!this._alive(watcher.owner)) {
            this._watchers.delete(watcher);
            continue;
         }
         try {
            watcher.callback(current, prev);
         } catch (err) {
            slice.logger?.logError?.('NetworkStatusService', 'Error in watch callback', err);
         }
      }
   }

   _emit(eventName, payload) {
      try {
         slice.events?.emit?.(eventName, payload);
      } catch (err) {
         slice.logger?.logError?.('NetworkStatusService', `Error emitting ${eventName}`, err);
      }
   }

   _syncContext() {
      if (!this.context) return;
      try {
         if (!slice.context?.has?.(this.context)) return;
         const snapshot = this.getStatus();
         if (this.contextPath) {
            slice.context.patch(this.context, { [this.contextPath]: snapshot });
         } else {
            slice.context.patch(this.context, snapshot);
         }
      } catch {
         // Context may not exist yet or may be torn down during navigation.
      }
   }

   async _showToast(message, type) {
      if (this._destroyed || !message) return;
      try {
         if (!this._toastProvider) {
            this._toastProvider =
               slice.getComponent?.('ToastProvider') ||
               (await slice.build('ToastProvider', { singleton: true }));
         }
         if (!this._destroyed && this._toastProvider?.show) {
            this._toastProvider.show(message, { type });
         }
      } catch {
         // ToastProvider is optional; ignore if unavailable.
      }
   }
}
