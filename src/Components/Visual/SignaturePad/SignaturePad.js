import { texts } from '../../shared/text/texts.js';

const t = texts('slice.signaturePad', {
   en: {
      placeholder: 'Sign here',
      undo: 'Undo',
      clear: 'Clear',
      required: 'Signature is required',
      signed: 'Signed',
      ready: 'Draw with mouse or touch',
   },
   es: {
      placeholder: 'Firma aquí',
      undo: 'Deshacer',
      clear: 'Limpiar',
      required: 'La firma es obligatoria',
      signed: 'Firmado',
      ready: 'Dibuja con mouse o dedo',
   },
});

export default class SignaturePad extends HTMLElement {
   static props = {
      label: { type: 'string', default: '' },
      placeholder: { type: 'string', default: '' },
      height: { type: 'number', default: 190 },
      penColor: { type: 'string', default: '' },
      colors: { type: 'array', default: ['', '#2563eb', '#0f766e', '#dc2626'] },
      showColors: { type: 'boolean', default: true },
      backgroundColor: { type: 'string', default: '' },
      minWidth: { type: 'number', default: 1.6 },
      maxWidth: { type: 'number', default: 4.0 },
      disabled: { type: 'boolean', default: false },
      required: { type: 'boolean', default: false },
      showControls: { type: 'boolean', default: true },
      name: { type: 'string', default: '' },
      texts: { type: 'object', default: null },
      onChange: { type: 'function', default: null },
      onEndStroke: { type: 'function', default: null },
   };

   constructor(props) {
      super();
      slice.attachTemplate(this);

      this.$root = this.querySelector('.slice_signature_pad');
      this.$top = this.querySelector('.slice_signature_top');
      this.$label = this.querySelector('.slice_signature_label');
      this.$status = this.querySelector('.slice_signature_status');
      this.$toolbar = this.querySelector('.slice_signature_toolbar');
      this.$swatches = this.querySelector('.slice_signature_swatches');
      this.$actions = this.querySelector('.slice_signature_actions');
      this.$undoBtn = this.querySelector('.slice_signature_undo');
      this.$undoText = this.querySelector('.slice_signature_undo_text');
      this.$clearBtn = this.querySelector('.slice_signature_clear');
      this.$clearText = this.querySelector('.slice_signature_clear_text');
      this.$stage = this.querySelector('.slice_signature_stage');
      this.$canvas = this.querySelector('.slice_signature_canvas');
      this.$placeholder = this.querySelector('.slice_signature_placeholder');
      this.$error = this.querySelector('.slice_signature_error');

      this._strokes = [];
      this._activeStroke = null;
      this._activeColor = '';
      this._drawing = false;
      this._pointerId = null;
      this._resizeObserver = null;
      this._cssWidth = 0;
      this._cssHeight = 0;
      this._destroyed = false;

      this._boundDown = this._onPointerDown.bind(this);
      this._boundMove = this._onPointerMove.bind(this);
      this._boundUp = this._onPointerUp.bind(this);
      this._boundUndo = () => this.undo();
      this._boundClear = () => this.clear();

      slice.controller.setComponentProps(this, props);
   }

   async init() {
      const h = Number.isFinite(this.height) && this.height > 60 ? this.height : 190;
      this.$stage.style.height = `${h}px`;
      this._activeColor = this.penColor || '';

      this._renderChrome();
      this._renderSwatches();
      this._resizeCanvas();
      this._bindEvents();

      if (typeof ResizeObserver === 'function') {
         this._resizeObserver = new ResizeObserver(() => {
            if (!this._destroyed) this._resizeCanvas();
         });
         this._resizeObserver.observe(this.$stage);
      }
   }

   beforeDestroy() {
      this._destroyed = true;
      this._unbindEvents();
      if (this._resizeObserver) {
         this._resizeObserver.disconnect();
         this._resizeObserver = null;
      }
   }

   // ------------------------------------------------------------------ getters

   get empty() {
      return this._strokes.length === 0;
   }

   get strokeCount() {
      return this._strokes.length;
   }

   get value() {
      return this.empty ? '' : this.toDataURL('image/png');
   }

   // ------------------------------------------------------------------ public

   setPenColor(color) {
      this._activeColor = color || '';
      this._renderSwatches();
      return this;
   }

   undo() {
      if (this._strokes.length === 0 || this.disabled) return this;
      this._strokes.pop();
      this._redraw();
      this._syncControls();
      this._emitChange();
      return this;
   }

   clear() {
      if (this._strokes.length === 0) return this;
      this._strokes.length = 0;
      this._activeStroke = null;
      this._redraw();
      this._syncControls();
      this._emitChange();
      return this;
   }

