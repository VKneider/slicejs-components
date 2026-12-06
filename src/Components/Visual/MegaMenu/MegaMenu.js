// MegaMenu — grouped navigation, composed with Navbar or used alone.
// The panel lives in the top layer; links retain normal browser behaviour.
import { destroyNodes, iconName } from '../../shared/content/nodes.js';
import { reparentNodes } from '../../shared/content/ownership.js';
import { followLink, setLink } from '../../shared/navigation/links.js';
import { texts } from '../../shared/text/texts.js';

const t = texts('slice.megaMenu', {
   en: { label: 'Browse', close: { ariaLabel: 'Close navigation' }, back: 'Back', categories: { ariaLabel: 'Categories' }, empty: 'No destinations' },
   es: { label: 'Explorar', close: { ariaLabel: 'Cerrar navegación' }, back: 'Volver', categories: { ariaLabel: 'Categorías' }, empty: 'Sin destinos' },
});
let megaMenuSequence = 0;

export default class MegaMenu extends HTMLElement {
   static props = {
      label: { type: 'string', default: '' },
      // Groups: { id?, text, icon?, image?, imageAlt?, description?, items: [...] }
      // Entries: { id?, text, path?, href?, onClick?, description?, badge?, items?, disabled?, hidden? }
      items: { type: 'array', default: [] },
      layout: { type: 'string', default: 'columns', allowedValues: ['columns', 'featured', 'sidebar'] },
      mode: { type: 'string', default: 'disclosure', allowedValues: ['disclosure', 'inline'] },
      featured: { type: 'object', default: null }, // A Node/component owned by this menu; null removes it.
      activeGroup: { type: 'string', default: '' }, // Sidebar group id (or text); empty selects the first.
      onGroupChange: { type: 'function', default: null },
      footer: { type: 'object', default: null }, // { description?, text?, path?, href?, target?, onClick? }
      open: { type: 'boolean', default: false },
      disabled: { type: 'boolean', default: false },
      columns: { type: 'number', default: 0 }, // 0 = automatic; 1–6 = maximum
      width: { type: 'string', default: '1120px' },
      align: { type: 'string', default: 'start', allowedValues: ['start', 'center', 'end'] },
      variant: { type: 'string', default: 'ghost', allowedValues: ['ghost', 'outlined', 'soft'] },
      size: { type: 'string', default: 'md', allowedValues: ['sm', 'md'] },
      customColor: { type: 'object', default: null },
      closeOnSelect: { type: 'boolean', default: true },
      onSelect: { type: 'function', default: null },
      onOpen: { type: 'function', default: null },
      onClose: { type: 'function', default: null },
   };

   constructor(props) {
      super();
      slice.attachTemplate(this);
      this.classList.add('slice-mega-menu');
      this.$trigger = this.querySelector('.slice-mega-menu__trigger');
      this.$label = this.querySelector('.slice-mega-menu__label');
      this.$inlineLabel = this.querySelector('.slice-mega-menu__inline-title');
      this.$panel = this.querySelector('.slice-mega-menu__panel');
      this.$close = this.querySelector('.slice-mega-menu__close');
      this.$groups = this.querySelector('.slice-mega-menu__groups');
      this.$footer = this.querySelector('.slice-mega-menu__footer');
      this.$description = this.querySelector('.slice-mega-menu__description');
      this.$footerAction = this.querySelector('.slice-mega-menu__footer-action');
      this.$sidebar = this.querySelector('.slice-mega-menu__sidebar');
      this.$featured = this.querySelector('.slice-mega-menu__featured');
      this.$detail = this.querySelector('.slice-mega-menu__detail');
      this.$back = this.querySelector('.slice-mega-menu__back');
      this.$trail = this.querySelector('.slice-mega-menu__trail');
      this._history = [];
      this._groupSeq = 0;
      this._detailRows = new Map();
      this._featuredNodes = [];
      this._ready = false;
      this._expanded = false;
      this._requestedOpen = false;
      this._shown = false;
      this._frame = 0;
      this._groupsByKey = new Map();
      this._links = new WeakMap();
      const uid = ++megaMenuSequence;
      this._uid = `slice-mega-menu-${uid}`;
      this.$trigger.id = `slice-mega-menu-trigger-${uid}`;
      this.$panel.id = `slice-mega-menu-panel-${uid}`;
      this.$detail.id = `${this._uid}-detail`;
      this.$trigger.setAttribute('aria-controls', this.$panel.id);
      this.$panel.setAttribute('aria-labelledby', this.$trigger.id);
      this._outside = (event) => {
         if (this._mode !== 'inline' && this._shown && !event.composedPath().includes(this)) this.closeMenu();
      };
      this._schedulePosition = () => {
         if (!this._shown || this._mode === 'inline' || this._frame) return;
         this._frame = requestAnimationFrame(() => { this._frame = 0; this._position(); });
      };
      this.$back.addEventListener('click', () => this.goBack());
      this.$sidebar.addEventListener('click', (event) => {
         const button = event.target.closest('[data-mega-group]');
         if (button) this.selectGroup(button.dataset.megaGroup);
      });
      this.$trigger.addEventListener('click', () => this.toggleMenu());
      this.querySelector('.slice-mega-menu__close').addEventListener('click', () => this.closeMenu(true));
      this.addEventListener('keydown', (event) => this._handleKey(event));
      this.$panel.addEventListener('click', (event) => this._activate(event));
      this.addEventListener('focusout', (event) => {
         // activeElement can be body between blur and the next focus event.
         // relatedTarget describes the actual destination of this focus transfer.
         if (this._mode !== 'inline' && this._shown && !this._reconciling && !this.contains(event.relatedTarget)) this.closeMenu();
      });
      slice.controller.setComponentProps(this, props);
   }

