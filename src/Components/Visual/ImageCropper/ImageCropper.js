import { texts } from '../../shared/text/texts.js';

const TEXTS = {
   empty: 'Drop an image here or choose a file',
   upload: 'Choose image',
   hint: 'Drag frame to move · Drag handles to resize · Scroll to zoom',
   rotateLeft: 'Rotate left 90°',
   rotateRight: 'Rotate right 90°',
   flipHorizontal: 'Flip horizontal',
   flipVertical: 'Flip vertical',
   zoomIn: 'Zoom in',
   zoomOut: 'Zoom out',
   reset: 'Reset crop',
   zeroAngle: 'Reset straighten angle',
};

const ES = {
   empty: 'Arrastra una imagen aquí o elige un archivo',
   upload: 'Elegir imagen',
   hint: 'Arrastra el marco para mover · Asas para redimensionar · Rueda para zoom',
   rotateLeft: 'Rotar 90° izquierda',
   rotateRight: 'Rotar 90° derecha',
   flipHorizontal: 'Voltear horizontal',
   flipVertical: 'Voltear vertical',
   zoomIn: 'Acercar',
   zoomOut: 'Alejar',
   reset: 'Restablecer recorte',
   zeroAngle: 'Restablecer ángulo',
};

const t = texts('slice.imageCropper', { en: TEXTS, es: ES });

const STAGE_PAD = 24;
const MIN_BOX_SIZE = 56;
const HANDLE_HIT_RADIUS = 16;
const EDGE_HIT_BAND = 12;
const INITIAL_FILL = 0.86;

function parseRatio(value) {
   if (typeof value === 'number' && Number.isFinite(value) && value > 0) return value;
   if (typeof value !== 'string') return 1;
   const s = value.trim().toLowerCase();
   if (!s || s === 'free' || s === '0') return 0;
   if (s.includes(':') || s.includes('/')) {
      const [a, b] = s.split(/[:/]/).map(Number);
      if (Number.isFinite(a) && Number.isFinite(b) && a > 0 && b > 0) return a / b;
   }
   const n = Number(s);
   return Number.isFinite(n) && n > 0 ? n : 1;
}

function clamp(val, min, max) {
   return Math.max(min, Math.min(max, val));
}

export default class ImageCropper extends HTMLElement {
   static props = {
      src: { type: 'string', default: '' },
      aspectRatio: { type: 'string', default: '1:1' },
      shape: {
         type: 'string',
         default: 'rect',
         allowedValues: ['rect', 'circle'],
      },
      zoom: { type: 'number', default: 1 },
      minZoom: { type: 'number', default: 1 },
      maxZoom: { type: 'number', default: 4 },
      rotation: { type: 'number', default: 0 },
      flipX: { type: 'boolean', default: false },
      flipY: { type: 'boolean', default: false },
      height: { type: 'number', default: 320 },
      showControls: { type: 'boolean', default: true },
      allowUpload: { type: 'boolean', default: true },
      showGrid: {
         type: 'string',
         default: 'active',
         allowedValues: ['active', 'always', 'never'],
      },
      outputFormat: {
         type: 'string',
         default: 'image/png',
         allowedValues: ['image/png', 'image/jpeg', 'image/webp'],
      },
      outputQuality: { type: 'number', default: 0.92 },
      outputWidth: { type: 'number', default: 0 },
      onChange: { type: 'function', default: null },
      onCrop: { type: 'function', default: null },
   };

   constructor(props) {
      super();
      slice.attachTemplate(this);

      this.$root = this.querySelector('.slice-cropper');
      this.$stage = this.querySelector('.slice-cropper__stage');
      this.$canvas = this.querySelector('.slice-cropper__canvas');
      this.$hud = this.querySelector('.slice-cropper__hud');
      this.$dims = this.querySelector('.slice-cropper__dims');
      this.$hint = this.querySelector('.slice-cropper__hint');
      this.$empty = this.querySelector('.slice-cropper__empty');
      this.$emptyText = this.querySelector('.slice-cropper__empty-text');
      this.$uploadBtn = this.querySelector('.slice-cropper__upload-btn');
      this.$fileInput = this.querySelector('.slice-cropper__file-input');
      this.$toolbar = this.querySelector('.slice-cropper__toolbar');
      this.$zoomInput = this.querySelector('.slice-cropper__zoom');
      this.$zoomLabel = this.querySelector('.slice-cropper__zoom-label');
      this.$straightenInput = this.querySelector('.slice-cropper__straighten');
      this.$straightenLabel = this.querySelector('.slice-cropper__straighten-label');
      this.$ratioBtns = [...this.querySelectorAll('.slice-cropper__pill')];
      this.$flipXBtn = this.querySelector('[data-action="flip-x"]');
      this.$flipYBtn = this.querySelector('[data-action="flip-y"]');

      this._srcVal = '';
      this._ratioStr = '1:1';
      this._ratioNum = 1;
      this._shapeVal = 'rect';
      this._zoomVal = 1;
      this._minZoomVal = 1;
      this._maxZoomVal = 4;
      this._baseRotVal = 0; // 0, 90, 180, 270
      this._fineRotVal = 0; // -45 .. +45
      this._flipXVal = false;
      this._flipYVal = false;
      this._heightVal = 320;
      this._showControlsVal = true;
      this._allowUploadVal = true;
      this._showGridVal = 'active';
      this._outFmt = 'image/png';
      this._outQual = 0.92;
      this._outWidth = 0;
      this._changeCb = null;
      this._cropCb = null;

      this._img = null;
      this._imgLoaded = false;
      this._offsetX = 0;
      this._offsetY = 0;
      // Independent crop selection frame in stage CSS pixel coordinates: { x, y, w, h }
      this._box = null;
      this._lastStageW = 0;
      this._lastStageH = 0;

      this._isInteracting = false;
      this._hasInteracted = false;
      this._hoverZone = null; // 'nw' | 'ne' | 'sw' | 'se' | 'n' | 's' | 'e' | 'w' | 'move' | 'pan' | null
      this._pointers = new Map();
      this._interaction = null; // { type: 'resize' | 'move-box' | 'pan-image', ... }
      this._pinchStart = null;
      this._objectUrl = null;
      this._resizeObserver = null;
      this._destroyed = false;

      this._ctx = this.$canvas.getContext('2d');
      this._applyLabels();

      this._onPointerDown = this._onPointerDown.bind(this);
      this._onPointerMove = this._onPointerMove.bind(this);
      this._onPointerUp = this._onPointerUp.bind(this);
      this._onWindowBlur = this._onWindowBlur.bind(this);
      this._onStageHover = this._onStageHover.bind(this);
      this._onStageLeave = this._onStageLeave.bind(this);
      this._onDblClick = this._onDblClick.bind(this);
      this._onWheel = this._onWheel.bind(this);
      this._onKeyDown = this._onKeyDown.bind(this);
      this._onZoomInput = this._onZoomInput.bind(this);
      this._onStraightenInput = this._onStraightenInput.bind(this);
      this._onToolbarClick = this._onToolbarClick.bind(this);
      this._onUploadClick = this._onUploadClick.bind(this);
      this._onFileChange = this._onFileChange.bind(this);
      this._onDragOver = this._onDragOver.bind(this);
      this._onDragLeave = this._onDragLeave.bind(this);
      this._onDrop = this._onDrop.bind(this);

      this.$stage.addEventListener('pointerdown', this._onPointerDown);
      this.$stage.addEventListener('pointermove', this._onStageHover);
      this.$stage.addEventListener('pointerleave', this._onStageLeave);
      this.$stage.addEventListener('dblclick', this._onDblClick);
      this.$stage.addEventListener('wheel', this._onWheel, { passive: false });
      this.$stage.addEventListener('keydown', this._onKeyDown);
      this.$stage.addEventListener('dragover', this._onDragOver);
      this.$stage.addEventListener('dragleave', this._onDragLeave);
      this.$stage.addEventListener('drop', this._onDrop);
      window.addEventListener('pointermove', this._onPointerMove);
      window.addEventListener('pointerup', this._onPointerUp);
      window.addEventListener('pointercancel', this._onPointerUp);
      window.addEventListener('blur', this._onWindowBlur);
      this.$zoomInput.addEventListener('input', this._onZoomInput);
      this.$straightenInput.addEventListener('input', this._onStraightenInput);
      this.$toolbar.addEventListener('click', this._onToolbarClick);
      this.$uploadBtn.addEventListener('click', this._onUploadClick);
      this.$fileInput.addEventListener('change', this._onFileChange);

      if (typeof ResizeObserver === 'function') {
         this._resizeObserver = new ResizeObserver(() => this._syncCanvasSize());
         this._resizeObserver.observe(this.$stage);
      }

      slice.controller.setComponentProps(this, props || {});
      this._syncToolbar();
      this._syncCanvasSize();
   }

