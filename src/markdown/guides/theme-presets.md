---
title: Using and Creating CSS Theme Presets
route: /docs/guides/theme-presets
navLabel: CSS theme presets
section: Guides
group: Applications
order: 4
description: Practical guide for AI agents and developers on discovering, installing, and switching official Slice.js CSS theme presets, and authoring compliant custom presets using the three-tier token contract.
component: ThemePresetsDocumentation
generate: true
tags: [guide, presets, css, themes, agents, skinning, tokens, custom-theme, theme-creator, design-system]
---

# Using and Creating CSS Theme Presets

## Overview

Slice.js Components ship a catalog of **standalone, pure-CSS theme presets** under `src/public/Themes/presets/`. Each preset is a single `.css` file that defines the full three-tier Slice.js token contract (colors, surfaces, borders, radii, elevation, density, typography, focus rings, motion, z-index layers, family hooks, and responsive touch/a11y media queries).

Dropping one preset file into a Slice.js app reskins all Visual components automatically — with **zero JavaScript changes** and **zero edits to installed component stylesheets**.

This guide is written as a direct playbook for both **AI agents** (reading via MCP or `slice docs`) and **developers**:

1. **Part 1** explains how to fetch, install, configure, and switch official CSS presets.
2. **Part 2** explains how to author a compliant custom CSS preset from scratch (or contribute a new preset to `slicejs-components`).

---

## Part 1 — Consuming an Official CSS Preset

### Step 1: Pick a preset from the catalog

Every official preset CSS file is publicly accessible over HTTP from two URLs:

```text
# Canonical GitHub raw source (recommended for pinning or CI)
https://raw.githubusercontent.com/VKneider/slicejs-components/master/src/public/Themes/presets/<id>.css

# Deployed static mirror on Slice.js Components
https://components.slicejs.com/Themes/presets/<id>.css
```

Related public token references for agents:

```text
# Canonical base themes (Light / Dark)
https://raw.githubusercontent.com/VKneider/slicejs-components/master/src/public/Themes/LIGHT.css
https://raw.githubusercontent.com/VKneider/slicejs-components/master/src/public/Themes/DARK.css

# Machine-readable canonical token contract (all required Tier 1 / Tier 2 token names)
https://raw.githubusercontent.com/VKneider/slicejs-components/master/scripts/token-contract.mjs
```

All presets are self-contained and validated by `tokenContract.test.js`.

#### Signature aesthetics

| Preset file (`<id>.css`) | Mode | Structural style | Visual character |
| --- | --- | --- | --- |
| `glassmorphism.css` | Light | `glassmorphism` | Apple Liquid Glass — frosted blur (`18px`/`26px`), specular rims, aurora backdrop, Slice violet |
| `glassmorphism-dark.css` | Dark | `glassmorphism-dark` | Midnight Liquid Glass — deep frosted panels, crisp white specular hairlines, dark aurora backdrop |
| `sticker-book.css` | Light | `sticker-book` | Playful neo-brutalist — `2px` ink outlines, hard zero-blur offset shadows, mechanical press |
| `claymorphism.css` | Light | `claymorphism` | Inflated 3D clay surfaces, dual inner gloss/shade shadows, plump radii & pill actions |
| `swiss-editorial.css` | Light | `swiss-editorial` | Architectural `0–2px` corners, flat cards, monochrome ink & serif display |
| `linear-enterprise.css` | Dark | `compact` | Layered dark slate hierarchy, compact `0.875` density (`28/35/42px` controls), crisp indigo |
| `soft-saas.css` | Light | `soft-saas` | Airy cloud surfaces, cobalt pill actions (`9999px`), soft multi-layer shadows |
| `cyber-terminal.css` | Dark | `cyber-terminal` | OLED obsidian `#05070a`, phosphor green `#22c55e`, 100% monospace, sharp `2px` corners |
| `warm-craft.css` | Light | `warm-craft` | Warm parchment `#faf6f0`, terracotta `#9a3412` & boutique serif display |

#### Production systems

