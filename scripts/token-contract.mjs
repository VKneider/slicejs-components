/**
 * Canonical machine-readable registry for the Slice.js Token Design System (v1.0).
 *
 * Single source of truth consumed by:
 *   - `src/Components/Visual/tokenContract.test.js` (static contract & theme parity guard)
 *   - `tests/token-rhythm.spec.js` (Playwright runtime token & responsive guard)
 *
 * Keep synchronized with `COMPONENT_API_STANDARDS.md` §11 and `docs/TOKEN-DESIGN-SYSTEM.md`.
 */

export const REQUIRED_COLOR_TOKENS = Object.freeze([
  '--primary-color',
  '--primary-background-color',
  '--primary-color-contrast',
  '--primary-color-shade',
  '--secondary-color',
  '--secondary-background-color',
  '--secondary-color-contrast',
  '--tertiary-background-color',
  '--font-primary-color',
  '--font-secondary-color',
  '--success-color',
  '--warning-color',
  '--danger-color',
  '--medium-color',
  '--disabled-color',
]);

export const RECOMMENDED_COLOR_TOKENS = Object.freeze([
  '--primary-color-rgb',
  '--secondary-color-rgb',
  '--info-color',
  '--success-contrast',
  '--warning-contrast',
  '--danger-contrast',
  '--info-contrast',
  '--medium-contrast',
  '--primary-color-readable',
  '--success-color-readable',
  '--warning-color-readable',
  '--danger-color-readable',
  '--info-color-readable',
]);

export const TIER1_SYSTEM_TOKENS = Object.freeze({
  surfaces: Object.freeze([
    '--slice-surface',
    '--slice-surface-raised',
    '--slice-surface-subtle',
    '--slice-scrim',
    '--slice-surface-blur',
  ]),
  borders: Object.freeze([
    '--slice-border-width',
    '--slice-border-raised',
    '--slice-border-color',
    '--slice-border-color-strong',
    '--slice-border-color-subtle',
  ]),
  radii: Object.freeze([
    '--slice-radius-xs',
    '--slice-radius-sm',
    '--slice-radius-md',
    '--slice-radius-lg',
    '--slice-radius-xl',
    '--slice-radius-full',
  ]),
  elevation: Object.freeze([
    '--slice-shadow-xs',
    '--slice-shadow-sm',
    '--slice-shadow-md',
    '--slice-shadow-lg',
  ]),
  controlRhythm: Object.freeze([
    '--slice-density',
    '--slice-control-height-sm',
    '--slice-control-height-md',
    '--slice-control-height-lg',
    '--slice-control-px-sm',
    '--slice-control-px-md',
    '--slice-control-px-lg',
    '--slice-control-gap-sm',
    '--slice-control-gap-md',
    '--slice-control-gap-lg',
    '--slice-control-font-sm',
    '--slice-control-font-md',
    '--slice-control-font-lg',
    '--slice-field-font-min',
    '--slice-touch-target',
  ]),
  containerRhythm: Object.freeze([
    '--slice-gutter',
    '--slice-surface-pad-sm',
    '--slice-surface-pad-md',
    '--slice-surface-pad-lg',
  ]),
  typography: Object.freeze([
    '--slice-font-sans',
    '--slice-font-display',
    '--slice-font-mono',
    '--slice-text-xs',
    '--slice-text-sm',
    '--slice-text-md',
    '--slice-text-lg',
    '--slice-text-heading',
    '--slice-font-weight-medium',
    '--slice-font-weight-semibold',
    '--slice-font-weight-bold',
  ]),
  focusAndStates: Object.freeze([
    '--slice-focus-ring-color',
    '--slice-focus-ring-width',
    '--slice-focus-ring-offset',
    '--slice-focus-shadow',
    '--slice-disabled-opacity',
  ]),
  motion: Object.freeze([
    '--slice-duration-fast',
    '--slice-duration-base',
    '--slice-duration-slow',
    '--slice-ease-standard',
  ]),
  zIndex: Object.freeze([
    '--slice-z-sticky',
    '--slice-z-fixed',
    '--slice-z-dropdown',
    '--slice-z-modal',
    '--slice-z-tooltip',
    '--slice-z-toast',
  ]),
});

