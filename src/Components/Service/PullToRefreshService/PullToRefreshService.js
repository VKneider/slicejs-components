import { texts } from '../../shared/text/texts.js';

// Headless pull-to-refresh service (DragDropService / InfiniteScrollService pattern).
// Attach to any scrollable container to add touch/pointer pull-to-refresh logic without
// repeating gesture math. Set `indicator: false` for a 100% custom UI driven by `onPull`.

const TEXTS = {
   pull: 'Pull to refresh',
   release: 'Release to refresh',
   refreshing: 'Refreshing…',
};

const ES = {
   pull: 'Desliza para actualizar',
   release: 'Suelta para actualizar',
   refreshing: 'Actualizando…',
};

const t = texts('slice.pullToRefresh', { en: TEXTS, es: ES });

export default class PullToRefreshService {
   static props = {
      threshold: { type: 'number', default: 72 },
      maxPull: { type: 'number', default: 130 },
      resistance: { type: 'number', default: 0.5 },
      indicator: { type: 'boolean', default: true },
      pullText: { type: 'string', default: '' },
      releaseText: { type: 'string', default: '' },
      refreshingText: { type: 'string', default: '' },
   };

   constructor(props = {}) {
      this._defaultThreshold = 72;
      this._defaultMaxPull = 130;
      this._defaultResistance = 0.5;
      this._defaultIndicator = true;
      this._defaultPullText = '';
      this._defaultReleaseText = '';
      this._defaultRefreshingText = '';
      this._bindings = new Map();
      this._destroyed = false;

      slice.controller.setComponentProps(this, props || {});
   }

   // ── Props ──────────────────────────────────────────────────────

   get threshold() { return this._defaultThreshold; }
   set threshold(v) {
      const n = Number(v);
      if (Number.isFinite(n) && n > 10) this._defaultThreshold = n;
   }

   get maxPull() { return this._defaultMaxPull; }
   set maxPull(v) {
      const n = Number(v);
      if (Number.isFinite(n) && n > 20) this._defaultMaxPull = n;
   }

   get resistance() { return this._defaultResistance; }
   set resistance(v) {
      const n = Number(v);
      if (Number.isFinite(n) && n > 0 && n <= 1) this._defaultResistance = n;
   }

   get indicator() { return this._defaultIndicator; }
   set indicator(v) { this._defaultIndicator = v !== false; }

   get pullText() { return this._defaultPullText; }
   set pullText(v) { this._defaultPullText = typeof v === 'string' ? v : ''; }

   get releaseText() { return this._defaultReleaseText; }
   set releaseText(v) { this._defaultReleaseText = typeof v === 'string' ? v : ''; }

   get refreshingText() { return this._defaultRefreshingText; }
   set refreshingText(v) { this._defaultRefreshingText = typeof v === 'string' ? v : ''; }

   get activeCount() { return this._bindings.size; }

   // ── Public API ─────────────────────────────────────────────────