| Preset file (`<id>.css`) | Mode | Structural style | Visual character |
| --- | --- | --- | --- |
| `vercel-light.css` | Light | `sharp` | Stark monochrome engineering minimalism & crisp `1px` hairlines |
| `vercel-dark.css` | Dark | `sharp` | True black OLED canvas, stark white ink & hairline borders |
| `supabase-light.css` | Light | `compact` | Clean developer light surfaces with crisp emerald accents |
| `supabase-dark.css` | Dark | `compact` | Charcoal database studio paired with vibrant emerald green |
| `stripe-fintech.css` | Light | `soft-saas` | Blurple `#635bff`, deep navy ink & luminous fintech elevation |
| `claude-light.css` | Light | `warm-craft` | Warm ivory paper, terracotta ink & calm editorial hierarchy |
| `claude-dark.css` | Dark | `warm-craft` | Warm stone charcoal (zero cold blue) with soft terracotta |
| `notion-light.css` | Light | `e-ink-paper` | Distraction-free digital paper, zero shadows & warm charcoal ink |
| `notion-dark.css` | Dark | `e-ink-paper` | Quiet matte charcoal paper, flat borders & calm azure accents |
| `shopify-polaris.css` | Light | `polaris-tactile` | Commerce admin clarity — cool canvas, tactile bevels & merchant green |
| `duolingo-playful.css` | Light | `gamified-3d` | Gamified 3D keycap buttons, feather green & bouncy tactile feedback |
| `material-expressive.css` | Light | `material-expressive` | Material 3 tonal surfaces, expressive pill controls & dynamic indigo |

#### Developer & industry themes

| Preset file (`<id>.css`) | Category | Mode | Structural style | Visual character |
| --- | --- | --- | --- | --- |
| `catppuccin-latte.css` | Developer | Light | `soft-saas` | Soothing pastel light canvas with mauve primary & sapphire secondary |
| `catppuccin-mocha.css` | Developer | Dark | `compact` | Cozy dark espresso surfaces with mauve & sky pastels |
| `tokyo-night.css` | Developer | Dark | `compact` | Midnight indigo skies lit by electric blue, purple & cyan |
| `nord-light.css` | Developer | Light | `default` | Arctic Snow Storm surfaces with calm frost-blue hierarchy |
| `nord-dark.css` | Developer | Dark | `default` | Polar Night slate blues & crisp arctic frost accents |
| `rose-pine.css` | Developer | Dark | `warm-craft` | Low-fatigue nocturnal plum with warm rose, iris & foam accents |
| `neumorphism-soft.css` | Industry | Light | `neumorphism` | Extruded monochromatic Soft UI with recessed fields & tactile pillows |
| `healthcare-clinical.css` | Industry | Light | `soft-saas` | Calm clinical whites, medical sky blue & healing teal surfaces |
| `luxury-obsidian.css` | Industry | Dark | `swiss-editorial` | Obsidian dark mode, champagne gold borders & serif display |
| `high-contrast-light.css` | Industry | Light | `high-contrast-aaa` | WCAG AAA light theme — `2px` ink borders & `3px` focus ring |
| `high-contrast-dark.css` | Industry | Dark | `high-contrast-aaa` | WCAG AAA dark theme — pure black, bright borders & yellow focus |

### Step 2: Fetch and place the preset flat inside `src/public/Themes/`

> Note: `slice get` installs Visual and Service components only — it does not install CSS themes. Fetch the `.css` file directly over HTTP (or copy it from a local checkout), and if you are in an offline environment without HTTP access, use the complete standalone starter template in Part 2.

Download or copy the chosen `.css` file **directly** into your application's `src/public/Themes/` directory (never inside a nested subfolder). You may keep the slug name or rename it to match your app's naming convention:

```bash title="Fetch an official preset directly into src/public/Themes/"
curl -fsSL https://raw.githubusercontent.com/VKneider/slicejs-components/master/src/public/Themes/presets/linear-enterprise.css \
  -o src/public/Themes/LinearEnterprise.css
```

```text
src/
  public/
    Themes/
      LinearEnterprise.css   # fetched from presets/linear-enterprise.css
      SoftSaaS.css           # fetched from presets/soft-saas.css
```

:::warning
`ThemeManager.applyTheme(name)` strictly validates theme names against `/^[A-Za-z0-9_-]+$/` and fetches `${slice.paths.themes}/${name}.css`. Passing a nested path like `"presets/linear-enterprise"` or including `.css` fails with `Invalid theme name`. Always place theme files flat under `src/public/Themes/` and reference only the basename without `.css`.
:::

### Step 3: Activate it in `src/sliceConfig.json`

Point `themeManager.defaultTheme` to the filename (without `.css`) and verify `paths.themes` is `"/Themes"`:

```json title="src/sliceConfig.json"
{
  "stylesManager": {
    "requestedStyles": ["sliceStyles"]
  },
  "themeManager": {
    "enabled": true,
    "defaultTheme": "LinearEnterprise",
    "saveThemeLocally": true,
    "useBrowserTheme": false
  },
  "paths": {
    "themes": "/Themes",
    "styles": "/Styles"
  }
}
```

- `stylesManager.requestedStyles` loads `src/public/Styles/sliceStyles.css` first; `ThemeManager` injects the active theme stylesheet after it so theme tokens always win.
- If `useBrowserTheme: true` is enabled, `ThemeManager` auto-switches between `'Light'` and `'Dark'` when `prefers-color-scheme` changes (unless the user saved a manual theme in `localStorage` under `sliceTheme`). Keep `useBrowserTheme: false` if your app does not ship `Light.css` and `Dark.css`.

