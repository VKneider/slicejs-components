import documentationRoutes from '../ComponentsPage/documentationRoutes.generated.js';

const COMPONENTS_AGENT_PROMPT = [
   'Set up Slice.js Components in this Slice.js project following the official copy-and-own workflow:',
   '1. Install the official agent skill with `npx slicejs-cli skill add` so component contracts and lifecycle rules are loaded.',
   '2. Connect `slicejs-mcp` (`npx -y slicejs-mcp`) and query `slice_components_list_docs` / `slice_components_get_doc` (or run `slice browse`) before building custom UI.',
   '3. Install needed Visual components and browser Services into `src/Components/` with `npx slicejs-cli get <Component>` (for example: `Button Card Input Table FetchManager`).',
   '4. Customize appearance through the three-tier `--slice-*` CSS tokens in your theme files instead of editing `node_modules`.'
].join('\n');

function buildComponentsSetupItems(cliCommand) {
   return [
      {
         id: 'cli',
         label: 'CLI',
         kind: 'command',
         icon: 'terminal',
         content: cliCommand,
         hint: 'Copies component HTML, CSS, JS, and transitive dependencies into src/Components/.'
      },
      {
         id: 'skill',
         label: 'Agent Skill',
         kind: 'command',
         icon: 'code',
         content: 'npx slicejs-cli skill add',
         hint: 'Installs the official slice-js-developer skill into .claude/skills/.'
      },
      {
         id: 'prompt',
         label: 'AI Prompt',
         kind: 'prompt',
         icon: 'wand-magic-sparkles',
         content: COMPONENTS_AGENT_PROMPT,
         hint: 'Paste into Claude Code, Cursor, Codex, OpenCode, or any AI coding agent.'
      }
   ];
}

const SERVICES_HIGHLIGHTS = [
   {
      icon: 'arrow-up-right-from-square',
      title: 'FetchManager',
      text: 'Typed HTTP client with base URLs, timeouts, retries, interceptors, and structured error handling.',
      href: '/docs/services/fetch-manager'
   },
   {
      icon: 'database',
      title: 'QueryService',
      text: 'Client-side server-state cache with stale-while-revalidate, deduplication, and automatic cleanup.',
      href: '/docs/services/query-service'
   },
   {
      icon: 'layers',
      title: 'IndexedDbManager',
      text: 'Promise-based browser database wrapper for offline records, versioned stores, and bulk transactions.',
      href: '/docs/services/indexed-db-manager'
   },
   {
      icon: 'cog',
      title: 'RealtimeService & Workspace Utilities',
      text: 'WebSocket/SSE reconnection, ShortcutService, UndoRedoService, DragDropService, and TourService.',
      href: '/docs/services/realtime-service'
   }
];

const SERVICES_CODE = `// Install Services directly into src/Components/Service/
// $ npx slicejs-cli get FetchManager QueryService

// Register app-wide singletons in your composition root
const http = await slice.build('FetchManager', {
  singleton: true,
  baseUrl: '/api',
  timeout: 8000
});

const queries = await slice.build('QueryService', {
  singleton: true,
  staleTime: 30_000
});

// Consume in any component with automatic lifecycle cleanup
const orders = await queries.fetch(
  'orders:list',
  () => http.get('/orders')
);`;