   _applyLabels() {
      this.$emptyText.textContent = t('empty');
      this.$uploadBtn.textContent = t('upload');
      this.$hint.textContent = t('hint');
      const map = [
         ['rot-left', 'rotateLeft'],
         ['rot-right', 'rotateRight'],
         ['flip-x', 'flipHorizontal'],
         ['flip-y', 'flipVertical'],
         ['zoom-in', 'zoomIn'],
         ['zoom-out', 'zoomOut'],
         ['reset', 'reset'],
         ['zero-straighten', 'zeroAngle'],
      ];
      for (const [action, key] of map) {
         const el = this.querySelector(`[data-action="${action}"]`);
         if (el) {
            const label = t(key);
            el.setAttribute('title', label);
            el.setAttribute('aria-label', label);
         }
      }
   }

   // ── Props ──────────────────────────────────────────────────────

   get src() { return this._srcVal; }
   set src(v) {
      const next = typeof v === 'string' ? v.trim() : '';
      this._srcVal = next;
      this._loadSource(next);
   }

   get aspectRatio() { return this._ratioStr; }
   set aspectRatio(v) {
      this._ratioStr = v === undefined || v === null ? '1:1' : String(v);
      this._ratioNum = parseRatio(v);
      this._box = null;
      this._ensureBox();
      this._clampState('image');
      this._syncToolbar();
      this._render();
   }

   get shape() { return this._shapeVal; }
   set shape(v) {
      this._shapeVal = v === 'circle' ? 'circle' : 'rect';
      if (this._shapeVal === 'circle') {
         this._ratioStr = '1:1';
         this._ratioNum = 1;
      }
      this._box = null;
      this._ensureBox();
      this._clampState('image');
      this._syncToolbar();
      this._render();
   }

   get zoom() { return this._zoomVal; }
   set zoom(v) {
      const n = Number(v);
      if (!Number.isFinite(n)) return;
      this._setZoomAnchored(n);
   }

   get minZoom() { return this._minZoomVal; }
   set minZoom(v) {
      const n = Number(v);
      if (Number.isFinite(n) && n > 0) {
         this._minZoomVal = n;
         this.$zoomInput.min = String(n);
      }
   }

   get maxZoom() { return this._maxZoomVal; }
   set maxZoom(v) {
      const n = Number(v);
      if (Number.isFinite(n) && n > this._minZoomVal) {
         this._maxZoomVal = n;
         this.$zoomInput.max = String(n);
      }
   }

   get rotation() {
      return ((this._baseRotVal + this._fineRotVal) % 360 + 360) % 360;
   }
   set rotation(v) {
      const n = Number(v);
      if (!Number.isFinite(n)) return;
      const norm = ((n % 360) + 360) % 360;
      const quarter = Math.round(norm / 90) * 90;
      let fine = norm - quarter;
      if (fine > 45) fine -= 90;
      if (fine < -45) fine += 90;
      this._baseRotVal = ((quarter % 360) + 360) % 360;
      this._fineRotVal = Math.round(fine);
      this._clampState('image');
      this._syncToolbar();
      this._render();
   }

   get flipX() { return this._flipXVal; }
   set flipX(v) {
      this._flipXVal = v === true;
      this._syncToolbar();
      this._render();
   }

   get flipY() { return this._flipYVal; }
   set flipY(v) {
      this._flipYVal = v === true;
      this._syncToolbar();
      this._render();
   }

   get height() { return this._heightVal; }
   set height(v) {
      const n = Number(v);
      if (Number.isFinite(n) && n >= 140) {
         this._heightVal = n;
         this.$stage.style.setProperty('--cropper-height', `${n}px`);
         this._syncCanvasSize();
      }
   }

   get showControls() { return this._showControlsVal; }
   set showControls(v) {
      this._showControlsVal = v !== false;
      this.$toolbar.hidden = !this._showControlsVal;
   }

   get allowUpload() { return this._allowUploadVal; }
   set allowUpload(v) {
      this._allowUploadVal = v !== false;
      this.$uploadBtn.hidden = !this._allowUploadVal;
   }

   get showGrid() { return this._showGridVal; }
   set showGrid(v) {
      if (['active', 'always', 'never'].includes(v)) {
         this._showGridVal = v;
         this._render();
      }
   }

   get outputFormat() { return this._outFmt; }
   set outputFormat(v) {
      if (['image/png', 'image/jpeg', 'image/webp'].includes(v)) this._outFmt = v;
   }

   get outputQuality() { return this._outQual; }
   set outputQuality(v) {
      const n = Number(v);
      if (Number.isFinite(n) && n > 0 && n <= 1) this._outQual = n;
   }

   get outputWidth() { return this._outWidth; }
   set outputWidth(v) {
      const n = Number(v);
      this._outWidth = Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
      this._render();
   }

   get onChange() { return this._changeCb; }
   set onChange(v) { this._changeCb = typeof v === 'function' ? v : null; }

   get onCrop() { return this._cropCb; }
   set onCrop(v) { this._cropCb = typeof v === 'function' ? v : null; }

   // ── Public API ─────────────────────────────────────────────────

   loadFile(file) {
      if (!file) return;
      this._revokeObjectUrl();
      this._objectUrl = URL.createObjectURL(file);
      this._srcVal = this._objectUrl;
      this._zoomVal = Math.max(this._minZoomVal, 1);
      this._baseRotVal = 0;
      this._fineRotVal = 0;
      this._flipXVal = false;
      this._flipYVal = false;
      this._loadSource(this._objectUrl);
   }

   rotateBy(degrees = 90) {
      this._baseRotVal = ((this._baseRotVal + degrees) % 360 + 360) % 360;
      this._offsetX = 0;
      this._offsetY = 0;
      this._box = null;
      this._ensureBox();
      this._clampState('image');
      this._syncToolbar();
      this._render();
      this._emitChange();
   }

   zoomBy(delta = 0.2) {
      this._setZoomAnchored(this._zoomVal + delta);
      this._emitChange();
   }

   toggleFlipX() {
      this._flipXVal = !this._flipXVal;
      this._syncToolbar();
      this._render();
      this._emitChange();
   }

   toggleFlipY() {
      this._flipYVal = !this._flipYVal;
      this._syncToolbar();
      this._render();
      this._emitChange();
   }

   reset() {
      this._zoomVal = Math.max(this._minZoomVal, 1);
      this._baseRotVal = 0;
      this._fineRotVal = 0;
      this._flipXVal = false;
      this._flipYVal = false;
      this._offsetX = 0;
      this._offsetY = 0;
      this._box = null;
      this._ensureBox();
      this._clampState('image');
      this._syncToolbar();
      this._render();
      this._emitChange();
   }

   _stageDims() {
      return {
         w: this.$stage.clientWidth || 400,
         h: this.$stage.clientHeight || this._heightVal,
      };
   }

