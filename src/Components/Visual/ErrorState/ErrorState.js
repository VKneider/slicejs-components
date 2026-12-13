import { texts } from '../../shared/text/texts.js';

const _sliceDeprecated = new Set();
function deprecate(oldName, newName) {
   if (_sliceDeprecated.has(oldName)) return;
   _sliceDeprecated.add(oldName);
   console.warn(`[Slice] "${oldName}" is deprecated; use "${newName}" instead.`);
}

const TONE_ICONS = {
   danger: 'exclamation-circle',
   warning: 'exclamation-circle',
   neutral: 'info-circle',
};

const TEXTS = {
   retry: 'Retry',
};

const ES = {
   retry: 'Reintentar',
};

const t = texts('slice.errorState', { en: TEXTS, es: ES });

export default class ErrorState extends HTMLElement {

   static props = {
      // Icon name. '' uses the tone's default icon; false or 'none' renders no icon.
      icon: { type: 'string', default: '' },
      iconSize: { type: 'string', default: 'large' },
      title: { type: 'string', default: '' },
      description: { type: 'string', default: '' },
      // Optional technical error code / HTTP status pill (e.g. 'HTTP 503', 'ERR_TIMEOUT').
      code: { type: 'string', default: '' },
      // Semantic meaning (COMPONENT_API_STANDARDS.md §3.3).
      tone: {
         type: 'string',
         default: 'danger',
         allowedValues: ['danger', 'warning', 'neutral'],
      },
      // Compatibility alias for tone when given 'danger' | 'warning' | 'neutral'.
      variant: { type: 'string', default: null },
      size: {
         type: 'string',
         default: 'md',
         allowedValues: ['md', 'sm'],
      },
      surface: {
         type: 'string',
         default: 'plain',
         allowedValues: ['plain', 'card', 'inline'],
      },
      // Primary retry action. If onRetry is set without retryLabel, uses localized 'Retry'.
      retryLabel: { type: 'string', default: '' },
      onRetry: { type: 'function', default: null },
      // Optional secondary escape action (onSecondary wins over secondaryRoute).
      secondaryLabel: { type: 'string', default: '' },
      secondaryRoute: { type: 'string', default: '' },
      onSecondary: { type: 'function', default: null },
   };

   constructor(props) {
      super();
      slice.attachTemplate(this);
      this.$root = this.querySelector('.slice_error_state');
      this.$iconSlot = this.querySelector('[data-el="icon"]');
      this.$title = this.querySelector('[data-el="title"]');
      this.$description = this.querySelector('[data-el="description"]');
      this.$code = this.querySelector('[data-el="code"]');
      this.$actions = this.querySelector('[data-el="actions"]');

      this._icon = '';
      this._iconSize = 'large';
      this._title = '';
      this._description = '';
      this._code = '';
      this._tone = 'danger';
      this._size = 'md';
      this._surface = 'plain';
      this._retryLabel = '';
      this._onRetry = null;
      this._secondaryLabel = '';
      this._secondaryRoute = '';
      this._onSecondary = null;

      this._iconEl = null;
      this._retryBtn = null;
      this._secondaryBtn = null;
      this._retrying = false;
      this._inited = false;
      this._retired = false;
      this._iconToken = 0;
      this._actionsToken = 0;

      slice.controller.setComponentProps(this, props);
   }

   async init() {
      this._inited = true;
      this._syncLayout();
      this._applyText();
      await this._renderIcon();
      await this._renderActions();
      slice.translator?.watch?.(this, () => {
         if (this._retryBtn && !this._retryLabel) {
            this._retryBtn.value = t('retry');
         }
      });
   }

   beforeDestroy() {
      this._retired = true;
      this._destroyIcon();
      this._destroyActions();
   }

   _syncLayout() {
      this.dataset.tone = this._tone;
      this.dataset.size = this._size;
      this.dataset.surface = this._surface;
      if (this.$root) {
         this.$root.setAttribute('role', this._tone === 'neutral' ? 'status' : 'alert');
      }
   }

   _applyText() {
      if (this.$title) {
         this.$title.textContent = this._title;
         this.$title.hidden = !this._title;
      }
      if (this.$description) {
         this.$description.textContent = this._description;
         this.$description.hidden = !this._description;
      }
      if (this.$code) {
         this.$code.textContent = this._code;
         this.$code.hidden = !this._code;
      }
   }

   _resolvedIconName() {
      if (this._icon === false || this._icon === 'none') return '';
      if (typeof this._icon === 'string' && this._icon.trim()) return this._icon.trim();
      return TONE_ICONS[this._tone] || TONE_ICONS.danger;
   }

   async _renderIcon() {
      if (!this._inited || this._retired) return;
      const token = ++this._iconToken;
      this._destroyIcon();
      const name = this._resolvedIconName();
      if (!name) return;
      const size = this._surface === 'inline' || this._size === 'sm' ? 'medium' : this._iconSize;
      const iconEl = await slice.build('Icon', {
         name,
         size,
         color: 'currentColor',
      });
      if (this._retired || token !== this._iconToken) {
         if (iconEl) slice.controller.destroyComponent(iconEl);
         return;
      }
      this._iconEl = iconEl;
      if (this._iconEl && this.$iconSlot) {
         this.$iconSlot.replaceChildren(this._iconEl);
      }
   }