   attach(container, options = {}) {
      if (this._destroyed || !container || typeof container.addEventListener !== 'function') {
         return { detach: () => {}, refresh: async () => {} };
      }

      if (this._bindings.has(container)) {
         this.detach(container);
      }

      const cfg = {
         onRefresh: typeof options.onRefresh === 'function' ? options.onRefresh : null,
         onPull: typeof options.onPull === 'function' ? options.onPull : null,
         threshold: Number.isFinite(options.threshold) && options.threshold > 10 ? options.threshold : this._defaultThreshold,
         maxPull: Number.isFinite(options.maxPull) && options.maxPull > 20 ? options.maxPull : this._defaultMaxPull,
         resistance: Number.isFinite(options.resistance) && options.resistance > 0 && options.resistance <= 1
            ? options.resistance
            : this._defaultResistance,
         indicator: options.indicator !== undefined ? options.indicator !== false : this._defaultIndicator,
         pullText: options.pullText || this._defaultPullText || t('pull'),
         releaseText: options.releaseText || this._defaultReleaseText || t('release'),
         refreshingText: options.refreshingText || this._defaultRefreshingText || t('refreshing'),
         owner: options.owner || null,
      };

      const state = {
         container,
         cfg,
         pointerId: null,
         startY: 0,
         startX: 0,
         pulling: false,
         distance: 0,
         phase: 'idle',
         refreshing: false,
         indicatorEl: null,
         arrowEl: null,
         labelEl: null,
      };

      const prevOverscrollY = container instanceof HTMLElement ? container.style.overscrollBehaviorY : null;
      if (container instanceof HTMLElement && !prevOverscrollY) {
         container.style.overscrollBehaviorY = 'contain';
      }

      if (cfg.indicator && container instanceof HTMLElement) {
         this._mountIndicator(state);
      }

      const isOwnerAlive = () => {
         const o = cfg.owner;
         if (!o) return true;
         if (o instanceof Node && !o.isConnected) return false;
         if (o.sliceId && slice.controller?.activeComponents && !slice.controller.activeComponents.has(o.sliceId)) {
            return false;
         }
         return true;
      };

      const emitPull = (distance, phase) => {
         state.distance = distance;
         state.phase = phase;
         const progress = Math.max(0, Math.min(1, distance / cfg.threshold));
         this._updateIndicator(state, distance, progress, phase);
         if (cfg.onPull) {
            try {
               cfg.onPull({ distance, progress, state: phase, container });
            } catch (err) {
               slice.logger?.logError?.('PullToRefreshService', 'onPull threw', err);
            }
         }
      };

      const runRefresh = async () => {
         if (state.refreshing || this._destroyed) return;
         state.refreshing = true;
         emitPull(Math.min(cfg.threshold, 52), 'refreshing');
         try {
            if (cfg.onRefresh) await cfg.onRefresh({ container });
         } catch (err) {
            slice.logger?.logError?.('PullToRefreshService', 'onRefresh threw', err);
         } finally {
            state.refreshing = false;
            if (!this._destroyed && this._bindings.has(container)) {
               emitPull(0, 'done');
               emitPull(0, 'idle');
            }
         }
      };

      const isAtTop = () => {
         if (container === window || container === document) {
            return (window.scrollY || document.documentElement.scrollTop || 0) <= 0;
         }
         return (container.scrollTop || 0) <= 0;
      };

      let windowBound = false;
      const bindWindow = () => {
         if (windowBound || typeof window === 'undefined') return;
         windowBound = true;
         window.addEventListener('pointermove', onPointerMove, { passive: true });
         window.addEventListener('pointerup', onPointerEnd);
         window.addEventListener('pointercancel', onPointerEnd);
      };
      const unbindWindow = () => {
         if (!windowBound || typeof window === 'undefined') return;
         windowBound = false;
         window.removeEventListener('pointermove', onPointerMove);
         window.removeEventListener('pointerup', onPointerEnd);
         window.removeEventListener('pointercancel', onPointerEnd);
      };

      const onPointerDown = (e) => {
         if (!isOwnerAlive()) {
            this.detach(container);
            return;
         }
         if (state.refreshing) return;
         if (e.button !== undefined && e.button !== 0) return;
         if (!isAtTop()) return;
         state.pointerId = e.pointerId;
         state.startY = e.clientY;
         state.startX = e.clientX;
         state.pulling = false;
         bindWindow();
      };

      const onPointerMove = (e) => {
         if (state.pointerId === null || e.pointerId !== state.pointerId || state.refreshing) return;
         if (!isOwnerAlive()) {
            this.detach(container);
            return;
         }
         const dy = e.clientY - state.startY;
         const dx = e.clientX - state.startX;

         if (!state.pulling) {
            if (dy <= 6) return;
            if (Math.abs(dx) > Math.abs(dy)) {
               state.pointerId = null;
               unbindWindow();
               return;
            }
            if (!isAtTop()) {
               state.pointerId = null;
               unbindWindow();
               return;
            }
            state.pulling = true;
         }

         if (dy <= 0) {
            emitPull(0, 'idle');
            return;
         }

         const damped = Math.min(cfg.maxPull, Math.round(dy * cfg.resistance));
         const phase = damped >= cfg.threshold ? 'ready' : 'pulling';
         emitPull(damped, phase);
      };

      // Prevent native browser pull-to-refresh / overscroll bounce on real mobile
      // browsers ONLY while an active downward pull at scrollTop === 0 is engaged.
      const onTouchMove = (e) => {
         if (state.pulling && isAtTop() && e.cancelable) {
            e.preventDefault();
         }
      };

      const onPointerEnd = (e) => {
         if (state.pointerId === null || (e && e.pointerId !== state.pointerId)) return;
         const wasPulling = state.pulling;
         const reached = state.distance >= cfg.threshold;
         state.pointerId = null;
         state.pulling = false;
         unbindWindow();

         if (!wasPulling) return;
         if (reached && e?.type === 'pointerup') {
            runRefresh();
         } else {
            emitPull(0, 'idle');
         }
      };

      container.addEventListener('pointerdown', onPointerDown, { passive: true });
      container.addEventListener('touchmove', onTouchMove, { passive: false });

      state.cleanup = () => {
         container.removeEventListener('pointerdown', onPointerDown);
         container.removeEventListener('touchmove', onTouchMove);
         unbindWindow();
         if (container instanceof HTMLElement && prevOverscrollY !== null) {
            container.style.overscrollBehaviorY = prevOverscrollY;
         }
         if (state.indicatorEl) {
            state.indicatorEl.remove();
            state.indicatorEl = null;
         }
      };

      this._bindings.set(container, state);

      return {
         detach: () => this.detach(container),
         refresh: () => runRefresh(),
      };
   }