### Step 4: Switch presets at runtime

Use `slice.setTheme(name)` programmatically, or mount [`ThemeSwitcher`](/docs/input/theme-switcher) for a multi-theme control:

```javascript title="Switch between installed presets at runtime"
// Programmatic switch (async: fetches and caches /Themes/SoftSaaS.css once per session)
await slice.setTheme('SoftSaaS');
console.log(slice.theme); // "SoftSaaS"

// UI switcher cycling through any registered theme files in src/public/Themes/
const switcher = await slice.build('ThemeSwitcher', {
  label: 'Theme',
  themes: ['LinearEnterprise', 'SoftSaaS', 'Glassmorphism'],
  display: {
    LinearEnterprise: { label: 'Linear Dark', icon: 'moon' },
    SoftSaaS: { label: 'Soft Light', icon: 'sun' },
    Glassmorphism: { label: 'Liquid Glass', icon: 'palette' },
  },
});
```

When a theme is applied, `ThemeManager` automatically:
1. Sets `data-slice-theme="<ThemeName>"` on `<html>` (useful for rare non-variable selectors like `[data-slice-theme="LinearEnterprise"] .brand-logo { filter: invert(1); }`).
2. Syncs `<meta name="theme-color">` and `<meta name="color-scheme">` from `--primary-background-color`.
3. Emits `theme:change` on `slice.events` (`{ theme, previous }`).

> Use [`ThemeSelector`](/docs/input/theme-selector) only when your app uses the exact `'LIGHT'` / `'DARK'` pair. For custom or preset theme names, always use [`ThemeSwitcher`](/docs/input/theme-switcher) or call `slice.setTheme()`.

### Live preview: switching presets vs. a custom brand override

:::script label="Preset and custom brand token sandbox" expected="three buttons (Linear Dark, Soft SaaS, Custom Coral Brand) that reskin the same Button, Input, Select, Badge, and Card in place via CSS custom properties with zero component CSS edits"
const THEMES = {
  linear: {
    label: 'Linear Dark',
    density: 'compact',
    vars: {
      '--font-primary-color': '#f8fafc',
      '--font-secondary-color': '#94a3b8',
      '--primary-color': '#6366f1',
      '--primary-color-rgb': '99, 102, 241',
      '--primary-background-color': '#0b1120',
      '--primary-color-contrast': '#ffffff',
      '--primary-color-readable': '#a5b4fc',
      '--secondary-background-color': '#162032',
      '--slice-surface': '#0b1120',
      '--slice-surface-raised': '#111827',
      '--slice-surface-subtle': '#162032',
      '--slice-border-width': '1px',
      '--slice-border-color': 'rgb(148 163 184 / 0.22)',
      '--slice-radius-sm': '4px',
      '--slice-radius-md': '6px',
      '--slice-radius-lg': '8px',
      '--slice-shadow-sm': '0 2px 6px rgb(0 0 0 / 0.45)',
      '--slice-action-radius': '6px',
      '--slice-action-border-color': 'rgb(255 255 255 / 0.12)',
      '--slice-action-shadow': 'none',
      '--slice-action-ripple-display': 'none',
    },
  },
  soft: {
    label: 'Soft SaaS',
    density: 'comfortable',
    vars: {
      '--font-primary-color': '#0f172a',
      '--font-secondary-color': '#475569',
      '--primary-color': '#2563eb',
      '--primary-color-rgb': '37, 99, 235',
      '--primary-background-color': '#f4f7fb',
      '--primary-color-contrast': '#ffffff',
      '--primary-color-readable': '#1d4ed8',
      '--secondary-background-color': '#e9f1fb',
      '--slice-surface': '#f4f7fb',
      '--slice-surface-raised': '#ffffff',
      '--slice-surface-subtle': '#edf2f8',
      '--slice-border-width': '1px',
      '--slice-border-color': 'rgb(15 23 42 / 0.10)',
      '--slice-radius-sm': '10px',
      '--slice-radius-md': '14px',
      '--slice-radius-lg': '18px',
      '--slice-shadow-sm': '0 6px 20px rgb(15 23 42 / 0.08)',
      '--slice-action-radius': '9999px',
      '--slice-action-border-color': 'transparent',
      '--slice-action-shadow': '0 3px 10px -2px rgb(37 99 235 / 0.35)',
      '--slice-action-ripple-display': 'block',
    },
  },
  custom: {
    label: 'Custom Coral Brand',
    density: null,
    vars: {
      '--font-primary-color': '#1f1613',
      '--font-secondary-color': '#6b534a',
      '--primary-color': '#e14d2a',
      '--primary-color-rgb': '225, 77, 42',
      '--primary-background-color': '#fffaf5',
      '--primary-color-contrast': '#ffffff',
      '--primary-color-readable': '#b93815',
      '--secondary-background-color': '#fceee3',
      '--slice-surface': '#fffaf5',
      '--slice-surface-raised': '#ffffff',
      '--slice-surface-subtle': '#fceee3',
      '--slice-border-width': '2px',
      '--slice-border-color': '#1f1613',
      '--slice-radius-sm': '6px',
      '--slice-radius-md': '10px',
      '--slice-radius-lg': '14px',
      '--slice-shadow-sm': '3px 3px 0 #1f1613',
      '--slice-action-radius': '10px',
      '--slice-action-border-color': '#1f1613',
      '--slice-action-shadow': '3px 3px 0 #1f1613',
      '--slice-action-ripple-display': 'none',
    },
  },
};

