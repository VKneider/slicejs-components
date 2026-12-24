// Scalable, ON-DEMAND live preview showcase for ThemeCreator.
//
// Performance strategy:
//   - Only the lightweight "Core" category (Buttons, DropDown, Input, Select,
//     Switch, Checkbox, Status surfaces) mounts during initial page load so
//     `/theme-creator` stays fast.
//   - Every other category (Selection & Range, Badges & Identity, Navigation,
//     Cards & Editorial, Data & JSON, States & Upload) is built lazily ON FIRST
//     DEMAND when the user clicks its category tab or "Show all", then cached
//     in the DOM so revisiting it is instant and live token changes repaint it.
//
// Adding new components: append to an existing category's `render()` or add a
// new entry to SHOWCASE_CATEGORIES.
//
// Invariants (guarded by ThemeCreator.spec.js):
//   - Every non-`slice-*` class name MUST start with `theme-creator`.
//   - Do NOT mount `ColorPicker` inside the preview (the page asserts 15 pickers).
//   - Keep `data-el="preview-buttons"` in the default eager category.

function makeRow(...nodes) {
   const row = document.createElement('div');
   row.className = 'theme-creator__preview-row';
   row.append(...nodes);
   return row;
}

function makeStack(...nodes) {
   const stack = document.createElement('div');
   stack.className = 'theme-creator__preview-stack';
   stack.append(...nodes);
   return stack;
}

async function makeGrid(columnTemplate, gap = '12px') {
   return slice.build('Grid', { columnTemplate, gap });
}

function wrapGroup(title, content, elAttr = null) {
   const group = document.createElement('div');
   group.className = 'theme-creator__preview-group';

   const heading = document.createElement('h3');
   heading.className = 'theme-creator__preview-title';
   heading.textContent = title;

   const slot = document.createElement('div');
   if (elAttr) slot.dataset.el = elAttr;
   if (content) slot.appendChild(content);

   group.append(heading, slot);
   return group;
}

