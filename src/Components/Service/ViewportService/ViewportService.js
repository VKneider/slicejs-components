// Headless responsive viewport, media-query, ResizeObserver, IntersectionObserver,
// and scroll-spy service with automatic teardown on beforeDestroy().

const DEFAULT_BREAKPOINTS = Object.freeze({
   xs: 0,
   sm: 640,
   md: 768,
   lg: 1024,
   xl: 1280,
   '2xl': 1536,
});

function resolveElement(target) {
   if (!target) return null;
   if (typeof target === 'string') {
      return typeof document !== 'undefined' ? document.querySelector(target) : null;
   }
   return target instanceof Element ? target : null;
}

function resolveElements(targets) {
   if (!targets) return [];
   if (typeof targets === 'string') {
      return typeof document !== 'undefined' ? Array.from(document.querySelectorAll(targets)) : [];
   }
   if (targets instanceof Element) return [targets];
   if (typeof targets[Symbol.iterator] === 'function') {
      return Array.from(targets).filter((el) => el instanceof Element);
   }
   return [];
}

function safeMatchMedia(query) {
   if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return null;
   try {
      return window.matchMedia(query);
   } catch {
      return null;
   }
}

export default class ViewportService {
   static props = {
      breakpoints: { type: 'object', default: DEFAULT_BREAKPOINTS },
      throttle: { type: 'number', default: 100 },
      emitEvents: { type: 'boolean', default: true },
      onChange: { type: 'function', default: null },
      onBreakpointChange: { type: 'function', default: null },
   };

   constructor(props = {}) {
      this._breakpoints = { ...DEFAULT_BREAKPOINTS };
      this._sortedBreakpoints = this._sortBreakpoints(this._breakpoints);
      this._throttleMs = 100;
      this._emitEvents = true;
      this._onChangeCb = null;
      this._onBreakpointCb = null;

      this._watchers = new Set();
      this._mediaCleanups = new Set();
      this._observerCleanups = new Set();
      this._throttleTimer = null;
      this._lastEmitAt = 0;
      this._destroyed = false;

      this._handleResize = this._handleResize.bind(this);
      this._handlePreferenceChange = this._handlePreferenceChange.bind(this);

      slice.controller.setComponentProps(this, props || {});

      this._snapshot = this._measure();
      this._attachListeners();
   }

   // ── Props ──────────────────────────────────────────────────────

   get breakpoints() { return { ...this._breakpoints }; }
   set breakpoints(value) {
      if (!value || typeof value !== 'object') return;
      const cleaned = {};
      for (const [key, px] of Object.entries(value)) {
         const num = Number(px);
         if (key && Number.isFinite(num) && num >= 0) {
            cleaned[key] = num;
         }
      }
      if (Object.keys(cleaned).length === 0) return;
      this._breakpoints = cleaned;
      this._sortedBreakpoints = this._sortBreakpoints(cleaned);
      if (this._snapshot) {
         this._sync(true);
      }
   }

   get throttle() { return this._throttleMs; }
   set throttle(value) {
      const n = Number(value);
      this._throttleMs = Number.isFinite(n) && n >= 0 ? Math.floor(n) : 100;
   }

   get emitEvents() { return this._emitEvents; }
   set emitEvents(value) { this._emitEvents = value !== false; }

   get onChange() { return this._onChangeCb; }
   set onChange(value) { this._onChangeCb = typeof value === 'function' ? value : null; }

   get onBreakpointChange() { return this._onBreakpointCb; }
   set onBreakpointChange(value) { this._onBreakpointCb = typeof value === 'function' ? value : null; }

   // ── State Getters ──────────────────────────────────────────────

   get width() { return this._snapshot.width; }
   get height() { return this._snapshot.height; }
   get visualWidth() { return this._snapshot.visualWidth; }
   get visualHeight() { return this._snapshot.visualHeight; }
   get scale() { return this._snapshot.scale; }
   get keyboardOpen() { return this._snapshot.keyboardOpen; }
   get breakpoint() { return this._snapshot.breakpoint; }
   get orientation() { return this._snapshot.orientation; }
   get dpr() { return this._snapshot.dpr; }
   get reducedMotion() { return this._snapshot.reducedMotion; }
   get colorScheme() { return this._snapshot.colorScheme; }
   get coarsePointer() { return this._snapshot.coarsePointer; }

