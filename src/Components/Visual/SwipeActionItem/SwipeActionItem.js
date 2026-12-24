// SwipeActionItem — mobile swipeable row with left/right action trays,
// rubber-band resistance, full-swipe primary trigger, and list-group coordination.

const GROUP_REGISTRY = new Map();

export default class SwipeActionItem extends HTMLElement {
   static props = {
      content: { type: 'object', default: null },
      leftActions: { type: 'array', default: [] },
      rightActions: { type: 'array', default: [] },
      actionWidth: { type: 'number', default: 76 },
      fullSwipe: { type: 'boolean', default: true },
      fullSwipeRatio: { type: 'number', default: 0.55 },
      group: { type: 'string', default: '' },
      disabled: { type: 'boolean', default: false },
      onAction: { type: 'function', default: null },
      onOpenChange: { type: 'function', default: null },
   };

   constructor(props) {
      super();
      slice.attachTemplate(this);

      this.$root = this.querySelector('.slice_swipe_item');
      this.$left = this.querySelector('.slice_swipe_actions_left');
      this.$right = this.querySelector('.slice_swipe_actions_right');
      this.$surface = this.querySelector('.slice_swipe_surface');

      this._offset = 0;
      this._openSide = null;
      this._dragging = false;
      this._pointerId = null;
      this._startX = 0;
      this._startY = 0;
      this._startOffset = 0;
      this._axisLocked = null;
      this._destroyed = false;

      this._boundDown = this._onPointerDown.bind(this);
      this._boundMove = this._onPointerMove.bind(this);
      this._boundUp = this._onPointerUp.bind(this);
      this._boundKeyDown = this._onKeyDown.bind(this);

      slice.controller.setComponentProps(this, props);
   }

   async init() {
      this._renderContent();
      this._renderActions();
      this.$root.classList.toggle('is-disabled', this.disabled === true);
      this._registerGroup();
      this._bindEvents();
   }

   beforeDestroy() {
      this._destroyed = true;
      this._unbindEvents();
      this._unregisterGroup();
   }

   get openSide() {
      return this._openSide;
   }

   open(side) {
      if (this._destroyed || this.disabled) return this;
      if (side === 'left' && this._leftWidth() > 0) {
         this._closePeers();
         this._setOffset(this._leftWidth());
         this._setOpenSide('left');
      } else if (side === 'right' && this._rightWidth() > 0) {
         this._closePeers();
         this._setOffset(-this._rightWidth());
         this._setOpenSide('right');
      }
      return this;
   }

   close() {
      if (this._destroyed) return this;
      this._setOffset(0);
      this._setOpenSide(null);
      return this;
   }

   setContent(nodeOrText) {
      this.content = nodeOrText;
      this._renderContent();
      return this;
   }

   // ---------------------------------------------------------------- internals

   _leftWidth() {
      const list = Array.isArray(this.leftActions) ? this.leftActions : [];
      return list.length * (Number(this.actionWidth) || 76);
   }

   _rightWidth() {
      const list = Array.isArray(this.rightActions) ? this.rightActions : [];
      return list.length * (Number(this.actionWidth) || 76);
   }

   _renderContent() {
      this.$surface.textContent = '';
      if (!this.content) return;
      if (this.content instanceof Node) {
         this.$surface.appendChild(this.content);
      } else {
         this.$surface.textContent = String(this.content);
      }
   }

   _renderActions() {
      this._fillTray(this.$left, this.leftActions, 'left');
      this._fillTray(this.$right, this.rightActions, 'right');
   }

   _fillTray(container, actions, side) {
      container.textContent = '';
      const list = Array.isArray(actions) ? actions : [];
      const width = Number(this.actionWidth) || 76;

      for (const action of list) {
         const btn = document.createElement('button');
         btn.type = 'button';
         btn.className = 'slice_swipe_action_btn';
         btn.style.width = `${width}px`;
         btn.dataset.tone = action.tone || 'primary';
         btn.dataset.actionId = action.id || action.label || '';
         btn.textContent = action.label || action.id || 'Action';
         btn.addEventListener('click', (e) => {
            e.stopPropagation();
            this._triggerAction(side, action, false);
         });
         container.appendChild(btn);
      }
   }

   _triggerAction(side, action, wasFullSwipe) {
      if (!action) return;
      if (typeof action.onClick === 'function') {
         action.onClick({ side, action, fullSwipe: wasFullSwipe });
      }
      if (typeof this.onAction === 'function') {
         this.onAction({ side, action, fullSwipe: wasFullSwipe });
      }
      this.close();
   }

   _setOffset(px) {
      this._offset = px;
      this.$surface.style.transform = `translateX(${Math.round(px)}px)`;
   }

   _setOpenSide(side) {
      if (this._openSide === side) return;
      this._openSide = side;
      if (typeof this.onOpenChange === 'function') {
         this.onOpenChange({ side });
      }
   }

