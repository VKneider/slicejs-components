// PinInput — segmented character input for OTPs, 2FA tokens, PINs, invite codes,
// promo codes and license keys.
//
//   await slice.build('PinInput', { label: 'Verification code', length: 6, onComplete: (code) => … });
//   await slice.build('PinInput', { type: 'alphanumeric', length: 8, groups: [4, 4], caseTransform: 'upper', copyable: true });
//
// Each slot is a native <input> inside a <fieldset role="group">, with a hidden
// <input> carrying `name` for native <form> submission. Supports:
//   - Variable length (1..16) and visual grouping (`groups`, `separator`)
//   - Numeric, alphanumeric, alpha, hex, any, or custom `pattern` filtering
//   - Smart multi-character paste (strips spaces/separators, fills from slot 0 if full)
//   - Full-code copy via Ctrl/Cmd+C or the optional `copyable` button
//   - SMS/browser autofill (`autocomplete="one-time-code"` when `otp` is true)
//   - Full keyboard navigation (Backspace, Delete, Left/Right arrows, Home/End)
//   - Works inside Form (`value`, `required`, `error`, `ariaLabel`, `validationMessage`, `focus()`).

import { texts } from '../../shared/text/texts.js';

const t = texts('slice.pinInput', {
   en: {
      slot: 'Character {index} of {length}',
      digitSlot: 'Digit {index} of {length}',
      copy: 'Copy',
      copied: 'Copied',
      copyLabel: 'Copy code',
      clear: 'Clear',
      clearLabel: 'Clear code',
      cleared: 'Code cleared',
      codeCopied: 'Code copied',
      incomplete: 'Enter all {length} characters',
   },
   es: {
      slot: 'Carácter {index} de {length}',
      digitSlot: 'Dígito {index} de {length}',
      copy: 'Copiar',
      copied: 'Copiado',
      copyLabel: 'Copiar código',
      clear: 'Limpiar',
      clearLabel: 'Limpiar código',
      cleared: 'Código borrado',
      codeCopied: 'Código copiado',
      incomplete: 'Ingresa los {length} caracteres',
   },
});

const TYPE_PATTERNS = {
   numeric: /^[0-9]$/,
   alphanumeric: /^[0-9A-Za-z]$/,
   alpha: /^[A-Za-z]$/,
   hex: /^[0-9A-Fa-f]$/,
   any: /^\S$/,
};

let pinInputCount = 0;

export default class PinInput extends HTMLElement {
   static props = {
      value: { type: 'string', default: '' },
      length: { type: 'number', default: 6 },
      type: { type: 'string', default: 'numeric', allowedValues: ['numeric', 'alphanumeric', 'alpha', 'hex', 'any'] },
      pattern: { type: 'string', default: '' },
      caseTransform: { type: 'string', default: 'none', allowedValues: ['none', 'upper', 'lower'] },
      groups: { type: 'array', default: null },
      separator: { type: 'string', default: '-' },
      placeholder: { type: 'string', default: '' },
      mask: { type: 'boolean', default: false },
      copyable: { type: 'boolean', default: false },
      clearable: { type: 'boolean', default: false },
      otp: { type: 'boolean', default: true },
      autoFocus: { type: 'boolean', default: false },
      label: { type: 'string', default: '' },
      ariaLabel: { type: 'string', default: '' },
      help: { type: 'string', default: '' },
      error: { type: 'string', default: '' },
      name: { type: 'string', default: '' },
      disabled: { type: 'boolean', default: false },
      readOnly: { type: 'boolean', default: false },
      required: { type: 'boolean', default: false },
      size: { type: 'string', default: 'md', allowedValues: ['sm', 'md', 'lg'] },
      variant: { type: 'string', default: 'outlined', allowedValues: ['outlined', 'filled', 'ghost'] },
      onChange: { type: 'function', default: null },
      onComplete: { type: 'function', default: null },
      onCopy: { type: 'function', default: null },
      texts: { type: 'object', default: null },
   };