   detach(container) {
      const binding = this._bindings.get(container);
      if (!binding) return;
      binding.cleanup();
      this._bindings.delete(container);
   }

   // ── Built-in lightweight indicator ─────────────────────────────

   _mountIndicator(state) {
      const el = document.createElement('div');
      el.className = 'slice-ptr-indicator';
      el.setAttribute('aria-live', 'polite');
      el.style.cssText = [
         'display:flex',
         'align-items:center',
         'justify-content:center',
         'gap:var(--slice-control-gap-md, 8px)',
         'height:0px',
         'overflow:hidden',
         'opacity:0',
         'font-family:var(--slice-font-sans, var(--font-family, inherit))',
         'font-size:var(--slice-text-sm, 0.82rem)',
         'font-weight:var(--slice-font-weight-semibold, 600)',
         'color:var(--font-secondary-color, #64748b)',
         'transition:height var(--slice-duration-base, 180ms) var(--slice-ease-standard, ease), opacity var(--slice-duration-base, 180ms) var(--slice-ease-standard, ease)',
         'user-select:none',
         'pointer-events:none',
      ].join(';');

      const arrow = document.createElement('span');
      arrow.className = 'slice-ptr-indicator__arrow';
      arrow.textContent = '↓';
      arrow.style.cssText = 'display:inline-block;transition:transform var(--slice-duration-fast, 150ms) var(--slice-ease-standard, ease);font-size:var(--slice-text-md, 0.95rem);';

      const label = document.createElement('span');
      label.className = 'slice-ptr-indicator__label';
      label.textContent = state.cfg.pullText;

      el.append(arrow, label);
      state.container.insertBefore(el, state.container.firstChild);
      state.indicatorEl = el;
      state.arrowEl = arrow;
      state.labelEl = label;
   }

   _updateIndicator(state, distance, progress, phase) {
      const el = state.indicatorEl;
      if (!el) return;
      const dragging = phase === 'pulling' || phase === 'ready';
      el.style.transition = dragging
         ? 'none'
         : 'height var(--slice-duration-base, 180ms) var(--slice-ease-standard, ease), opacity var(--slice-duration-base, 180ms) var(--slice-ease-standard, ease)';
      el.style.height = `${Math.max(0, Math.round(distance))}px`;
      el.style.opacity = distance > 4 ? String(Math.min(1, progress + 0.15)) : '0';

      if (phase === 'refreshing') {
         state.arrowEl.textContent = '↻';
         state.arrowEl.style.transform = 'rotate(0deg)';
         state.labelEl.textContent = state.cfg.refreshingText;
      } else if (phase === 'ready') {
         state.arrowEl.textContent = '↓';
         state.arrowEl.style.transform = 'rotate(180deg)';
         state.labelEl.textContent = state.cfg.releaseText;
      } else {
         state.arrowEl.textContent = '↓';
         state.arrowEl.style.transform = `rotate(${Math.round(progress * 180)}deg)`;
         state.labelEl.textContent = state.cfg.pullText;
      }
   }

   beforeDestroy() {
      this._destroyed = true;
      for (const container of [...this._bindings.keys()]) {
         this.detach(container);
      }
      this._bindings.clear();
   }
}