const CATEGORY_META = {
   Display: {
      icon: 'eye',
      description: 'Badges, avatars, callouts, timelines, quotes, and visual presentation primitives.'
   },
   InputComponents: {
      icon: 'edit',
      description: 'Accessible inputs, selects, forms, date pickers, switches, and validation.'
   },
   Layout: {
      icon: 'grid',
      description: 'Cards, app shells, responsive grids, split panes, drawers, and structural containers.'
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

const MARQUEE_ITEMS = [
   'Table',
   'ScrollStory',
   'SplitPane',
   'MiniInspector',
   'Timeline',
   'Modal',
   'Form',
   'TreeView',
   'DatePicker',
   'Card',
   'Button',
   'Callout',
   'FetchManager',
   'QueryService',
   'RealtimeService',
   'IndexedDbManager',
   'ShortcutService',
   'UndoRedoService',
   'DragDropService',
   'TourService',
   'Navbar',
   'DataList',
   'Toast',
   'Tabs'
];

export default class VisualLibraryHome extends HTMLElement {
   constructor(props) {
      super();
      slice.attachTemplate(this);
      slice.controller.setComponentProps(this, props);
      this.debuggerProps = [];
      this._onThemeChanged = null;
      this._themeSub = null;
      this._disposed = false;
      this._sectionObserver = null;
      this._idleTimers = new Set();
   }

   async init() {
      await this._buildHeroCtas();

      this._syncArtwork();
      this._onThemeChanged = (event) => {
         this._syncArtwork(event?.detail?.themeName || event?.theme);
      };
      document.addEventListener('themeChanged', this._onThemeChanged);
      this._themeSub = slice.events?.subscribe?.('theme:change', (payload) => {
         this._syncArtwork(payload?.theme || payload?.themeName);
      }, { component: this });

      this._setupInternalLinks();

      this._hydrateBelowFold([
         ['.vl-specimen', () => this._buildSpecimen()],
         ['.vl-services', () => this._buildServicesSection()],
         ['.vl-categories', () => this._buildCategoriesAndMarquee()],
         ['.vl-workflow', () => this._buildWorkflowAndCta()]
      ]);
   }

   _hydrateBelowFold(entries) {
      const pending = new Map();
      const runTask = async (key) => {
         const fn = pending.get(key);
         if (!fn || this._disposed) return;
         pending.delete(key);
         await fn();
      };

      const targets = [];
      for (const [selector, fn] of entries) {
         const el = this.querySelector(selector);
         if (!el) continue;
         pending.set(selector, fn);
         targets.push([selector, el]);
      }

      if (typeof IntersectionObserver === 'function' && targets.length > 0) {
         this._sectionObserver = new IntersectionObserver(
            (observed) => {
               for (const item of observed) {
                  if (!item.isIntersecting) continue;
                  const sel = item.target.dataset.vlSectionKey;
                  this._sectionObserver?.unobserve(item.target);
                  if (sel) runTask(sel);
               }
            },
            { rootMargin: '450px 0px' }
         );
         for (const [sel, el] of targets) {
            el.dataset.vlSectionKey = sel;
            this._sectionObserver.observe(el);
         }
      }

      // Yield between sections so below-the-fold work never blocks LCP/TBT,
      // while still completing automatically for crawlers and deep links.
      const drainNext = () => {
         if (this._disposed || pending.size === 0) return;
         const nextKey = pending.keys().next().value;
         const timer = setTimeout(async () => {
            this._idleTimers.delete(timer);
            await runTask(nextKey);
            if (!this._disposed && pending.size > 0) drainNext();
         }, 45);
         this._idleTimers.add(timer);
      };
      drainNext();
   }

   beforeDestroy() {
      this._disposed = true;
      if (this._sectionObserver) {
         this._sectionObserver.disconnect();
         this._sectionObserver = null;
      }
      for (const timer of this._idleTimers) {
         clearTimeout(timer);
      }
      this._idleTimers.clear();
      if (this._onThemeChanged) {
         document.removeEventListener('themeChanged', this._onThemeChanged);
         this._onThemeChanged = null;
      }
      if (this._themeSub && typeof slice.events?.unsubscribe === 'function') {
         slice.events.unsubscribe('theme:change', this._themeSub);
         this._themeSub = null;
      }
      if (slice.controller?.destroyByContainer) {
         slice.controller.destroyByContainer(this);
      }
   }

   _currentTheme() {
      return slice.stylesManager?.themeManager?.currentTheme || 'LIGHT';
   }

   _syncArtwork(themeName) {
      const theme = themeName || this._currentTheme();
      const variant = theme === 'DARK' ? 'dark' : 'light';
      const avifSource = this.querySelector('.vl-hero-source-avif');
      const webpSource = this.querySelector('.vl-hero-source-webp');
      const artwork = this.querySelector('.vl-hero-artwork');
      if (avifSource) {
         avifSource.srcset = `/images/hero-components-${variant}-640.avif 640w, /images/hero-components-${variant}-960.avif 960w, /images/hero-components-${variant}-1152.avif 1152w`;
      }
      if (webpSource) {
         webpSource.srcset = `/images/hero-components-${variant}-640.webp 640w, /images/hero-components-${variant}-960.webp 960w, /images/hero-components-${variant}-1152.webp 1152w`;
      }
      if (artwork) {
         artwork.src = `/images/hero-components-${variant}.jpg`;
      }
   }

   async _buildHeroCtas() {
      const ctaHost = this.querySelector('.cta-buttons');
      const setupHost = this.querySelector('.vl-hero-setup-slot');
      if (!ctaHost) return;

      const [browseButton, themeButton, githubButton, heroSetup] = await Promise.all([
         slice.build('Button', {
            value: 'Explore Components',
            variant: 'filled',
            onClick: () => slice.router.navigate('/docs')
         }),
         slice.build('Button', {
            value: 'Theme Creator',
            variant: 'soft',
            onClick: () => slice.router.navigate('/theme-creator')
         }),
         slice.build('Button', {
            value: 'GitHub',
            variant: 'outlined',
            icon: { name: 'github', size: '18' },
            ariaLabel: 'Slice.js Components on GitHub',
            onClick: () => window.open(
               'https://github.com/VKneider/slicejs-components',
               '_blank',
               'noopener,noreferrer'
            )
         }),
         setupHost
            ? slice.build('AgentSetup', {
                 variant: 'outlined',
                 size: 'sm',
                 ariaLabel: 'Install Slice.js components or copy AI agent prompt',
                 items: buildComponentsSetupItems('npx slicejs-cli get Button Card Input')
              })
            : null
      ]);

      ctaHost.append(browseButton, themeButton, githubButton);
      if (setupHost && heroSetup) {
         setupHost.appendChild(heroSetup);
      }
   }

   async _buildSpecimen() {
      const headerSlot = this.querySelector('.vl-specimen-header-slot');
      const switchSlot = this.querySelector('.vl-density-switch-slot');
      const gridEl = this.querySelector('.vl-specimen-grid');
      const leftCol = this.querySelector('.vl-specimen-left');
      const rightCol = this.querySelector('.vl-specimen-right');
      const tokenReadout = this.querySelector('.vl-token-readout');
      const statusEl = this.querySelector('.vl-specimen-status');
      if (!headerSlot || !switchSlot || !gridEl || !leftCol || !rightCol) return;

      const setStatus = (msg) => {
         if (statusEl) statusEl.textContent = msg;
      };

      const header = await slice.build('SectionHeader', {
         eyebrow: '01 / Live Tokens & Density',
         title: 'One token layer. Every primitive.',
         description:
            'Every component reads the same three-tier --slice-* CSS variables. Toggle Compact density below or switch Light/Dark in the navbar to inspect real token scoping.',
         headingLevel: 2,
         actions: [{ label: 'Open Theme Creator', href: '/theme-creator' }]
      });
      headerSlot.appendChild(header);

      const densitySwitch = await slice.build('Switch', {
         label: 'Compact density',
         checked: false,
         onChange: (checked) => {
            const compact = Boolean(checked);
            if (compact) {
               gridEl.setAttribute('data-slice-density', 'compact');
            } else {
               gridEl.removeAttribute('data-slice-density');
            }
            if (tokenReadout) {
               tokenReadout.textContent = compact
                  ? 'data-slice-density="compact" · --slice-control-h-md · --primary-color'
                  : 'density: comfortable · --slice-radius-md · --primary-color';
            }
            setStatus(compact ? 'Density switched to compact via data-slice-density="compact".' : 'Density restored to comfortable defaults.');
         }
      });
      switchSlot.appendChild(densitySwitch);

      // Left column: Badges, Buttons, Callout
      const badgeRow = document.createElement('div');
      badgeRow.className = 'vl-specimen-row';
      const [bLive, bAccent, bInfo, bNeutral] = await Promise.all([
         slice.build('Badge', { label: 'Live tokens', tone: 'success', indicator: true, pulse: true, size: 'sm' }),
         slice.build('Badge', { label: '3-tier CSS', tone: 'accent', size: 'sm' }),
         slice.build('Badge', { label: 'WAI-ARIA', tone: 'info', size: 'sm' }),
         slice.build('Badge', { label: '0 deps', tone: 'neutral', variant: 'outlined', size: 'sm' })
      ]);
      badgeRow.append(bLive, bAccent, bInfo, bNeutral);

      const btnRow = document.createElement('div');
      btnRow.className = 'vl-specimen-row';
      const [btnFilled, btnSoft, btnOutlined, btnDanger] = await Promise.all([
         slice.build('Button', {
            value: 'Primary',
            variant: 'filled',
            size: 'sm',
            onClick: () => setStatus('Button clicked: variant="filled"')
         }),
         slice.build('Button', {
            value: 'Secondary',
            variant: 'soft',
            size: 'sm',
            onClick: () => setStatus('Button clicked: variant="soft"')
         }),
         slice.build('Button', {
            value: 'Outlined',
            variant: 'outlined',
            size: 'sm',
            onClick: () => setStatus('Button clicked: variant="outlined"')
         }),
         slice.build('Button', {
            value: 'Delete',
            variant: 'danger',
            size: 'sm',
            onClick: () => setStatus('Button clicked: variant="danger"')
         })
      ]);
      btnRow.append(btnFilled, btnSoft, btnOutlined, btnDanger);

      const callout = await slice.build('Callout', {
         tone: 'info',
         variant: 'soft',
         size: 'sm',
         title: 'Theme-native primitives',
         text: 'Surface elevation, hairline borders, focus rings, and spacing all derive from your active DARK.css or LIGHT.css theme.'
      });

      leftCol.append(badgeRow, btnRow, callout);

      // Right column: Input + Select, Checkbox, Card
      const fieldsRow = document.createElement('div');
      fieldsRow.className = 'vl-specimen-fields';

      const [nameInput, scopeSelect] = await Promise.all([
         slice.build('Input', {
            label: 'Component name',
            value: 'OrderCard',
            size: 'sm',
            onChange: (val) => setStatus(`Input updated: component="${val || 'OrderCard'}"`)
         }),
         slice.build('Select', {
            label: 'Token tier',
            size: 'sm',
            options: [
               { value: 'semantic', label: 'Tier 2 · Semantic' },
               { value: 'component', label: 'Tier 3 · Component' },
               { value: 'density', label: 'Scoped · Density' }
            ],
            selected: 'semantic',
            onChange: (val) => setStatus(`Select updated: tier="${val}"`)
         })
      ]);
      fieldsRow.append(nameInput, scopeSelect);

      const depsCheckbox = await slice.build('Checkbox', {
         label: 'Resolve transitive Visual & Service dependencies automatically',
         checked: true,
         labelPlacement: 'right',
         onChange: (checked) => setStatus(`Checkbox updated: resolveDeps=${Boolean(checked)}`)
      });

      const cardAction = await slice.build('Button', {
         value: 'View Card docs',
         variant: 'soft',
         size: 'sm',
         onClick: () => slice.router.navigate('/docs/layout/card')
      });

      const card = await slice.build('Card', {
         title: 'InvoiceSummary',
         subtitle: 'Visual · Copy-and-own',
         text: 'Standard Custom Element built with zero framework wrapper overhead.',
         badge: { label: 'Synced', tone: 'success' },
         variant: 'outlined',
         size: 'sm',
         actions: [cardAction]
      });

      rightCol.append(fieldsRow, depsCheckbox, card);
   }

   async _buildServicesSection() {
      const headerSlot = this.querySelector('.vl-services-header-slot');
      const listSlot = this.querySelector('.vl-services-list-slot');
      const codeSlot = this.querySelector('.vl-services-code-slot');
      if (!headerSlot || !listSlot || !codeSlot) return;

      const [header, featureList, codeVis] = await Promise.all([
         slice.build('SectionHeader', {
            eyebrow: '02 / Browser Services',
            title: 'More than UI primitives.',
            description:
               'Alongside Visual components, install focused browser Services for HTTP requests, server-state caching, IndexedDB, realtime streams, keyboard shortcuts, and undo/redo.',
            headingLevel: 2,
            actions: [{ label: 'Browse Services', href: '/docs/services/fetch-manager' }]
         }),
         slice.build('FeatureList', {
            items: SERVICES_HIGHLIGHTS,
            layout: 'list',
            variant: 'plain',
            tone: 'accent',
            headingLevel: 3
         }),
         slice.build('CodeVisualizer', {
            value: SERVICES_CODE,
            language: 'javascript'
         })
      ]);

      headerSlot.appendChild(header);
      listSlot.appendChild(featureList);
      codeSlot.appendChild(codeVis);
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

   async _buildCategoriesAndMarquee() {
      const headerSlot = this.querySelector('.vl-cat-header-slot');
      const grid = this.querySelector('.vl-categories-grid');
      const marqueeSlot = this.querySelector('.vl-marquee-slot');
      if (!headerSlot || !grid || !marqueeSlot) return;

      const [header, marquee] = await Promise.all([
         slice.build('SectionHeader', {
            eyebrow: '03 / Registry',
            title: 'Explore the registry.',
            description:
               'Every Visual component and browser Service is self-contained, keyboard accessible, and documented with live prop scenarios.',
            headingLevel: 2,
            actions: [{ label: 'Explore Components', href: '/docs' }]
         }),
         slice.build('Marquee', {
            items: MARQUEE_ITEMS,
            speed: 28,
            gap: 12,
            pauseOnHover: true,
            controls: true,
            fade: true,
            ariaLabel: 'Official Slice.js Visual and Service components'
         })
      ]);

      headerSlot.appendChild(header);
      marqueeSlot.appendChild(marquee);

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

   async _buildWorkflowAndCta() {
      const headerSlot = this.querySelector('.vl-workflow-header-slot');
      const ctaSetupSlot = this.querySelector('.vl-cta-setup-slot');
      const ctaBtnSlot = this.querySelector('.vl-cta-btn-slot');

      if (headerSlot) {
         const header = await slice.build('SectionHeader', {
            eyebrow: '04 / Copy-and-Own',
            title: 'Copy-and-own, without drift.',
            description:
               'Source files live in your repository so you can inspect, customize, and extend them freely while pulling upstream fixes whenever you choose.',
            headingLevel: 2
         });
         headerSlot.appendChild(header);
      }

      if (ctaSetupSlot) {
         const ctaSetup = await slice.build('AgentSetup', {
            variant: 'outlined',
            size: 'sm',
            ariaLabel: 'Install Slice.js components or copy AI agent prompt',
            items: buildComponentsSetupItems('npx slicejs-cli get Button Card Table')
         });
         ctaSetupSlot.appendChild(ctaSetup);
      }

      if (ctaBtnSlot) {
         const btn = await slice.build('Button', {
            value: 'Explore Components',
            variant: 'filled',
            onClick: () => slice.router.navigate('/docs')
         });
         ctaBtnSlot.appendChild(btn);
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