const ALL_KEYS = [...new Set(Object.values(THEMES).flatMap((t) => Object.keys(t.vars)))];
const root = document.createElement('div');
root.style.cssText = 'display:flex;flex-direction:column;gap:12px;';

const bar = document.createElement('div');
bar.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;';

const stage = document.createElement('div');
stage.style.cssText = 'display:flex;flex-direction:column;gap:12px;padding:16px;border-radius:var(--slice-radius-lg,12px);background:var(--slice-surface,var(--primary-background-color));color:var(--font-primary-color);border:var(--slice-border-width,1px) solid var(--slice-border-color,rgba(0,0,0,0.12));';

const buttons = new Map();
const apply = (id) => {
  const theme = THEMES[id];
  for (const k of ALL_KEYS) stage.style.removeProperty(k);
  for (const [k, v] of Object.entries(theme.vars)) stage.style.setProperty(k, v);
  if (theme.density) stage.setAttribute('data-slice-density', theme.density);
  else stage.removeAttribute('data-slice-density');
  for (const [k, b] of buttons) b.variant = k === id ? 'filled' : 'outlined';
};

for (const [id, theme] of Object.entries(THEMES)) {
  const btn = await slice.build('Button', {
    value: theme.label,
    size: 'sm',
    variant: id === 'linear' ? 'filled' : 'outlined',
    onClick: () => apply(id),
  });
  buttons.set(id, btn);
  bar.appendChild(btn);
}

const controls = document.createElement('div');
controls.style.cssText = 'display:flex;flex-wrap:wrap;align-items:center;gap:10px;';
const cta = await slice.build('Button', { value: 'Deploy theme' });
const field = await slice.build('Input', { value: 'MyBrand.css' });
const select = await slice.build('Select', {
  options: [{ label: 'Light mode', value: 'light' }, { label: 'Dark mode', value: 'dark' }],
  selected: 'dark',
});
const badge = await slice.build('Badge', { value: 'Token-driven', tone: 'primary', variant: 'subtle' });
controls.append(cta, field, select, badge);

const card = await slice.build('Card', {
  title: 'Pure CSS preset contract',
  text: 'Swap colors, borders, radii, shadows, and density from one theme file without touching component stylesheets.',
  variant: 'elevated',
});

stage.append(controls, card);
root.append(bar, stage);
apply('linear');
return root;
:::

### Special cases: Glassmorphism backdrops, Google Fonts & subtree density

- **Glassmorphism blur (`glassmorphism.css`, `glassmorphism-dark.css`):** Translucent surfaces (`--slice-surface-blur`, `--slice-overlay-blur`) only look frosted when there is color or imagery behind them. Both presets ship a subtle `body` radial-gradient backdrop. If your app overrides `body { background: ... }`, keep a textured or gradient background behind glass panels.
- **External fonts:** Several signature presets include `@import url("https://fonts.googleapis.com/...")` at the top of the file. If your app enforces a strict CSP (`style-src 'self'`, `font-src 'self'`), remove the `@import` line and either self-host the font files in `src/public/` or keep the system font stack fallback.
- **Per-section density:** You can keep a comfortable global theme while tightening a dense toolbar or data table with `data-slice-density`:

```html title="Override density on a single subtree"
<section data-slice-density="compact">
  <!-- Controls inside resolve to 28px / 35px / 42px on desktop and still scale up on touch -->
</section>
```

---

## Part 2 — Creating Your Own CSS Theme Preset

When creating a custom theme for a brand or product, **always declare tokens on `:root`** (never on `body`), and save the file at `src/public/Themes/<YourTheme>.css`.

### Minimal override vs. complete standalone preset

- **App-only minimal theme:** If your app loads `src/public/Styles/sliceStyles.css`, defining the 15 required color tokens plus the specific `--slice-*` overrides you want to change is enough — `sliceStyles.css` supplies the base structural and media-query defaults.
- **Complete standalone preset (recommended for agents & reusable themes):** Define the **full canonical token contract** in one `.css` file so the theme works identically across any Slice.js app, passes `tokenContract.test.js`, and matches the exact output of `/theme-creator`.

