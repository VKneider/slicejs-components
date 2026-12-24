import { texts } from '../../shared/text/texts.js';

const TEXTS = {
   failed: 'Could not load image',
   retry: 'Retry',
   zoom: 'View full size',
};

const ES = {
   failed: 'No se pudo cargar la imagen',
   retry: 'Reintentar',
   zoom: 'Ver en pantalla completa',
};

const t = texts('slice.image', { en: TEXTS, es: ES });

const PRESETS = {
   default: { aspectRatio: '', fit: 'cover', radius: 'md', sizes: '100vw' },
   avatar: { aspectRatio: '1/1', fit: 'cover', radius: 'full', sizes: '96px' },
   thumbnail: { aspectRatio: '1/1', fit: 'cover', radius: 'sm', sizes: '120px' },
   square: { aspectRatio: '1/1', fit: 'cover', radius: 'md', sizes: '(max-width: 640px) 100vw, 400px' },
   card: { aspectRatio: '16/10', fit: 'cover', radius: 'md', sizes: '(max-width: 640px) 100vw, 480px' },
   banner: { aspectRatio: '21/9', fit: 'cover', radius: 'lg', sizes: '100vw' },
   hero: { aspectRatio: '16/9', fit: 'cover', radius: 'lg', sizes: '100vw' },
   portrait: { aspectRatio: '3/4', fit: 'cover', radius: 'md', sizes: '(max-width: 640px) 100vw, 360px' },
};

const RADIUS_TOKENS = {
   none: '0px',
   sm: 'var(--slice-radius-sm, 6px)',
   md: 'var(--slice-image-radius, var(--slice-radius-md, var(--border-radius-slice, 12px)))',
   lg: 'var(--slice-radius-lg, 18px)',
   full: 'var(--slice-radius-full, 9999px)',
};

const RESPONSIVE_BREAKPOINTS = [
   { key: 'xl', media: '(min-width: 1280px)' },
   { key: 'lg', media: '(min-width: 1024px)' },
   { key: 'md', media: '(min-width: 640px)' },
];

const GALLERY_GROUPS = new Map();

function registerGalleryMember(group, instance) {
   if (!group) return;
   if (!GALLERY_GROUPS.has(group)) GALLERY_GROUPS.set(group, new Set());
   GALLERY_GROUPS.get(group).add(instance);
}

function unregisterGalleryMember(group, instance) {
   if (!group) return;
   const set = GALLERY_GROUPS.get(group);
   if (!set) return;
   set.delete(instance);
   if (set.size === 0) GALLERY_GROUPS.delete(group);
}

export default class Image extends HTMLElement {
   static props = {
      src: { type: 'string', default: '' },
      alt: { type: 'string', default: '' },
      preset: {
         type: 'string',
         default: 'default',
         allowedValues: ['default', 'avatar', 'thumbnail', 'square', 'card', 'banner', 'hero', 'portrait'],
      },
      // Responsive art-direction <source> definitions: [{ media, srcset, sizes, type }]
      sources: { type: 'array', default: [] },
      // Shorthand responsive map by breakpoint: { sm, md, lg, xl }
      responsiveSrc: { type: 'object', default: null },
      // Native srcset string or array of { src, width } / { src, density }
      srcset: { type: 'string', default: '' },
      sizes: { type: 'string', default: '' },
      // CDN / optimizer URL builder: ({ src, width, quality }) => url
      loader: { type: 'function', default: null },
      widths: { type: 'array', default: [] },
      quality: { type: 'number', default: 80 },
      aspectRatio: { type: 'string', default: '' },
      fit: {
         type: 'string',
         default: '',
         allowedValues: ['', 'cover', 'contain', 'fill', 'none', 'scale-down'],
      },
      position: { type: 'string', default: 'center' },
      radius: { type: 'string', default: '' },
      width: { type: 'string', default: '' },
      height: { type: 'string', default: '' },
      loading: {
         type: 'string',
         default: 'lazy',
         allowedValues: ['lazy', 'eager'],
      },
      decoding: {
         type: 'string',
         default: 'async',
         allowedValues: ['async', 'sync', 'auto'],
      },
      fetchPriority: {
         type: 'string',
         default: 'auto',
         allowedValues: ['auto', 'high', 'low'],
      },
      placeholder: {
         type: 'string',
         default: 'skeleton',
         allowedValues: ['skeleton', 'blur', 'color', 'none'],
      },
      placeholderSrc: { type: 'string', default: '' },
      placeholderColor: { type: 'string', default: '' },
      fallbackSrc: { type: 'string', default: '' },
      retryable: { type: 'boolean', default: true },
      zoomable: { type: 'boolean', default: false },
      galleryGroup: { type: 'string', default: '' },
      hoverEffect: {
         type: 'string',
         default: 'none',
         allowedValues: ['none', 'zoom', 'lift', 'dim'],
      },
      caption: { type: 'string', default: '' },
      captionPosition: {
         type: 'string',
         default: 'below',
         allowedValues: ['below', 'overlay'],
      },
      badge: { type: 'string', default: '' },
      draggable: { type: 'boolean', default: false },
      onLoad: { type: 'function', default: null },
      onError: { type: 'function', default: null },
      onClick: { type: 'function', default: null },
   };