export const SHOWCASE_CATEGORIES = [
   {
      id: 'core',
      label: 'Core',
      eager: true,
      async render({ statusSurfaces, onOpenPreviewModal, onPreviewToast }) {
         const buttonsGrid = await makeGrid('repeat(auto-fit, minmax(130px, 1fr))', '10px');
         buttonsGrid.setItem(
            await slice.build('Button', {
               value: 'Primary',
               customColor: { background: 'var(--primary-color)', text: 'var(--primary-color-contrast)' },
            })
         );
         buttonsGrid.setItem(
            await slice.build('Button', {
               value: 'Secondary',
               customColor: { background: 'var(--secondary-color)', text: 'var(--secondary-color-contrast)' },
            })
         );
         for (const variant of /** @type {const} */ (['filled', 'outlined', 'ghost', 'soft', 'danger'])) {
            buttonsGrid.setItem(await slice.build('Button', { value: variant, variant }));
         }
         buttonsGrid.setItem(
            await slice.build('DropDown', {
               label: 'Actions',
               options: [
                  { text: 'Duplicate theme', callback: () => {} },
                  { text: 'Export tokens', callback: () => {} },
               ],
            })
         );

         const overlayRow = makeRow(
            await slice.build('Button', { value: 'Small', size: 'sm', variant: 'outlined' }),
            await slice.build('Button', { value: 'Medium', size: 'md', variant: 'filled' }),
            await slice.build('Button', { value: 'Large', size: 'lg', variant: 'soft' }),
            await slice.build('Button', {
               value: 'Preview Modal',
               size: 'sm',
               variant: 'outlined',
               icon: { name: 'eye', color: 'currentColor' },
               onClick: () => onOpenPreviewModal?.(),
            }),
            await slice.build('Button', {
               value: 'Preview Toast',
               size: 'sm',
               variant: 'outlined',
               icon: { name: 'bell', color: 'currentColor' },
               onClick: () => onPreviewToast?.(),
            })
         );

         const fieldsGrid = await makeGrid('repeat(auto-fit, minmax(190px, 1fr))', '12px');
         fieldsGrid.setItem(await slice.build('Input', { placeholder: 'Primary input', value: 'Example text' }));
         fieldsGrid.setItem(
            await slice.build('Select', {
               label: 'Environment',
               options: [
                  { label: 'Production', value: 'prod' },
                  { label: 'Staging', value: 'stage' },
                  { label: 'Development', value: 'dev' },
               ],
               selected: 'prod',
            })
         );

         const togglesRow = makeRow(
            await slice.build('Switch', { checked: true, label: 'Enabled' }),
            await slice.build('Switch', { checked: false, label: 'Off' }),
            await slice.build('Checkbox', { label: 'Primary checkbox', checked: true })
         );

         const statusGrid = await makeGrid('repeat(auto-fit, minmax(150px, 1fr))', '10px');
         for (const surface of statusSurfaces || []) {
            statusGrid.setItem(
               await slice.build('Card', {
                  title: surface.label,
                  variant: 'minimal',
                  customColor: {
                     background: `var(${surface.cssVar})`,
                     text: `var(${surface.contrastVar})`,
                  },
               })
            );
         }

         return makeStack(
            wrapGroup('Buttons, menus & overlays', makeStack(buttonsGrid, overlayRow), 'preview-buttons'),
            wrapGroup('Core inputs & rhythm', fieldsGrid, 'preview-inputs'),
            wrapGroup('Core toggles', togglesRow, 'preview-switches'),
            wrapGroup('Status surfaces', statusGrid, 'preview-status')
         );
      },
   },
   {
      id: 'forms',
      label: 'Forms & Selection',
      async render() {
         const fieldsGrid = await makeGrid('repeat(auto-fit, minmax(210px, 1fr))', '12px');
         fieldsGrid.setItem(await slice.build('DatePicker', { label: 'Release date' }));
         fieldsGrid.setItem(
            await slice.build('Textarea', {
               placeholder: 'Release notes',
               value: 'All fields share border, radius, blur, and focus tokens.',
               rows: 2,
            })
         );

         const toggleRow = makeRow(
            await slice.build('Switch', { checked: true, label: 'Outlined', variant: 'outlined' }),
            await slice.build('Switch', { checked: true, label: 'Danger', variant: 'danger' }),
            await slice.build('Checkbox', { label: 'Outlined', variant: 'outlined', checked: true }),
            await slice.build('RadioGroup', {
               value: 'pro',
               variant: 'buttons',
               orientation: 'horizontal',
               options: [
                  { label: 'Starter', value: 'free' },
                  { label: 'Pro', value: 'pro' },
                  { label: 'Scale', value: 'scale' },
               ],
            })
         );

         const selectionGrid = await makeGrid('repeat(auto-fit, minmax(240px, 1fr))', '12px');
         selectionGrid.setItem(
            await slice.build('RadioGroup', {
               label: 'Deployment region',
               value: 'us',
               variant: 'card',
               orientation: 'horizontal',
               options: [
                  { label: 'US East', value: 'us', description: 'Lowest latency' },
                  { label: 'EU West', value: 'eu', description: 'GDPR ready' },
               ],
            })
         );
         selectionGrid.setItem(
            makeStack(
               await slice.build('Slider', { label: 'Opacity & elevation', value: 68, min: 0, max: 100 }),
               await slice.build('Rating', { label: 'Component polish', value: 4.5, allowHalf: true })
            )
         );

         const pin = await slice.build('PinInput', {
            label: 'Verification code',
            length: 6,
            groups: [3, 3],
            value: '482910',
            copyable: true,
         });

         return makeStack(
            wrapGroup('Pickers & multiline fields', makeStack(fieldsGrid, pin)),
            wrapGroup('Switches, radios, slider & rating', makeStack(toggleRow, selectionGrid))
         );
      },
   },
   {
      id: 'badges',
      label: 'Badges & Identity',
      async render() {
         const badgeRow = makeRow(
            ...(await Promise.all(
               ['neutral', 'accent', 'success', 'warning', 'danger', 'info'].map((tone) =>
                  slice.build('Badge', { label: tone, tone })
               )
            )),
            await slice.build('Badge', { count: 12, tone: 'accent' }),
            await slice.build('Badge', { label: 'Live', tone: 'success', dot: true }),
            ...(await Promise.all(
               [
                  { label: 'Tokens', variant: 'neutral' },
                  { label: 'Glass ready', variant: 'accent' },
                  { label: 'Zero fork', variant: 'success' },
               ].map((cfg) => slice.build('Chip', { ...cfg, removable: true }))
            ))
         );

         const identityRow = makeRow(
            await slice.build('Avatar', { name: 'Ada Lovelace', size: 'sm' }),
            await slice.build('Avatar', { name: 'Grace Hopper', size: 'md' }),
            await slice.build('Avatar', { name: 'Alan Turing', size: 'lg', shape: 'rounded' }),
            await slice.build('AvatarGroup', {
               items: [
                  { name: 'Elena Vance' },
                  { name: 'Marco Silva' },
                  { name: 'Nadia Chen' },
                  { name: 'Luis Mora' },
                  { name: 'Sara Kim' },
               ],
               max: 4,
            })
         );

         const progress = await slice.build('ProgressBar', { value: 100, label: 'Token coverage across 75 visual components' });
         return wrapGroup('Badges, chips, avatars & progress', makeStack(badgeRow, identityRow, progress), 'preview-badges');
      },
   },
   {
      id: 'navigation',
      label: 'Navigation',
      async render() {
         const crumbs = await slice.build('Breadcrumbs', {
            items: [
               { text: 'Workspace', path: '/docs' },
               { text: 'Design System', path: '/docs/guides/design-tokens' },
               { text: 'Theme Preview' },
            ],
         });
         const tabs = await slice.build('Tabs', {
            items: [
               { id: 'overview', label: 'Overview', content: 'Scoped preview — every component inherits tokens cleanly.' },
               { id: 'geometry', label: 'Geometry', content: '32 / 40 / 48px responsive control scale with coarse touch support.' },
               { id: 'glass', label: 'Glass & Depth', content: 'Optional --slice-surface-blur and --slice-overlay-blur hooks.' },
            ],
         });
         const stepper = await slice.build('Stepper', {
            active: 'tokens',
            items: [
               { id: 'palette', title: 'Palette', text: '15 color tokens', status: 'complete' },
               { id: 'tokens', title: 'Style', text: 'Radii, blur & depth', status: 'current' },
               { id: 'export', title: 'Export', text: 'Ship CSS file', status: 'pending' },
            ],
         });
         const details = await slice.build('Details', {
            title: 'Accordion & disclosure surface',
            subtitle: 'Click to expand',
            text: 'Details inherits surface background, border width, radius, shadow, and backdrop blur automatically.',
            open: true,
         });
         const pagination = await slice.build('Pagination', { totalPages: 8, currentPage: 3 });

         return wrapGroup('Breadcrumbs, tabs, stepper, details & pagination', makeStack(crumbs, tabs, stepper, details, pagination), 'preview-navigation');
      },
   },
   {
      id: 'surfaces',
      label: 'Cards & Editorial',
      async render() {
         const sectionHeader = await slice.build('SectionHeader', {
            eyebrow: 'Token-driven layout',
            title: 'Surfaces & editorial hierarchy',
            description: 'Cards, alerts, callouts, and pull quotes share one display/body font scale and surface rhythm.',
            size: 'sm',
         });

         const cardsGrid = await makeGrid('repeat(auto-fit, minmax(220px, 1fr))', '12px');
         cardsGrid.setItem(
            await slice.build('Card', {
               title: 'Elevated Card',
               text: 'Surface, radius, border, shadow, blur, and display font respond live to tokens.',
               variant: 'elevated',
            })
         );
         cardsGrid.setItem(
            await slice.build('Card', {
               title: 'Outlined Card',
               text: 'Stays crisp and flat across Sticker Book, Swiss Editorial, and Glassmorphism.',
               variant: 'outlined',
            })
         );
         cardsGrid.setItem(
            await slice.build('Card', {
               title: 'Filled Card',
               text: 'Soft tinted card surface derived from the active primary accent.',
               variant: 'filled',
            })
         );

         const alertsGrid = await makeGrid('repeat(auto-fit, minmax(240px, 1fr))', '12px');
         alertsGrid.setItem(
            await slice.build('Alert', {
               tone: 'success',
               title: 'Synced tokens',
               message: 'All 69 visual components share one responsive contract.',
            })
         );
         alertsGrid.setItem(
            await slice.build('Alert', {
               tone: 'warning',
               title: 'Contrast verified',
               message: 'Readable shades adapt automatically to light and dark surfaces.',
            })
         );
         alertsGrid.setItem(
            await slice.build('Callout', {
               tone: 'info',
               title: 'Tip: Zero CSS forks',
               text: 'Drop any exported theme file into src/public/Themes/ to restyle your app.',
            })
         );
         alertsGrid.setItem(
            await slice.build('Quote', {
               text: 'One three-tier token contract turns a single component tree into eight distinct design languages.',
               author: 'Slice.js Design System',
               jobTitle: 'Token Architecture v1.0',
               rating: 5,
            })
         );

         const features = await slice.build('FeatureList', {
            variant: 'outlined',
            columns: 3,
            minItemWidth: '170px',
            items: [
               { icon: 'layers', title: '3-Tier Tokens', text: 'System, family & component hooks.' },
               { icon: 'shield', title: 'Standalone Safe', text: 'Every var() keeps a literal fallback.' },
               { icon: 'wand-magic-sparkles', title: 'Instant Reskin', text: 'Swap aesthetics from one CSS file.' },
            ],
         });

         return wrapGroup('Cards, alerts, callouts, quote & features', makeStack(sectionHeader, cardsGrid, alertsGrid, features), 'preview-cards');
      },
   },
   {
      id: 'data',
      label: 'Data & JSON',
      async render() {
         const table = await slice.build('Table', {
            columns: [
               { key: 'component', label: 'Component' },
               { key: 'tier', label: 'Token Tier' },
               { key: 'status', label: 'Status' },
            ],
            rows: [
               { component: 'Button & DropDown', tier: 'Tier 1 + Tier 2 Action', status: 'Synced' },
               { component: 'Input / Select / DatePicker', tier: 'Tier 1 + Tier 2 Field', status: 'Synced' },
               { component: 'Switch & Checkbox', tier: 'Tier 1 Rhythm Parity', status: 'Synced' },
               { component: 'Card & Modal', tier: 'Tier 1 + Tier 2 Overlay & Blur', status: 'Synced' },
            ],
         });

         const dataGrid = await makeGrid('repeat(auto-fit, minmax(250px, 1fr))', '12px');
         dataGrid.setItem(
            await slice.build('DescriptionList', {
               title: 'Active contract',
               item: {
                  scale: '32 / 40 / 48px',
                  touch: '40 / 44 / 52px',
                  blur: 'Optional (--slice-surface-blur)',
                  coverage: '69 / 69 visual components',
               },
               fields: [
                  { key: 'scale', label: 'Desktop rhythm' },
                  { key: 'touch', label: 'Coarse touch' },
                  { key: 'blur', label: 'Glassmorphism' },
                  { key: 'coverage', label: 'Coverage' },
               ],
            })
         );
         dataGrid.setItem(
            await slice.build('DataList', {
               items: [
                  { id: '1', title: 'Glassmorphism', description: 'Apple Liquid Glass frosted preset', badge: 'Glass' },
                  { id: '2', title: 'Sticker Book', description: 'Conclave bold ink & hard shadows', badge: 'Tactile' },
                  { id: '3', title: 'Cyber Terminal', description: 'OLED obsidian monospace theme', badge: 'Dark' },
               ],
            })
         );

         const timelineAndJson = await makeGrid('repeat(auto-fit, minmax(250px, 1fr))', '12px');
         timelineAndJson.setItem(
            await slice.build('Timeline', {
               items: [
                  { dateLabel: 'Tier 1', title: 'System tokens', text: 'Colors, radii, shadows, rhythm & blur.', tone: 'success' },
                  { dateLabel: 'Tier 2', title: 'Family hooks', text: 'Shared field, action & overlay roles.', tone: 'accent' },
                  { dateLabel: 'Tier 3', title: 'Component knobs', text: 'Per-instance overrides with safe fallbacks.', tone: 'info' },
               ],
            })
         );
         timelineAndJson.setItem(
            await slice.build('JsonViewer', {
               rootName: 'themeTokens',
               expandDepth: 2,
               data: {
                  density: 1,
                  rhythm: { sm: '32px', md: '40px', lg: '48px' },
                  glass: { surfaceBlur: 'optional', default: 'none' },
               },
            })
         );

         return wrapGroup('Table, description list, data list, timeline & JSON', makeStack(table, dataGrid, timelineAndJson), 'preview-table');
      },
   },
   {
      id: 'states',
      label: 'States & Upload',
      async render() {
         const upload = await slice.build('FileUpload', {
            label: 'Theme stylesheet',
            prompt: 'Drop a .css theme file here or click to browse',
            hint: 'Supports any Slice.js Tier 1 / Tier 2 token file',
            accept: '.css',
         });

         const statesGrid = await makeGrid('repeat(auto-fit, minmax(240px, 1fr))', '12px');
         statesGrid.setItem(
            await slice.build('EmptyState', {
               icon: 'inbox-full',
               title: 'No custom overrides yet',
               description: 'Pick a preset or drag any swatch to preview changes live.',
               buttonLabel: 'Explore presets',
            })
         );
         statesGrid.setItem(
            await slice.build('ErrorState', {
               title: 'Sample error state',
               code: 'CONTRAST_CHECK',
               description: 'Verifies danger borders, tones, and action contrast on your canvas.',
               tone: 'danger',
            })
         );

         return wrapGroup('File upload, empty & error states', makeStack(upload, statesGrid), 'preview-states');
      },
   },
   {
      id: 'media',
      label: 'Media & Gestures',
      async render() {
         const svgA =
            'data:image/svg+xml;utf8,' +
            encodeURIComponent(
               '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360"><defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#6366f1"/><stop offset="100%" stop-color="#06b6d4"/></linearGradient></defs><rect width="640" height="360" fill="url(#g1)"/><circle cx="190" cy="140" r="78" fill="rgba(255,255,255,0.22)"/><circle cx="460" cy="240" r="110" fill="rgba(255,255,255,0.14)"/><text x="50%" y="54%" fill="#ffffff" font-family="system-ui,sans-serif" font-size="30" font-weight="700" text-anchor="middle">Slice Media</text></svg>'
            );
         const svgB =
            'data:image/svg+xml;utf8,' +
            encodeURIComponent(
               '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360"><defs><linearGradient id="g2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f172a"/><stop offset="100%" stop-color="#7c3aed"/></linearGradient></defs><rect width="640" height="360" fill="url(#g2)"/><circle cx="440" cy="120" r="88" fill="rgba(56,189,248,0.28)"/><text x="50%" y="54%" fill="#f8fafc" font-family="system-ui,sans-serif" font-size="30" font-weight="700" text-anchor="middle">Dark Grade</text></svg>'
            );

         const mediaGrid = await makeGrid('repeat(auto-fit, minmax(240px, 1fr))', '12px');
         mediaGrid.setItem(
            await slice.build('Image', {
               src: svgA,
               alt: 'Tokenized image preview',
               preset: 'card',
               badge: 'HD',
               hover: 'lift',
               caption: 'Follows --slice-radius-* and --slice-border-color',
            })
         );
         mediaGrid.setItem(
            await slice.build('ImageCompare', {
               beforeSrc: svgA,
               afterSrc: svgB,
               beforeLabel: 'Light',
               afterLabel: 'Dark',
               aspectRatio: '16 / 10',
            })
         );

         const signature = await slice.build('SignaturePad', {
            label: 'Approval signature',
            height: 130,
         });

         const swipeRow = await slice.build('SwipeActionItem', {
            content: 'Swipe left or right to test tokenized action trays',
            leftActions: [{ id: 'pin', label: 'Pin', tone: 'success' }],
            rightActions: [
               { id: 'archive', label: 'Archive', tone: 'neutral' },
               { id: 'delete', label: 'Delete', tone: 'danger' },
            ],
         });

         return makeStack(
            wrapGroup('Image & comparison', mediaGrid, 'preview-media'),
            wrapGroup('Signature & swipe actions', makeStack(signature, swipeRow))
         );
      },
   },
];