   _activeRatio() {
      return this._shapeVal === 'circle' ? 1 : this._ratioNum;
   }

   // Scale that fits the whole image inside the stage with comfortable padding.
   // Depends ONLY on stage size, image dimensions, and 90° step rotation — NEVER on the crop box!
   _fitScale(stageW, stageH) {
      if (!this._img) return 1;
      const availW = Math.max(MIN_BOX_SIZE, stageW - STAGE_PAD * 2);
      const availH = Math.max(MIN_BOX_SIZE, stageH - STAGE_PAD * 2);
      const quarterSwapped = this._baseRotVal % 180 !== 0;
      const refW = quarterSwapped ? this._img.naturalHeight : this._img.naturalWidth;
      const refH = quarterSwapped ? this._img.naturalWidth : this._img.naturalHeight;
      return Math.min(availW / Math.max(1, refW), availH / Math.max(1, refH));
   }

   // Minimum image scale required so the rotated image covers all 4 corners of `box`.
   _minCoverScale(box) {
      if (!this._img || !box) return 0;
      const rad = (this.rotation * Math.PI) / 180;
      const c = Math.abs(Math.cos(rad));
      const s = Math.abs(Math.sin(rad));
      const neededW = box.w * c + box.h * s;
      const neededH = box.w * s + box.h * c;
      return Math.max(
         neededW / Math.max(1, this._img.naturalWidth),
         neededH / Math.max(1, this._img.naturalHeight)
      );
   }

   // Effective drawn scale: nominal fitScale * zoom, boosted only if fine rotation needs it
   // so straightening never exposes empty black triangles inside the crop box.
   _effectiveScale(stageW, stageH, box = this._box) {
      const nominal = this._fitScale(stageW, stageH) * this._zoomVal;
      if (!box || this._fineRotVal === 0) return nominal;
      return Math.max(nominal, this._minCoverScale(box));
   }

   // Axis-aligned stage bounds of the image when fineRot === 0 (and visible portion inside stage).
   _imageBounds(stageW, stageH, scale) {
      const quarterSwapped = this._baseRotVal % 180 !== 0;
      const refW = quarterSwapped ? this._img.naturalHeight : this._img.naturalWidth;
      const refH = quarterSwapped ? this._img.naturalWidth : this._img.naturalHeight;
      const halfW = (refW * scale) / 2;
      const halfH = (refH * scale) / 2;
      const cx = stageW / 2 + this._offsetX;
      const cy = stageH / 2 + this._offsetY;
      return {
         left: Math.max(0, cx - halfW),
         top: Math.max(0, cy - halfH),
         right: Math.min(stageW, cx + halfW),
         bottom: Math.min(stageH, cy + halfH),
         rawLeft: cx - halfW,
         rawTop: cy - halfH,
         rawRight: cx + halfW,
         rawBottom: cy + halfH,
         cx,
         cy,
      };
   }

   _isBoxInsideRotatedImage(box, stageW, stageH, scale) {
      if (!this._img) return true;
      if (box.x < -0.25 || box.y < -0.25 || box.x + box.w > stageW + 0.25 || box.y + box.h > stageH + 0.25) {
         return false;
      }
      const rad = (this.rotation * Math.PI) / 180;
      const cos = Math.cos(rad);
      const sin = Math.sin(rad);
      const imgCx = stageW / 2 + this._offsetX;
      const imgCy = stageH / 2 + this._offsetY;
      const bx = box.x + box.w / 2;
      const by = box.y + box.h / 2;
      const dx = bx - imgCx;
      const dy = by - imgCy;
      const localX = dx * cos + dy * sin;
      const localY = -dx * sin + dy * cos;
      const halfImgW = (this._img.naturalWidth * scale) / 2;
      const halfImgH = (this._img.naturalHeight * scale) / 2;
      const reqHalfW = (box.w * Math.abs(cos) + box.h * Math.abs(sin)) / 2;
      const reqHalfH = (box.w * Math.abs(sin) + box.h * Math.abs(cos)) / 2;
      return (
         Math.abs(localX) + reqHalfW <= halfImgW + 0.5 &&
         Math.abs(localY) + reqHalfH <= halfImgH + 0.5
      );
   }

   _ensureBox() {
      if (!this._imgLoaded || !this._img) return null;
      const { w: stageW, h: stageH } = this._stageDims();
      if (this._box) return this._box;

      const scale = this._fitScale(stageW, stageH) * this._zoomVal;
      const bounds = this._imageBounds(stageW, stageH, scale);
      const visW = Math.max(MIN_BOX_SIZE, bounds.right - bounds.left);
      const visH = Math.max(MIN_BOX_SIZE, bounds.bottom - bounds.top);
      const ratio = this._activeRatio();

      let bw;
      let bh;
      if (ratio > 0) {
         const maxW = visW * INITIAL_FILL;
         const maxH = visH * INITIAL_FILL;
         bw = maxW;
         bh = bw / ratio;
         if (bh > maxH) {
            bh = maxH;
            bw = bh * ratio;
         }
      } else {
         bw = visW * INITIAL_FILL;
         bh = visH * INITIAL_FILL;
      }

      bw = Math.min(visW, Math.max(Math.min(MIN_BOX_SIZE, visW), bw));
      bh = Math.min(visH, Math.max(Math.min(MIN_BOX_SIZE, visH), bh));
      if (ratio > 0) {
         if (bw / ratio <= visH) bh = bw / ratio;
         else bw = bh * ratio;
      }

      const cx = (bounds.left + bounds.right) / 2;
      const cy = (bounds.top + bounds.bottom) / 2;
      this._box = {
         x: cx - bw / 2,
         y: cy - bh / 2,
         w: bw,
         h: bh,
      };
      this._lastStageW = stageW;
      this._lastStageH = stageH;
      return this._box;
   }

   // Kept as alias for backward compatibility with tests/callers.
   _clampOffsets() {
      this._clampState('image');
   }