   getSnapshot() {
      return { ...this._snapshot };
   }

   // ── Breakpoint Helpers ─────────────────────────────────────────

   is(name) {
      return this._snapshot.breakpoint === name;
   }

   isAtLeast(name) {
      const min = this._breakpoints[name];
      if (!Number.isFinite(min)) return false;
      return this._snapshot.width >= min;
   }

   up(name) {
      return this.isAtLeast(name);
   }

   isBelow(name) {
      const max = this._breakpoints[name];
      if (!Number.isFinite(max)) return false;
      return this._snapshot.width < max;
   }

   down(name) {
      return this.isBelow(name);
   }

   between(minName, maxName) {
      return this.isAtLeast(minName) && this.isBelow(maxName);
   }

   // ── Media Query Subscriptions ──────────────────────────────────

   matchMedia(query, callback = null) {
      const mql = safeMatchMedia(query);
      if (!mql) {
         return { matches: false, query, unwatch: () => {} };
      }

      if (typeof callback !== 'function') {
         return { matches: Boolean(mql.matches), query, unwatch: () => {} };
      }

      const handler = (event) => {
         if (this._destroyed) return;
         try {
            callback(Boolean(event.matches), event);
         } catch (err) {
            slice.logger?.logError?.('ViewportService', 'matchMedia callback threw', err);
         }
      };

      if (typeof mql.addEventListener === 'function') {
         mql.addEventListener('change', handler);
      } else if (typeof mql.addListener === 'function') {
         mql.addListener(handler);
      }

      let active = true;
      const cleanup = () => {
         if (!active) return;
         active = false;
         if (typeof mql.removeEventListener === 'function') {
            mql.removeEventListener('change', handler);
         } else if (typeof mql.removeListener === 'function') {
            mql.removeListener(handler);
         }
         this._mediaCleanups.delete(cleanup);
      };

      this._mediaCleanups.add(cleanup);
      return { matches: Boolean(mql.matches), query, unwatch: cleanup };
   }

   // ── Element Observers ──────────────────────────────────────────

   observeResize(target, callback) {
      const el = resolveElement(target);
      if (!el || typeof callback !== 'function' || typeof ResizeObserver === 'undefined') {
         return () => {};
      }

      const observer = new ResizeObserver((entries) => {
         if (this._destroyed) return;
         for (const entry of entries) {
            const rect = entry.contentRect;
            try {
               callback({
                  width: rect.width,
                  height: rect.height,
                  contentRect: rect,
                  entry,
                  target: entry.target,
               });
            } catch (err) {
               slice.logger?.logError?.('ViewportService', 'observeResize callback threw', err);
            }
         }
      });

      observer.observe(el);

      let active = true;
      const unobserve = () => {
         if (!active) return;
         active = false;
         observer.disconnect();
         this._observerCleanups.delete(unobserve);
      };

      this._observerCleanups.add(unobserve);
      return unobserve;
   }

   observeIntersection(targets, callback, options = {}) {
      const elements = resolveElements(targets);
      if (elements.length === 0 || typeof callback !== 'function' || typeof IntersectionObserver === 'undefined') {
         return () => {};
      }

      const { once = false, root = null, rootMargin = '0px', threshold = 0 } = options || {};

      let observer = null;
      let active = true;

      const unobserve = () => {
         if (!active) return;
         active = false;
         observer?.disconnect();
         this._observerCleanups.delete(unobserve);
      };

      observer = new IntersectionObserver(
         (entries) => {
            if (this._destroyed || !active) return;
            for (const entry of entries) {
               try {
                  callback({
                     isIntersecting: entry.isIntersecting,
                     intersectionRatio: entry.intersectionRatio,
                     entry,
                     target: entry.target,
                  });
               } catch (err) {
                  slice.logger?.logError?.('ViewportService', 'observeIntersection callback threw', err);
               }
               if (once && entry.isIntersecting) {
                  observer.unobserve(entry.target);
               }
            }
         },
         { root, rootMargin, threshold }
      );

      for (const el of elements) {
         observer.observe(el);
      }

      this._observerCleanups.add(unobserve);
      return unobserve;
   }