   async init() {
      this._ready = true;
      document.addEventListener('pointerdown', this._outside);
      window.addEventListener('resize', this._schedulePosition);
      document.addEventListener('scroll', this._schedulePosition, true);
      this._observer = new ResizeObserver(this._schedulePosition);
      this._observer.observe(this.$trigger);
      this._observer.observe(this.$panel);
      if (slice.events?.bind) slice.events.bind(this).subscribe('router:change', () => this.closeMenu());
      await this._syncGroups();
      this._applyOpen(false);
   }

   connectedCallback() {
      if (!this._ready) return;
      // Temporary DOM moves remove native popovers from the top layer without
      // destroying the Slice instance. Re-establish the same disclosure on return.
      if (this._mode === 'inline') this._applyOpen(false);
      else if (this._shown && this._expanded) {
         if (this.$panel.showPopover && !this.$panel.matches(':popover-open')) this.$panel.showPopover();
         this._position();
      } else this._applyOpen();
   }
   async update() { await this._syncGroups(); }

   beforeDestroy() {
      this._ready = false;
      this._expanded = false;
      this._applyOpen(false);
      document.removeEventListener('pointerdown', this._outside);
      window.removeEventListener('resize', this._schedulePosition);
      document.removeEventListener('scroll', this._schedulePosition, true);
      this._observer?.disconnect();
      cancelAnimationFrame(this._frame);
      for (const group of this._groupsByKey.values()) this._destroyIcon(group);
      this._groupsByKey.clear();
      destroyNodes(this._featuredNodes);
      this._featuredNodes = [];
      this._history = [];
   }