   constructor(props) {
      super();
      slice.attachTemplate(this);

      this.$root = this.querySelector('.slice-image');
      this.$frame = this.querySelector('.slice-image__frame');
      this.$blur = this.querySelector('.slice-image__blur');
      this.$picture = this.querySelector('.slice-image__picture');
      this.$img = this.querySelector('.slice-image__img');
      this.$badge = this.querySelector('.slice-image__badge');
      this.$zoomBtn = this.querySelector('.slice-image__zoom-btn');
      this.$error = this.querySelector('.slice-image__error');
      this.$errorText = this.querySelector('.slice-image__error-text');
      this.$retryBtn = this.querySelector('.slice-image__retry-btn');
      this.$captionBelow = this.querySelector('.slice-image__caption--below');
      this.$captionOverlay = this.querySelector('.slice-image__caption--overlay');

      this._srcVal = '';
      this._altVal = '';
      this._presetVal = 'default';
      this._sourcesVal = [];
      this._responsiveMap = null;
      this._srcsetVal = '';
      this._sizesVal = '';
      this._loaderFn = null;
      this._widthsVal = [];
      this._qualityVal = 80;
      this._galleryGroupVal = '';
      this._aspectVal = '';
      this._fitVal = '';
      this._positionVal = 'center';
      this._radiusVal = '';
      this._widthVal = '';
      this._heightVal = '';
      this._loadingVal = 'lazy';
      this._decodingVal = 'async';
      this._priorityVal = 'auto';
      this._placeholderVal = 'skeleton';
      this._placeholderSrcVal = '';
      this._placeholderColorVal = '';
      this._fallbackVal = '';
      this._retryableVal = true;
      this._zoomableVal = false;
      this._hoverVal = 'none';
      this._captionVal = '';
      this._captionPosVal = 'below';
      this._badgeVal = '';
      this._draggableVal = false;
      this._loadCb = null;
      this._errorCb = null;
      this._clickCb = null;

      this._status = 'idle';
      this._usedFallback = false;
      this._lightbox = null;
      this._destroyed = false;

      this._handleLoad = this._handleLoad.bind(this);
      this._handleError = this._handleError.bind(this);
      this._handleFrameClick = this._handleFrameClick.bind(this);
      this._handleZoomClick = this._handleZoomClick.bind(this);
      this._handleRetryClick = this._handleRetryClick.bind(this);

      this.$img.addEventListener('load', this._handleLoad);
      this.$img.addEventListener('error', this._handleError);
      this.$frame.addEventListener('click', this._handleFrameClick);
      this.$zoomBtn.addEventListener('click', this._handleZoomClick);
      this.$retryBtn.addEventListener('click', this._handleRetryClick);

      this.$errorText.textContent = t('failed');
      this.$retryBtn.textContent = t('retry');
      this.$zoomBtn.setAttribute('aria-label', t('zoom'));

      slice.controller.setComponentProps(this, props || {});
      this._syncPresentation();
      this._syncSources();
   }

   // ── Props ──────────────────────────────────────────────────────