   scrollSpy(targets, callback, options = {}) {
      const elements = resolveElements(targets);
      if (elements.length === 0 || typeof callback !== 'function' || typeof IntersectionObserver === 'undefined') {
         return () => {};
      }

      const {
         root = null,
         rootMargin = '0px 0px -40% 0px',
         threshold = [0, 0.25, 0.5, 0.75, 1],
      } = options || {};

      const ratios = new Map();
      let lastActive = null;

      return this.observeIntersection(
         elements,
         ({ target, isIntersecting, intersectionRatio }) => {
            ratios.set(target, isIntersecting ? intersectionRatio : 0);

            let bestEl = null;
            let bestRatio = 0;
            for (const el of elements) {
               const r = ratios.get(el) || 0;
               if (r > bestRatio) {
                  bestRatio = r;
                  bestEl = el;
               }
            }

            if (bestEl && bestEl !== lastActive) {
               lastActive = bestEl;
               const index = elements.indexOf(bestEl);
               try {
                  callback(bestEl, index);
               } catch (err) {
                  slice.logger?.logError?.('ViewportService', 'scrollSpy callback threw', err);
               }
            }
         },
         { root, rootMargin, threshold }
      );
   }

   // ── Watchers & Manual Sync ─────────────────────────────────────

   watch(componentOrListener, listenerOrOptions = {}, maybeOptions = {}) {
      let owner = null;
      let listener = null;
      let options = {};

      if (typeof componentOrListener === 'function') {
         listener = componentOrListener;
         options = listenerOrOptions && typeof listenerOrOptions === 'object' ? listenerOrOptions : {};
         owner = options.owner || null;
      } else if (componentOrListener && typeof listenerOrOptions === 'function') {
         owner = componentOrListener;
         listener = listenerOrOptions;
         options = maybeOptions && typeof maybeOptions === 'object' ? maybeOptions : {};
      }

      if (typeof listener !== 'function') return () => {};
      const entry = { fn: listener, owner };
      this._watchers.add(entry);
      if (options.immediate) {
         try {
            listener(this.getSnapshot());
         } catch (err) {
            slice.logger?.logError?.('ViewportService', 'Immediate watcher threw', err);
         }
      }
      return () => this._watchers.delete(entry);
   }

   refresh() {
      if (this._destroyed) return this.getSnapshot();
      this._sync(false);
      return this.getSnapshot();
   }

   // ── Internals ──────────────────────────────────────────────────

   _sortBreakpoints(bpMap) {
      return Object.entries(bpMap).sort((a, b) => a[1] - b[1]);
   }

   _resolveBreakpoint(width) {
      let active = this._sortedBreakpoints[0]?.[0] || 'xs';
      for (const [name, minPx] of this._sortedBreakpoints) {
         if (width >= minPx) {
            active = name;
         }
      }
      return active;
   }

   _measure() {
      const hasWin = typeof window !== 'undefined';
      const width = hasWin ? Math.round(window.innerWidth || 0) : 0;
      const height = hasWin ? Math.round(window.innerHeight || 0) : 0;
      const vv = hasWin ? window.visualViewport : null;
      const visualWidth = vv ? Math.round(vv.width) : width;
      const visualHeight = vv ? Math.round(vv.height) : height;
      const scale = vv && Number.isFinite(vv.scale) ? vv.scale : 1;
      const keyboardOpen = vv ? (height - visualHeight > 150 && scale <= 1.05) : false;
      const dpr = hasWin && Number.isFinite(window.devicePixelRatio) ? window.devicePixelRatio : 1;
      const orientation = width >= height ? 'landscape' : 'portrait';
      const reducedMotion = Boolean(safeMatchMedia('(prefers-reduced-motion: reduce)')?.matches);
      const colorScheme = safeMatchMedia('(prefers-color-scheme: dark)')?.matches ? 'dark' : 'light';
      const coarsePointer = Boolean(safeMatchMedia('(pointer: coarse)')?.matches);

      return {
         width,
         height,
         visualWidth,
         visualHeight,
         scale,
         keyboardOpen,
         breakpoint: this._resolveBreakpoint(width),
         orientation,
         dpr,
         reducedMotion,
         colorScheme,
         coarsePointer,
      };
   }