### The 5 required sections of a compliant preset

#### 1. The 15 required colors + recommended companions

Every theme **must** define these 15 core variables:

| Group | Required variables |
| --- | --- |
| **Text** | `--font-primary-color`, `--font-secondary-color` |
| **Primary** | `--primary-color`, `--primary-background-color`, `--primary-color-contrast`, `--primary-color-shade` |
| **Secondary & surfaces** | `--secondary-color`, `--secondary-background-color`, `--secondary-color-contrast`, `--tertiary-background-color` |
| **Semantic & neutral** | `--success-color`, `--warning-color`, `--danger-color`, `--medium-color`, `--disabled-color` |

Pair them with the **13 recommended companions** so tinted badges, alerts, callouts, and `rgba()` borders maintain ≥ 4.5:1 readability:

- Raw RGB triplets (comma-separated numbers only, **not** `rgb(...)`): `--primary-color-rgb: 99, 102, 241;`, `--secondary-color-rgb: 34, 197, 94;`
- Info & status contrasts: `--info-color`, `--info-contrast`, `--success-contrast`, `--warning-contrast`, `--danger-contrast`, `--medium-contrast`
- Readable tones on tinted backgrounds: `--primary-color-readable`, `--success-color-readable`, `--warning-color-readable`, `--danger-color-readable`, `--info-color-readable` (use `color-mix(in srgb, var(--<tone>-color) 88%, #fff)` on dark themes or `... 72%, #000` on light themes).

#### 2. Tier 1 — System structural tokens (`--slice-*`)

| Group | Tokens | Guidance |
| --- | --- | --- |
| **Surfaces** | `--slice-surface`, `--slice-surface-raised`, `--slice-surface-subtle`, `--slice-scrim`, `--slice-surface-blur` | Set `--slice-surface-blur: none;` unless building a frosted-glass theme. |
| **Borders** | `--slice-border-width`, `--slice-border-raised`, `--slice-border-color`, `--slice-border-color-strong`, `--slice-border-color-subtle` | Raise `--slice-border-width: 2px;` for neo-brutalist or AAA high-contrast skins. |
| **Radii** | `--slice-radius-xs`, `sm`, `md`, `lg`, `xl`, `full` | Keep a monotonic scale (e.g. `0/2/4/6/8px` sharp, `4/6/8/12/16px` standard, `10/14/18/24/28px` soft/clay). |
| **Elevation** | `--slice-shadow-xs`, `sm`, `md`, `lg` (+ `--card-shadow: var(--slice-shadow-sm)`) | Use `none` for editorial/paper themes, hard `Xpx Ypx 0` offsets for brutalism, or soft diffused shadows for SaaS. |
| **Control rhythm** | `--slice-density`, `--slice-control-height-sm\|md\|lg`, `--slice-control-px-sm\|md\|lg`, `--slice-control-gap-sm\|md\|lg`, `--slice-control-font-sm\|md\|lg`, `--slice-field-font-min`, `--slice-touch-target` | Always compute heights as `calc(2rem * var(--slice-density))`, `calc(2.5rem * var(--slice-density))`, `calc(3rem * var(--slice-density))` so sibling controls stay pixel-aligned. |
| **Container rhythm** | `--slice-gutter`, `--slice-surface-pad-sm\|md\|lg` | Controls page/card spacing and narrows automatically under `@media (max-width: 640px)`. |
| **Typography** | `--slice-font-sans`, `--slice-font-display`, `--slice-font-mono`, `--slice-text-xs\|sm\|md\|lg\|heading`, `--slice-font-weight-medium\|semibold\|bold` | Cap font weights at `700` (avoid synthetic bold `800`/`900`). |
| **Focus & states** | `--slice-focus-ring-color`, `--slice-focus-ring-width`, `--slice-focus-ring-offset`, `--slice-focus-shadow`, `--slice-disabled-opacity` | Keep focus visibly distinguishable on both light and dark surfaces. |
| **Motion** | `--slice-duration-fast`, `base`, `slow`, `--slice-ease-standard` | Must collapse to `0.01ms` under `@media (prefers-reduced-motion: reduce)`. |
| **Z-index** | `--slice-z-sticky` (`100`), `fixed` (`200`), `dropdown` (`1000`), `modal` (`2000`), `tooltip` (`3000`), `toast` (`4000`) | Keep the canonical stacking order so tooltips and toasts never hide behind modals. |

#### 3. Tier 2 — Family tokens (Fields, Actions, Overlays)

Tier 2 separates **non-passthrough defaults** (declared on `:root` in every theme) from **pass-through overrides** (only declare these when a family should intentionally diverge from Tier 1):