   validate() {
      if (this.required && this.empty) {
         this.$root.classList.add('is-invalid');
         this.$error.textContent = this._text('required');
         this.$error.hidden = false;
         return false;
      }
      this.$root.classList.remove('is-invalid');
      this.$error.hidden = true;
      return true;
   }

   toDataURL(type = 'image/png', quality) {
      return this.$canvas.toDataURL(type, quality);
   }

   toSVG() {
      const w = Math.max(1, Math.round(this._cssWidth || this.$stage.clientWidth || 300));
      const h = Math.max(1, Math.round(this._cssHeight || this.$stage.clientHeight || this.height || 190));
      const paths = this._strokes.map((stroke) => {
         if (!stroke.points.length) return '';
         const strokeColor = stroke.color || this._resolveDefaultInk();
         if (stroke.points.length === 1) {
            const p = stroke.points[0];
            return `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${(p.width / 2).toFixed(1)}" fill="${strokeColor}" />`;
         }
         let d = `M ${stroke.points[0].x.toFixed(1)} ${stroke.points[0].y.toFixed(1)}`;
         for (let i = 1; i < stroke.points.length; i += 1) {
            const prev = stroke.points[i - 1];
            const cur = stroke.points[i];
            const midX = ((prev.x + cur.x) / 2).toFixed(1);
            const midY = ((prev.y + cur.y) / 2).toFixed(1);
            d += ` Q ${prev.x.toFixed(1)} ${prev.y.toFixed(1)} ${midX} ${midY}`;
         }
         const last = stroke.points[stroke.points.length - 1];
         d += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
         const avgWidth = (stroke.points.reduce((acc, p) => acc + p.width, 0) / stroke.points.length).toFixed(2);
         return `<path d="${d}" fill="none" stroke="${strokeColor}" stroke-width="${avgWidth}" stroke-linecap="round" stroke-linejoin="round" />`;
      }).filter(Boolean).join('');

      const bg = this.backgroundColor ? `<rect width="100%" height="100%" fill="${this.backgroundColor}" />` : '';
      return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${bg}${paths}</svg>`;
   }

   // ---------------------------------------------------------------- internals

   _text(key) {
      if (this.texts && typeof this.texts[key] === 'string') return this.texts[key];
      return t(key);
   }

   _resolveDefaultInk() {
      const computed = getComputedStyle(this).getPropertyValue('--font-primary-color').trim();
      return computed || '#111827';
   }

   _resolvePenColor() {
      return this._activeColor || this._resolveDefaultInk();
   }

   _renderChrome() {
      this.$top.hidden = !this.label;
      this.$label.textContent = this.label || '';
      const showBar = this.showControls !== false || this.showColors !== false;
      this.$toolbar.hidden = !showBar;
      this.$actions.hidden = this.showControls === false;
      this.$swatches.hidden = this.showColors === false;
      this.$undoText.textContent = this._text('undo');
      this.$clearText.textContent = this._text('clear');
      this.$placeholder.textContent = this.placeholder || this._text('placeholder');
      this.$root.classList.toggle('is-disabled', this.disabled === true);
      this._syncControls();
   }

   _renderSwatches() {
      this.$swatches.textContent = '';
      if (this.showColors === false) return;
      const palette = Array.isArray(this.colors) && this.colors.length > 0
         ? this.colors
         : ['', '#2563eb', '#0f766e', '#dc2626'];

      for (const color of palette) {
         const btn = document.createElement('button');
         btn.type = 'button';
         btn.className = 'slice_signature_swatch';
         const visual = color || 'var(--font-primary-color)';
         btn.style.background = visual;
         const isSelected = (this._activeColor || '') === (color || '');
         btn.classList.toggle('is-active', isSelected);
         btn.setAttribute('role', 'radio');
         btn.setAttribute('aria-checked', isSelected ? 'true' : 'false');
         btn.setAttribute('aria-label', color || 'Theme ink');
         btn.addEventListener('click', () => {
            this.setPenColor(color);
         });
         this.$swatches.appendChild(btn);
      }
   }

   _syncControls() {
      const isEmpty = this.empty;
      this.$placeholder.hidden = !isEmpty;
      this.$undoBtn.disabled = isEmpty || this.disabled === true;
      this.$clearBtn.disabled = isEmpty || this.disabled === true;
      this.$status.textContent = isEmpty ? this._text('ready') : this._text('signed');
      if (!isEmpty) {
         this.$root.classList.remove('is-invalid');
         this.$error.hidden = true;
      }
   }

   _resizeCanvas() {
      const rect = this.$stage.getBoundingClientRect();
      const width = Math.max(1, Math.round(rect.width || this.$stage.clientWidth || 300));
      const height = Math.max(1, Math.round(rect.height || this.height || 190));
      const dpr = Math.max(1, window.devicePixelRatio || 1);

      this._cssWidth = width;
      this._cssHeight = height;
      this.$canvas.width = Math.round(width * dpr);
      this.$canvas.height = Math.round(height * dpr);

      const ctx = this.$canvas.getContext('2d');
      if (ctx) {
         ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      this._redraw();
   }

   _bindEvents() {
      this.$canvas.addEventListener('pointerdown', this._boundDown);
      window.addEventListener('pointermove', this._boundMove);
      window.addEventListener('pointerup', this._boundUp);
      window.addEventListener('pointercancel', this._boundUp);
      this.$undoBtn.addEventListener('click', this._boundUndo);
      this.$clearBtn.addEventListener('click', this._boundClear);
   }

   _unbindEvents() {
      this.$canvas?.removeEventListener('pointerdown', this._boundDown);
      window.removeEventListener('pointermove', this._boundMove);
      window.removeEventListener('pointerup', this._boundUp);
      window.removeEventListener('pointercancel', this._boundUp);
      this.$undoBtn?.removeEventListener('click', this._boundUndo);
      this.$clearBtn?.removeEventListener('click', this._boundClear);
   }

   _pointFromEvent(e, prevPoint) {
      const rect = this.$canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const time = Date.now();
      const minW = Number.isFinite(this.minWidth) ? this.minWidth : 1.6;
      const maxW = Number.isFinite(this.maxWidth) ? this.maxWidth : 4.0;

      let width = (minW + maxW) / 2;
      if (prevPoint) {
         const dt = Math.max(1, time - prevPoint.time);
         const velocity = Math.hypot(x - prevPoint.x, y - prevPoint.y) / dt;
         const targetW = Math.max(minW, Math.min(maxW, maxW - velocity * 1.4));
         width = prevPoint.width * 0.7 + targetW * 0.3;
      }
      return { x, y, time, width };
   }

   _onPointerDown(e) {
      if (this.disabled || this._destroyed) return;
      if (e.button && e.button !== 0 && e.pointerType === 'mouse') return;

      this._drawing = true;
      this._pointerId = e.pointerId;
      this.$root.classList.add('is-drawing');
      const pt = this._pointFromEvent(e, null);
      this._activeStroke = { color: this._resolvePenColor(), points: [pt] };
      this._strokes.push(this._activeStroke);
      this._redraw();
      this._syncControls();
   }

   _onPointerMove(e) {
      if (!this._drawing || e.pointerId !== this._pointerId || !this._activeStroke) return;
      const pts = this._activeStroke.points;
      const prev = pts[pts.length - 1];
      const next = this._pointFromEvent(e, prev);
      if (Math.hypot(next.x - prev.x, next.y - prev.y) < 1.5) return;
      pts.push(next);
      this._redraw();
   }

   _onPointerUp(e) {
      if (!this._drawing || e.pointerId !== this._pointerId) return;
      this._drawing = false;
      this._pointerId = null;
      this._activeStroke = null;
      this.$root.classList.remove('is-drawing');
      this._syncControls();

      if (typeof this.onEndStroke === 'function') {
         this.onEndStroke({ strokeCount: this._strokes.length });
      }
      this._emitChange();
   }

   _redraw() {
      const ctx = this.$canvas.getContext('2d');
      if (!ctx) return;

      const w = this._cssWidth || this.$stage.clientWidth || 300;
      const h = this._cssHeight || this.$stage.clientHeight || this.height || 190;
      ctx.clearRect(0, 0, w, h);

      if (this.backgroundColor) {
         ctx.fillStyle = this.backgroundColor;
         ctx.fillRect(0, 0, w, h);
      }

      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      for (const stroke of this._strokes) {
         const pts = stroke.points;
         if (pts.length === 0) continue;
         const color = stroke.color || this._resolveDefaultInk();
         ctx.strokeStyle = color;
         ctx.fillStyle = color;

         if (pts.length === 1) {
            ctx.beginPath();
            ctx.arc(pts[0].x, pts[0].y, pts[0].width / 2, 0, Math.PI * 2);
            ctx.fill();
            continue;
         }

         for (let i = 1; i < pts.length; i += 1) {
            const p0 = pts[i - 1];
            const p1 = pts[i];
            const midX = (p0.x + p1.x) / 2;
            const midY = (p0.y + p1.y) / 2;
            ctx.lineWidth = p1.width;
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.quadraticCurveTo(p0.x, p0.y, midX, midY);
            ctx.lineTo(p1.x, p1.y);
            ctx.stroke();
         }
      }
   }

   _emitChange() {
      if (typeof this.onChange === 'function') {
         this.onChange({
            empty: this.empty,
            strokeCount: this._strokes.length,
            dataUrl: this.value,
         });
      }
   }
}

customElements.define('slice-signature-pad', SignaturePad);