   _destroyIcon() {
      if (this._iconEl) {
         slice.controller.destroyComponent(this._iconEl);
         this._iconEl = null;
      }
      if (this.$iconSlot) this.$iconSlot.replaceChildren();
   }

   async _handleRetryClick() {
      if (this._retrying || typeof this._onRetry !== 'function') return;
      this._retrying = true;
      if (this._retryBtn) this._retryBtn.loading = true;
      try {
         await this._onRetry();
      } finally {
         this._retrying = false;
         if (!this._retired && this._retryBtn) {
            this._retryBtn.loading = false;
         }
      }
   }

   async _renderActions() {
      if (!this._inited || this._retired) return;
      const token = ++this._actionsToken;
      this._destroyActions();

      const btnSize = this._size === 'sm' || this._surface === 'inline' ? 'sm' : 'md';
      const nodes = [];

      let retryBtn = null;
      if (typeof this._onRetry === 'function') {
         const label = this._retryLabel || t('retry');
         retryBtn = await slice.build('Button', {
            value: label,
            variant: this._tone === 'danger' ? 'danger' : 'filled',
            size: btnSize,
            icon: { name: 'refresh' },
            onClick: () => this._handleRetryClick(),
         });
         if (retryBtn) nodes.push(retryBtn);
      }

      let secondaryBtn = null;
      const secondaryHandler =
         this._onSecondary ||
         (this._secondaryRoute ? () => slice.router.navigate(this._secondaryRoute) : null);
      if (this._secondaryLabel && secondaryHandler) {
         secondaryBtn = await slice.build('Button', {
            value: this._secondaryLabel,
            variant: 'outlined',
            size: btnSize,
            onClick: secondaryHandler,
         });
         if (secondaryBtn) nodes.push(secondaryBtn);
      }

      if (this._retired || token !== this._actionsToken) {
         if (retryBtn) slice.controller.destroyComponent(retryBtn);
         if (secondaryBtn) slice.controller.destroyComponent(secondaryBtn);
         return;
      }

      this._retryBtn = retryBtn;
      this._secondaryBtn = secondaryBtn;
      if (this.$actions) {
         this.$actions.replaceChildren(...nodes);
      }
   }

   _destroyActions() {
      if (this._retryBtn) {
         slice.controller.destroyComponent(this._retryBtn);
         this._retryBtn = null;
      }
      if (this._secondaryBtn) {
         slice.controller.destroyComponent(this._secondaryBtn);
         this._secondaryBtn = null;
      }
      if (this.$actions) this.$actions.replaceChildren();
   }

   get icon() { return this._icon; }
   set icon(v) {
      this._icon = v === false ? false : (v || '');
      this._renderIcon();
   }

   get iconSize() { return this._iconSize; }
   set iconSize(v) {
      this._iconSize = v || 'large';
      this._renderIcon();
   }

   get title() { return this._title; }
   set title(v) { this._title = v ? String(v) : ''; this._applyText(); }

   get description() { return this._description; }
   set description(v) { this._description = v ? String(v) : ''; this._applyText(); }

   get code() { return this._code; }
   set code(v) { this._code = v ? String(v) : ''; this._applyText(); }

   get tone() { return this._tone; }
   set tone(v) {
      const allowed = ErrorState.props.tone.allowedValues;
      const next = allowed.includes(v) ? v : 'danger';
      const changed = next !== this._tone;
      this._tone = next;
      this._syncLayout();
      if (changed && this._inited) {
         this._renderIcon();
         this._renderActions();
      }
   }

   get variant() { return this._tone; }
   set variant(v) {
      if (v === null || v === undefined || v === '') return;
      const allowed = ErrorState.props.tone.allowedValues;
      if (allowed.includes(v)) {
         deprecate('ErrorState.variant', 'ErrorState.tone');
         this.tone = v;
      }
   }

   get size() { return this._size; }
   set size(v) {
      const allowed = ErrorState.props.size.allowedValues;
      const next = allowed.includes(v) ? v : 'md';
      const changed = next !== this._size;
      this._size = next;
      this._syncLayout();
      if (changed && this._inited) {
         this._renderIcon();
         this._renderActions();
      }
   }

   get surface() { return this._surface; }
   set surface(v) {
      const allowed = ErrorState.props.surface.allowedValues;
      const next = allowed.includes(v) ? v : 'plain';
      const changed = next !== this._surface;
      this._surface = next;
      this._syncLayout();
      if (changed && this._inited) {
         this._renderIcon();
         this._renderActions();
      }
   }

   get retryLabel() { return this._retryLabel; }
   set retryLabel(v) {
      this._retryLabel = v ? String(v) : '';
      this._renderActions();
   }

   get onRetry() { return this._onRetry; }
   set onRetry(v) {
      this._onRetry = typeof v === 'function' ? v : null;
      this._renderActions();
   }

   get secondaryLabel() { return this._secondaryLabel; }
   set secondaryLabel(v) {
      this._secondaryLabel = v ? String(v) : '';
      this._renderActions();
   }

   get secondaryRoute() { return this._secondaryRoute; }
   set secondaryRoute(v) {
      this._secondaryRoute = v ? String(v) : '';
      this._renderActions();
   }

   get onSecondary() { return this._onSecondary; }
   set onSecondary(v) {
      this._onSecondary = typeof v === 'function' ? v : null;
      this._renderActions();
   }
}

customElements.define('slice-errorstate', ErrorState);