| Family | Always declare on `:root` (non-passthrough) | Optional override hooks (pass-through) |
| --- | --- | --- |
| **Fields** (`Input`, `Select`, `Textarea`, `DatePicker`, `ColorPicker`) | `--slice-field-shadow` (`none`) | `--slice-field-bg`, `--slice-field-border-width`, `--slice-field-border-color`, `--slice-field-border-hover`, `--slice-field-border-focus`, `--slice-field-radius`, `--slice-field-focus-shadow` |
| **Actions** (`Button`, `DropDown` trigger, `Pagination`) | `--slice-action-border-color`, `--slice-action-shadow`, `--slice-action-shadow-hover`, `--slice-action-shadow-active`, `--slice-action-hover-transform`, `--slice-action-active-transform`, `--slice-action-ripple-display` (`block` or `none`) | `--slice-action-border-width`, `--slice-action-radius` (e.g. `9999px` for pill buttons) |
| **Overlays** (`Card`, `Modal`, menus, `TourOverlay`, `ToolTip`) | *(none)* | `--slice-overlay-bg`, `--slice-overlay-border-width`, `--slice-overlay-border-color`, `--slice-overlay-radius`, `--slice-overlay-shadow`, `--slice-overlay-blur` |

#### 4 & 5. Subtree density + 3 mandatory responsive & accessibility media blocks

Every standalone preset must end with `[data-slice-density]` rules plus the three canonical media blocks:
- `@media (pointer: coarse)` — expands controls to `40 / 44 / 52px`, sets `--slice-touch-target: 2.75rem`, and locks `--slice-field-font-min: 1rem` (`16px`) to prevent iOS Safari input auto-zoom.
- `@media (max-width: 640px)` — tightens `--slice-gutter`, `--slice-surface-pad-md`, and `--slice-surface-pad-lg`.
- `@media (prefers-reduced-motion: reduce)` — sets `--slice-duration-fast|base|slow: 0.01ms`.

### Copy-paste starter template for a custom preset