   get label() { return this._label; }
   set label(value) {
      this._label = value == null ? '' : String(value);
      this.$label.textContent = this._label || t('label');
      this.$inlineLabel.textContent = this._label || t('label');
      if (this._label) {
         this.$label.removeAttribute('data-t');
         this.$inlineLabel.removeAttribute('data-t');
      } else {
         this.$label.setAttribute('data-t', 'slice.megaMenu.label');
         this.$inlineLabel.setAttribute('data-t', 'slice.megaMenu.label');
      }
      if (this._mode === 'inline') this.$panel.setAttribute('aria-label', this._label || t('label'));
   }
   get items() { return this._items; }
   set items(value) { this._items = Array.isArray(value) ? value : []; if (this._ready) this.update(); }
   get layout() { return this._layout; }
   set layout(value) {
      const changed = this._layout !== value;
      this._layout = this._pick('layout', value); this.dataset.layout = this._layout;
      if (changed) this.$panel.style.removeProperty('--slice-mega-menu-panel-height');
      this._paintView();
   }
   get mode() { return this._mode; }
   set mode(value) {
      this._mode = this._pick('mode', value);
      this.dataset.mode = this._mode;
      const inline = this._mode === 'inline';
      this.$trigger.hidden = inline;
      this.$close.hidden = inline;
      if (inline) {
         if (this.$panel.hidePopover && this.$panel.matches(':popover-open')) this.$panel.hidePopover();
         this.$panel.removeAttribute('popover');
         this.$panel.removeAttribute('aria-labelledby');
         this.$panel.setAttribute('aria-label', this._label || t('label'));
      } else {
         this.$panel.setAttribute('popover', 'manual');
         this.$panel.setAttribute('aria-labelledby', this.$trigger.id);
         this.$panel.removeAttribute('aria-label');
      }
      this.$panel.style.maxHeight = '';
      this.$panel.style.left = '';
      this.$panel.style.top = '';
      this._expanded = inline || (this._requestedOpen && !this._disabled);
      this._shown = false;
      this.classList.remove('is-open');
      this.$panel.hidden = true;
      this._applyOpen(false);
   }
   get featured() { return this._featured; }
   set featured(value) {
      const node = value instanceof Node && value !== this && !value.contains(this) ? value : null;
      if (node === this._featuredNodes[0]) { this._featured = node; return; }
      const nodes = node instanceof DocumentFragment ? [...node.childNodes] : node ? [node] : [];
      // Composite featured components are owned as a unit. Keep their subtree
      // intact if a caller accidentally tries to replace one with its own child.
      if (nodes.some((child) => this._featuredNodes.some((old) => old !== child && old.contains?.(child)))) return;
      destroyNodes(this._featuredNodes.filter((old) => !nodes.includes(old)));
      this._featured = node;
      this._featuredNodes = nodes;
      this.$featured.replaceChildren(...nodes);
      reparentNodes(nodes, this);
      this._paintView();
   }
   get activeGroup() { return this._activeGroup; }
   set activeGroup(value) { this._activeGroup = value == null ? '' : String(value); this._paintView(); }
   get onGroupChange() { return this._onGroupChange; }
   set onGroupChange(value) { this._onGroupChange = typeof value === 'function' ? value : null; }
   selectGroup(key) {
      const group = this._groupsByKey.get(String(key));
      if (!group) return;
      const changed = this._selectedKey !== String(key);
      this._activeGroup = String(key);
      this._history = [];
      this._paintView();
      if (changed) this._onGroupChange?.(group.source);
   }
   get footer() { return this._footer; }
   set footer(value) { this._footer = value && typeof value === 'object' ? value : null; this._syncFooter(); }
   get open() { return this._expanded; }
   set open(value) {
      this._requestedOpen = value === true;
      this._expanded = this._mode === 'inline' || (this._requestedOpen && !this._disabled);
      this._applyOpen();
   }
   get disabled() { return this._disabled; }
   set disabled(value) {
      this._disabled = value === true;
      this.$trigger.disabled = this._disabled;
      if (this._disabled) this.closeMenu();
   }
   get columns() { return this._columns; }
   set columns(value) {
      const n = Math.floor(Number(value));
      this._columns = Number.isFinite(n) ? Math.max(0, Math.min(n, 6)) : 0;
      this.$groups.style.setProperty('--slice-mega-menu-columns', String(this._columns || 6));
   }
   get width() { return this._width; }
   set width(value) {
      this._width = typeof value === 'string' && CSS.supports('width', value) ? value : '1120px';
      this.$panel.style.width = this._width;
      this._schedulePosition();
   }
   get align() { return this._align; }
   set align(value) { this._align = this._pick('align', value); this._schedulePosition(); }
   get variant() { return this._variant; }
   set variant(value) { this._variant = this._pick('variant', value); this.dataset.variant = this._variant; }
   get size() { return this._size; }
   set size(value) { this._size = this._pick('size', value); this.dataset.size = this._size; }
   get customColor() { return this._customColor; }
   set customColor(value) {
      this._customColor = value && typeof value === 'object' ? value : null;
      for (const [key, token] of [['background', 'surface'], ['text', 'ink'], ['accent', 'accent']]) {
         const color = this._customColor?.[key];
         if (typeof color === 'string' && CSS.supports('color', color)) this.style.setProperty(`--slice-mega-menu-${token}`, color);
         else this.style.removeProperty(`--slice-mega-menu-${token}`);
      }
   }
   get closeOnSelect() { return this._closeOnSelect; }
   set closeOnSelect(value) { this._closeOnSelect = value !== false; }
   get onSelect() { return this._onSelect; }
   set onSelect(value) {
      this._onSelect = typeof value === 'function' ? value : null;
      this._syncFooter();
      if (this._ready) this.update();
   }
   get onOpen() { return this._onOpen; }
   set onOpen(value) { this._onOpen = typeof value === 'function' ? value : null; }
   get onClose() { return this._onClose; }
   set onClose(value) { this._onClose = typeof value === 'function' ? value : null; }

