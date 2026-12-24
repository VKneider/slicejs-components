// User inactivity detection service with configurable timeout, pre-idle warning,
// throttled activity tracking, visibility-change reconciliation, and event hooks.

const DEFAULT_EVENTS = ['pointerdown', 'pointermove', 'keydown', 'scroll', 'touchstart'];

export default class IdleService {
   static props = {
      timeout: { type: 'number', default: 300000 },
      warningBefore: { type: 'number', default: 0 },
      events: { type: 'array', default: DEFAULT_EVENTS },
      throttle: { type: 'number', default: 500 },
      autoStart: { type: 'boolean', default: true },
      onWarning: { type: 'function', default: null },
      onIdle: { type: 'function', default: null },
      onActive: { type: 'function', default: null },
   };

   constructor(props = {}) {
      this._timeoutMs = 300000;
      this._warningBeforeMs = 0;
      this._eventNames = [...DEFAULT_EVENTS];
      this._throttleMs = 500;
      this._autoStartFlag = true;
      this._warningCb = null;
      this._idleCb = null;
      this._activeCb = null;

      this._running = false;
      this._isIdle = false;
      this._isWarning = false;
      this._lastActiveAt = Date.now();
      this._lastEventAt = 0;
      this._warnTimer = null;
      this._idleTimer = null;
      this._watchers = new Set();
      this._boundEvents = [];
      this._destroyed = false;

      this._handleActivity = this._handleActivity.bind(this);
      this._handleVisibility = this._handleVisibility.bind(this);

      slice.controller.setComponentProps(this, props || {});
      if (this._autoStartFlag) {
         this.start();
      }
   }

   // ── Props ──────────────────────────────────────────────────────

   get timeout() { return this._timeoutMs; }
   set timeout(value) {
      const n = Number(value);
      if (!Number.isFinite(n) || n <= 0) return;
      this._timeoutMs = Math.max(50, Math.floor(n));
      if (this._running) this._scheduleTimers();
   }

   get warningBefore() { return this._warningBeforeMs; }
   set warningBefore(value) {
      const n = Number(value);
      this._warningBeforeMs = Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
      if (this._running) this._scheduleTimers();
   }

   get events() { return [...this._eventNames]; }
   set events(value) {
      if (!Array.isArray(value) || value.length === 0) return;
      this._eventNames = value.filter((e) => typeof e === 'string' && e.length > 0);
      if (this._running) {
         this._detachListeners();
         this._attachListeners();
      }
   }

   get throttle() { return this._throttleMs; }
   set throttle(value) {
      const n = Number(value);
      this._throttleMs = Number.isFinite(n) && n >= 0 ? Math.floor(n) : 500;
   }

   get autoStart() { return this._autoStartFlag; }
   set autoStart(value) { this._autoStartFlag = value !== false; }

   get onWarning() { return this._warningCb; }
   set onWarning(value) { this._warningCb = typeof value === 'function' ? value : null; }

   get onIdle() { return this._idleCb; }
   set onIdle(value) { this._idleCb = typeof value === 'function' ? value : null; }

   get onActive() { return this._activeCb; }
   set onActive(value) { this._activeCb = typeof value === 'function' ? value : null; }

   // ── State Getters ──────────────────────────────────────────────

   get idle() { return this._isIdle; }
   get warning() { return this._isWarning; }
   get running() { return this._running; }
   get lastActiveAt() { return this._lastActiveAt; }

   get remainingMs() {
      if (!this._running) return this._timeoutMs;
      if (this._isIdle) return 0;
      return Math.max(0, this._timeoutMs - (Date.now() - this._lastActiveAt));
   }

   getStatus() {
      const state = this._isIdle ? 'idle' : (this._isWarning ? 'warning' : 'active');
      return {
         state,
         idle: this._isIdle,
         warning: this._isWarning,
         running: this._running,
         remainingMs: this.remainingMs,
         lastActiveAt: this._lastActiveAt,
      };
   }

   // ── Public API ─────────────────────────────────────────────────

   start() {
      if (this._destroyed || this._running) return;
      this._running = true;
      this._isIdle = false;
      this._isWarning = false;
      this._lastActiveAt = Date.now();
      this._attachListeners();
      this._scheduleTimers();
   }

   stop() {
      this._running = false;
      this._clearTimers();
      this._detachListeners();
   }