   // Ensures box stays inside stage AND rotated image covers all 4 corners of box.
   // `mode`: 'box' moves the crop box inside the image; 'image' moves image offsets to stay under the box.
   _clampState(mode = 'image') {
      if (!this._imgLoaded || !this._img) return;
      const { w: stageW, h: stageH } = this._stageDims();
      const box = this._ensureBox();
      if (!box) return;

      // 1. Keep box size within stage and ratio
      const ratio = this._activeRatio();
      const nominalScale = this._fitScale(stageW, stageH) * this._zoomVal;
      if (this._fineRotVal === 0) {
         const quarterSwapped = this._baseRotVal % 180 !== 0;
         const dispW = (quarterSwapped ? this._img.naturalHeight : this._img.naturalWidth) * nominalScale;
         const dispH = (quarterSwapped ? this._img.naturalWidth : this._img.naturalHeight) * nominalScale;
         const maxW = Math.min(stageW, dispW);
         const maxH = Math.min(stageH, dispH);
         if (box.w > maxW || box.h > maxH) {
            if (ratio > 0) {
               const s = Math.min(maxW / box.w, maxH / box.h);
               const cx = box.x + box.w / 2;
               const cy = box.y + box.h / 2;
               box.w *= s;
               box.h *= s;
               box.x = cx - box.w / 2;
               box.y = cy - box.h / 2;
            } else {
               box.w = Math.min(box.w, maxW);
               box.h = Math.min(box.h, maxH);
            }
         }
      } else {
         box.w = Math.min(box.w, stageW);
         box.h = Math.min(box.h, stageH);
      }

      box.x = clamp(box.x, 0, Math.max(0, stageW - box.w));
      box.y = clamp(box.y, 0, Math.max(0, stageH - box.h));

      // 2. Clamp relative position between image center and box center in image-local axes
      const scale = this._effectiveScale(stageW, stageH, box);
      const rad = (this.rotation * Math.PI) / 180;
      const cos = Math.cos(rad);
      const sin = Math.sin(rad);

      const imgCx = stageW / 2 + this._offsetX;
      const imgCy = stageH / 2 + this._offsetY;
      const bx = box.x + box.w / 2;
      const by = box.y + box.h / 2;

      const halfImgW = (this._img.naturalWidth * scale) / 2;
      const halfImgH = (this._img.naturalHeight * scale) / 2;
      const reqHalfW = (box.w * Math.abs(cos) + box.h * Math.abs(sin)) / 2;
      const reqHalfH = (box.w * Math.abs(sin) + box.h * Math.abs(cos)) / 2;

      const maxLocalX = Math.max(0, halfImgW - reqHalfW);
      const maxLocalY = Math.max(0, halfImgH - reqHalfH);

      const dx = bx - imgCx;
      const dy = by - imgCy;
      const localX = dx * cos + dy * sin;
      const localY = -dx * sin + dy * cos;

      const clampedLocalX = clamp(localX, -maxLocalX, maxLocalX);
      const clampedLocalY = clamp(localY, -maxLocalY, maxLocalY);

      const clampedDx = clampedLocalX * cos - clampedLocalY * sin;
      const clampedDy = clampedLocalX * sin + clampedLocalY * cos;

      if (mode === 'box') {
         box.x = clamp(imgCx + clampedDx - box.w / 2, 0, Math.max(0, stageW - box.w));
         box.y = clamp(imgCy + clampedDy - box.h / 2, 0, Math.max(0, stageH - box.h));
      } else {
         // When zoom === 1 and fineRot === 0, keep image centered in stage and clamp box instead
         if (this._zoomVal <= this._minZoomVal + 0.0001 && this._fineRotVal === 0) {
            this._offsetX = 0;
            this._offsetY = 0;
            const cImgCx = stageW / 2;
            const cImgCy = stageH / 2;
            const cDx = bx - cImgCx;
            const cDy = by - cImgCy;
            const cLocalX = clamp(cDx * cos + cDy * sin, -maxLocalX, maxLocalX);
            const cLocalY = clamp(-cDx * sin + cDy * cos, -maxLocalY, maxLocalY);
            const rDx = cLocalX * cos - cLocalY * sin;
            const rDy = cLocalX * sin + cLocalY * cos;
            box.x = clamp(cImgCx + rDx - box.w / 2, 0, Math.max(0, stageW - box.w));
            box.y = clamp(cImgCy + rDy - box.h / 2, 0, Math.max(0, stageH - box.h));
         } else {
            this._offsetX = bx - clampedDx - stageW / 2;
            this._offsetY = by - clampedDy - stageH / 2;
         }
      }
   }

   _setZoomAnchored(nextZoom, anchorX = null, anchorY = null) {
      const clampedZoom = clamp(nextZoom, this._minZoomVal, this._maxZoomVal);
      const prevZoom = this._zoomVal;
      if (Math.abs(clampedZoom - prevZoom) < 0.0001) {
         this._syncToolbar();
         return;
      }

      if (this._imgLoaded && this._img) {
         const { w: stageW, h: stageH } = this._stageDims();
         const box = this._ensureBox();
         const ax = anchorX !== null ? anchorX : (box ? box.x + box.w / 2 : stageW / 2);
         const ay = anchorY !== null ? anchorY : (box ? box.y + box.h / 2 : stageH / 2);
         const px = ax - stageW / 2;
         const py = ay - stageH / 2;
         const ratio = clampedZoom / prevZoom;
         this._offsetX = px - (px - this._offsetX) * ratio;
         this._offsetY = py - (py - this._offsetY) * ratio;
      }

      this._zoomVal = clampedZoom;
      this._clampState('image');
      this._syncToolbar();
      this._render();
   }

   _resolvedOutputDimensions(box, stageW, stageH) {
      if (this._outWidth > 0) {
         const targetW = this._outWidth;
         const targetH = Math.max(1, Math.round(targetW * (box.h / Math.max(1, box.w))));
         return { width: targetW, height: targetH };
      }
      const scale = this._effectiveScale(stageW, stageH, box);
      const nativeW = Math.max(1, Math.round(box.w / Math.max(0.001, scale)));
      const nativeH = Math.max(1, Math.round(box.h / Math.max(0.001, scale)));
      return { width: nativeW, height: nativeH };
   }

   _buildCroppedCanvas(options = {}) {
      if (!this._imgLoaded || !this._img) return null;
      const { w: stageW, h: stageH } = this._stageDims();
      const box = this._ensureBox();
      if (!box) return null;

      const dims = options.width
         ? {
            width: Math.floor(options.width),
            height: Math.max(1, Math.round(Math.floor(options.width) * (box.h / Math.max(1, box.w)))),
         }
         : this._resolvedOutputDimensions(box, stageW, stageH);

      const targetW = Math.max(1, dims.width);
      const targetH = Math.max(1, dims.height);

      const out = document.createElement('canvas');
      out.width = targetW;
      out.height = targetH;
      const ctx = out.getContext('2d');
      const scaleFactor = targetW / box.w;

      if (this._shapeVal === 'circle') {
         ctx.save();
         ctx.beginPath();
         ctx.arc(targetW / 2, targetH / 2, Math.min(targetW, targetH) / 2, 0, Math.PI * 2);
         ctx.closePath();
         ctx.clip();
      }

      const scale = this._effectiveScale(stageW, stageH, box);
      const drawScale = scale * scaleFactor;
      const imgCx = stageW / 2 + this._offsetX;
      const imgCy = stageH / 2 + this._offsetY;
      const outCx = (imgCx - box.x) * scaleFactor;
      const outCy = (imgCy - box.y) * scaleFactor;
      const rad = (this.rotation * Math.PI) / 180;

      ctx.save();
      ctx.translate(outCx, outCy);
      ctx.rotate(rad);
      ctx.scale(
         drawScale * (this._flipXVal ? -1 : 1),
         drawScale * (this._flipYVal ? -1 : 1)
      );
      ctx.drawImage(this._img, -this._img.naturalWidth / 2, -this._img.naturalHeight / 2);
      ctx.restore();

      if (this._shapeVal === 'circle') ctx.restore();
      return out;
   }

   cropToDataURL(options = {}) {
      const canvas = this._buildCroppedCanvas(options);
      if (!canvas) return '';
      const format = options.format || this._outFmt;
      const quality = options.quality ?? this._outQual;
      const dataUrl = canvas.toDataURL(format, quality);
      this._cropCb?.({ dataUrl, width: canvas.width, height: canvas.height, format });
      return dataUrl;
   }

   cropToBlob(options = {}) {
      return new Promise((resolve) => {
         const canvas = this._buildCroppedCanvas(options);
         if (!canvas) {
            resolve(null);
            return;
         }
         const format = options.format || this._outFmt;
         const quality = options.quality ?? this._outQual;
         canvas.toBlob((blob) => {
            if (blob) {
               this._cropCb?.({ blob, width: canvas.width, height: canvas.height, format });
            }
            resolve(blob);
         }, format, quality);
      });
   }

   async cropToFile(filename = 'cropped.png', options = {}) {
      const blob = await this.cropToBlob(options);
      if (!blob) return null;
      return new File([blob], filename, { type: blob.type || this._outFmt });
   }

   // ── Internal Rendering & Geometry ──────────────────────────────

