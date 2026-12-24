// GestureService — headless Pointer Events gesture engine for Slice.js:
// tap, doubleTap, longPress (with start/cancel hooks), pan (continuous drag),
// 4-way swipe (with velocity), edgeSwipe, two-finger pinch, and two-finger rotate.

function distanceBetween(a, b) {
   return Math.hypot(b.x - a.x, b.y - a.y);
}

function angleBetween(a, b) {
   return (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
}

function normalizeDeltaAngle(delta) {
   let d = delta;
   while (d > 180) d -= 360;
   while (d < -180) d += 360;
   return d;
}

export default class GestureService {
   static props = {
      swipeThreshold: { type: 'number', default: 40 },
      swipeVelocity: { type: 'number', default: 0.25 },
      edgeThreshold: { type: 'number', default: 28 },
      panThreshold: { type: 'number', default: 6 },
      longPressDelay: { type: 'number', default: 500 },
      longPressMoveTolerance: { type: 'number', default: 10 },
      doubleTapDelay: { type: 'number', default: 300 },
      doubleTapDistance: { type: 'number', default: 30 },
   };

   constructor(props = {}) {
      slice.controller.setComponentProps(this, props);
      this._bindings = new Set();
      this._destroyed = false;
   }

   async init() {
      // Stateless initialization; listeners attach per element via attach().
   }

   beforeDestroy() {
      this._destroyed = true;
      for (const binding of [...this._bindings]) {
         this._teardownBinding(binding);
      }
      this._bindings.clear();
   }

   get activeCount() {
      this._prune();
      return this._bindings.size;
   }

   /**
    * Attach gesture recognizers to an element or Slice visual component.
    *
    * Supported handlers:
    *   onTap, onDoubleTap,
    *   onLongPressStart, onLongPress, onLongPressCancel,
    *   onPanStart, onPan, onPanEnd,
    *   onSwipe, onSwipeLeft, onSwipeRight, onSwipeUp, onSwipeDown, onEdgeSwipe,
    *   onPinchStart, onPinch, onPinchEnd,
    *   onRotateStart, onRotate, onRotateEnd
    */
   attach(target, handlers = {}, options = {}) {
      if (this._destroyed) return { detach() {} };
      if (!target || typeof target.addEventListener !== 'function') {
         throw new Error('GestureService.attach() requires a DOM element target.');
      }

      const opts = {
         owner: options.owner || (target.sliceId ? target : null),
         swipeThreshold: Number.isFinite(options.swipeThreshold) ? options.swipeThreshold : this.swipeThreshold,
         swipeVelocity: Number.isFinite(options.swipeVelocity) ? options.swipeVelocity : this.swipeVelocity,
         edgeThreshold: Number.isFinite(options.edgeThreshold) ? options.edgeThreshold : this.edgeThreshold,
         panThreshold: Number.isFinite(options.panThreshold) ? options.panThreshold : this.panThreshold,
         longPressDelay: Number.isFinite(options.longPressDelay) ? options.longPressDelay : this.longPressDelay,
         longPressMoveTolerance: Number.isFinite(options.longPressMoveTolerance)
            ? options.longPressMoveTolerance
            : this.longPressMoveTolerance,
         doubleTapDelay: Number.isFinite(options.doubleTapDelay) ? options.doubleTapDelay : this.doubleTapDelay,
         doubleTapDistance: Number.isFinite(options.doubleTapDistance) ? options.doubleTapDistance : this.doubleTapDistance,
      };

      const state = {
         pointers: new Map(),
         primaryId: null,
         startX: 0,
         startY: 0,
         lastX: 0,
         lastY: 0,
         startTime: 0,
         lastTime: 0,
         startEdge: null,
         panActive: false,
         longPressTimer: null,
         longPressTriggered: false,
         lastTapTime: 0,
         lastTapX: 0,
         lastTapY: 0,
         multiActive: false,
         wasMultiTouch: false,
         pinchStartDist: 0,
         pinchLastScale: 1,
         rotateStartAngle: 0,
         rotateLastAngle: 0,
         rotateTotal: 0,
      };

      const invoke = (fn, payload) => {
         if (typeof fn !== 'function') return;
         try {
            fn(payload);
         } catch (err) {
            slice.logger?.logError?.('GestureService', 'Error in gesture callback', err);
         }
      };

      const cancelLongPress = (notifyCancel = false) => {
         if (state.longPressTimer !== null) {
            clearTimeout(state.longPressTimer);
            state.longPressTimer = null;
            if (notifyCancel && !state.longPressTriggered) {
               invoke(handlers.onLongPressCancel, { target });
            }
         }
      };

      const checkOwnerAlive = (binding) => {
         if (!this._alive(binding.owner)) {
            this._teardownBinding(binding);
            return false;
         }
         return true;
      };

      const detectStartEdge = (clientX, clientY) => {
         const rect = target.getBoundingClientRect?.();
         if (!rect || rect.width <= 0 || rect.height <= 0) return null;
         const edge = opts.edgeThreshold;
         if (clientX - rect.left <= edge) return 'left';
         if (rect.right - clientX <= edge) return 'right';
         if (clientY - rect.top <= edge) return 'top';
         if (rect.bottom - clientY <= edge) return 'bottom';
         return null;
      };

      const binding = {
         target,
         owner: opts.owner,
         state,
         cancelLongPress,
         listeners: null,
         windowBound: false,
         detached: false,
      };

      const bindWindow = () => {
         if (binding.windowBound || typeof window === 'undefined') return;
         binding.windowBound = true;
         window.addEventListener('pointermove', onPointerMove);
         window.addEventListener('pointerup', onPointerUp);
         window.addEventListener('pointercancel', onPointerCancel);
         window.addEventListener('blur', onWindowBlur);
      };

      const unbindWindow = () => {
         if (!binding.windowBound || typeof window === 'undefined') return;
         binding.windowBound = false;
         window.removeEventListener('pointermove', onPointerMove);
         window.removeEventListener('pointerup', onPointerUp);
         window.removeEventListener('pointercancel', onPointerCancel);
         window.removeEventListener('blur', onWindowBlur);
      };

      const onWindowBlur = () => {
         if (state.pointers.size === 0) return;
         cancelLongPress(true);
         if (state.multiActive) {
            state.multiActive = false;
            const pinchEnd = { scale: state.pinchLastScale, deltaScale: 0, centerX: state.lastX, centerY: state.lastY, distance: 0, phase: 'end', target };
            invoke(handlers.onPinch, pinchEnd);
            invoke(handlers.onPinchEnd, pinchEnd);
            const rotateEnd = { angle: state.rotateTotal, deltaAngle: 0, centerX: state.lastX, centerY: state.lastY, phase: 'end', target };
            invoke(handlers.onRotate, rotateEnd);
            invoke(handlers.onRotateEnd, rotateEnd);
         }
         if (state.panActive) {
            state.panActive = false;
            const endInfo = {
               dx: state.lastX - state.startX,
               dy: state.lastY - state.startY,
               deltaX: 0,
               deltaY: 0,
               vx: 0,
               vy: 0,
               x: state.lastX,
               y: state.lastY,
               phase: 'end',
               pointerType: 'mouse',
               target,
            };
            invoke(handlers.onPan, endInfo);
            invoke(handlers.onPanEnd, endInfo);
         }
         state.pointers.clear();
         state.primaryId = null;
         unbindWindow();
      };

      const onPointerDown = (e) => {
         if (binding.detached || this._destroyed || !checkOwnerAlive(binding)) return;
         if (e.button && e.button !== 0 && e.pointerType === 'mouse') return;

         state.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, pointerType: e.pointerType });
         bindWindow();

         if (state.pointers.size === 2) {
            cancelLongPress(true);
            state.panActive = false;
            const pts = [...state.pointers.values()];
            const dist = Math.max(1, distanceBetween(pts[0], pts[1]));
            const angle = angleBetween(pts[0], pts[1]);
            const centerX = (pts[0].x + pts[1].x) / 2;
            const centerY = (pts[0].y + pts[1].y) / 2;

            state.multiActive = true;
            state.wasMultiTouch = true;
            state.pinchStartDist = dist;
            state.pinchLastScale = 1;
            state.rotateStartAngle = angle;
            state.rotateLastAngle = angle;
            state.rotateTotal = 0;

            const pinchInfo = { scale: 1, deltaScale: 0, centerX, centerY, distance: dist, phase: 'start', target };
            invoke(handlers.onPinchStart, pinchInfo);
            invoke(handlers.onPinch, pinchInfo);

            const rotateInfo = { angle: 0, deltaAngle: 0, centerX, centerY, phase: 'start', target };
            invoke(handlers.onRotateStart, rotateInfo);
            invoke(handlers.onRotate, rotateInfo);
            return;
         }

         if (state.pointers.size === 1) {
            const now = Date.now();
            state.primaryId = e.pointerId;
            state.startX = e.clientX;
            state.startY = e.clientY;
            state.lastX = e.clientX;
            state.lastY = e.clientY;
            state.startTime = now;
            state.lastTime = now;
            state.startEdge = detectStartEdge(e.clientX, e.clientY);
            state.panActive = false;
            state.longPressTriggered = false;
            state.wasMultiTouch = false;

            if (typeof handlers.onLongPress === 'function' || typeof handlers.onLongPressStart === 'function') {
               cancelLongPress(false);
               invoke(handlers.onLongPressStart, {
                  x: e.clientX,
                  y: e.clientY,
                  delay: opts.longPressDelay,
                  pointerType: e.pointerType,
                  target,
               });
               state.longPressTimer = setTimeout(() => {
                  state.longPressTimer = null;
                  if (binding.detached || this._destroyed || !state.pointers.has(e.pointerId)) return;
                  state.longPressTriggered = true;
                  invoke(handlers.onLongPress, {
                     x: state.startX,
                     y: state.startY,
                     duration: Date.now() - state.startTime,
                     pointerType: e.pointerType,
                     target,
                  });
               }, opts.longPressDelay);
            }
         }
      };

      const onPointerMove = (e) => {
         if (binding.detached || this._destroyed || !state.pointers.has(e.pointerId)) return;
         state.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, pointerType: e.pointerType });

         if (state.multiActive && state.pointers.size >= 2) {
            const pts = [...state.pointers.values()];
            const dist = Math.max(1, distanceBetween(pts[0], pts[1]));
            const scale = dist / state.pinchStartDist;
            const deltaScale = scale - state.pinchLastScale;
            state.pinchLastScale = scale;

            const curAngle = angleBetween(pts[0], pts[1]);
            const deltaAngle = normalizeDeltaAngle(curAngle - state.rotateLastAngle);
            state.rotateLastAngle = curAngle;
            state.rotateTotal += deltaAngle;

            const centerX = (pts[0].x + pts[1].x) / 2;
            const centerY = (pts[0].y + pts[1].y) / 2;

            invoke(handlers.onPinch, { scale, deltaScale, centerX, centerY, distance: dist, phase: 'move', target });
            invoke(handlers.onRotate, { angle: state.rotateTotal, deltaAngle, centerX, centerY, phase: 'move', target });
            return;
         }

         if (e.pointerId !== state.primaryId) return;

         const dx = e.clientX - state.startX;
         const dy = e.clientY - state.startY;
         const moved = Math.hypot(dx, dy);

         if (state.longPressTimer !== null && moved > opts.longPressMoveTolerance) {
            cancelLongPress(true);
         }

         const wantsPan =
            typeof handlers.onPan === 'function' ||
            typeof handlers.onPanStart === 'function' ||
            typeof handlers.onPanEnd === 'function';

         if (wantsPan && !state.longPressTriggered) {
            const now = Date.now();
            const dt = Math.max(1, now - state.lastTime);
            const deltaX = e.clientX - state.lastX;
            const deltaY = e.clientY - state.lastY;
            const vx = deltaX / dt;
            const vy = deltaY / dt;

            if (!state.panActive && moved >= opts.panThreshold) {
               state.panActive = true;
               const startInfo = { dx, dy, deltaX, deltaY, vx, vy, x: e.clientX, y: e.clientY, phase: 'start', pointerType: e.pointerType, target };
               invoke(handlers.onPanStart, startInfo);
               invoke(handlers.onPan, startInfo);
            } else if (state.panActive) {
               invoke(handlers.onPan, { dx, dy, deltaX, deltaY, vx, vy, x: e.clientX, y: e.clientY, phase: 'move', pointerType: e.pointerType, target });
            }

            state.lastX = e.clientX;
            state.lastY = e.clientY;
            state.lastTime = now;
         }
      };

      const finishPointer = (e, cancelled) => {
         if (!state.pointers.has(e.pointerId)) return;
         state.pointers.delete(e.pointerId);
         if (state.pointers.size === 0) unbindWindow();

         if (state.multiActive && state.pointers.size < 2) {
            state.multiActive = false;
            const pinchEnd = { scale: state.pinchLastScale, deltaScale: 0, centerX: e.clientX, centerY: e.clientY, distance: 0, phase: 'end', target };
            invoke(handlers.onPinch, pinchEnd);
            invoke(handlers.onPinchEnd, pinchEnd);

            const rotateEnd = { angle: state.rotateTotal, deltaAngle: 0, centerX: e.clientX, centerY: e.clientY, phase: 'end', target };
            invoke(handlers.onRotate, rotateEnd);
            invoke(handlers.onRotateEnd, rotateEnd);
         }

         if (e.pointerId !== state.primaryId) return;
         cancelLongPress(true);
         state.primaryId = null;

         const now = Date.now();
         const dx = e.clientX - state.startX;
         const dy = e.clientY - state.startY;

         if (state.panActive) {
            state.panActive = false;
            const dt = Math.max(1, now - state.lastTime);
            const endInfo = {
               dx,
               dy,
               deltaX: e.clientX - state.lastX,
               deltaY: e.clientY - state.lastY,
               vx: (e.clientX - state.lastX) / dt,
               vy: (e.clientY - state.lastY) / dt,
               x: e.clientX,
               y: e.clientY,
               phase: 'end',
               pointerType: e.pointerType,
               target,
            };
            invoke(handlers.onPan, endInfo);
            invoke(handlers.onPanEnd, endInfo);
         }

         if (cancelled || state.longPressTriggered || state.wasMultiTouch || binding.detached || this._destroyed) {
            return;
         }

         const absX = Math.abs(dx);
         const absY = Math.abs(dy);
         const dist = Math.hypot(dx, dy);
         const duration = Math.max(1, now - state.startTime);
         const velocity = dist / duration;

         // Swipe + EdgeSwipe recognition
         if (dist >= opts.swipeThreshold && velocity >= opts.swipeVelocity) {
            const direction = absX >= absY
               ? (dx > 0 ? 'right' : 'left')
               : (dy > 0 ? 'down' : 'up');
            const info = {
               direction,
               dx,
               dy,
               distance: dist,
               velocity,
               duration,
               edge: state.startEdge,
               pointerType: e.pointerType,
               target,
            };
            invoke(handlers.onSwipe, info);
            if (direction === 'left') invoke(handlers.onSwipeLeft, info);
            else if (direction === 'right') invoke(handlers.onSwipeRight, info);
            else if (direction === 'up') invoke(handlers.onSwipeUp, info);
            else if (direction === 'down') invoke(handlers.onSwipeDown, info);

            if (state.startEdge && typeof handlers.onEdgeSwipe === 'function') {
               const inward =
                  (state.startEdge === 'left' && direction === 'right') ||
                  (state.startEdge === 'right' && direction === 'left') ||
                  (state.startEdge === 'top' && direction === 'down') ||
                  (state.startEdge === 'bottom' && direction === 'up');
               if (inward) {
                  invoke(handlers.onEdgeSwipe, info);
               }
            }

            state.lastTapTime = 0;
            return;
         }

         // Tap & Double-tap recognition
         if (dist <= opts.longPressMoveTolerance) {
            const tapInfo = { x: e.clientX, y: e.clientY, pointerType: e.pointerType, target };
            invoke(handlers.onTap, tapInfo);

            if (typeof handlers.onDoubleTap === 'function') {
               const tapDelta = now - state.lastTapTime;
               const tapDist = Math.hypot(e.clientX - state.lastTapX, e.clientY - state.lastTapY);
               if (state.lastTapTime > 0 && tapDelta <= opts.doubleTapDelay && tapDist <= opts.doubleTapDistance) {
                  state.lastTapTime = 0;
                  invoke(handlers.onDoubleTap, tapInfo);
               } else {
                  state.lastTapTime = now;
                  state.lastTapX = e.clientX;
                  state.lastTapY = e.clientY;
               }
            }
         }
      };

      const onPointerUp = (e) => finishPointer(e, false);
      const onPointerCancel = (e) => finishPointer(e, true);

      target.addEventListener('pointerdown', onPointerDown);

      binding.listeners = { onPointerDown, unbindWindow };
      this._bindings.add(binding);

      return {
         detach: () => this._teardownBinding(binding),
      };
   }

   detach(target) {
      for (const binding of [...this._bindings]) {
         if (binding.target === target) {
            this._teardownBinding(binding);
         }
      }
      return this;
   }

   // ---------------------------------------------------------------- internals

   _alive(owner) {
      if (!owner || !owner.sliceId) return true;
      return slice.controller?.activeComponents?.get(owner.sliceId) === owner;
   }

   _prune() {
      for (const binding of [...this._bindings]) {
         if (!this._alive(binding.owner)) {
            this._teardownBinding(binding);
         }
      }
   }

   _teardownBinding(binding) {
      if (binding.detached) return;
      binding.detached = true;
      binding.cancelLongPress(false);
      binding.state.pointers.clear();
      if (binding.listeners) {
         binding.listeners.unbindWindow?.();
         if (binding.target) {
            binding.target.removeEventListener('pointerdown', binding.listeners.onPointerDown);
         }
      }
      this._bindings.delete(binding);
   }
}