   openMenu() { this.open = true; }
   closeMenu(restoreFocus = false) {
      if (this._mode === 'inline') return;
      const wasOpen = this._shown;
      this.open = false;
      if (restoreFocus && wasOpen && this.isConnected) this.$trigger.focus({ preventScroll: true });
   }
   toggleMenu() { if (this._mode !== 'inline') this.open = !this.open; }
   _pick(name, value) {
      const prop = MegaMenu.props[name];
      return prop.allowedValues.includes(value) ? value : prop.default;
   }

   _applyOpen(notify = true) {
      const inline = this._mode === 'inline';
      const show = this._ready && this.isConnected && (inline || (this._expanded && !this._disabled));
      this.$trigger.setAttribute('aria-expanded', String(show));
      if (show === this._shown) return;
      this._shown = show;
      this.classList.toggle('is-open', show);
      if (show) {
         this.$panel.hidden = false;
         if (!inline) {
            if (this.$panel.showPopover) this.$panel.showPopover();
            this._rememberPanelHeight();
            this._position();
         }
      } else {
         if (!inline && this.$panel.hidePopover && this.$panel.matches(':popover-open')) this.$panel.hidePopover();
         this.$panel.style.removeProperty('--slice-mega-menu-panel-height');
         this.$panel.hidden = true;
      }
      if (notify) (show ? this._onOpen : this._onClose)?.();
   }

   _rememberPanelHeight() {
      if (this._mode === 'inline') return;
      const toolbar = this.$panel.querySelector('.slice-mega-menu__toolbar')?.getBoundingClientRect().height || 0;
      const body = this.$panel.querySelector('.slice-mega-menu__body');
      const footer = this.$footer.hidden ? 0 : this.$footer.getBoundingClientRect().height;
      const current = this.$panel.getBoundingClientRect().height;
      const previous = Number.parseFloat(this.$panel.style.getPropertyValue('--slice-mega-menu-panel-height')) || 0;
      const maxHeight = Number.parseFloat(this.$panel.style.maxHeight);
      const available = Math.max(0, Math.min(window.innerHeight - 24, Number.isFinite(maxHeight) ? maxHeight : Infinity));
      const desired = Math.min(Math.max(previous, current, toolbar + (body?.scrollHeight || 0) + footer), available);
      this.$panel.style.setProperty('--slice-mega-menu-panel-height', `${desired}px`);
   }
   _position() {
      if (!this._shown || this._mode === 'inline') return;
      const margin = 12;
      const trigger = this.$trigger.getBoundingClientRect();
      const panel = this.$panel;
      panel.style.maxHeight = `${Math.max(0, window.innerHeight - 2 * margin)}px`;
      const width = panel.getBoundingClientRect().width;
      const rtl = getComputedStyle(this).direction === 'rtl';
      const end = this._align === 'end' ? !rtl : rtl;
      let left = this._align === 'center' ? trigger.left + (trigger.width - width) / 2 : end ? trigger.right - width : trigger.left;
      left = Math.max(margin, Math.min(left, window.innerWidth - width - margin));
      const below = window.innerHeight - trigger.bottom - margin - 8;
      const above = trigger.top - margin - 8;
      const flip = panel.scrollHeight > below && above > below;
      panel.style.maxHeight = `${Math.max(0, flip ? above : below)}px`;
      this._rememberPanelHeight();
      const height = panel.getBoundingClientRect().height;
      panel.style.left = `${left}px`;
      panel.style.top = `${Math.max(margin, flip ? trigger.top - height - 8 : trigger.bottom + 8)}px`;
   }

