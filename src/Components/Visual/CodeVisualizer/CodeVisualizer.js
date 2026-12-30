import {
   escapeHtml,
   highlightCode,
   renderCodeVisualizerMarkup,
} from './codeHighlight.js';

export default class CodeVisualizer extends HTMLElement {
   static props = {
      value: { type: 'string', default: '', required: false },
      language: { type: 'string', default: 'javascript', required: false },
      showLineNumbers: { type: 'boolean', default: false, required: false },
      highlightLines: { type: 'string', default: '', required: false },
   };

   constructor(props) {
      super();
      slice.attachTemplate(this);

      this.$container = this.querySelector('.codevisualizer_container');
      this.$code = this.querySelector('.codevisualizer');
      this.$copyButton = this.querySelector('.copy-button');

      this._value = '';
      this._language = 'javascript';
      this._showLineNumbers = false;
      this._highlightLines = '';
      this._initialized = false;
      this._copyTimer = null;

      this._onCopyClick = () => this.copyCodeToClipboard();
      this.$copyButton?.addEventListener('click', this._onCopyClick);

      slice.controller.setComponentProps(this, props);
      this.debuggerProps = ['language', 'value', 'showLineNumbers', 'highlightLines'];
   }

   set value(value) {
      this._value = value == null ? '' : String(value);
      if (this._initialized) this.visualizeCode();
   }

   get value() {
      return this._value;
   }

   set language(value) {
      this._language = value == null ? 'javascript' : String(value);
      if (this._initialized) this.visualizeCode();
   }

   get language() {
      return this._language;
   }

   set showLineNumbers(value) {
      this._showLineNumbers = Boolean(value);
      this.toggleAttribute('data-line-numbers', this._showLineNumbers);
      if (this._initialized) this.visualizeCode();
   }

   get showLineNumbers() {
      return this._showLineNumbers;
   }

   set highlightLines(value) {
      this._highlightLines = value == null ? '' : (Array.isArray(value) ? value.join(', ') : String(value));
      if (this._initialized) this.visualizeCode();
   }

   get highlightLines() {
      return this._highlightLines;
   }

   init() {
      this._initialized = true;
      this.toggleAttribute('data-line-numbers', this._showLineNumbers);
      this.visualizeCode();
   }

   beforeDestroy() {
      if (this._copyTimer) {
         clearTimeout(this._copyTimer);
         this._copyTimer = null;
      }
      this.$copyButton?.removeEventListener('click', this._onCopyClick);
   }

   visualizeCode() {
      if (!this.$code) return;
      this.$code.innerHTML = renderCodeVisualizerMarkup({
         value: this._value,
         language: this._language,
         showLineNumbers: this._showLineNumbers,
         highlightLines: this._highlightLines,
      });
   }

   copyCodeToClipboard() {
      const textToCopy = this._value || '';
      if (!navigator?.clipboard?.writeText) return;

      if (this._copyTimer) {
         clearTimeout(this._copyTimer);
         this._copyTimer = null;
      }

      navigator.clipboard.writeText(textToCopy)
         .then(() => {
            if (!this.$copyButton) return;
            this.$copyButton.textContent = '✓ Copied!';
            this.$copyButton.classList.add('copied');
            this._copyTimer = setTimeout(() => {
               if (this.$copyButton) {
                  this.$copyButton.textContent = 'Copy';
                  this.$copyButton.classList.remove('copied');
               }
               this._copyTimer = null;
            }, 1500);
         })
         .catch((err) => {
            console.error('Error copying to clipboard: ', err);
            if (!this.$copyButton) return;
            this.$copyButton.textContent = 'Error';
            this._copyTimer = setTimeout(() => {
               if (this.$copyButton) this.$copyButton.textContent = 'Copy';
               this._copyTimer = null;
            }, 1500);
         });
   }

   highlightCode(code, language) {
      return highlightCode(code, language);
   }

   escapeHtml(text) {
      return escapeHtml(text);
   }
}

customElements.define('slice-codevisualizer', CodeVisualizer);