   constructor(props) {
      super();
      slice.attachTemplate(this);
      this.classList.add('slice-pin-input');

      this.$group = /** @type {HTMLFieldSetElement} */ (this.querySelector('.slice-pin-input__group'));
      this.$legend = /** @type {HTMLElement} */ (this.querySelector('.slice-pin-input__label'));
      this.$slots = /** @type {HTMLElement} */ (this.querySelector('.slice-pin-input__slots'));
      this.$actions = /** @type {HTMLElement} */ (this.querySelector('.slice-pin-input__actions'));
      this.$copyBtn = /** @type {HTMLButtonElement} */ (this.querySelector('.slice-pin-input__copy'));
      this.$clearBtn = /** @type {HTMLButtonElement} */ (this.querySelector('.slice-pin-input__clear'));
      this.$hidden = /** @type {HTMLInputElement} */ (this.querySelector('.slice-pin-input__hidden'));
      this.$help = /** @type {HTMLElement} */ (this.querySelector('.slice-pin-input__help'));
      this.$error = /** @type {HTMLElement} */ (this.querySelector('.slice-pin-input__error'));
      this.$live = /** @type {HTMLElement} */ (this.querySelector('.slice-pin-input__live'));

      this._value = '';
      this._length = 6;
      this._type = 'numeric';
      this._pattern = '';
      this._caseTransform = 'none';
      this._groups = /** @type {number[] | null} */ (null);
      this._separator = '-';
      this._placeholder = '';
      this._mask = false;
      this._copyable = false;
      this._clearable = false;
      this._otp = true;
      this._autoFocus = false;
      this._label = '';
      this._ariaLabel = '';
      this._help = '';
      this._error = '';
      this._name = '';
      this._disabled = false;
      this._readOnly = false;
      this._required = false;
      this._size = 'md';
      this._variant = 'outlined';
      this._onChange = /** @type {Function | null} */ (null);
      this._onComplete = /** @type {Function | null} */ (null);
      this._onCopy = /** @type {Function | null} */ (null);
      this._texts = /** @type {Record<string, string>} */ ({});

      // Internal state (never matches `_<propName>`).
      this._uid = `slice-pin-input-${++pinInputCount}`;
      this._chars = /** @type {string[]} */ ([]);
      this._inputs = /** @type {HTMLInputElement[]} */ ([]);
      this._compiledPattern = /** @type {RegExp | null} */ (null);
      this._rawGiven = '';
      this._built = false;
      this._copyTimer = /** @type {ReturnType<typeof setTimeout> | null} */ (null);
      this._copiedState = false;
      this._lastCompletedValue = /** @type {string | null} */ (null);

      this.$legend.id = `${this._uid}-label`;
      this.$help.id = `${this._uid}-help`;
      this.$error.id = `${this._uid}-error`;

      this._handleInput = (/** @type {Event} */ e) => this._onSlotInput(e);
      this._handleKeydown = (/** @type {KeyboardEvent} */ e) => this._onSlotKeydown(e);
      this._handlePaste = (/** @type {ClipboardEvent} */ e) => this._onSlotPaste(e);
      this._handleCopy = (/** @type {ClipboardEvent} */ e) => this._onSlotCopy(e);
      this._handleFocus = (/** @type {FocusEvent} */ e) => this._onSlotFocus(e);
      this._handleCopyClick = () => { void this.copy(); };
      this._handleClearClick = () => this.clear();

      this.$slots.addEventListener('input', this._handleInput);
      this.$slots.addEventListener('keydown', this._handleKeydown);
      this.$slots.addEventListener('paste', this._handlePaste);
      this.$slots.addEventListener('copy', this._handleCopy);
      this.$slots.addEventListener('focusin', this._handleFocus);
      this.$copyBtn.addEventListener('click', this._handleCopyClick);
      this.$clearBtn.addEventListener('click', this._handleClearClick);

      slice.controller.setComponentProps(this, props);
      this._syncCharsFromRaw(this._rawGiven);
      this._build();
   }

