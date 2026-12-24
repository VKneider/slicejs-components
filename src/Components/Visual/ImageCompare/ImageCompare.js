export default class ImageCompare extends HTMLElement {
   static props = {
      beforeSrc: { type: 'string', default: '' },
      afterSrc: { type: 'string', default: '' },
      beforeAlt: { type: 'string', default: 'Before' },
      afterAlt: { type: 'string', default: 'After' },
      beforeLabel: { type: 'string', default: '' },
      afterLabel: { type: 'string', default: '' },
      position: { type: 'number', default: 50 },
      orientation: { type: 'string', default: 'horizontal', allowedValues: ['horizontal', 'vertical'] },
      aspectRatio: { type: 'string', default: '16 / 9' },
      step: { type: 'number', default: 5 },
      disabled: { type: 'boolean', default: false },
      onPositionChange: { type: 'function', default: null },
   };

   constructor(props) {
      super();
      slice.attachTemplate(this);

      this.$root = this.querySelector('.slice_image_compare');
      this.$beforeLayer = this.querySelector('.slice_image_compare_before');
      this.$beforeImg = this.querySelector('.slice_image_compare_before_img');
      this.$afterImg = this.querySelector('.slice_image_compare_after_img');
      this.$beforeBadge = this.querySelector('.slice_image_compare_badge_before');
      this.$afterBadge = this.querySelector('.slice_image_compare_badge_after');
      this.$divider = this.querySelector('.slice_image_compare_divider');
      this.$handle = this.querySelector('.slice_image_compare_handle');

      this._pos = 50;
      this._dragging = false;
      this._pointerId = null;
      this._destroyed = false;

      this._boundDown = this._onPointerDown.bind(this);
      this._boundMove = this._onPointerMove.bind(this);
      this._boundUp = this._onPointerUp.bind(this);
      this._boundKeyDown = this._onKeyDown.bind(this);
      this._boundDblClick = () => this.setPosition(50);

      slice.controller.setComponentProps(this, props);
   }

   async init() {
      this._pos = this._clamp(Number.isFinite(this.position) ? this.position : 50);
      this._renderMedia();
      this._applyLayout();
      this._bindEvents();
   }

   beforeDestroy() {
      this._destroyed = true;
      this._unbindEvents();
   }

   get currentPosition() {
      return this._pos;
   }

   setPosition(percent, emit = true) {
      if (this._destroyed) return this;
      const next = this._clamp(percent);
      const changed = next !== this._pos;
      this._pos = next;
      this.position = next;
      this._applyLayout();
      if (emit && changed && typeof this.onPositionChange === 'function') {
         this.onPositionChange(next);
      }
      return this;
   }

   // ---------------------------------------------------------------- internals

   _clamp(val) {
      if (!Number.isFinite(val)) return 50;
      return Math.max(0, Math.min(100, Math.round(val * 10) / 10));
   }

   _isVertical() {
      return this.orientation === 'vertical';
   }

   _renderMedia() {
      this.$root.style.aspectRatio = this.aspectRatio || '16 / 9';
      this.$root.classList.toggle('is-vertical', this._isVertical());
      this.$root.classList.toggle('is-disabled', this.disabled === true);

      if (this.beforeSrc) this.$beforeImg.src = this.beforeSrc;
      if (this.afterSrc) this.$afterImg.src = this.afterSrc;
      this.$beforeImg.alt = this.beforeAlt || 'Before';
      this.$afterImg.alt = this.afterAlt || 'After';

      this.$beforeBadge.textContent = this.beforeLabel || '';
      this.$beforeBadge.hidden = !this.beforeLabel;
      this.$afterBadge.textContent = this.afterLabel || '';
      this.$afterBadge.hidden = !this.afterLabel;

      this.$handle.setAttribute('aria-orientation', this._isVertical() ? 'vertical' : 'horizontal');
   }

   _applyLayout() {
      const pct = this._pos;
      this.$handle.setAttribute('aria-valuenow', String(Math.round(pct)));

      if (this._isVertical()) {
         this.$beforeLayer.style.clipPath = `inset(0 0 ${100 - pct}% 0)`;
         this.$divider.style.top = `${pct}%`;
         this.$divider.style.left = '';
         this.$handle.style.top = `${pct}%`;
         this.$handle.style.left = '50%';
      } else {
         this.$beforeLayer.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
         this.$divider.style.left = `${pct}%`;
         this.$divider.style.top = '';
         this.$handle.style.left = `${pct}%`;
         this.$handle.style.top = '50%';
      }
   }

   _bindEvents() {
      this.$root.addEventListener('pointerdown', this._boundDown);
      this.$handle.addEventListener('keydown', this._boundKeyDown);
      this.$handle.addEventListener('dblclick', this._boundDblClick);
      window.addEventListener('pointermove', this._boundMove);
      window.addEventListener('pointerup', this._boundUp);
      window.addEventListener('pointercancel', this._boundUp);
   }

   _unbindEvents() {
      this.$root?.removeEventListener('pointerdown', this._boundDown);
      this.$handle?.removeEventListener('keydown', this._boundKeyDown);
      this.$handle?.removeEventListener('dblclick', this._boundDblClick);
      window.removeEventListener('pointermove', this._boundMove);
      window.removeEventListener('pointerup', this._boundUp);
      window.removeEventListener('pointercancel', this._boundUp);
   }

   _updateFromClientPoint(clientX, clientY) {
      const rect = this.$root.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const ratio = this._isVertical()
         ? ((clientY - rect.top) / rect.height) * 100
         : ((clientX - rect.left) / rect.width) * 100;
      this.setPosition(ratio, true);
   }

   _onPointerDown(e) {
      if (this.disabled || this._destroyed) return;
      if (e.button && e.button !== 0 && e.pointerType === 'mouse') return;

      this._dragging = true;
      this._pointerId = e.pointerId;
      this._updateFromClientPoint(e.clientX, e.clientY);
   }

   _onPointerMove(e) {
      if (!this._dragging || e.pointerId !== this._pointerId) return;
      this._updateFromClientPoint(e.clientX, e.clientY);
   }

   _onPointerUp(e) {
      if (!this._dragging || e.pointerId !== this._pointerId) return;
      this._dragging = false;
      this._pointerId = null;
   }

   _onKeyDown(e) {
      if (this.disabled) return;
      const step = Number.isFinite(this.step) && this.step > 0 ? this.step : 5;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
         e.preventDefault();
         this.setPosition(this._pos - step, true);
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
         e.preventDefault();
         this.setPosition(this._pos + step, true);
      } else if (e.key === 'Home') {
         e.preventDefault();
         this.setPosition(0, true);
      } else if (e.key === 'End') {
         e.preventDefault();
         this.setPosition(100, true);
      }
   }
}

customElements.define('slice-image-compare', ImageCompare);