   _handleKey(event) {
      if (['Escape', 'ArrowLeft'].includes(event.key) && this._shown && this._history.length) {
         event.preventDefault(); event.stopPropagation(); this.goBack(); return;
      }
      if (event.key === 'Escape' && this._shown && this._mode !== 'inline') {
         event.preventDefault(); event.stopPropagation(); this.closeMenu(true); return;
      }
      if (event.target === this.$trigger && ['ArrowDown', 'ArrowUp'].includes(event.key)) {
         event.preventDefault(); this.openMenu();
         const links = this._focusableLinks();
         (event.key === 'ArrowUp' ? links.at(-1) : links[0])?.focus();
         return;
      }
      if (!this._shown || !this.$panel.contains(event.target)) return;
      if (event.key === 'ArrowRight') {
         const node = event.target.closest('[data-mega-entry]');
         if (this._links.get(node)?.nested && node.getAttribute('aria-disabled') !== 'true') this._activate(event);
         return;
      }
      const links = this._focusableLinks();
      const index = links.indexOf(document.activeElement);
      if (index < 0) return;
      const moves = { ArrowDown: index + 1, ArrowUp: index - 1, Home: 0, End: links.length - 1 };
      if (!(event.key in moves)) return;
      event.preventDefault();
      links[(moves[event.key] + links.length) % links.length]?.focus();
   }
   _focusableLinks() {
      return [...this.$panel.querySelectorAll('[data-mega-entry]')].filter((node) =>
         node.getAttribute('aria-disabled') !== 'true' && !node.closest('[hidden], [inert]') && node.getClientRects().length);
   }

   _safeHref(item) {
      const value = item.path ?? item.href;
      if (typeof value !== 'string' || !value.trim()) return '';
      try {
         const url = new URL(value, document.baseURI);
         return ['http:', 'https:', 'mailto:', 'tel:'].includes(url.protocol) ? value : '';
      } catch { return ''; }
   }
   _entry(item, group, current, showDescription = true) {
      const action = typeof item.onClick === 'function' || typeof item.callback === 'function';
      const nested = !action && Array.isArray(item.items);
      const href = action || nested ? '' : this._safeHref(item);
      const tag = href ? 'A' : 'BUTTON';
      const node = current?.tagName === tag ? current : document.createElement(tag.toLowerCase());
      node.className = 'slice-mega-menu__link';
      node.dataset.megaEntry = '';
      if (href) setLink(node, href, item.target);
      else node.type = 'button';
      const disabled = item.disabled === true || (!action && !nested && !href && typeof this._onSelect !== 'function');
      node.setAttribute('aria-disabled', String(disabled));
      node.tabIndex = disabled ? -1 : 0;
      if (tag === 'BUTTON') node.disabled = disabled;
      node.replaceChildren();
      const label = document.createElement('span');
      label.className = 'slice-mega-menu__entry-title';
      label.textContent = String(item.text ?? '');
      node.appendChild(label);
      if (item.badge !== null && item.badge !== undefined && item.badge !== '') {
         const badge = document.createElement('span'); badge.className = 'slice-mega-menu__badge';
         badge.textContent = String(item.badge); label.appendChild(badge);
      }
      if (showDescription && item.description) {
         const description = document.createElement('span'); description.className = 'slice-mega-menu__entry-description';
         description.textContent = String(item.description); node.appendChild(description);
      }
      if (nested) {
         const arrow = document.createElement('span'); arrow.className = 'slice-mega-menu__next';
         arrow.textContent = '›'; arrow.setAttribute('aria-hidden', 'true'); label.appendChild(arrow);
         node.setAttribute('aria-expanded', 'false'); node.setAttribute('aria-controls', this.$detail.id);
      }
      else { node.removeAttribute('aria-expanded'); node.removeAttribute('aria-controls'); }
      this._links.set(node, { item, group, href, nested });
      return node;
   }
   _activate(event) {
      const node = event.target.closest('[data-mega-entry]');
      const entry = this._links.get(node);
      if (!entry) return;
      if (node.getAttribute('aria-disabled') === 'true') { event.preventDefault(); return; }
      const { item, group, href, nested } = entry;
      if (nested) {
         event.preventDefault();
         this._history.push({ key: this._itemKey(item), groupKey: this._groupKey(group), opener: node, scroll: this.$panel.scrollTop });
         node.setAttribute('aria-expanded', 'true');
         this._paintView();
         this.$panel.scrollTop = 0;
         (this.$detail.querySelector('[data-mega-entry]:not([aria-disabled="true"])') || this.$back).focus({ preventScroll: true });
         return;
      }
      const action = typeof item.onClick === 'function' ? item.onClick : item.callback;
      if (typeof action === 'function') action(item, { group, event });
      else if (href) followLink(event, href, item.target);
      this._onSelect?.(item, { group, event });
      if (this._closeOnSelect) this.closeMenu(this.$panel.contains(document.activeElement));
   }

