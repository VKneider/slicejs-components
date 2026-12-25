import documentationRoutes from '../ComponentsPage/documentationRoutes.generated.js';

const CATEGORY_META = {
   Display: {
      icon: 'eye',
      description: 'Cards, badges, callouts, timelines, quotes, and visual presentation primitives.'
   },
   InputComponents: {
      icon: 'edit',
      description: 'Accessible inputs, selects, forms, date pickers, switches, and validation.'
   },
   Layout: {
      icon: 'grid',
      description: 'App shells, responsive grids, split panes, drawers, and structural containers.'
   },
   Navigation: {
      icon: 'bars-from-left',
      description: 'Navbars, side menus, tree views, breadcrumbs, tabs, and mega menus.'
   },
   Data: {
      icon: 'database',
      description: 'Data tables, paginated lists, description lists, and structured views.'
   },
   Feedback: {
      icon: 'bell',
      description: 'Alerts, modals, toasts, tooltips, loading overlays, and error states.'
   },
   Routing: {
      icon: 'arrow-up-right-from-square',
      description: 'Declarative client-side routes, multi-route outlets, and SPA links.'
   },
   Services: {
      icon: 'cog',
      description: 'Typed browser wrappers for fetch, IndexedDB, shortcuts, storage, and realtime.'
   },
   DeveloperTools: {
      icon: 'terminal',
      description: 'Runtime prop inspectors and diagnostic widgets built with Slice.js itself.'
   }
};