   _registerGroup() {
      if (!this.group) return;
      if (!GROUP_REGISTRY.has(this.group)) {
         GROUP_REGISTRY.set(this.group, new Set());
      }
      GROUP_REGISTRY.get(this.group).add(this);
   }

   _unregisterGroup() {
      if (!this.group) return;
      const set = GROUP_REGISTRY.get(this.group);
      if (!set) return;
      set.delete(this);
      if (set.size === 0) GROUP_REGISTRY.delete(this.group);
   }

   _closePeers() {
      if (!this.group) return;
      const set = GROUP_REGISTRY.get(this.group);
      if (!set) return;
      for (const peer of set) {
         if (peer !== this && peer.openSide) {
            peer.close();
         }
      }
   }

   _bindEvents() {
      this.$surface.addEventListener('pointerdown', this._boundDown);
      this.$surface.addEventListener('keydown', this._boundKeyDown);
      window.addEventListener('pointermove', this._boundMove);
      window.addEventListener('pointerup', this._boundUp);
      window.addEventListener('pointercancel', this._boundUp);
   }

   _unbindEvents() {
      this.$surface?.removeEventListener('pointerdown', this._boundDown);
      this.$surface?.removeEventListener('keydown', this._boundKeyDown);
      window.removeEventListener('pointermove', this._boundMove);
      window.removeEventListener('pointerup', this._boundUp);
      window.removeEventListener('pointercancel', this._boundUp);
   }

   _onKeyDown(e) {
      if (this.disabled) return;
      if (e.key === 'ArrowRight') {
         e.preventDefault();
         if (this._openSide === 'right') this.close();
         else this.open('left');
      } else if (e.key === 'ArrowLeft') {
         e.preventDefault();
         if (this._openSide === 'left') this.close();
         else this.open('right');
      } else if (e.key === 'Escape' && this._openSide) {
         e.preventDefault();
         this.close();
      }
   }

   _onPointerDown(e) {
      if (this.disabled || this._destroyed) return;
      if (e.button && e.button !== 0 && e.pointerType === 'mouse') return;

      this._dragging = true;
      this._pointerId = e.pointerId;
      this._startX = e.clientX;
      this._startY = e.clientY;
      this._startOffset = this._offset;
      this._axisLocked = null;
   }

   _onPointerMove(e) {
      if (!this._dragging || e.pointerId !== this._pointerId) return;

      const dx = e.clientX - this._startX;
      const dy = e.clientY - this._startY;

      if (!this._axisLocked) {
         if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
         this._axisLocked = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
         if (this._axisLocked === 'y') {
            this._dragging = false;
            this._pointerId = null;
            return;
         }
         this._closePeers();
         this.$root.classList.add('is-dragging');
      }

      const raw = this._startOffset + dx;
      const maxLeft = this._leftWidth();
      const maxRight = this._rightWidth();

      const damp = this.fullSwipe !== false ? 0.72 : 0.35;
      let next = raw;
      if (raw > 0) {
         if (maxLeft === 0) next = raw * 0.15;
         else if (raw > maxLeft) next = maxLeft + (raw - maxLeft) * damp;
      } else if (raw < 0) {
         if (maxRight === 0) next = raw * 0.15;
         else if (-raw > maxRight) next = -(maxRight + (-raw - maxRight) * damp);
      }

      this._setOffset(next);
   }

   _onPointerUp(e) {
      if (!this._dragging || e.pointerId !== this._pointerId) return;
      this._dragging = false;
      this._pointerId = null;
      this.$root.classList.remove('is-dragging');

      if (this._axisLocked !== 'x') return;

      const rowWidth = Math.max(120, this.$root.getBoundingClientRect().width || 320);
      const ratio = Number.isFinite(this.fullSwipeRatio) ? this.fullSwipeRatio : 0.55;
      const maxLeft = this._leftWidth();
      const maxRight = this._rightWidth();

      // Check full-swipe trigger
      if (this.fullSwipe !== false) {
         if (this._offset > 0 && maxLeft > 0 && this._offset >= rowWidth * ratio) {
            this._triggerAction('left', this.leftActions[0], true);
            return;
         }
         if (this._offset < 0 && maxRight > 0 && Math.abs(this._offset) >= rowWidth * ratio) {
            const primaryRight = this.rightActions[this.rightActions.length - 1];
            this._triggerAction('right', primaryRight, true);
            return;
         }
      }

      if (this._offset > maxLeft * 0.45 && maxLeft > 0) {
         this.open('left');
      } else if (-this._offset > maxRight * 0.45 && maxRight > 0) {
         this.open('right');
      } else {
         this.close();
      }
   }
}

customElements.define('slice-swipe-action-item', SwipeActionItem);