   async _syncGroups() {
      const focused = this.$panel.contains(document.activeElement) ? document.activeElement : null;
      this._reconciling = true;
      const kept = new Set();
      const icons = [];
      const groups = this._visibleItems(this._items);
      for (const [index, item] of groups.entries()) {
         const key = this._groupKey(item, index);
         if (kept.has(key)) continue;
         kept.add(key);
         let group = this._groupsByKey.get(key);
         if (!group) {
            const node = document.createElement('section');
            node.className = 'slice-mega-menu__group';
            const title = document.createElement('h3');
            title.className = 'slice-mega-menu__heading';
            const icon = document.createElement('span');
            icon.className = 'slice-mega-menu__icon';
            icon.setAttribute('aria-hidden', 'true');
            const text = document.createElement('span');
            title.append(icon, text);
            const list = document.createElement('ul');
            list.className = 'slice-mega-menu__list';
            const image = document.createElement('img'); image.className = 'slice-mega-menu__image'; image.hidden = true;
            image.loading = 'lazy'; image.decoding = 'async';
            image.addEventListener('error', () => { image.hidden = true; this._schedulePosition(); });
            image.addEventListener('load', this._schedulePosition);
            const description = document.createElement('p'); description.className = 'slice-mega-menu__group-description';
            const selector = document.createElement('button'); selector.type = 'button';
            selector.className = 'slice-mega-menu__category'; selector.dataset.megaGroup = key;
            selector.setAttribute('aria-controls', `${this._uid}-group-${++this._groupSeq}`);
            node.id = selector.getAttribute('aria-controls');
            node.append(image, title, description, list);
            group = { node, text, icon, image, description, selector, list, entries: new Map(), iconSpec: '', child: null };
            this._groupsByKey.set(key, group);
         }
         group.source = item;
         group.text.textContent = String(item.text ?? '');
         group.selector.textContent = String(item.text ?? '');
         group.description.textContent = String(item.description ?? '');
         group.description.hidden = !item.description;
         this._syncImage(group.image, item.image, item.imageAlt ?? '');
         this._syncRows(group.list, group.entries, item.items, item);
         const at = this.$groups.children[kept.size - 1];
         if (at !== group.node) this.$groups.insertBefore(group.node, at || null);
         const categoryAt = this.$sidebar.children[kept.size - 1];
         if (categoryAt !== group.selector) this.$sidebar.insertBefore(group.selector, categoryAt || null);
         icons.push([group, iconName(item.icon)]);
      }
      for (const [key, group] of this._groupsByKey) if (!kept.has(key)) {
         this._destroyIcon(group); group.node.remove(); group.selector.remove(); this._groupsByKey.delete(key);
      }
      this._paintView();
      if (focused && document.activeElement !== focused && this._shown) {
         const fallback = this._mode === 'inline' ? this._focusableLinks()[0] : this.$trigger;
         (this.$panel.contains(focused) && !focused.closest('[hidden]') ? focused : fallback)?.focus({ preventScroll: true });
      }
      this._reconciling = false;
      for (const [group, name] of icons) {
         if (!this._ready) return;
         if (name === group.iconSpec) continue;
         this._destroyIcon(group);
         group.iconSpec = name;
         if (!name) continue;
         const child = await slice.build('Icon', { name, color: 'currentColor', size: '18px' });
         if (!this._ready) { if (child) slice.controller.destroyComponent(child); return; }
         if (child) { group.child = child; group.icon.appendChild(child); }
      }
      this._schedulePosition();
   }
   _visibleItems(items) { return (Array.isArray(items) ? items : []).filter((item) => item && typeof item === 'object' && !item.hidden); }
   _itemKey(item, index = 0) { return String(item.id ?? item.path ?? item.href ?? item.text ?? index); }
   _groupKey(item, index = 0) { return String(item?.id ?? item?.text ?? index); }

   _syncRows(list, cache, items, group) {
      const kept = new Set();
      for (const [index, item] of this._visibleItems(items).entries()) {
         const key = this._itemKey(item, index);
         if (kept.has(key)) continue;
         kept.add(key);
         const old = cache.get(key);
         const node = this._entry(item, group, old?.firstChild);
         const li = old || document.createElement('li');
         if (li.firstChild !== node) li.replaceChildren(node);
         cache.set(key, li);
         const at = list.children[kept.size - 1];
         if (at !== li) list.insertBefore(li, at || null);
      }
      for (const [key, li] of cache) if (!kept.has(key)) { li.remove(); cache.delete(key); }
   }