export const TIER2_FAMILY_TOKENS = Object.freeze({
  field: Object.freeze([
    '--slice-field-bg',
    '--slice-field-border-width',
    '--slice-field-border-color',
    '--slice-field-border-hover',
    '--slice-field-border-focus',
    '--slice-field-radius',
    '--slice-field-shadow',
    '--slice-field-focus-shadow',
  ]),
  action: Object.freeze([
    '--slice-action-border-width',
    '--slice-action-border-color',
    '--slice-action-radius',
    '--slice-action-shadow',
    '--slice-action-shadow-hover',
    '--slice-action-shadow-active',
    '--slice-action-hover-transform',
    '--slice-action-active-transform',
    '--slice-action-ripple-display',
  ]),
  overlay: Object.freeze([
    '--slice-overlay-bg',
    '--slice-overlay-border-width',
    '--slice-overlay-border-color',
    '--slice-overlay-radius',
    '--slice-overlay-shadow',
    '--slice-overlay-blur',
  ]),
});

export const LEGACY_ALLOWED_GLOBAL_TOKENS = Object.freeze([
  '--border-radius-slice',
  '--slice-border',
  '--card-shadow',
  '--font-family',
  '--font-family-code',
  '--box-shadow-primary',
  '--box-shadow-secondary',
]);

export const RESPONSIVE_MEDIA_BLOCKS = Object.freeze([
  '(pointer: coarse)',
  '(max-width: 640px)',
  '(prefers-reduced-motion: reduce)',
]);

/**
 * Tier 2 tokens that carry a non-passthrough default on `:root` in canonical themes.
 */
export const TIER2_FAMILY_DEFAULT_TOKENS = Object.freeze([
  '--slice-field-shadow',
  '--slice-action-border-color',
  '--slice-action-shadow',
  '--slice-action-shadow-hover',
  '--slice-action-shadow-active',
  '--slice-action-hover-transform',
  '--slice-action-active-transform',
  '--slice-action-ripple-display',
]);

/**
 * Tier 2 pass-through override hooks intentionally left unset (`initial`) on `:root`
 * in canonical themes so Tier 1 overrides (e.g. `--slice-border-width` on a subtree or
 * ThemeCreator preview) cascade naturally to components unless a theme sets Tier 2 directly.
 */
export const TIER2_FAMILY_PASSTHROUGH_TOKENS = Object.freeze([
  '--slice-field-bg',
  '--slice-field-border-width',
  '--slice-field-border-color',
  '--slice-field-border-hover',
  '--slice-field-border-focus',
  '--slice-field-radius',
  '--slice-field-focus-shadow',
  '--slice-action-border-width',
  '--slice-action-radius',
  '--slice-overlay-bg',
  '--slice-overlay-border-width',
  '--slice-overlay-border-color',
  '--slice-overlay-radius',
  '--slice-overlay-shadow',
  '--slice-overlay-blur',
]);

export const ALL_TIER1_STRUCTURAL_TOKENS = Object.freeze(
  Object.values(TIER1_SYSTEM_TOKENS).flat()
);

export const ALL_TIER2_FAMILY_TOKENS = Object.freeze(
  Object.values(TIER2_FAMILY_TOKENS).flat()
);

export const ALL_CANONICAL_THEME_TOKENS = Object.freeze([
  ...REQUIRED_COLOR_TOKENS,
  ...RECOMMENDED_COLOR_TOKENS,
  ...ALL_TIER1_STRUCTURAL_TOKENS,
  ...TIER2_FAMILY_DEFAULT_TOKENS,
]);

export const ALL_ALLOWED_GLOBAL_TOKENS = new Set([
  ...ALL_CANONICAL_THEME_TOKENS,
  ...TIER2_FAMILY_PASSTHROUGH_TOKENS,
  ...LEGACY_ALLOWED_GLOBAL_TOKENS,
]);