const COPY_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;
const CHECK_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`;

export default class VisualLibraryHome extends HTMLElement {
   constructor(props) {
      super();
      slice.attachTemplate(this);
      slice.controller.setComponentProps(this, props);
      this.debuggerProps = [];
      this._copyTimer = null;
      this._onThemeChanged = null;
   }

   async init() {
      this._syncThemeAssets();
      this._onThemeChanged = (event) => {
         this._syncThemeAssets(event?.detail?.themeName);
      };
      document.addEventListener('themeChanged', this._onThemeChanged);

      await this._buildHeroCtas();
      this._setupCliCopy();
      this._populateMetrics();
      await this._renderCategories();
      this._setupInternalLinks();
   }

   beforeDestroy() {
      if (this._onThemeChanged) {
         document.removeEventListener('themeChanged', this._onThemeChanged);
         this._onThemeChanged = null;
      }
      if (this._copyTimer) {
         clearTimeout(this._copyTimer);
         this._copyTimer = null;
      }
      if (slice.controller?.destroyByContainer) {
         slice.controller.destroyByContainer(this);
      }
   }

   _currentTheme() {
      return slice.stylesManager?.themeManager?.currentTheme || 'LIGHT';
   }

   _syncThemeAssets(themeName) {
      const theme = themeName || this._currentTheme();
      const isDark = theme === 'DARK';
      const markSrc = isDark ? '/images/slicejs-mark-dark.svg' : '/images/slicejs-mark-light.svg';
      const heroSrc = isDark ? '/images/hero-components-dark.jpg' : '/images/hero-components-light.jpg';

      this.querySelectorAll('.vl-brand-mark, .vl-footer-mark').forEach((img) => {
         img.src = markSrc;
      });
      const artwork = this.querySelector('.vl-hero-artwork');
      if (artwork) {
         artwork.src = heroSrc;
      }
   }

   async _buildHeroCtas() {
      const ctaHost = this.querySelector('.cta-buttons');
      if (!ctaHost) return;

      const browseButton = await slice.build('Button', {
         value: 'Browse Components',
         variant: 'filled',
         onClick: () => slice.router.navigate('/docs')
      });

      const themeButton = await slice.build('Button', {
         value: 'Theme Creator',
         variant: 'soft',
         onClick: () => slice.router.navigate('/theme-creator')
      });

      const githubButton = await slice.build('Button', {
         value: 'GitHub',
         variant: 'outlined',
         icon: { name: 'github', size: '18' },
         ariaLabel: 'Slice.js Components on GitHub',
         onClick: () => window.open(
            'https://github.com/VKneider/slicejs-components',
            '_blank',
            'noopener,noreferrer'
         )
      });

      ctaHost.append(browseButton, themeButton, githubButton);
   }

   _setupCliCopy() {
      const btn = this.querySelector('.vl-cli-copy');
      const iconSlot = this.querySelector('.vl-cli-copy-icon');
      const labelSlot = this.querySelector('.vl-cli-copy-label');
      const statusSlot = this.querySelector('.vl-cli-status');
      const cmd = this.querySelector('.vl-cli-cmd')?.textContent?.trim() || 'npx slicejs-cli get Button Card Input';

      if (iconSlot) iconSlot.innerHTML = COPY_SVG;
      if (!btn) return;

      btn.addEventListener('click', async () => {
         try {
            await navigator.clipboard?.writeText(cmd);
         } catch {
            // Fallback silently when clipboard API is blocked
         }
         if (iconSlot) iconSlot.innerHTML = CHECK_SVG;
         if (labelSlot) labelSlot.textContent = 'Copied';
         if (statusSlot) statusSlot.textContent = 'Command copied to clipboard.';
         btn.classList.add('is-copied');

         if (this._copyTimer) clearTimeout(this._copyTimer);
         this._copyTimer = setTimeout(() => {
            if (iconSlot) iconSlot.innerHTML = COPY_SVG;
            if (labelSlot) labelSlot.textContent = 'Copy';
            if (statusSlot) statusSlot.textContent = '';
            btn.classList.remove('is-copied');
            this._copyTimer = null;
         }, 1800);
      });
   }

   _getPublicSections() {
      return Object.entries(documentationRoutes)
         .filter(([key, value]) =>
            key !== 'defaultRoute' &&
            key !== 'Internal' &&
            key !== 'Guides' &&
            value &&
            Array.isArray(value.items) &&
            value.items.length > 0
         );
   }

   _populateMetrics() {
      const sections = this._getPublicSections();
      let servicesCount = 0;
      let visualCount = 0;

      for (const [key, section] of sections) {
         if (key === 'Services') servicesCount += section.items.length;
         else visualCount += section.items.length;
      }

      const visualEl = this.querySelector('.vl-count-visual');
      const servicesEl = this.querySelector('.vl-count-services');
      const summaryEl = this.querySelector('.vl-total-summary');

      if (visualEl) visualEl.textContent = String(visualCount);
      if (servicesEl) servicesEl.textContent = String(servicesCount);
      if (summaryEl) {
         summaryEl.textContent = `${visualCount + servicesCount} items across ${sections.length} categories`;
      }
   }

   async _renderCategories() {
      const grid = this.querySelector('.vl-categories-grid');
      if (!grid) return;

      const sections = this._getPublicSections();

      for (const [key, section] of sections) {
         const meta = CATEGORY_META[key] || {
            icon: 'grid',
            description: `${section.title} components for Slice.js applications.`
         };
         const targetPath = section.items[0]?.path || section.path || '/docs';

         const card = document.createElement('button');
         card.type = 'button';
         card.className = 'vl-cat-card';
         card.addEventListener('click', () => {
            slice.router.navigate(targetPath);
         });

         const top = document.createElement('div');
         top.className = 'vl-cat-top';

         const iconWrap = document.createElement('span');
         iconWrap.className = 'vl-cat-icon';
         const iconEl = await slice.build('Icon', {
            name: meta.icon,
            size: '18px'
         });
         iconWrap.appendChild(iconEl);

         const count = document.createElement('span');
         count.className = 'vl-cat-count';
         count.textContent = String(section.items.length);

         top.append(iconWrap, count);

         const title = document.createElement('h3');
         title.className = 'vl-cat-title';
         title.textContent = section.title;

         const desc = document.createElement('p');
         desc.className = 'vl-cat-desc';
         desc.textContent = meta.description;

         const sampleNames = section.items.slice(0, 3).map((item) => item.title);
         const samples = document.createElement('div');
         samples.className = 'vl-cat-samples';
         samples.textContent = sampleNames.join(' · ') + (section.items.length > 3 ? ' · …' : '');

         card.append(top, title, desc, samples);
         grid.appendChild(card);
      }
   }

   _setupInternalLinks() {
      this.querySelectorAll('a[data-internal]').forEach((link) => {
         link.addEventListener('click', (e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
            e.preventDefault();
            slice.router.navigate(link.dataset.internal);
         });
      });
   }
}

customElements.define('slice-visual-library-home', VisualLibraryHome);