   get src() { return this._srcVal; }
   set src(v) {
      this._srcVal = typeof v === 'string' ? v.trim() : '';
      this._usedFallback = false;
      this._syncSources();
   }

   get alt() { return this._altVal; }
   set alt(v) {
      this._altVal = typeof v === 'string' ? v : '';
      this.$img.alt = this._altVal;
   }

   get preset() { return this._presetVal; }
   set preset(v) {
      this._presetVal = PRESETS[v] ? v : 'default';
      this.$root.dataset.preset = this._presetVal;
      this._syncPresentation();
   }

   get sources() { return [...this._sourcesVal]; }
   set sources(v) {
      this._sourcesVal = Array.isArray(v) ? v.filter((s) => s && typeof s === 'object' && s.srcset) : [];
      this._syncSources();
   }

   get responsiveSrc() { return this._responsiveMap ? { ...this._responsiveMap } : null; }
   set responsiveSrc(v) {
      this._responsiveMap = v && typeof v === 'object' ? { ...v } : null;
      this._usedFallback = false;
      this._syncSources();
   }

   get srcset() { return this._srcsetVal; }
   set srcset(v) {
      if (Array.isArray(v)) {
         this._srcsetVal = v
            .filter((item) => item && item.src)
            .map((item) => {
               if (item.width) return `${item.src} ${item.width}w`;
               if (item.density) return `${item.src} ${item.density}x`;
               return item.src;
            })
            .join(', ');
      } else {
         this._srcsetVal = typeof v === 'string' ? v.trim() : '';
      }
      this._syncSources();
   }

   get sizes() { return this._sizesVal; }
   set sizes(v) {
      this._sizesVal = typeof v === 'string' ? v.trim() : '';
      this._syncSources();
   }

   get loader() { return this._loaderFn; }
   set loader(v) {
      this._loaderFn = typeof v === 'function' ? v : null;
      this._syncSources();
   }

   get widths() { return [...this._widthsVal]; }
   set widths(v) {
      this._widthsVal = Array.isArray(v)
         ? v.map(Number).filter((n) => Number.isFinite(n) && n > 0).sort((a, b) => a - b)
         : [];
      this._syncSources();
   }

   get quality() { return this._qualityVal; }
   set quality(v) {
      const n = Number(v);
      if (Number.isFinite(n) && n >= 1 && n <= 100) {
         this._qualityVal = Math.round(n);
         if (this._loaderFn) this._syncSources();
      }
   }

   get aspectRatio() { return this._aspectVal; }
   set aspectRatio(v) {
      this._aspectVal = typeof v === 'string' ? v.trim() : '';
      this._syncPresentation();
   }

   get fit() { return this._fitVal; }
   set fit(v) {
      this._fitVal = typeof v === 'string' ? v.trim() : '';
      this._syncPresentation();
   }

   get position() { return this._positionVal; }
   set position(v) {
      this._positionVal = typeof v === 'string' && v.trim() ? v.trim() : 'center';
      this._syncPresentation();
   }

   get radius() { return this._radiusVal; }
   set radius(v) {
      this._radiusVal = typeof v === 'string' ? v.trim() : '';
      this._syncPresentation();
   }

   get width() { return this._widthVal; }
   set width(v) {
      this._widthVal = typeof v === 'string' ? v.trim() : (typeof v === 'number' ? `${v}px` : '');
      this.style.width = this._widthVal || '';
   }

   get height() { return this._heightVal; }
   set height(v) {
      this._heightVal = typeof v === 'string' ? v.trim() : (typeof v === 'number' ? `${v}px` : '');
      this.$frame.style.height = this._heightVal || '';
   }

   get loading() { return this._loadingVal; }
   set loading(v) {
      this._loadingVal = v === 'eager' ? 'eager' : 'lazy';
      this.$img.loading = this._loadingVal;
   }

   get decoding() { return this._decodingVal; }
   set decoding(v) {
      this._decodingVal = ['async', 'sync', 'auto'].includes(v) ? v : 'async';
      this.$img.decoding = this._decodingVal;
   }