/**
 * Structural, router, or test-harness directories under `src/Components/Visual/`
 * that carry no visual surface tokens of their own.
 */
export const EXEMPT_VISUAL_COMPONENTS = Object.freeze([
  'Icon',
  'Link',
  'MultiRoute',
  'Route',
  'UpdateProbe',
]);

/**
 * Visual components migrated to the v1.0 3-tier token contract.
 * Every styled component under `src/Components/Visual/` is listed here and enforced
 * by `src/Components/Visual/tokenContract.test.js`.
 */
export const MIGRATED_COMPONENTS = Object.freeze([
  // Phase 1A — Single-line controls
  'Button',
  'Input',
  'Select',
  'DatePicker',
  'DropDown',
  'ColorPicker',
  // Phase 1B — Choice, multiline & form container
  'Textarea',
  'Checkbox',
  'RadioGroup',
  'Switch',
  'Slider',
  'Form',
  // Phase 2A — Overlays & floating layers
  'Modal',
  'ConfirmActionModal',
  'TourOverlay',
  'ToolTip',
  'Toast',
  // Phase 2B — Cards, banners & status
  'Card',
  'Alert',
  'Callout',
  'Badge',
  'Chip',
  // Phase 2C — Navigation strips & data views
  'Tabs',
  'Pagination',
  'Table',
  'DataList',
  'DescriptionList',
  // Phase 3A — Navigation & structural layout
  'Navbar',
  'SideMenu',
  'BottomNav',
  'MegaMenu',
  'Breadcrumbs',
  'TreeView',
  'TreeItem',
  'Layout',
  'Grid',
  'DockLayout',
  'SplitPane',
  'Details',
  // Phase 3B — Feedback, progress, identity & theme controls
  'Avatar',
  'AvatarGroup',
  'EmptyState',
  'ErrorState',
  'FileUpload',
  'Loading',
  'NotFound',
  'ProgressBar',
  'Rating',
  'Stepper',
  'ThemeSelector',
  'ThemeSwitcher',
  // Phase 3C — Data display, editorial & docs primitives
  'AgentSetup',
  'CodeVisualizer',
  'ComponentShowcase',
  'DemoBox',
  'FeatureList',
  'Heatmap',
  'JsonViewer',
  'MiniInspector',
  'PropsTable',
  'Quote',
  'SectionHeader',
  // Phase 3D — Motion, media & specialized containers
  'AnimatedBackground',
  'ElementCarrousel',
  'Lightbox',
  'Marquee',
  'OverflowList',
  'ScrollStory',
  'Timeline',
  'TransferList',
  // Phase 4 — Media, input & gesture primitives
  'Image',
  'ImageCompare',
  'ImageCropper',
  'PinInput',
  'SignaturePad',
  'SwipeActionItem',
]);

/** Strip CSS comments so regex parsing never sees commented-out tokens. */
export function stripCssComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, '');
}

/** Return the set of custom properties declared (`--name: ...;`) in a CSS string. */
export function extractDeclaredCustomProps(css) {
  const clean = stripCssComments(css);
  const declared = new Set();
  for (const match of clean.matchAll(/(--[a-zA-Z0-9_-]+)\s*:/g)) {
    declared.add(match[1]);
  }
  return declared;
}

/**
 * Parse every `var(--name ...)` call in CSS, returning `{ name, hasFallback }`.
 * Handles nested `var(...)` expressions by balancing parentheses.
 */
export function extractVarUsages(css) {
  const clean = stripCssComments(css);
  const usages = [];
  const re = /var\(\s*(--[a-zA-Z0-9_-]+)/g;
  let match;
  while ((match = re.exec(clean)) !== null) {
    const name = match[1];
    let depth = 1;
    let i = match.index + match[0].length;
    let hasTopLevelComma = false;
    while (i < clean.length && depth > 0) {
      const ch = clean[i];
      if (ch === '(') depth++;
      else if (ch === ')') depth--;
      else if (ch === ',' && depth === 1) hasTopLevelComma = true;
      i++;
    }
    usages.push({ name, hasFallback: hasTopLevelComma });
  }
  return usages;
}