   _attachListeners() {
      if (typeof window === 'undefined') return;
      window.addEventListener('resize', this._handleResize, { passive: true });
      window.addEventListener('orientationchange', this._handleResize, { passive: true });

      if (window.visualViewport) {
         window.visualViewport.addEventListener('resize', this._handleResize, { passive: true });
      }

      const prefQueries = [
         '(prefers-reduced-motion: reduce)',
         '(prefers-color-scheme: dark)',
         '(pointer: coarse)',
      ];
      for (const q of prefQueries) {
         this.matchMedia(q, this._handlePreferenceChange);
      }
   }

   _detachListeners() {
      if (this._throttleTimer) {
         clearTimeout(this._throttleTimer);
         this._throttleTimer = null;
      }

      if (typeof window !== 'undefined') {
         window.removeEventListener('resize', this._handleResize);
         window.removeEventListener('orientationchange', this._handleResize);
         if (window.visualViewport) {
            window.visualViewport.removeEventListener('resize', this._handleResize);
         }
      }

      for (const cleanup of [...this._mediaCleanups]) cleanup();
      this._mediaCleanups.clear();

      for (const cleanup of [...this._observerCleanups]) cleanup();
      this._observerCleanups.clear();
   }

   _handleResize() {
      if (this._destroyed) return;
      if (this._throttleMs <= 0) {
         this._sync(false);
         return;
      }
      const now = Date.now();
      const elapsed = now - this._lastEmitAt;
      if (elapsed >= this._throttleMs) {
         this._lastEmitAt = now;
         this._sync(false);
      } else if (!this._throttleTimer) {
         this._throttleTimer = setTimeout(() => {
            this._throttleTimer = null;
            this._lastEmitAt = Date.now();
            this._sync(false);
         }, this._throttleMs - elapsed);
      }
   }

   _handlePreferenceChange() {
      if (this._destroyed) return;
      this._sync(false);
   }

   _hasChanged(prev, next) {
      return (
         prev.width !== next.width ||
         prev.height !== next.height ||
         prev.visualWidth !== next.visualWidth ||
         prev.visualHeight !== next.visualHeight ||
         prev.keyboardOpen !== next.keyboardOpen ||
         prev.breakpoint !== next.breakpoint ||
         prev.orientation !== next.orientation ||
         prev.reducedMotion !== next.reducedMotion ||
         prev.colorScheme !== next.colorScheme ||
         prev.coarsePointer !== next.coarsePointer
      );
   }

   _sync(force = false) {
      if (this._destroyed) return;
      const prev = this._snapshot;
      const next = this._measure();
      if (!force && !this._hasChanged(prev, next)) return;

      this._snapshot = next;
      const snap = this.getSnapshot();

      this._onChangeCb?.(snap, prev);
      this._notifyWatchers(snap);

      if (this._emitEvents) {
         slice.events?.emit?.('viewport:change', snap);
      }

      if (prev.breakpoint !== next.breakpoint) {
         this._onBreakpointCb?.(next.breakpoint, prev.breakpoint, snap);
         if (this._emitEvents) {
            slice.events?.emit?.('viewport:breakpoint', {
               breakpoint: next.breakpoint,
               previous: prev.breakpoint,
               snapshot: snap,
            });
         }
      }

      if (prev.orientation !== next.orientation && this._emitEvents) {
         slice.events?.emit?.('viewport:orientation', {
            orientation: next.orientation,
            previous: prev.orientation,
            snapshot: snap,
         });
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

   _notifyWatchers(snap) {
      for (const entry of [...this._watchers]) {
         if (!this._isOwnerAlive(entry.owner)) {
            this._watchers.delete(entry);
            continue;
         }
         try {
            entry.fn(snap);
         } catch (err) {
            slice.logger?.logError?.('ViewportService', 'Watcher threw', err);
         }
      }
   }

   beforeDestroy() {
      this._destroyed = true;
      this._detachListeners();
      this._watchers.clear();
   }
}