   get fetchPriority() { return this._priorityVal; }
   set fetchPriority(v) {
      this._priorityVal = ['auto', 'high', 'low'].includes(v) ? v : 'auto';
      this.$img.setAttribute('fetchpriority', this._priorityVal);
   }

   get placeholder() { return this._placeholderVal; }
   set placeholder(v) {
      this._placeholderVal = ['skeleton', 'blur', 'color', 'none'].includes(v) ? v : 'skeleton';
      this._syncPresentation();
   }

   get placeholderSrc() { return this._placeholderSrcVal; }
   set placeholderSrc(v) {
      this._placeholderSrcVal = typeof v === 'string' ? v.trim() : '';
      this._syncPresentation();
   }

   get placeholderColor() { return this._placeholderColorVal; }
   set placeholderColor(v) {
      this._placeholderColorVal = typeof v === 'string' ? v.trim() : '';
      this._syncPresentation();
   }

   get fallbackSrc() { return this._fallbackVal; }
   set fallbackSrc(v) { this._fallbackVal = typeof v === 'string' ? v.trim() : ''; }

   get retryable() { return this._retryableVal; }
   set retryable(v) {
      this._retryableVal = v !== false;
      this.$retryBtn.hidden = !this._retryableVal;
   }

   get zoomable() { return this._zoomableVal; }
   set zoomable(v) {
      this._zoomableVal = v === true;
      this._syncInteractivity();
   }

   get galleryGroup() { return this._galleryGroupVal; }
   set galleryGroup(v) {
      const next = typeof v === 'string' ? v.trim() : '';
      if (next === this._galleryGroupVal) return;
      unregisterGalleryMember(this._galleryGroupVal, this);
      this._galleryGroupVal = next;
      registerGalleryMember(this._galleryGroupVal, this);
   }

   get hoverEffect() { return this._hoverVal; }
   set hoverEffect(v) {
      this._hoverVal = ['none', 'zoom', 'lift', 'dim'].includes(v) ? v : 'none';
      this.$root.dataset.hover = this._hoverVal;
   }

   get caption() { return this._captionVal; }
   set caption(v) {
      this._captionVal = typeof v === 'string' ? v : '';
      this._syncCaption();
   }

   get captionPosition() { return this._captionPosVal; }
   set captionPosition(v) {
      this._captionPosVal = v === 'overlay' ? 'overlay' : 'below';
      this._syncCaption();
   }

   get badge() { return this._badgeVal; }
   set badge(v) {
      this._badgeVal = typeof v === 'string' ? v.trim() : '';
      this.$badge.textContent = this._badgeVal;
      this.$badge.hidden = !this._badgeVal;
   }

   get draggable() { return this._draggableVal; }
   set draggable(v) {
      this._draggableVal = v === true;
      this.$img.draggable = this._draggableVal;
   }

   get onLoad() { return this._loadCb; }
   set onLoad(v) { this._loadCb = typeof v === 'function' ? v : null; }

   get onError() { return this._errorCb; }
   set onError(v) { this._errorCb = typeof v === 'function' ? v : null; }

   get onClick() { return this._clickCb; }
   set onClick(v) {
      this._clickCb = typeof v === 'function' ? v : null;
      this._syncInteractivity();
   }

   // ── Read-only state & Public API ───────────────────────────────

   get status() { return this._status; }
   get currentSrc() { return this.$img.currentSrc || this.$img.src || ''; }

   getNaturalSize() {
      return {
         width: this.$img.naturalWidth || 0,
         height: this.$img.naturalHeight || 0,
      };
   }

   retry() {
      this._usedFallback = false;
      this._setStatus('loading');
      this.$error.hidden = true;
      const base = this._primarySrc();
      if (!base) return;
      const sep = base.includes('?') ? '&' : '?';
      const busted = base.startsWith('data:') || base.startsWith('blob:') ? base : `${base}${sep}_r=${Date.now()}`;
      this.$img.src = busted;
   }