:::details title="Complete standalone custom preset template (src/public/Themes/MyBrand.css)"
```css title="src/public/Themes/MyBrand.css"
/* MyBrand — Custom Slice.js Theme Preset (light mode) */

:root {
  /* 1. Required 15 colors */
  --font-primary-color: #111827;
  --font-secondary-color: #4b5563;

  --primary-color: #2563eb;
  --primary-background-color: #f8fafc;
  --primary-color-contrast: #ffffff;
  --primary-color-shade: #1d4ed8;

  --secondary-color: #0d9488;
  --secondary-background-color: #f1f5f9;
  --secondary-color-contrast: #ffffff;
  --tertiary-background-color: #e2e8f0;

  --success-color: #059669;
  --warning-color: #d97706;
  --danger-color: #dc2626;
  --medium-color: #64748b;
  --disabled-color: #cbd5e1;

  /* Recommended color companions */
  --primary-color-rgb: 37, 99, 235;
  --secondary-color-rgb: 13, 148, 136;
  --info-color: #0284c7;
  --info-contrast: #ffffff;
  --success-contrast: #ffffff;
  --warning-contrast: #ffffff;
  --danger-contrast: #ffffff;
  --medium-contrast: #ffffff;

  --primary-color-readable: color-mix(in srgb, var(--primary-color) 88%, #000);
  --success-color-readable: color-mix(in srgb, var(--success-color) 72%, #000);
  --warning-color-readable: color-mix(in srgb, var(--warning-color) 66%, #000);
  --danger-color-readable: color-mix(in srgb, var(--danger-color) 84%, #000);
  --info-color-readable: color-mix(in srgb, var(--info-color) 72%, #000);

  /* 2. Tier 1 — Surfaces, borders, radii, elevation */
  --slice-surface: var(--primary-background-color);
  --slice-surface-raised: #ffffff;
  --slice-surface-subtle: var(--secondary-background-color);
  --slice-scrim: rgb(15 23 42 / 0.5);
  --slice-surface-blur: none;

  --slice-border-width: 1px;
  --slice-border-raised: rgba(var(--primary-color-rgb), 0.16);
  --slice-border-color: #e2e8f0;
  --slice-border-color-strong: #94a3b8;
  --slice-border-color-subtle: color-mix(in srgb, var(--font-primary-color) 10%, transparent);

  --slice-radius-xs: 4px;
  --slice-radius-sm: 6px;
  --slice-radius-md: 8px;
  --slice-radius-lg: 12px;
  --slice-radius-xl: 16px;
  --slice-radius-full: 9999px;

  --slice-shadow-xs: 0 1px 2px rgb(15 23 42 / 0.06);
  --slice-shadow-sm: 0 1px 3px rgb(15 23 42 / 0.08), 0 2px 8px rgb(15 23 42 / 0.06);
  --slice-shadow-md: 0 4px 12px rgb(15 23 42 / 0.10), 0 12px 28px -8px rgb(15 23 42 / 0.14);
  --slice-shadow-lg: 0 8px 24px rgb(15 23 42 / 0.14), 0 24px 60px -16px rgb(15 23 42 / 0.20);
  --card-shadow: var(--slice-shadow-sm);

  /* Tier 1 — Responsive control & container rhythm */
  --slice-density: 1;
  --slice-control-height-sm: calc(2rem * var(--slice-density));
  --slice-control-height-md: calc(2.5rem * var(--slice-density));
  --slice-control-height-lg: calc(3rem * var(--slice-density));
  --slice-control-px-sm: 0.625rem;
  --slice-control-px-md: 0.75rem;
  --slice-control-px-lg: 1rem;
  --slice-control-gap-sm: 0.375rem;
  --slice-control-gap-md: 0.5rem;
  --slice-control-gap-lg: 0.625rem;
  --slice-control-font-sm: 0.8125rem;
  --slice-control-font-md: 0.875rem;
  --slice-control-font-lg: 1rem;
  --slice-field-font-min: 0px;
  --slice-touch-target: 2rem;

  --slice-gutter: clamp(0.75rem, 2vw, 1.5rem);
  --slice-surface-pad-sm: 0.75rem;
  --slice-surface-pad-md: 1rem;
  --slice-surface-pad-lg: 1.5rem;

  /* Tier 1 — Typography, focus, motion, z-index */
  --slice-font-sans: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --slice-font-display: var(--slice-font-sans);
  --slice-font-mono: ui-monospace, "Cascadia Code", Consolas, monospace;
  --slice-text-xs: 0.75rem;
  --slice-text-sm: 0.8125rem;
  --slice-text-md: 0.875rem;
  --slice-text-lg: 1rem;
  --slice-text-heading: clamp(1.05rem, 0.98rem + 0.35vw, 1.25rem);
  --slice-font-weight-medium: 500;
  --slice-font-weight-semibold: 600;
  --slice-font-weight-bold: 700;

  --slice-focus-ring-color: var(--primary-color);
  --slice-focus-ring-width: 2px;
  --slice-focus-ring-offset: 2px;
  --slice-focus-shadow: 0 0 0 3px color-mix(in srgb, var(--slice-focus-ring-color) 22%, transparent);
  --slice-disabled-opacity: 0.55;

  --slice-duration-fast: 120ms;
  --slice-duration-base: 200ms;
  --slice-duration-slow: 300ms;
  --slice-ease-standard: cubic-bezier(0.2, 0.8, 0.2, 1);

  --slice-z-sticky: 100;
  --slice-z-fixed: 200;
  --slice-z-dropdown: 1000;
  --slice-z-modal: 2000;
  --slice-z-tooltip: 3000;
  --slice-z-toast: 4000;

  /* 3. Tier 2 — Family defaults (plus optional overrides like --slice-action-radius) */
  --slice-field-shadow: none;
  --slice-action-border-color: transparent;
  --slice-action-shadow: none;
  --slice-action-shadow-hover: none;
  --slice-action-shadow-active: none;
  --slice-action-hover-transform: none;
  --slice-action-active-transform: translateY(1px);
  --slice-action-ripple-display: block;
}

/* 4. Subtree density */
[data-slice-density] {
  --slice-control-height-sm: calc(2rem * var(--slice-density));
  --slice-control-height-md: calc(2.5rem * var(--slice-density));
  --slice-control-height-lg: calc(3rem * var(--slice-density));
}
[data-slice-density="compact"] { --slice-density: 0.875; }
[data-slice-density="comfortable"] { --slice-density: 1.1; }

/* 5. Responsive touch ergonomics, mobile gutters & reduced motion */
@media (pointer: coarse) {
  :root,
  [data-slice-density] {
    --slice-control-height-sm: calc(2.5rem * var(--slice-density));
    --slice-control-height-md: calc(2.75rem * var(--slice-density));
    --slice-control-height-lg: calc(3.25rem * var(--slice-density));
    --slice-control-px-sm: 0.75rem;
    --slice-control-px-md: 0.875rem;
    --slice-control-px-lg: 1.125rem;
    --slice-field-font-min: 1rem;
    --slice-touch-target: 2.75rem;
  }
}

@media (max-width: 640px) {
  :root {
    --slice-gutter: 0.75rem;
    --slice-surface-pad-md: 0.875rem;
    --slice-surface-pad-lg: 1.125rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  :root {
    --slice-duration-fast: 0.01ms;
    --slice-duration-base: 0.01ms;
    --slice-duration-slow: 0.01ms;
  }
}
```
:::