   _syncImage(image, source, alt) {
      let src = '';
      if (typeof source === 'string' && source.trim()) {
         try {
            const url = new URL(source, document.baseURI);
            if (['http:', 'https:', 'blob:'].includes(url.protocol) || /^data:image\/(png|jpeg|gif|webp|avif);/i.test(source)) src = source;
         } catch { /* invalid image: keep the textual category */ }
      }
      image.alt = String(alt);
      if (!src) { image.removeAttribute('src'); image.hidden = true; }
      else if (image.getAttribute('src') !== src) { image.hidden = false; image.src = src; }
   }

   _paintView() {
      if (!this.$detail) return;
      const reconciling = this._reconciling;
      this._reconciling = true;
      const focused = document.activeElement;
      const entries = [...this._groupsByKey.entries()];
      const selected = this._groupsByKey.has(this._activeGroup) ? this._activeGroup : entries[0]?.[0];
      this._selectedKey = selected;
      let branch = null;
      let group = null;
      let parentItems = null;
      let valid = 0;
      for (const step of this._history) {
         if (!valid) { group = this._groupsByKey.get(step.groupKey)?.source; parentItems = group?.items; }
         const item = this._visibleItems(parentItems).find((value, index) => this._itemKey(value, index) === step.key);
         if (!item || !Array.isArray(item.items)) break;
         branch = item; parentItems = item.items; valid++;
      }
      this._history.length = valid;
      const drill = valid > 0;
      this.$groups.hidden = drill;
      this.$detail.hidden = !drill;
      this.$back.hidden = !drill;
      this.$trail.hidden = !drill;
      this.$trail.textContent = drill ? this._history.map((step, i) => {
         // Keys stay stable; display titles follow the current data.
         let values = this._groupsByKey.get(this._history[0].groupKey)?.source?.items;
         let title = '';
         for (const part of this._history.slice(0, i + 1)) {
            const item = this._visibleItems(values).find((value, index) => this._itemKey(value, index) === part.key);
            title = item?.text ?? ''; values = item?.items;
         }
         return title;
      }).join(' / ') : '';
      this.$sidebar.hidden = drill || this._layout !== 'sidebar' || !entries.length;
      this.$featured.hidden = drill || this._layout !== 'featured' || !this._featuredNodes.length;
      this.classList.toggle('has-featured', !this.$featured.hidden);
      this.classList.toggle('is-drilling', drill);
      for (const [key, record] of entries) {
         record.node.hidden = this._layout === 'sidebar' && key !== selected;
         record.selector.setAttribute('aria-pressed', String(key === selected));
      }
      if (drill) this._syncRows(this.$detail.querySelector('ul'), this._detailRows, branch.items, group);
      this.$detail.querySelector('.slice-mega-menu__empty').hidden = !drill || this._visibleItems(branch?.items).length > 0;
      if (this._shown && this.contains(focused) && focused.closest('[hidden]')) {
         (this._mode === 'inline' ? this._focusableLinks()[0] : this.$trigger)?.focus({ preventScroll: true });
      }
      this._reconciling = reconciling;
      this._schedulePosition();
   }

   goBack() {
      const previous = this._history.pop();
      if (!previous) return;
      previous.opener?.setAttribute('aria-expanded', 'false');
      this._reconciling = true;
      this._paintView();
      // The nested page uses reusable rows: find the refreshed opener by key.
      const candidates = this._history.length ? this.$detail : this.$groups;
      const opener = [...candidates.querySelectorAll('[data-mega-entry]')].find((node) => {
         const entry = this._links.get(node);
         return entry && this._itemKey(entry.item) === previous.key && this._groupKey(entry.group) === previous.groupKey;
      });
      (opener || (this._mode === 'inline' ? this._focusableLinks()[0] : this.$trigger))?.focus({ preventScroll: true });
      this.$panel.scrollTop = previous.scroll;
      this._reconciling = false;
   }

   _destroyIcon(group) {
      if (group.child) { slice.controller.destroyComponent(group.child); group.child = null; }
      group.iconSpec = '';
   }
   _syncFooter() {
      const item = this._footer;
      this.$footer.hidden = !item;
      this.$description.textContent = String(item?.description ?? '');
      this.$footerAction.replaceChildren();
      if (item?.text) this.$footerAction.appendChild(this._entry(item, null, null, false));
      this._schedulePosition();
   }
}
customElements.define('slice-mega-menu', MegaMenu);