   _collectGalleryItems() {
      const activeSrc = this.currentSrc || this._primarySrc();
      const selfItem = { src: activeSrc, alt: this._altVal, caption: this._captionVal };
      if (!this._galleryGroupVal) {
         return { items: [selfItem], index: 0 };
      }
      const set = GALLERY_GROUPS.get(this._galleryGroupVal);
      if (!set || set.size <= 1) {
         return { items: [selfItem], index: 0 };
      }
      const members = [...set]
         .filter((el) => el.isConnected && el.status !== 'error' && (el.currentSrc || el._primarySrc()))
         .sort((a, b) => {
            if (a === b) return 0;
            const pos = a.compareDocumentPosition(b);
            return pos & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
         });
      const index = Math.max(0, members.indexOf(this));
      const items = members.map((el) => ({
         src: el.currentSrc || el._primarySrc(),
         alt: el.alt,
         caption: el.caption,
      }));
      return { items: items.length ? items : [selfItem], index };
   }

   async openLightbox() {
      if (this._destroyed || this._status === 'error') return;
      const activeSrc = this.currentSrc || this._primarySrc();
      if (!activeSrc) return;
      const { items, index } = this._collectGalleryItems();
      if (!this._lightbox) {
         this._lightbox = await slice.build('Lightbox', { items });
         document.body.appendChild(this._lightbox);
      } else {
         this._lightbox.items = items;
      }
      this._lightbox.open(index);
   }

   // ── Internal Rendering ─────────────────────────────────────────

   _primarySrc() {
      if (this._srcVal) return this._srcVal;
      if (this._responsiveMap) {
         return this._responsiveMap.sm || this._responsiveMap.md || this._responsiveMap.lg || this._responsiveMap.xl || '';
      }
      return '';
   }

   _setStatus(next) {
      this._status = next;
      this.$root.dataset.status = next;
      this._syncInteractivity();
   }

   _syncPresentation() {
      const preset = PRESETS[this._presetVal] || PRESETS.default;
      const effectiveRatio = this._aspectVal || preset.aspectRatio;
      const effectiveFit = this._fitVal || preset.fit;
      const effectiveRadiusKey = this._radiusVal || preset.radius;
      const resolvedRadius = RADIUS_TOKENS[effectiveRadiusKey] || effectiveRadiusKey;

      this.$frame.style.aspectRatio = effectiveRatio && effectiveRatio !== 'auto' ? effectiveRatio : '';
      this.$root.style.setProperty('--image-fit', effectiveFit);
      this.$root.style.setProperty('--image-position', this._positionVal);
      this.$root.style.setProperty('--image-radius', resolvedRadius);
      this.$root.dataset.placeholder = this._placeholderVal;

      if (this._placeholderColorVal) {
         this.$root.style.setProperty('--image-placeholder-bg', this._placeholderColorVal);
      } else {
         this.$root.style.removeProperty('--image-placeholder-bg');
      }

      if (this._placeholderVal === 'blur' && this._placeholderSrcVal) {
         this.$blur.src = this._placeholderSrcVal;
         this.$blur.hidden = false;
      } else {
         this.$blur.hidden = true;
         this.$blur.removeAttribute('src');
      }
   }

   _syncCaption() {
      const has = this._captionVal.length > 0;
      const isOverlay = this._captionPosVal === 'overlay';
      this.$captionBelow.textContent = has && !isOverlay ? this._captionVal : '';
      this.$captionBelow.hidden = !(has && !isOverlay);
      this.$captionOverlay.textContent = has && isOverlay ? this._captionVal : '';
      this.$captionOverlay.hidden = !(has && isOverlay);
   }

   _syncInteractivity() {
      const canZoom = this._zoomableVal && this._status !== 'error';
      this.$zoomBtn.hidden = !canZoom;
      this.$root.classList.toggle('is-clickable', Boolean(this._clickCb || canZoom));
   }