   init() {
      slice.translator?.watch?.(this, () => this._build());
      if (this._autoFocus && !this._disabled && !this._readOnly) {
         queueMicrotask(() => {
            if (this.isConnected) this.focus();
         });
      }
   }

   beforeDestroy() {
      if (this._copyTimer) {
         clearTimeout(this._copyTimer);
         this._copyTimer = null;
      }
   }

   // ── Props ──────────────────────────────────────────────────────

   get value() { return this._value; }
   set value(value) {
      this._rawGiven = value == null ? '' : String(value);
      this._syncCharsFromRaw(this._rawGiven);
      this._paint();
   }

   get length() { return this._length; }
   set length(value) {
      const n = Math.round(Number(value));
      this._length = Number.isFinite(n) ? Math.min(16, Math.max(1, n)) : 6;
      this._syncCharsFromRaw(this._rawGiven);
      this._build();
   }

   get type() { return this._type; }
   set type(value) {
      this._type = this._pick('type', value);
      this._syncCharsFromRaw(this._rawGiven);
      this._build();
   }

   get pattern() { return this._pattern; }
   set pattern(value) {
      if (value instanceof RegExp) {
         this._pattern = value.source;
         this._compiledPattern = new RegExp(value.source, value.flags.replace(/g|y/g, ''));
      } else if (typeof value === 'string' && value.trim()) {
         this._pattern = value.trim();
         try {
            this._compiledPattern = new RegExp(this._pattern);
         } catch {
            this._compiledPattern = null;
         }
      } else {
         this._pattern = '';
         this._compiledPattern = null;
      }
      this._syncCharsFromRaw(this._rawGiven);
      this._build();
   }

   get caseTransform() { return this._caseTransform; }
   set caseTransform(value) {
      this._caseTransform = this._pick('caseTransform', value);
      this._syncCharsFromRaw(this._rawGiven);
      this._paint();
   }

   get groups() { return this._groups; }
   set groups(value) {
      if (Array.isArray(value)) {
         const clean = value.map((n) => Math.round(Number(n))).filter((n) => Number.isFinite(n) && n > 0);
         this._groups = clean.length ? clean : null;
      } else if (typeof value === 'number' && Number.isFinite(value) && value > 0) {
         const size = Math.round(value);
         const parts = [];
         for (let rem = this._length; rem > 0; rem -= size) parts.push(Math.min(size, rem));
         this._groups = parts;
      } else {
         this._groups = null;
      }
      this._build();
   }

   get separator() { return this._separator; }
   set separator(value) {
      this._separator = value == null ? '-' : String(value);
      this._build();
   }

   get placeholder() { return this._placeholder; }
   set placeholder(value) {
      this._placeholder = value == null ? '' : String(value).slice(0, 1);
      for (const input of this._inputs) input.placeholder = this._placeholder;
   }

   get mask() { return this._mask; }
   set mask(value) {
      this._mask = value === true;
      this._build();
   }

   get copyable() { return this._copyable; }
   set copyable(value) {
      this._copyable = value === true;
      this._paintActions();
   }

   get clearable() { return this._clearable; }
   set clearable(value) {
      this._clearable = value === true;
      this._paintActions();
   }

   get otp() { return this._otp; }
   set otp(value) {
      this._otp = value !== false;
      this._build();
   }

   get autoFocus() { return this._autoFocus; }
   set autoFocus(value) { this._autoFocus = value === true; }

   get label() { return this._label; }
   set label(value) {
      this._label = value ? String(value) : '';
      this._paintMeta();
   }

   get ariaLabel() { return this._ariaLabel; }
   set ariaLabel(value) {
      this._ariaLabel = value ? String(value) : '';
      this._paintMeta();
   }

   get help() { return this._help; }
   set help(value) {
      this._help = value ? String(value) : '';
      this._paintMeta();
   }

   get error() { return this._error; }
   set error(value) {
      this._error = value ? String(value) : '';
      this._paintMeta();
   }

   get name() { return this._name; }
   set name(value) {
      this._name = typeof value === 'string' && value.trim() ? value.trim() : '';
      this._syncHidden();
   }