### Fine-tuning a single component (Tier 3 hooks) & custom app components

Avoid editing installed files under `src/Components/Visual/` — doing so creates local forks that complicate `slice sync`. Instead, target Tier 3 component hooks on the custom-element host inside your theme or app stylesheet:

```css title="Customize one component cleanly without forking it"
/* Override only Cards inside your MyBrand theme */
slice-card {
  --slice-card-radius: var(--slice-radius-xl, 16px);
  --slice-card-border-color: var(--slice-border-color-strong);
}
```

When authoring your own app components, consume Tier 1/2 tokens with literal fallbacks so they adapt automatically whenever the active preset changes:

```css title="Make custom app components theme-aware"
my-metric-tile {
  display: block;
  background: var(--slice-surface-raised, var(--primary-background-color));
  color: var(--font-primary-color);
  border: var(--slice-border-width, 1px) solid var(--slice-border-color, #e2e8f0);
  border-radius: var(--slice-radius-lg, 12px);
  box-shadow: var(--slice-shadow-sm, none);
  padding: var(--slice-surface-pad-md, 1rem);
  font-family: var(--slice-font-sans, system-ui, sans-serif);
}
```

### Visual export & contributing a preset to `slicejs-components`

:::tip
Need a fast starting point? Open `/theme-creator`, pick any **Design System** or **Style Preset**, tweak colors, density, radii, borders, shadows, or glass blur live, and export a complete contract-compliant CSS file in one click.
:::

If you are contributing a new official preset directly inside the `slicejs-components` repository:

1. Register a structural style (if needed) in `STYLE_PRESETS` and the full palette entry in `DESIGN_SYSTEM_PRESETS` inside `src/Components/AppComponents/ThemeCreator/presets.js`.
2. Generate the standalone CSS file into `src/public/Themes/presets/<id>.css`:
   ```bash
   node scripts/generate-preset-themes.mjs
   ```
   (The script preserves handcrafted preset files unless `--all` is passed.)
3. Run the automated token-contract test suite to verify every required token, the three media blocks, and typo guards (`--foo--bar`):
   ```bash
   pnpm test
   ```

---

## Agent Checklist & Common Pitfalls

:::compare left="Do" right="Don't"
- Copy preset `.css` files **flat** into `src/public/Themes/<Name>.css` and use `<Name>` (matching `/^[A-Za-z0-9_-]+$/`) in `sliceConfig.json`.
- Declare all theme tokens on `:root`, with raw `R, G, B` triplets for `--primary-color-rgb` and `--secondary-color-rgb`.
- Use `ThemeSwitcher` with an explicit `themes` array when using preset or custom theme names.
- Customize aesthetics via Tier 1/2 tokens on `:root` or Tier 3 hooks on `slice-<name>`, keeping installed `Visual/` files unmodified.
- Include the `[data-slice-density]` rules and all three media blocks (`pointer: coarse`, `max-width: 640px`, `prefers-reduced-motion: reduce`) in standalone presets.
---
- Do not pass `"presets/linear-enterprise"` or `"MyBrand.css"` to `defaultTheme` or `slice.setTheme()` — slashes and dots are rejected by `ThemeManager`.
- Do not put theme variables on `body`, wrap `--primary-color-rgb` in `rgb(...)`, or invent undocumented `--slice-*` names.
- Do not use `ThemeSelector` for custom preset lists — it is hardcoded to `'LIGHT'` and `'DARK'`.
- Do not hardcode hex colors, shadows, or `z-index` values in component CSS, and do not edit files under `src/Components/Visual/` just to change borders or radii.
- Do not skip `@media (pointer: coarse)` or `--slice-field-font-min: 1rem` — inputs will trigger iOS Safari auto-zoom and fail touch target guidelines.
:::

### Quick verification loop for agents

After installing or creating a preset in a Slice.js app:

1. Confirm `src/public/Themes/<ThemeName>.css` exists and matches `themeManager.defaultTheme` in `src/sliceConfig.json`.
2. Run `slice doctor` and `slice build` to confirm there are no config or CSS bundling errors.
3. Verify at runtime that `document.documentElement.getAttribute('data-slice-theme')` equals your theme name and that `--primary-color`, `--slice-surface-raised`, and `--slice-control-height-md` resolve to your expected values.

:::related
- [Design Tokens and Skinning](/docs/guides/design-tokens) - Deep dive into the three-tier architecture and control rhythm.
- [ThemeSwitcher](/docs/input/theme-switcher) - Multi-theme cycling control with custom labels and icons.
- [ThemeSelector](/docs/input/theme-selector) - Binary LIGHT/DARK icon toggle.
- [CSS Conventions](/docs/internal/css-conventions) - Host scoping, explicit display, and keyframe naming rules.
:::