   reset() {
      if (this._destroyed) return;
      const wasInactive = this._isIdle || this._isWarning;
      this._lastActiveAt = Date.now();
      this._isIdle = false;
      this._isWarning = false;
      if (this._running) this._scheduleTimers();
      if (wasInactive) {
         const status = this.getStatus();
         this._activeCb?.(status);
         this._notifyWatchers(status);
         slice.events?.emit?.('idle:active', status);
      }
   }

   watch(componentOrFn, maybeFn) {
      let owner = null;
      let fn = null;
      if (typeof componentOrFn === 'function') {
         fn = componentOrFn;
      } else if (componentOrFn && typeof maybeFn === 'function') {
         owner = componentOrFn;
         fn = maybeFn;
      }
      if (!fn) return () => {};
      const entry = { owner, fn };
      this._watchers.add(entry);
      return () => {
         this._watchers.delete(entry);
      };
   }

   // ── Internal Timers & Listeners ────────────────────────────────

   _attachListeners() {
      if (typeof window === 'undefined') return;
      this._boundEvents = [...this._eventNames];
      for (const evt of this._boundEvents) {
         window.addEventListener(evt, this._handleActivity, { passive: true, capture: true });
      }
      if (typeof document !== 'undefined') {
         document.addEventListener('visibilitychange', this._handleVisibility);
      }
   }

   _detachListeners() {
      if (typeof window !== 'undefined') {
         for (const evt of this._boundEvents) {
            window.removeEventListener(evt, this._handleActivity, { capture: true });
         }
      }
      this._boundEvents = [];
      if (typeof document !== 'undefined') {
         document.removeEventListener('visibilitychange', this._handleVisibility);
      }
   }

   _clearTimers() {
      if (this._warnTimer !== null) {
         clearTimeout(this._warnTimer);
         this._warnTimer = null;
      }
      if (this._idleTimer !== null) {
         clearTimeout(this._idleTimer);
         this._idleTimer = null;
      }
   }

   _scheduleTimers() {
      this._clearTimers();
      if (!this._running || this._destroyed) return;
      const elapsed = Date.now() - this._lastActiveAt;
      const remaining = Math.max(0, this._timeoutMs - elapsed);

      if (this._warningBeforeMs > 0 && this._warningBeforeMs < this._timeoutMs && !this._isWarning && !this._isIdle) {
         const warnDelay = Math.max(0, remaining - this._warningBeforeMs);
         this._warnTimer = setTimeout(() => this._triggerWarning(), warnDelay);
      }

      if (!this._isIdle) {
         this._idleTimer = setTimeout(() => this._triggerIdle(), remaining);
      }
   }

   _triggerWarning() {
      if (this._destroyed || !this._running || this._isIdle || this._isWarning) return;
      this._isWarning = true;
      const status = this.getStatus();
      this._warningCb?.(status);
      this._notifyWatchers(status);
      slice.events?.emit?.('idle:warning', status);
   }

   _triggerIdle() {
      if (this._destroyed || !this._running || this._isIdle) return;
      this._isWarning = false;
      this._isIdle = true;
      this._clearTimers();
      const status = this.getStatus();
      this._idleCb?.(status);
      this._notifyWatchers(status);
      slice.events?.emit?.('idle:idle', status);
   }

   _handleActivity() {
      if (!this._running || this._destroyed) return;
      const now = Date.now();
      if (!this._isIdle && !this._isWarning && now - this._lastEventAt < this._throttleMs) {
         return;
      }
      this._lastEventAt = now;
      this.reset();
   }

   _handleVisibility() {
      if (!this._running || this._destroyed || document.visibilityState !== 'visible') return;
      const elapsed = Date.now() - this._lastActiveAt;
      if (elapsed >= this._timeoutMs) {
         this._triggerIdle();
      } else if (this._warningBeforeMs > 0 && elapsed >= this._timeoutMs - this._warningBeforeMs) {
         this._triggerWarning();
         this._scheduleTimers();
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

   _notifyWatchers(status) {
      for (const entry of [...this._watchers]) {
         if (!this._isOwnerAlive(entry.owner)) {
            this._watchers.delete(entry);
            continue;
         }
         try {
            entry.fn(status);
         } catch (err) {
            slice.logger?.logError?.('IdleService', 'Watcher threw', err);
         }
      }
   }

   beforeDestroy() {
      this._destroyed = true;
      this.stop();
      this._watchers.clear();
   }
}