   get disabled() { return this._disabled; }
   set disabled(value) {
      this._disabled = value === true;
      this.$group.disabled = this._disabled;
      if (this._disabled) this.$group.setAttribute('aria-disabled', 'true');
      else this.$group.removeAttribute('aria-disabled');
      this.classList.toggle('is-disabled', this._disabled);
      for (const input of this._inputs) input.disabled = this._disabled;
      this._syncHidden();
      this._paintActions();
   }

   get readOnly() { return this._readOnly; }
   set readOnly(value) {
      this._readOnly = value === true;
      this.classList.toggle('is-readonly', this._readOnly);
      for (const input of this._inputs) input.readOnly = this._readOnly;
      this._paintActions();
   }

   get required() { return this._required; }
   set required(value) {
      this._required = value === true;
      for (const input of this._inputs) input.required = this._required;
      if (this._required) this.$group.setAttribute('aria-required', 'true');
      else this.$group.removeAttribute('aria-required');
   }

   get size() { return this._size; }
   set size(value) {
      this._size = this._pick('size', value);
      this.dataset.size = this._size;
   }

   get variant() { return this._variant; }
   set variant(value) {
      this._variant = this._pick('variant', value);
      this.dataset.variant = this._variant;
   }

   get onChange() { return this._onChange; }
   set onChange(value) { this._onChange = typeof value === 'function' ? value : null; }

   get onComplete() { return this._onComplete; }
   set onComplete(value) { this._onComplete = typeof value === 'function' ? value : null; }

   get onCopy() { return this._onCopy; }
   set onCopy(value) { this._onCopy = typeof value === 'function' ? value : null; }

   get texts() { return this._texts; }
   set texts(value) {
      this._texts = value && typeof value === 'object' ? { ...value } : {};
      this._build();
   }

   /** Whether every slot currently holds a valid character. */
   get complete() {
      return this._chars.length === this._length && this._chars.every((ch) => ch !== '');
   }

   /** Validation message read by Form on submit. */
   get validationMessage() {
      if (this._error) return this._error;
      if (this._required && this._value.length > 0 && !this.complete) {
         return this._t('incomplete', { length: this._length });
      }
      return '';
   }

   // ── Public methods ─────────────────────────────────────────────

   /** Focus a specific slot, or the first empty slot (or the last slot when full). */
   focus(index) {
      if (!this._inputs.length || this._disabled) return;
      let targetIdx = typeof index === 'number' && Number.isFinite(index)
         ? Math.max(0, Math.min(this._length - 1, Math.round(index)))
         : this._chars.findIndex((ch) => !ch);
      if (targetIdx === -1) targetIdx = this._length - 1;
      const input = this._inputs[targetIdx];
      input?.focus();
      input?.select?.();
   }

   /** Clear all slots, focus the first slot, and notify listeners. */
   clear() {
      if (this._disabled || this._readOnly) return;
      const hadValue = this._value.length > 0;
      this._chars = Array(this._length).fill('');
      this._commit({ announce: hadValue ? this._t('cleared') : '' });
      this.focus(0);
   }