   _syncSources() {
      // Remove existing <source> children inside <picture>
      for (const el of [...this.$picture.querySelectorAll('source')]) {
         el.remove();
      }

      const preset = PRESETS[this._presetVal] || PRESETS.default;
      const effectiveSizes = this._sizesVal || preset.sizes;

      // Explicit art-direction sources
      for (const entry of this._sourcesVal) {
         const source = document.createElement('source');
         source.srcset = entry.srcset;
         if (entry.media) source.media = entry.media;
         if (entry.type) source.type = entry.type;
         if (entry.sizes || effectiveSizes) source.sizes = entry.sizes || effectiveSizes;
         this.$picture.insertBefore(source, this.$img);
      }

      // Shorthand responsiveSrc breakpoint map ({ sm, md, lg, xl })
      if (this._responsiveMap) {
         for (const bp of RESPONSIVE_BREAKPOINTS) {
            const url = this._responsiveMap[bp.key];
            if (!url) continue;
            const source = document.createElement('source');
            source.media = bp.media;
            source.srcset = url;
            if (effectiveSizes) source.sizes = effectiveSizes;
            this.$picture.insertBefore(source, this.$img);
         }
      }

      const primary = this._primarySrc();
      let resolvedSrcset = this._srcsetVal;
      let resolvedPrimary = primary;

      if (primary && this._loaderFn) {
         if (!resolvedSrcset && this._widthsVal.length > 0) {
            resolvedSrcset = this._widthsVal
               .map((width) => `${this._loaderFn({ src: primary, width, quality: this._qualityVal })} ${width}w`)
               .join(', ');
         }
         const fallbackWidth = this._widthsVal.length > 0
            ? this._widthsVal[Math.floor(this._widthsVal.length / 2)]
            : undefined;
         resolvedPrimary = this._loaderFn({ src: primary, width: fallbackWidth, quality: this._qualityVal });
      }

      if (resolvedSrcset) {
         this.$img.srcset = resolvedSrcset;
         if (effectiveSizes) this.$img.sizes = effectiveSizes;
      } else {
         this.$img.removeAttribute('srcset');
         this.$img.removeAttribute('sizes');
      }

      if (!resolvedPrimary) {
         this.$img.removeAttribute('src');
         this.$error.hidden = true;
         this._setStatus('idle');
         return;
      }

      this.$error.hidden = true;
      this._setStatus('loading');
      this.$img.src = resolvedPrimary;

      if (this.$img.complete && this.$img.naturalWidth > 0) {
         this._handleLoad();
      }
   }

   // ── Events ─────────────────────────────────────────────────────

   _handleLoad() {
      if (this._destroyed) return;
      this.$error.hidden = true;
      this._setStatus('loaded');
      this._loadCb?.({
         width: this.$img.naturalWidth,
         height: this.$img.naturalHeight,
         currentSrc: this.currentSrc,
         src: this._srcVal,
         image: this,
      });
   }

   _handleError(event) {
      if (this._destroyed) return;
      if (!this._usedFallback && this._fallbackVal && this.$img.src !== this._fallbackVal) {
         this._usedFallback = true;
         this.$img.removeAttribute('srcset');
         for (const el of [...this.$picture.querySelectorAll('source')]) el.remove();
         this.$img.src = this._fallbackVal;
         return;
      }
      this._setStatus('error');
      this.$error.hidden = false;
      this.$retryBtn.hidden = !this._retryableVal;
      this._errorCb?.({
         src: this._primarySrc(),
         error: event,
         image: this,
      });
   }

   _handleFrameClick(event) {
      if (event.target.closest('.slice-image__retry-btn, .slice-image__zoom-btn')) return;
      this._clickCb?.({
         src: this._srcVal,
         currentSrc: this.currentSrc,
         image: this,
         event,
      });
      if (this._zoomableVal && this._status === 'loaded') {
         this.openLightbox();
      }
   }

   _handleZoomClick(event) {
      event.stopPropagation();
      this.openLightbox();
   }

   _handleRetryClick(event) {
      event.stopPropagation();
      this.retry();
   }

   beforeDestroy() {
      this._destroyed = true;
      unregisterGalleryMember(this._galleryGroupVal, this);
      this.$img.removeEventListener('load', this._handleLoad);
      this.$img.removeEventListener('error', this._handleError);
      this.$frame.removeEventListener('click', this._handleFrameClick);
      this.$zoomBtn.removeEventListener('click', this._handleZoomClick);
      this.$retryBtn.removeEventListener('click', this._handleRetryClick);
      if (this._lightbox) {
         slice.controller.destroyComponent(this._lightbox);
         this._lightbox.remove();
         this._lightbox = null;
      }
   }
}

customElements.define('slice-image', Image);