/**
 * Mount the on-demand ThemeCreator preview showcase into `container`.
 * Only the `core` category builds eagerly; all other categories build lazily
 * the first time their tab (or "Show all") is activated.
 *
 * @param {HTMLElement} container
 * @param {{
 *   statusSurfaces: Array<{ label: string, cssVar: string, contrastVar: string }>,
 *   onOpenPreviewModal?: () => void,
 *   onPreviewToast?: () => void,
 * }} options
 */
export async function buildPreviewShowcase(container, options = {}) {
   const nav = document.createElement('div');
   nav.className = 'theme-creator__preview-nav';
   nav.dataset.el = 'preview-categories';
   nav.setAttribute('role', 'tablist');
   nav.setAttribute('aria-label', 'Preview component categories');

   const body = document.createElement('div');
   body.className = 'theme-creator__preview-body';

   /** @type {Map<string, HTMLButtonElement>} */
   const tabButtons = new Map();
   /** @type {Map<string, HTMLElement>} */
   const panels = new Map();
   /** @type {Map<string, Promise<void>>} */
   const loadingPromises = new Map();
   const mountedIds = new Set();
   let activeMode = 'core';

   const ensureMounted = async (id) => {
      if (mountedIds.has(id)) return;
      if (loadingPromises.has(id)) return loadingPromises.get(id);

      const category = SHOWCASE_CATEGORIES.find((c) => c.id === id);
      const panel = panels.get(id);
      if (!category || !panel) return;

      const task = (async () => {
         panel.textContent = 'Loading components…';
         const node = await category.render(options);
         panel.replaceChildren(node);
         mountedIds.add(id);
      })();

      loadingPromises.set(id, task);
      try {
         await task;
      } finally {
         loadingPromises.delete(id);
      }
   };

   const syncTabs = () => {
      for (const [id, btn] of tabButtons) {
         const selected = id === activeMode;
         btn.setAttribute('aria-selected', String(selected));
         btn.classList.toggle('theme-creator__preview-tab--active', selected);
      }
      for (const [id, panel] of panels) {
         panel.hidden = activeMode !== 'all' && id !== activeMode;
      }
   };

   const activate = async (mode) => {
      activeMode = mode;
      syncTabs();
      if (mode === 'all') {
         await Promise.all(SHOWCASE_CATEGORIES.map((c) => ensureMounted(c.id)));
      } else {
         await ensureMounted(mode);
      }
   };

   for (const category of SHOWCASE_CATEGORIES) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'theme-creator__preview-tab';
      btn.dataset.previewCategory = category.id;
      btn.setAttribute('role', 'tab');
      btn.textContent = category.label;
      btn.addEventListener('click', () => {
         void activate(category.id);
      });
      tabButtons.set(category.id, btn);
      nav.appendChild(btn);

      const panel = document.createElement('div');
      panel.className = 'theme-creator__preview-pane';
      panel.dataset.previewPane = category.id;
      panel.hidden = !category.eager;
      panels.set(category.id, panel);
      body.appendChild(panel);
   }

   const allBtn = document.createElement('button');
   allBtn.type = 'button';
   allBtn.className = 'theme-creator__preview-tab theme-creator__preview-tab--all';
   allBtn.dataset.previewCategory = 'all';
   allBtn.setAttribute('role', 'tab');
   allBtn.textContent = 'Show all (35+)';
   allBtn.addEventListener('click', () => {
      void activate('all');
   });
   tabButtons.set('all', allBtn);
   nav.appendChild(allBtn);

   container.replaceChildren(nav, body);
   syncTabs();

   // Eagerly build ONLY the lightweight core category on initial load.
   await ensureMounted('core');

   return {
      activate,
      getMountedCategories: () => Array.from(mountedIds),
   };
}