   _loadSource(url) {
      this._imgLoaded = false;
      this._img = null;
      this._offsetX = 0;
      this._offsetY = 0;
      this._box = null;
      if (!url) {
         this.$empty.hidden = false;
         this.$hud.hidden = true;
         this.$hint.hidden = true;
         this._render();
         return;
      }
      this.$empty.hidden = true;
      const img = new window.Image();
      if (!url.startsWith('data:') && !url.startsWith('blob:')) {
         img.crossOrigin = 'anonymous';
      }
      img.onload = () => {
         if (this._destroyed) return;
         this._img = img;
         this._imgLoaded = true;
         this._box = null;
         this._ensureBox();
         this._clampState('image');
         this.$hud.hidden = false;
         this.$hint.hidden = false;
         this.$hint.classList.toggle('is-faded', this._hasInteracted);
         this._syncToolbar();
         this._render();
      };
      img.onerror = () => {
         if (this._destroyed) return;
         this._imgLoaded = false;
         this.$empty.hidden = false;
         this.$hud.hidden = true;
         this.$hint.hidden = true;
         this._render();
      };
      img.src = url;
   }

   _syncCanvasSize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const { w, h } = this._stageDims();
      this.$canvas.width = Math.round(w * dpr);
      this.$canvas.height = Math.round(h * dpr);
      this._ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (this._imgLoaded && this._box && this._lastStageW > 0 && this._lastStageH > 0) {
         // Scale existing crop box smoothly if container width/height changed
         const sx = w / this._lastStageW;
         const sy = h / this._lastStageH;
         if (Math.abs(sx - 1) > 0.01 || Math.abs(sy - 1) > 0.01) {
            const s = Math.min(sx, sy);
            const cx = (this._box.x + this._box.w / 2 - this._lastStageW / 2) * s + w / 2;
            const cy = (this._box.y + this._box.h / 2 - this._lastStageH / 2) * s + h / 2;
            const nw = this._box.w * s;
            const nh = this._box.h * s;
            this._box = { x: cx - nw / 2, y: cy - nh / 2, w: nw, h: nh };
            this._offsetX *= s;
            this._offsetY *= s;
         }
      }
      this._lastStageW = w;
      this._lastStageH = h;
      this._clampState('image');
      this._render();
   }

   _hitTestZone(clientX, clientY) {
      if (!this._imgLoaded || !this._box) return null;
      const rect = this.$stage.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const box = this._box;

      // 1. Corner handles (priority over edges & interior — works for both rect & circle!)
      const corners = [
         { id: 'nw', cx: box.x, cy: box.y },
         { id: 'ne', cx: box.x + box.w, cy: box.y },
         { id: 'sw', cx: box.x, cy: box.y + box.h },
         { id: 'se', cx: box.x + box.w, cy: box.y + box.h },
      ];
      for (const corner of corners) {
         if (Math.hypot(x - corner.cx, y - corner.cy) <= HANDLE_HIT_RADIUS) {
            return corner.id;
         }
      }

      // 2. Edge midpoint handles (rect mode)
      if (this._shapeVal !== 'circle') {
         const inX = x >= box.x + HANDLE_HIT_RADIUS && x <= box.x + box.w - HANDLE_HIT_RADIUS;
         const inY = y >= box.y + HANDLE_HIT_RADIUS && y <= box.y + box.h - HANDLE_HIT_RADIUS;
         if (inX && Math.abs(y - box.y) <= EDGE_HIT_BAND) return 'n';
         if (inX && Math.abs(y - (box.y + box.h)) <= EDGE_HIT_BAND) return 's';
         if (inY && Math.abs(x - box.x) <= EDGE_HIT_BAND) return 'w';
         if (inY && Math.abs(x - (box.x + box.w)) <= EDGE_HIT_BAND) return 'e';
      }

      // 3. Inside crop box
      const inside =
         this._shapeVal === 'circle'
            ? Math.hypot(x - (box.x + box.w / 2), y - (box.y + box.h / 2)) <= Math.min(box.w, box.h) / 2
            : x >= box.x && x <= box.x + box.w && y >= box.y && y <= box.y + box.h;

      if (inside) {
         // At zoom > 1, dragging inside pans the magnified photo smoothly; at zoom === 1, moves the crop frame.
         return this._zoomVal > this._minZoomVal + 0.01 ? 'pan' : 'move';
      }

      return this._zoomVal > this._minZoomVal + 0.01 ? 'pan' : null;
   }

   _cursorForZone(zone) {
      if (zone === 'nw' || zone === 'se') return 'nwse-resize';
      if (zone === 'ne' || zone === 'sw') return 'nesw-resize';
      if (zone === 'n' || zone === 's') return 'ns-resize';
      if (zone === 'e' || zone === 'w') return 'ew-resize';
      if (zone === 'move') return 'move';
      if (zone === 'pan') return 'grab';
      return 'default';
   }

   _formatAngleHud() {
      const parts = [];
      if (this._baseRotVal !== 0) parts.push(`${this._baseRotVal}°`);
      if (this._fineRotVal !== 0) {
         parts.push(`${this._fineRotVal > 0 ? '+' : ''}${this._fineRotVal}°`);
      }
      return parts.join(' ');
   }

   _syncHud(stageW, stageH) {
      if (!this._imgLoaded || !this._box) return;
      const { width, height } = this._resolvedOutputDimensions(this._box, stageW, stageH);
      const parts = [`${width} × ${height} px`];
      if (this._zoomVal > 1.01) parts.push(`${this._zoomVal.toFixed(1)}×`);
      const angle = this._formatAngleHud();
      if (angle) parts.push(angle);
      if (this._flipXVal || this._flipYVal) parts.push('⇄');
      this.$dims.textContent = parts.join(' · ');
   }

   _render() {
      const ctx = this._ctx;
      const { w, h } = this._stageDims();
      ctx.clearRect(0, 0, w, h);

      if (!this._imgLoaded || !this._img) return;
      const box = this._ensureBox();
      if (!box) return;

      const scale = this._effectiveScale(w, h, box);
      const rad = (this.rotation * Math.PI) / 180;

      // 1. Draw transformed image
      ctx.save();
      ctx.translate(w / 2 + this._offsetX, h / 2 + this._offsetY);
      ctx.rotate(rad);
      ctx.scale(
         scale * (this._flipXVal ? -1 : 1),
         scale * (this._flipYVal ? -1 : 1)
      );
      ctx.drawImage(this._img, -this._img.naturalWidth / 2, -this._img.naturalHeight / 2);
      ctx.restore();

      // 2. Dim outside crop frame
      ctx.save();
      ctx.fillStyle = this._isInteracting ? 'rgba(8, 12, 22, 0.52)' : 'rgba(8, 12, 22, 0.64)';
      ctx.beginPath();
      ctx.rect(0, 0, w, h);
      if (this._shapeVal === 'circle') {
         const r = Math.min(box.w, box.h) / 2;
         ctx.arc(box.x + box.w / 2, box.y + box.h / 2, r, 0, Math.PI * 2, true);
      } else {
         ctx.rect(box.x + box.w, box.y, -box.w, box.h);
      }
      ctx.fill('evenodd');
      ctx.restore();

      // 3. Crop border, grid, and handles
      ctx.save();
      const activeHandle = this._interaction?.type === 'resize' ? this._interaction.handle : this._hoverZone;
      const drawGrid =
         this._showGridVal === 'always' ||
         (this._showGridVal === 'active' && (this._isInteracting || (activeHandle && activeHandle !== 'pan')));

      if (this._shapeVal === 'circle') {
         const r = Math.min(box.w, box.h) / 2;
         const cx = box.x + box.w / 2;
         const cy = box.y + box.h / 2;

         // Subtle bounding square guide while dragging/resizing circle
         if (this._isInteracting || (activeHandle && ['nw', 'ne', 'sw', 'se'].includes(activeHandle))) {
            ctx.save();
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
            ctx.setLineDash([4, 4]);
            ctx.lineWidth = 1;
            ctx.strokeRect(box.x, box.y, box.w, box.h);
            ctx.restore();
         }

         ctx.strokeStyle = 'rgba(255, 255, 255, 0.94)';
         ctx.lineWidth = 1.75;
         ctx.beginPath();
         ctx.arc(cx, cy, r, 0, Math.PI * 2);
         ctx.stroke();

         if (drawGrid) {
            ctx.save();
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.clip();
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.36)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(cx, cy - r);
            ctx.lineTo(cx, cy + r);
            ctx.moveTo(cx - r, cy);
            ctx.lineTo(cx + r, cy);
            ctx.stroke();
            ctx.restore();
         }

         // Corner dots for resizing circular crop
         const corners = [
            { id: 'nw', x: box.x, y: box.y },
            { id: 'ne', x: box.x + box.w, y: box.y },
            { id: 'sw', x: box.x, y: box.y + box.h },
            { id: 'se', x: box.x + box.w, y: box.y + box.h },
         ];
         for (const corner of corners) {
            const hot = activeHandle === corner.id;
            ctx.save();
            ctx.fillStyle = '#ffffff';
            ctx.strokeStyle = 'rgba(15, 23, 42, 0.55)';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(corner.x, corner.y, hot ? 6 : 4.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.restore();
         }
      } else {
         // Crisp outer frame
         ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
         ctx.lineWidth = 1.5;
         ctx.strokeRect(box.x, box.y, box.w, box.h);

         // Rule of thirds
         if (this._showGridVal !== 'never') {
            ctx.strokeStyle = drawGrid ? 'rgba(255, 255, 255, 0.44)' : 'rgba(255, 255, 255, 0.16)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(box.x + box.w / 3, box.y);
            ctx.lineTo(box.x + box.w / 3, box.y + box.h);
            ctx.moveTo(box.x + (box.w * 2) / 3, box.y);
            ctx.lineTo(box.x + (box.w * 2) / 3, box.y + box.h);
            ctx.moveTo(box.x, box.y + box.h / 3);
            ctx.lineTo(box.x + box.w, box.y + box.h / 3);
            ctx.moveTo(box.x, box.y + (box.h * 2) / 3);
            ctx.lineTo(box.x + box.w, box.y + (box.h * 2) / 3);
            ctx.stroke();
         }

         // Corner L-brackets
         const arm = Math.min(18, box.w / 4, box.h / 4);
         const corners = [
            { id: 'nw', x: box.x, y: box.y, dx: 1, dy: 1 },
            { id: 'ne', x: box.x + box.w, y: box.y, dx: -1, dy: 1 },
            { id: 'sw', x: box.x, y: box.y + box.h, dx: 1, dy: -1 },
            { id: 'se', x: box.x + box.w, y: box.y + box.h, dx: -1, dy: -1 },
         ];
         ctx.lineCap = 'round';
         ctx.lineJoin = 'round';
         for (const corner of corners) {
            const hot = activeHandle === corner.id;
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = hot ? 4.5 : 3;
            ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
            ctx.shadowBlur = 4;
            ctx.beginPath();
            ctx.moveTo(corner.x, corner.y + corner.dy * arm);
            ctx.lineTo(corner.x, corner.y);
            ctx.lineTo(corner.x + corner.dx * arm, corner.y);
            ctx.stroke();
         }

         // Edge midpoint bars
         const edgeBar = Math.min(16, box.w / 5, box.h / 5);
         if (edgeBar >= 8) {
            const edges = [
               { id: 'n', x1: box.x + box.w / 2 - edgeBar / 2, y1: box.y, x2: box.x + box.w / 2 + edgeBar / 2, y2: box.y },
               { id: 's', x1: box.x + box.w / 2 - edgeBar / 2, y1: box.y + box.h, x2: box.x + box.w / 2 + edgeBar / 2, y2: box.y + box.h },
               { id: 'w', x1: box.x, y1: box.y + box.h / 2 - edgeBar / 2, x2: box.x, y2: box.y + box.h / 2 + edgeBar / 2 },
               { id: 'e', x1: box.x + box.w, y1: box.y + box.h / 2 - edgeBar / 2, x2: box.x + box.w, y2: box.y + box.h / 2 + edgeBar / 2 },
            ];
            for (const edge of edges) {
               const hot = activeHandle === edge.id;
               ctx.strokeStyle = hot ? '#ffffff' : 'rgba(255, 255, 255, 0.85)';
               ctx.lineWidth = hot ? 4 : 2.75;
               ctx.beginPath();
               ctx.moveTo(edge.x1, edge.y1);
               ctx.lineTo(edge.x2, edge.y2);
               ctx.stroke();
            }
         }
      }
      ctx.restore();

      this._syncHud(w, h);
   }

   _syncToolbar() {
      this.$zoomInput.value = String(this._zoomVal);
      this.$zoomLabel.textContent = `${this._zoomVal.toFixed(1)}×`;
      this.$straightenInput.value = String(this._fineRotVal);
      this.$straightenLabel.textContent = `${this._fineRotVal > 0 ? '+' : ''}${this._fineRotVal}°`;

      this.$flipXBtn?.classList.toggle('is-active', this._flipXVal);
      this.$flipXBtn?.setAttribute('aria-pressed', String(this._flipXVal));
      this.$flipYBtn?.classList.toggle('is-active', this._flipYVal);
      this.$flipYBtn?.setAttribute('aria-pressed', String(this._flipYVal));

      const norm = this._ratioStr.toLowerCase();
      for (const btn of this.$ratioBtns) {
         const val = btn.dataset.ratio;
         const active = this._shapeVal === 'circle' ? val === '1:1' : val === norm;
         btn.classList.toggle('is-active', active);
         btn.disabled = this._shapeVal === 'circle' && val !== '1:1';
      }
   }

   _emitChange() {
      const box = this._box;
      this._changeCb?.({
         zoom: this._zoomVal,
         rotation: this.rotation,
         fineRotation: this._fineRotVal,
         flipX: this._flipXVal,
         flipY: this._flipYVal,
         offsetX: this._offsetX,
         offsetY: this._offsetY,
         aspectRatio: this._ratioStr,
         cropX: box ? Math.round(box.x) : 0,
         cropY: box ? Math.round(box.y) : 0,
         cropWidth: box ? Math.round(box.w) : 0,
         cropHeight: box ? Math.round(box.h) : 0,
      });
   }

   _markInteracted() {
      if (!this._hasInteracted) {
         this._hasInteracted = true;
         this.$hint.classList.add('is-faded');
      }
   }

   // ── Resize Math (Anchored Opposite Corner / Edge, 1:1 Pointer Tracking) ──

   _computeResizedBox(handle, startBox, dx, dy, stageW, stageH, scale) {
      const ratio = this._activeRatio();
      const isRotatedFine = this._fineRotVal !== 0;

      // Exact axis-aligned bounds when fineRot === 0; stage bounds otherwise (then refined against rotated image)
      const bounds = isRotatedFine
         ? { left: 0, top: 0, right: stageW, bottom: stageH }
         : this._imageBounds(stageW, stageH, scale);

      const minSz = Math.min(MIN_BOX_SIZE, bounds.right - bounds.left, bounds.bottom - bounds.top);

      let left = startBox.x;
      let top = startBox.y;
      let right = startBox.x + startBox.w;
      let bottom = startBox.y + startBox.h;

      const isCorner = handle.length === 2;
      if (isCorner) {
         // Anchor the opposite corner
         const anchorX = handle.includes('e') ? left : right;
         const anchorY = handle.includes('s') ? top : bottom;
         const signX = handle.includes('e') ? 1 : -1;
         const signY = handle.includes('s') ? 1 : -1;

         const maxW = signX > 0 ? bounds.right - anchorX : anchorX - bounds.left;
         const maxH = signY > 0 ? bounds.bottom - anchorY : anchorY - bounds.top;

         let nextW = clamp(startBox.w + dx * signX, minSz, Math.max(minSz, maxW));
         let nextH = clamp(startBox.h + dy * signY, minSz, Math.max(minSz, maxH));

         if (ratio > 0) {
            // Project onto locked ratio along the dominant pointer axis
            if (Math.abs(dx) >= Math.abs(dy)) {
               nextH = nextW / ratio;
            } else {
               nextW = nextH * ratio;
            }
            const maxLockW = Math.min(maxW, maxH * ratio);
            const maxLockH = maxLockW / ratio;
            const minLockW = ratio >= 1 ? minSz * ratio : minSz;
            const minLockH = minLockW / ratio;
            nextW = clamp(nextW, Math.min(minLockW, maxLockW), maxLockW);
            nextH = clamp(nextW / ratio, Math.min(minLockH, maxLockH), maxLockH);
            nextW = nextH * ratio;
         }

         left = signX > 0 ? anchorX : anchorX - nextW;
         top = signY > 0 ? anchorY : anchorY - nextH;
         right = left + nextW;
         bottom = top + nextH;
      } else {
         // Edge handles ('n' | 's' | 'e' | 'w')
         if (ratio === 0) {
            if (handle === 'e') right = clamp(right + dx, left + minSz, bounds.right);
            else if (handle === 'w') left = clamp(left + dx, bounds.left, right - minSz);
            else if (handle === 's') bottom = clamp(bottom + dy, top + minSz, bounds.bottom);
            else if (handle === 'n') top = clamp(top + dy, bounds.top, bottom - minSz);
         } else {
            // Locked ratio: keep opposite edge centered and scale proportionally
            const cx = (left + right) / 2;
            const cy = (top + bottom) / 2;
            if (handle === 'e' || handle === 'w') {
               const signX = handle === 'e' ? 1 : -1;
               const anchorX = signX > 0 ? left : right;
               const maxW = signX > 0 ? bounds.right - anchorX : anchorX - bounds.left;
               const maxH = Math.min(cy - bounds.top, bounds.bottom - cy) * 2;
               const maxLockW = Math.min(maxW, maxH * ratio);
               const nextW = clamp(startBox.w + dx * signX, Math.min(minSz, maxLockW), maxLockW);
               const nextH = nextW / ratio;
               left = signX > 0 ? anchorX : anchorX - nextW;
               right = left + nextW;
               top = cy - nextH / 2;
               bottom = cy + nextH / 2;
            } else {
               const signY = handle === 's' ? 1 : -1;
               const anchorY = signY > 0 ? top : bottom;
               const maxH = signY > 0 ? bounds.bottom - anchorY : anchorY - bounds.top;
               const maxW = Math.min(cx - bounds.left, bounds.right - cx) * 2;
               const maxLockH = Math.min(maxH, maxW / ratio);
               const nextH = clamp(startBox.h + dy * signY, Math.min(minSz, maxLockH), maxLockH);
               const nextW = nextH * ratio;
               top = signY > 0 ? anchorY : anchorY - nextH;
               bottom = top + nextH;
               left = cx - nextW / 2;
               right = cx + nextW / 2;
            }
         }
      }

      const candidate = { x: left, y: top, w: right - left, h: bottom - top };

      if (!isRotatedFine || this._isBoxInsideRotatedImage(candidate, stageW, stageH, scale)) {
         return candidate;
      }

      // Binary search between startBox and candidate so handle stops smoothly at slanted image edge
      let lo = 0;
      let hi = 1;
      let best = startBox;
      for (let i = 0; i < 12; i++) {
         const mid = (lo + hi) / 2;
         const testBox = {
            x: startBox.x + (candidate.x - startBox.x) * mid,
            y: startBox.y + (candidate.y - startBox.y) * mid,
            w: startBox.w + (candidate.w - startBox.w) * mid,
            h: startBox.h + (candidate.h - startBox.h) * mid,
         };
         if (this._isBoxInsideRotatedImage(testBox, stageW, stageH, scale)) {
            best = testBox;
            lo = mid;
         } else {
            hi = mid;
         }
      }
      return best;
   }

   // ── Interactions ───────────────────────────────────────────────

   _onStageHover(e) {
      if (this._interaction || this._pinchStart) return;
      const zone = this._hitTestZone(e.clientX, e.clientY);
      if (zone !== this._hoverZone) {
         this._hoverZone = zone;
         this.$stage.style.cursor = this._cursorForZone(zone);
         this._render();
      }
   }

   _onStageLeave() {
      if (this._interaction || this._pinchStart) return;
      if (this._hoverZone !== null) {
         this._hoverZone = null;
         this.$stage.style.cursor = '';
         this._render();
      }
   }

   _onPointerDown(e) {
      if (!this._imgLoaded || !this._box) return;
      if (e.button !== undefined && e.button !== 0) return;
      if (e.target.closest('.slice-cropper__upload-btn')) return;

      this._markInteracted();
      this.$stage.focus?.({ preventScroll: true });
      try {
         this.$stage.setPointerCapture?.(e.pointerId);
      } catch {
         // Synthetic pointer events in tests may not be capturable.
      }
      this._pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      this._isInteracting = true;

      if (this._pointers.size === 1) {
         const zone = this._hitTestZone(e.clientX, e.clientY);
         const { w: stageW, h: stageH } = this._stageDims();

         if (zone && ['nw', 'ne', 'sw', 'se', 'n', 's', 'e', 'w'].includes(zone)) {
            this._interaction = {
               type: 'resize',
               handle: zone,
               x: e.clientX,
               y: e.clientY,
               startBox: { ...this._box },
               // Lock current image scale during the drag so resizing never scales the photo
               lockedScale: this._effectiveScale(stageW, stageH, this._box),
            };
            this.$stage.style.cursor = this._cursorForZone(zone);
            this._pinchStart = null;
            this._render();
            return;
         }

         if (zone === 'move') {
            this._interaction = {
               type: 'move-box',
               x: e.clientX,
               y: e.clientY,
               startBox: { ...this._box },
            };
            this.$stage.style.cursor = 'move';
            this._pinchStart = null;
            this._render();
            return;
         }

         // Pan image (zoom > 1 or dragging outside box)
         this._interaction = {
            type: 'pan-image',
            x: e.clientX,
            y: e.clientY,
            ox: this._offsetX,
            oy: this._offsetY,
         };
         this.$stage.classList.add('is-dragging');
         this.$stage.style.cursor = 'grabbing';
         this._pinchStart = null;
         this._render();
      } else if (this._pointers.size === 2) {
         const pts = [...this._pointers.values()];
         const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
         this._pinchStart = { dist: Math.max(1, dist), zoom: this._zoomVal };
         this._interaction = null;
         this.$stage.classList.remove('is-dragging');
      }
   }

   _onPointerMove(e) {
      if (!this._pointers.has(e.pointerId)) return;
      this._pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (this._pointers.size === 2 && this._pinchStart) {
         const pts = [...this._pointers.values()];
         const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
         this._setZoomAnchored(this._pinchStart.zoom * (dist / this._pinchStart.dist));
         this._emitChange();
         return;
      }

      if (!this._interaction) return;

      const dx = e.clientX - this._interaction.x;
      const dy = e.clientY - this._interaction.y;

      if (this._interaction.type === 'resize') {
         const { w: stageW, h: stageH } = this._stageDims();
         this._box = this._computeResizedBox(
            this._interaction.handle,
            this._interaction.startBox,
            dx,
            dy,
            stageW,
            stageH,
            this._interaction.lockedScale
         );
         this._render();
         this._emitChange();
         return;
      }

      if (this._interaction.type === 'move-box') {
         this._box = {
            ...this._interaction.startBox,
            x: this._interaction.startBox.x + dx,
            y: this._interaction.startBox.y + dy,
         };
         this._clampState('box');
         this._render();
         this._emitChange();
         return;
      }

      if (this._interaction.type === 'pan-image') {
         this._offsetX = this._interaction.ox + dx;
         this._offsetY = this._interaction.oy + dy;
         this._clampState('image');
         this._render();
         this._emitChange();
      }
   }

   _onPointerUp(e) {
      if (!this._pointers.has(e.pointerId)) return;
      this._pointers.delete(e.pointerId);
      try {
         if (this.$stage.hasPointerCapture?.(e.pointerId)) {
            this.$stage.releasePointerCapture(e.pointerId);
         }
      } catch {
         // Ignore synthetic event release errors.
      }
      if (this._pointers.size === 0) {
         this._interaction = null;
         this._pinchStart = null;
         this._isInteracting = false;
         this.$stage.classList.remove('is-dragging');
         const zone = this._hitTestZone(e.clientX, e.clientY);
         this._hoverZone = zone;
         this.$stage.style.cursor = this._cursorForZone(zone);
         this._render();
      }
   }

   _onWindowBlur() {
      if (this._pointers.size > 0 || this._isInteracting) {
         this._pointers.clear();
         this._interaction = null;
         this._pinchStart = null;
         this._isInteracting = false;
         this.$stage.classList.remove('is-dragging');
         this.$stage.style.cursor = '';
         this._render();
      }
   }

   _onDblClick() {
      if (!this._imgLoaded) return;
      this._markInteracted();
      this._zoomVal = Math.max(this._minZoomVal, 1);
      this._offsetX = 0;
      this._offsetY = 0;
      this._box = null;
      this._ensureBox();
      this._clampState('image');
      this._syncToolbar();
      this._render();
      this._emitChange();
   }

   _onWheel(e) {
      if (!this._imgLoaded) return;
      e.preventDefault();
      this._markInteracted();
      let dy = e.deltaY;
      if (e.deltaMode === 1) dy *= 16;
      else if (e.deltaMode === 2) dy *= 100;
      const step = clamp(-dy * 0.0022, -0.24, 0.24);
      if (Math.abs(step) < 0.001) return;

      const rect = this.$stage.getBoundingClientRect();
      const anchorX = e.clientX - rect.left;
      const anchorY = e.clientY - rect.top;
      this._setZoomAnchored(this._zoomVal + step, anchorX, anchorY);
      this._emitChange();
   }

   _onKeyDown(e) {
      if (!this._imgLoaded || !this._box) return;
      const step = e.shiftKey ? 20 : 4;
      const moveBox = this._zoomVal <= this._minZoomVal + 0.01;
      if (e.key === 'ArrowLeft') {
         e.preventDefault();
         if (moveBox) { this._box.x -= step; this._clampState('box'); }
         else { this._offsetX -= step; this._clampState('image'); }
         this._render();
         this._emitChange();
      } else if (e.key === 'ArrowRight') {
         e.preventDefault();
         if (moveBox) { this._box.x += step; this._clampState('box'); }
         else { this._offsetX += step; this._clampState('image'); }
         this._render();
         this._emitChange();
      } else if (e.key === 'ArrowUp') {
         e.preventDefault();
         if (moveBox) { this._box.y -= step; this._clampState('box'); }
         else { this._offsetY -= step; this._clampState('image'); }
         this._render();
         this._emitChange();
      } else if (e.key === 'ArrowDown') {
         e.preventDefault();
         if (moveBox) { this._box.y += step; this._clampState('box'); }
         else { this._offsetY += step; this._clampState('image'); }
         this._render();
         this._emitChange();
      } else if (e.key === '+' || e.key === '=') {
         e.preventDefault();
         this.zoomBy(0.15);
      } else if (e.key === '-' || e.key === '_') {
         e.preventDefault();
         this.zoomBy(-0.15);
      } else if (e.key === 'r' || e.key === 'R') {
         e.preventDefault();
         this.rotateBy(e.shiftKey ? -90 : 90);
      } else if (e.key === 'h' || e.key === 'H') {
         e.preventDefault();
         this.toggleFlipX();
      } else if (e.key === '0') {
         e.preventDefault();
         this.reset();
      }
   }

   _onZoomInput(e) {
      this._markInteracted();
      this._setZoomAnchored(Number(e.target.value));
      this._emitChange();
   }

   _onStraightenInput(e) {
      this._markInteracted();
      const val = Number(e.target.value);
      if (!Number.isFinite(val)) return;
      this._fineRotVal = clamp(Math.round(val), -45, 45);
      this._clampState('image');
      this._syncToolbar();
      this._render();
      this._emitChange();
   }

   _onToolbarClick(e) {
      const pill = e.target.closest('.slice-cropper__pill');
      if (pill && !pill.disabled) {
         this.aspectRatio = pill.dataset.ratio;
         this._emitChange();
         return;
      }
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const action = btn.dataset.action;
      if (action === 'rot-left') this.rotateBy(-90);
      else if (action === 'rot-right') this.rotateBy(90);
      else if (action === 'flip-x') this.toggleFlipX();
      else if (action === 'flip-y') this.toggleFlipY();
      else if (action === 'zoom-in') this.zoomBy(0.2);
      else if (action === 'zoom-out') this.zoomBy(-0.2);
      else if (action === 'zero-straighten') {
         this._fineRotVal = 0;
         this._clampState('image');
         this._syncToolbar();
         this._render();
         this._emitChange();
      } else if (action === 'reset') this.reset();
   }

   _onUploadClick() {
      if (!this._allowUploadVal) return;
      this.$fileInput.click();
   }

   _onFileChange(e) {
      const file = e.target.files?.[0];
      if (file) this.loadFile(file);
      e.target.value = '';
   }

   _onDragOver(e) {
      if (!this._allowUploadVal) return;
      if (e.dataTransfer?.types?.includes('Files')) {
         e.preventDefault();
         this.$stage.classList.add('is-file-over');
      }
   }

   _onDragLeave() {
      this.$stage.classList.remove('is-file-over');
   }

   _onDrop(e) {
      this.$stage.classList.remove('is-file-over');
      if (!this._allowUploadVal) return;
      const file = e.dataTransfer?.files?.[0];
      if (file && file.type.startsWith('image/')) {
         e.preventDefault();
         this.loadFile(file);
      }
   }

   _revokeObjectUrl() {
      if (this._objectUrl) {
         URL.revokeObjectURL(this._objectUrl);
         this._objectUrl = null;
      }
   }

   beforeDestroy() {
      this._destroyed = true;
      this.$stage.removeEventListener('pointerdown', this._onPointerDown);
      this.$stage.removeEventListener('pointermove', this._onStageHover);
      this.$stage.removeEventListener('pointerleave', this._onStageLeave);
      this.$stage.removeEventListener('dblclick', this._onDblClick);
      this.$stage.removeEventListener('wheel', this._onWheel);
      this.$stage.removeEventListener('keydown', this._onKeyDown);
      this.$stage.removeEventListener('dragover', this._onDragOver);
      this.$stage.removeEventListener('dragleave', this._onDragLeave);
      this.$stage.removeEventListener('drop', this._onDrop);
      window.removeEventListener('pointermove', this._onPointerMove);
      window.removeEventListener('pointerup', this._onPointerUp);
      window.removeEventListener('pointercancel', this._onPointerUp);
      window.removeEventListener('blur', this._onWindowBlur);
      this.$zoomInput.removeEventListener('input', this._onZoomInput);
      this.$straightenInput.removeEventListener('input', this._onStraightenInput);
      this.$toolbar.removeEventListener('click', this._onToolbarClick);
      this.$uploadBtn.removeEventListener('click', this._onUploadClick);
      this.$fileInput.removeEventListener('change', this._onFileChange);
      this._resizeObserver?.disconnect();
      this._resizeObserver = null;
      this._revokeObjectUrl();
   }
}

customElements.define('slice-image-cropper', ImageCropper);