   /** Copy the full code to the clipboard. Returns true when copied. */
   async copy() {
      if (!this._value) return false;
      const text = this._value;
      let ok = false;
      try {
         if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(text);
            ok = true;
         }
      } catch {
         ok = false;
      }
      if (!ok) ok = this._fallbackCopy(text);
      if (ok) {
         this._markCopied();
         this._announce(this._t('codeCopied'));
         this._onCopy?.(text);
      }
      return ok;
   }

   // ── Helpers ────────────────────────────────────────────────────

   /** @param {string} prop @param {unknown} value */
   _pick(prop, value) {
      const { allowedValues, default: fallback } = /** @type {any} */ (PinInput.props)[prop];
      return allowedValues.includes(value) ? value : fallback;
   }

   /** @param {string} key @param {Record<string, any>} [params] */
   _t(key, params = {}) {
      const own = this._texts[key];
      if (own == null) return t(key, params);
      return String(own).replace(/\{(\w+)\}/g, (match, name) => (name in params ? String(params[name]) : match));
   }

   /** @param {string} ch */
   _transformChar(ch) {
      if (this._caseTransform === 'upper') return ch.toUpperCase();
      if (this._caseTransform === 'lower') return ch.toLowerCase();
      return ch;
   }

   /** @param {string} ch */
   _isAllowed(ch) {
      if (!ch || ch.length !== 1) return false;
      if (this._compiledPattern) return this._compiledPattern.test(ch);
      const re = TYPE_PATTERNS[this._type] || TYPE_PATTERNS.numeric;
      return re.test(ch);
   }

   /** Extract valid characters from arbitrary text (e.g. pasted "AB12-CD34" or "482 910"). */
   _sanitize(raw) {
      const out = [];
      for (const ch of String(raw ?? '')) {
         const transformed = this._transformChar(ch);
         if (this._isAllowed(transformed)) out.push(transformed);
      }
      return out;
   }

   /** Populate internal char array from a raw value string. */
   _syncCharsFromRaw(raw) {
      const clean = this._sanitize(raw).slice(0, this._length);
      this._chars = Array.from({ length: this._length }, (_, i) => clean[i] || '');
      this._value = this._chars.join('');
      this._lastCompletedValue = this.complete ? this._value : null;
   }

   /** Set of slot indices after which a visual separator should be rendered. */
   _separatorAfterSet() {
      const set = new Set();
      if (!this._groups || !this._groups.length) return set;
      let acc = 0;
      for (const size of this._groups) {
         acc += size;
         if (acc < this._length) set.add(acc - 1);
      }
      return set;
   }

   /** @param {string} text */
   _fallbackCopy(text) {
      try {
         const area = document.createElement('textarea');
         area.value = text;
         area.setAttribute('readonly', '');
         area.style.cssText = 'position:fixed;opacity:0;pointer-events:none;left:-9999px';
         document.body.append(area);
         area.select();
         const ok = document.execCommand('copy');
         area.remove();
         return ok;
      } catch {
         return false;
      }
   }

   _markCopied() {
      this._copiedState = true;
      this.classList.add('is-copied');
      this._paintActions();
      if (this._copyTimer) clearTimeout(this._copyTimer);
      this._copyTimer = setTimeout(() => {
         this._copyTimer = null;
         this._copiedState = false;
         this.classList.remove('is-copied');
         this._paintActions();
      }, 1800);
   }

   /** @param {string} message */
   _announce(message) {
      if (this.$live) this.$live.textContent = message;
   }

   // ── Rendering ──────────────────────────────────────────────────

   _build() {
      if (!this.$slots) return;
      this.dataset.size = this._size;
      this.dataset.variant = this._variant;

      const seps = this._separatorAfterSet();
      const nodes = [];
      const inputs = [];
      const slotKey = this._type === 'numeric' ? 'digitSlot' : 'slot';
      const inputMode = this._type === 'numeric' ? 'numeric' : 'text';
      const inputType = this._mask ? 'password' : 'text';

      for (let i = 0; i < this._length; i++) {
         const input = document.createElement('input');
         input.type = inputType;
         input.className = 'slice-pin-input__slot';
         input.dataset.index = String(i);
         input.inputMode = inputMode;
         input.autocomplete = this._otp && i === 0 ? 'one-time-code' : 'off';
         input.spellcheck = false;
         input.autocapitalize = this._caseTransform === 'upper' ? 'characters' : 'off';
         input.placeholder = this._placeholder;
         input.disabled = this._disabled;
         input.readOnly = this._readOnly;
         input.required = this._required;
         input.setAttribute('aria-label', this._t(slotKey, { index: i + 1, length: this._length }));
         inputs.push(input);
         nodes.push(input);

         if (seps.has(i) && this._separator) {
            const sep = document.createElement('span');
            sep.className = 'slice-pin-input__sep';
            sep.setAttribute('aria-hidden', 'true');
            sep.textContent = this._separator;
            nodes.push(sep);
         }
      }

      this._inputs = inputs;
      this.$slots.replaceChildren(...nodes);
      this._built = true;
      this._paintMeta();
      this._paint();
      this._paintActions();
   }

   _paintMeta() {
      this.$legend.textContent = this._label;
      this.$legend.hidden = !this._label;
      if (this._label) {
         this.$group.setAttribute('aria-labelledby', this.$legend.id);
         this.$group.removeAttribute('aria-label');
      } else {
         this.$group.removeAttribute('aria-labelledby');
         if (this._ariaLabel) this.$group.setAttribute('aria-label', this._ariaLabel);
         else this.$group.removeAttribute('aria-label');
      }

      this.$help.textContent = this._help;
      this.$help.hidden = !this._help || !!this._error;

      this.$error.textContent = this._error;
      this.$error.hidden = !this._error;
      this.classList.toggle('is-invalid', !!this._error);

      const describedBy = this._error ? this.$error.id : this._help ? this.$help.id : '';
      if (describedBy) this.$group.setAttribute('aria-describedby', describedBy);
      else this.$group.removeAttribute('aria-describedby');

      for (const input of this._inputs) {
         if (this._error) input.setAttribute('aria-invalid', 'true');
         else input.removeAttribute('aria-invalid');
      }
   }

   _paint() {
      if (!this._built) return;
      for (let i = 0; i < this._inputs.length; i++) {
         const ch = this._chars[i] || '';
         const input = this._inputs[i];
         if (input.value !== ch) input.value = ch;
         input.classList.toggle('has-value', ch !== '');
      }
      this.classList.toggle('is-complete', this.complete);
      this._syncHidden();
      this._paintActions();
   }

   _paintActions() {
      if (!this.$actions) return;
      const showCopy = this._copyable;
      const showClear = this._clearable && !this._readOnly;
      this.$actions.hidden = !showCopy && !showClear;

      this.$copyBtn.hidden = !showCopy;
      if (showCopy) {
         this.$copyBtn.textContent = this._copiedState ? this._t('copied') : this._t('copy');
         this.$copyBtn.setAttribute('aria-label', this._t('copyLabel'));
         this.$copyBtn.disabled = this._disabled || !this._value;
      }

      this.$clearBtn.hidden = !showClear;
      if (showClear) {
         this.$clearBtn.textContent = this._t('clear');
         this.$clearBtn.setAttribute('aria-label', this._t('clearLabel'));
         this.$clearBtn.disabled = this._disabled || !this._value;
      }
   }

   _syncHidden() {
      if (!this.$hidden) return;
      this.$hidden.value = this._value;
      if (this._name) {
         this.$hidden.name = this._name;
         this.$hidden.disabled = this._disabled;
      } else {
         this.$hidden.removeAttribute('name');
         this.$hidden.disabled = true;
      }
   }

   // ── Events ─────────────────────────────────────────────────────

   /** @param {FocusEvent} event */
   _onSlotFocus(event) {
      const input = event.target;
      if (input instanceof HTMLInputElement && input.classList.contains('slice-pin-input__slot')) {
         input.select();
      }
   }

   /** @param {Event} event */
   _onSlotInput(event) {
      const input = event.target;
      if (!(input instanceof HTMLInputElement) || !input.classList.contains('slice-pin-input__slot')) return;
      if (this._disabled || this._readOnly) {
         this._paint();
         return;
      }
      const index = Number(input.dataset.index);
      const raw = input.value;

      if (!raw) {
         this._chars[index] = '';
         this._commit();
         return;
      }

      const valid = this._sanitize(raw);
      if (!valid.length) {
         // Reject disallowed character without advancing focus.
         input.value = this._chars[index] || '';
         return;
      }

      // Single character typed into a slot (or overwriting an existing one).
      if (valid.length === 1) {
         this._chars[index] = valid[0];
         this._commit();
         if (index + 1 < this._length) this.focus(index + 1);
         return;
      }

      // Multi-character input (e.g. SMS OTP autofill or IME): distribute across slots.
      this._distribute(valid, valid.length >= this._length ? 0 : index);
   }

   /** @param {ClipboardEvent} event */
   _onSlotPaste(event) {
      const input = event.target;
      if (!(input instanceof HTMLInputElement) || !input.classList.contains('slice-pin-input__slot')) return;
      event.preventDefault();
      if (this._disabled || this._readOnly) return;

      const pasted = event.clipboardData?.getData('text') || '';
      const valid = this._sanitize(pasted);
      if (!valid.length) return;

      const index = Number(input.dataset.index);
      // Full-length paste always starts from slot 0 so pasting anywhere replaces the full code cleanly.
      const startIndex = valid.length >= this._length ? 0 : index;
      this._distribute(valid, startIndex);
   }

   /** @param {ClipboardEvent} event */
   _onSlotCopy(event) {
      const input = event.target;
      if (!(input instanceof HTMLInputElement) || !input.classList.contains('slice-pin-input__slot')) return;
      // Do not leak masked PINs via Ctrl+C unless copyable is explicitly opted in.
      if (this._mask && !this._copyable) return;
      if (!this._value) return;

      if (event.clipboardData) {
         event.preventDefault();
         event.clipboardData.setData('text/plain', this._value);
         if (this._copyable) this._markCopied();
         this._announce(this._t('codeCopied'));
         this._onCopy?.(this._value);
      }
   }

   /** @param {KeyboardEvent} event */
   _onSlotKeydown(event) {
      const input = event.target;
      if (!(input instanceof HTMLInputElement) || !input.classList.contains('slice-pin-input__slot')) return;
      const index = Number(input.dataset.index);
      const isRtl = getComputedStyle(this).direction === 'rtl';

      if (event.key === 'ArrowLeft') {
         event.preventDefault();
         this.focus(isRtl ? index + 1 : index - 1);
         return;
      }
      if (event.key === 'ArrowRight') {
         event.preventDefault();
         this.focus(isRtl ? index - 1 : index + 1);
         return;
      }
      if (event.key === 'Home') {
         event.preventDefault();
         this.focus(0);
         return;
      }
      if (event.key === 'End') {
         event.preventDefault();
         this.focus(this._length - 1);
         return;
      }
      if (this._disabled || this._readOnly) return;

      if (event.key === 'Backspace') {
         event.preventDefault();
         if (this._chars[index]) {
            this._chars[index] = '';
            this._commit();
         } else if (index > 0) {
            this._chars[index - 1] = '';
            this._commit();
            this.focus(index - 1);
         }
         return;
      }
      if (event.key === 'Delete') {
         event.preventDefault();
         if (this._chars[index]) {
            this._chars[index] = '';
            this._commit();
         }
      }
   }

   /** @param {string[]} chars @param {number} startIndex */
   _distribute(chars, startIndex) {
      let cursor = startIndex;
      for (const ch of chars) {
         if (cursor >= this._length) break;
         this._chars[cursor] = ch;
         cursor++;
      }
      this._commit();
      const nextFocus = Math.min(cursor, this._length - 1);
      this.focus(nextFocus);
   }

   /** @param {{ announce?: string }} [options] */
   _commit({ announce = '' } = {}) {
      const nextValue = this._chars.join('');
      const changed = nextValue !== this._value;
      this._value = nextValue;
      this._rawGiven = nextValue;
      this._paint();
      if (announce) this._announce(announce);

      if (!changed) return;

      const isComplete = this.complete;
      this.dispatchEvent(new Event('change', { bubbles: true }));
      this._onChange?.(nextValue, { complete: isComplete, chars: [...this._chars] });

      if (isComplete && this._lastCompletedValue !== nextValue) {
         this._lastCompletedValue = nextValue;
         this._onComplete?.(nextValue);
      } else if (!isComplete) {
         this._lastCompletedValue = null;
      }
   }
}

customElements.define('slice-pin-input', PinInput);
