---
title: Design Tokens and Skinning
route: /docs/guides/design-tokens
navLabel: Design tokens
section: Guides
group: Applications
order: 3
description: How Slice.js Components share geometry, borders, radii, elevation, density, focus rings, motion, and responsive touch ergonomics across all 75 visual components through a three-tier CSS token system — enabling full brand skins with zero component forks.
component: DesignTokensDocumentation
generate: true
tags: [guide, tokens, themes, design-system, responsive, skinning, density, customization]
---

# Design Tokens and Skinning

## Overview
Slice.js Components ship a **three-tier CSS custom property architecture** so sibling controls (`Button`, `Input`, `Select`, `DatePicker`, `DropDown`, `ColorPicker`, `Tabs`) share exact pixel heights, radii, borders, shadows, focus rings, motion, and touch ergonomics — while letting any application completely reskin the library from one theme CSS file without editing installed component stylesheets.

## Three-tier architecture

1. **Tier 1 — System tokens (`:root` in themes):** the 15 required color tokens (`--primary-color`, `--primary-background-color`, `--font-primary-color`, …) plus semantic `--slice-*` structural tokens: surfaces, borders, 5-step radii, 4-step elevation shadows, responsive control heights, typography, focus rings, motion durations, and `z-index` layers.
2. **Tier 2 — Family tokens (`:root` or subtree):** semantic role hooks for **fields** (`--slice-field-*`), **actions** (`--slice-action-*`), and **surfaces/overlays** (`--slice-overlay-*`). Pass-through hooks remain unset on `:root` in canonical themes so Tier 1 overrides cascade cleanly into subtrees (such as `ThemeCreator` previews), while custom themes can set any Tier 2 hook to give buttons, fields, and modals distinct treatments.
3. **Tier 3 — Component hooks (`slice-<name>` host):** component-scoped `--slice-<component>-*` variables chaining Tier 2 → Tier 1 → legacy aliases → **literal fallback**. Because every reference ends in a literal value, standalone `slice get` installs never depend on a global token stylesheet.

## Built-in control rhythm & responsiveness

All single-line controls share one `rem`-based 8px scale (`height` + `box-sizing: border-box`) that adapts automatically to input precision and user preferences:

| Size | Desktop (`pointer: fine`) | Touch (`@media (pointer: coarse)`) | Compact (`data-slice-density="compact"`) |
| --- | --- | --- | --- |
| `sm` | `2rem` (`32px`) | `2.5rem` (`40px`) | `28px` |
| `md` (default) | `2.5rem` (`40px`) | `2.75rem` (`44px` — Apple HIG / WCAG AAA) | `35px` |
| `lg` | `3rem` (`48px`) | `3.25rem` (`52px` — Material 3) | `42px` |

- **iOS Safari auto-zoom prevention:** under `@media (pointer: coarse)`, `--slice-field-font-min` switches to `1rem` (`16px`) so `Input`, `Select`, `DatePicker`, and `Textarea` never drop below 16px on touch devices.
- **Touch targets:** small inner buttons (`clear`, `close`, password toggle, chip remove, rating stars) expand hit areas to `--slice-touch-target` (`44px`) on coarse pointers.
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` collapses `--slice-duration-fast|base|slow` to `0.01ms` at `:root`.

:::script label="Live reskin gallery: one component tree, seven project aesthetics" expected="seven preset buttons (Modern default, Sticker Book, Swiss Editorial, Linear Enterprise, Soft SaaS, Cyber Terminal, Warm Craft) above a scoped stage containing aligned Button, Input, Select, DropDown, Switch, and Checkbox controls plus Card, Alert, Badge, Tabs, and Pagination; clicking any preset swaps colors, radii, borders, elevation, typography, and density live with zero component CSS edits"
const PRESETS = {
  default: { label: 'Modern default', density: null, vars: {} },
  'sticker-book': {
    label: 'Sticker Book (Conclave)',
    density: null,
    vars: {
      '--font-primary-color': '#1a1a2e',
      '--font-secondary-color': '#5b6078',
      '--primary-color': '#ff6b4a',
      '--primary-color-rgb': '255, 107, 74',
      '--primary-background-color': '#fff8ef',
      '--primary-color-contrast': '#1a1a2e',
      '--primary-color-shade': '#ffe0d6',
      '--secondary-color': '#17b8ab',
      '--secondary-background-color': '#e0f7f4',
      '--slice-surface': '#fff8ef',
      '--slice-surface-raised': '#ffffff',
      '--slice-surface-subtle': '#fff3e9',
      '--slice-border-width': '2px',
      '--slice-border-color': '#1a1a2e',
      '--slice-border-color-strong': '#1a1a2e',
      '--slice-radius-xs': '4px',
      '--slice-radius-sm': '8px',
      '--slice-radius-md': '10px',
      '--slice-radius-lg': '14px',
      '--slice-radius-xl': '18px',
      '--slice-shadow-xs': '2px 2px 0 #1a1a2e',
      '--slice-shadow-sm': '3px 3px 0 #1a1a2e',
      '--slice-shadow-md': '4px 4px 0 #1a1a2e',
      '--slice-focus-shadow': 'none',
      '--slice-action-border-color': '#1a1a2e',
      '--slice-action-shadow': '3px 3px 0 #1a1a2e',
      '--slice-action-shadow-hover': '4px 4px 0 #1a1a2e',
      '--slice-action-shadow-active': '1px 1px 0 #1a1a2e',
      '--slice-action-hover-transform': 'translate(-1px, -1px)',
      '--slice-action-active-transform': 'translate(2px, 2px)',
      '--slice-action-ripple-display': 'none',
      '--slice-overlay-border-color': '#1a1a2e',
    },
  },
  'swiss-editorial': {
    label: 'Swiss Editorial',
    density: null,
    vars: {
      '--font-primary-color': '#09090b',
      '--font-secondary-color': '#52525b',
      '--primary-color': '#18181b',
      '--primary-color-rgb': '24, 24, 27',
      '--primary-background-color': '#fafafa',
      '--primary-color-contrast': '#ffffff',
      '--secondary-color': '#e11d48',
      '--secondary-background-color': '#f4f4f5',
      '--slice-surface': '#fafafa',
      '--slice-surface-raised': '#ffffff',
      '--slice-surface-subtle': '#f4f4f5',
      '--slice-border-width': '1px',
      '--slice-border-color': '#d4d4d8',
      '--slice-border-color-strong': '#18181b',
      '--slice-radius-xs': '0px',
      '--slice-radius-sm': '2px',
      '--slice-radius-md': '2px',
      '--slice-radius-lg': '4px',
      '--slice-radius-xl': '4px',
      '--slice-radius-full': '2px',
      '--slice-shadow-xs': 'none',
      '--slice-shadow-sm': 'none',
      '--slice-shadow-md': '0 4px 16px rgb(9 9 11 / 0.10)',
      '--slice-font-display': 'Georgia, "Times New Roman", serif',
      '--slice-action-border-color': '#18181b',
      '--slice-action-ripple-display': 'none',
    },
  },
  'linear-enterprise': {
    label: 'Linear Enterprise',
    density: 'compact',
    vars: {
      '--font-primary-color': '#f8fafc',
      '--font-secondary-color': '#94a3b8',
      '--primary-color': '#6366f1',
      '--primary-color-rgb': '99, 102, 241',
      '--primary-background-color': '#0b1120',
      '--primary-color-contrast': '#ffffff',
      '--primary-color-readable': '#a5b4fc',
      '--success-color-readable': '#4ade80',
      '--secondary-background-color': '#162032',
      '--slice-surface': '#0b1120',
      '--slice-surface-raised': '#111827',
      '--slice-surface-subtle': '#162032',
      '--slice-border-color': 'rgb(148 163 184 / 0.20)',
      '--slice-border-color-strong': 'rgb(148 163 184 / 0.38)',
      '--slice-radius-xs': '3px',
      '--slice-radius-sm': '4px',
      '--slice-radius-md': '6px',
      '--slice-radius-lg': '8px',
      '--slice-shadow-md': '0 8px 24px rgb(0 0 0 / 0.55)',
      '--slice-action-border-color': 'rgb(255 255 255 / 0.12)',
      '--slice-action-ripple-display': 'none',
    },
  },
  'soft-saas': {
    label: 'Soft SaaS',
    density: 'comfortable',
    vars: {
      '--font-primary-color': '#0f172a',
      '--font-secondary-color': '#475569',
      '--primary-color': '#2563eb',
      '--primary-color-rgb': '37, 99, 235',
      '--primary-background-color': '#f4f7fb',
      '--primary-color-contrast': '#ffffff',
      '--secondary-background-color': '#e9f1fb',
      '--slice-surface': '#f4f7fb',
      '--slice-surface-raised': '#ffffff',
      '--slice-surface-subtle': '#edf2f8',
      '--slice-border-color': 'rgb(15 23 42 / 0.10)',
      '--slice-radius-xs': '8px',
      '--slice-radius-sm': '10px',
      '--slice-radius-md': '14px',
      '--slice-radius-lg': '18px',
      '--slice-radius-xl': '24px',
      '--slice-shadow-md': '0 8px 24px rgb(15 23 42 / 0.09), 0 16px 36px -12px rgb(37 99 235 / 0.16)',
      '--slice-action-radius': '9999px',
      '--slice-action-shadow': '0 3px 10px -2px rgb(37 99 235 / 0.35)',
    },
  },
  'cyber-terminal': {
    label: 'Cyber Terminal',
    density: 'compact',
    vars: {
      '--font-primary-color': '#e6edf3',
      '--font-secondary-color': '#8b949e',
      '--primary-color': '#22c55e',
      '--primary-color-rgb': '34, 197, 94',
      '--primary-background-color': '#05070a',
      '--primary-color-contrast': '#03150a',
      '--primary-color-readable': '#4ade80',
      '--success-color-readable': '#4ade80',
      '--secondary-background-color': '#0d131b',
      '--slice-surface': '#05070a',
      '--slice-surface-raised': '#0b1016',
      '--slice-surface-subtle': '#111822',
      '--slice-border-color': '#24303e',
      '--slice-border-color-strong': 'rgb(34 197 94 / 0.55)',
      '--slice-radius-xs': '0px',
      '--slice-radius-sm': '2px',
      '--slice-radius-md': '2px',
      '--slice-radius-lg': '4px',
      '--slice-radius-full': '4px',
      '--slice-font-sans': 'ui-monospace, "Cascadia Code", Consolas, monospace',
      '--slice-font-display': 'ui-monospace, "Cascadia Code", Consolas, monospace',
      '--slice-shadow-md': '0 8px 24px rgb(0 0 0 / 0.7), 0 0 0 1px rgb(34 197 94 / 0.30)',
      '--slice-action-border-color': 'rgb(34 197 94 / 0.75)',
      '--slice-action-ripple-display': 'none',
    },
  },
  'warm-craft': {
    label: 'Warm Craft',
    density: null,
    vars: {
      '--font-primary-color': '#2c1810',
      '--font-secondary-color': '#6b4e3d',
      '--primary-color': '#9a3412',
      '--primary-color-rgb': '154, 52, 18',
      '--primary-background-color': '#faf6f0',
      '--primary-color-contrast': '#fffdf9',
      '--secondary-background-color': '#f3ece2',
      '--slice-surface': '#faf6f0',
      '--slice-surface-raised': '#fffdf9',
      '--slice-surface-subtle': '#f3ece2',
      '--slice-border-color': '#e3d7c8',
      '--slice-radius-md': '10px',
      '--slice-radius-lg': '14px',
      '--slice-font-display': 'Georgia, "Times New Roman", serif',
      '--slice-shadow-md': '0 8px 24px rgb(44 24 16 / 0.11)',
      '--slice-action-ripple-display': 'none',
    },
  },
};

const ALL_VARS = [...new Set(Object.values(PRESETS).flatMap((p) => Object.keys(p.vars)))];

const root = document.createElement('div');
root.style.cssText = 'display:flex;flex-direction:column;gap:14px;';

const bar = document.createElement('div');
bar.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;';

const stage = document.createElement('div');
stage.style.cssText = 'display:flex;flex-direction:column;gap:14px;padding:18px;border-radius:var(--slice-radius-lg,12px);background:var(--slice-surface,var(--primary-background-color));color:var(--font-primary-color);border:1px dashed color-mix(in srgb, var(--font-primary-color) 22%, transparent);';

const row = document.createElement('div');
row.style.cssText = 'display:flex;flex-wrap:wrap;align-items:center;gap:10px;';

const row2 = document.createElement('div');
row2.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;';

const buttons = new Map();
const applyPreset = (key) => {
  const preset = PRESETS[key];
  for (const v of ALL_VARS) stage.style.removeProperty(v);
  for (const [k, val] of Object.entries(preset.vars)) stage.style.setProperty(k, val);
  if (preset.density) stage.setAttribute('data-slice-density', preset.density);
  else stage.removeAttribute('data-slice-density');
  for (const [k, b] of buttons) b.variant = k === key ? 'filled' : 'outlined';
};

for (const [key, preset] of Object.entries(PRESETS)) {
  const b = await slice.build('Button', {
    value: preset.label,
    size: 'sm',
    variant: key === 'default' ? 'filled' : 'outlined',
    onClick: () => applyPreset(key),
  });
  buttons.set(key, b);
  bar.appendChild(b);
}

const cta = await slice.build('Button', { value: 'Save changes' });
const input = await slice.build('Input', { value: 'design@slicejs.com' });
const select = await slice.build('Select', {
  options: [{ label: 'Production', value: 'prod' }, { label: 'Staging', value: 'stage' }],
  selected: 'prod',
});
const dropdown = await slice.build('DropDown', {
  label: 'Actions',
  options: [{ text: 'Duplicate', callback: () => {} }, { text: 'Export', callback: () => {} }],
});
const sw = await slice.build('Switch', { label: 'Auto-sync', checked: true });
const cb = await slice.build('Checkbox', { label: 'Verified', checked: true });

const card = await slice.build('Card', {
  title: 'Token-driven surface',
  text: 'Borders, radii, elevation, density, and display typography respond live to Tier 1 and Tier 2 CSS custom properties.',
  variant: 'elevated',
});
const alert = await slice.build('Alert', {
  tone: 'success',
  title: 'Zero component forks',
  message: 'All 75 visual components share the same contract and adapt automatically.',
});

row.append(cta, input, select, dropdown, sw, cb);
row2.append(card, alert);
stage.append(row, row2);
root.append(bar, stage);
mount(root);
:::

## Ready-to-use reskin presets

A full catalog of standalone drop-in theme stylesheets (spanning signature aesthetics, production design systems, developer palettes, and industry/high-contrast themes) ships under `src/public/Themes/presets/`. Copy any file flat into your app's `src/public/Themes/` folder to reskin every component with zero CSS forks — or customize colors, density, radii, borders, elevation, and optional glass blur live and export a self-contained CSS file from `/theme-creator`.

For the complete preset catalog, installation rules (`ThemeManager` naming, `sliceConfig.json`, runtime switching), and a step-by-step custom preset starter template for agents and developers, see [Using and Creating CSS Theme Presets](/docs/guides/theme-presets).

Below are the signature archetypes included in the catalog:

| Preset file | Aesthetic archetype | Mode & Density | Signature tokens |
| --- | --- | --- | --- |
| `presets/glassmorphism.css` | Glassmorphism — Apple Liquid Glass | Light · `1.04` | Optional `--slice-surface-blur` (`18px`) & `--slice-overlay-blur` (`26px`), translucent frosted surfaces, specular white rims, `Inter` + `Plus Jakarta Sans` |
| `presets/glassmorphism-dark.css` | Glassmorphism Dark — Midnight Liquid Glass | Dark · `1.04` | Deep midnight frosted panels (`rgb(22 32 56 / 0.58)`), crisp white specular hairlines, `--slice-surface-blur` (`18px`) + dark aurora backdrop |
| `presets/sticker-book.css` | Conclave — Playful Neo-Brutalist | Light · `1.0` | `2px` ink borders, `3/4/6px` hard offset shadows, `Fredoka` + `Plus Jakarta Sans`, mechanical press |
| `presets/claymorphism.css` | Claymorphism — Puffy 3D Clay | Light · `1.06` | Dual inner gloss/shade 3D clay shadows, `18–28px` plump radii, pill actions, `Fredoka` + `Nunito` |
| `presets/swiss-editorial.css` | Swiss Modernism 2.0 | Light · `1.0` | `0–2px` architectural corners, flat cards, `Playfair Display` + `Inter`, stark monochrome ink |
| `presets/linear-enterprise.css` | Compact Enterprise SaaS | Dark · `0.875` | Layered slate canvas, `28/35/42px` controls, `Fira Sans` + `Fira Code`, subtle dark elevation |
| `presets/soft-saas.css` | Soft UI Evolution | Light · `1.05` | Full pill actions (`9999px`), `14–24px` radii, airy multi-layer shadows, `Varela Round` + `Nunito Sans` |
| `presets/cyber-terminal.css` | OLED Developer Terminal | Dark · `0.9` | Obsidian `#05070a`, phosphor green `#22c55e`, 100% `JetBrains Mono`, sharp `2px` corners |
| `presets/warm-craft.css` | Artisan Boutique Editorial | Light · `1.02` | Warm parchment `#faf6f0`, terracotta `#9a3412`, `Cormorant Garamond` + `Cabin` |

## Skinning an app in one CSS file

Place your overrides under `:root` inside `src/public/Themes/<YourTheme>.css`. Pair the 15 required color tokens with any Tier 1 or Tier 2 `--slice-*` tokens:

```css
:root {
  /* Tier 1 — geometry, borders, hard offset shadows, focus */
  --slice-border-width: 2px;
  --slice-radius-md: 10px;
  --slice-radius-lg: 14px;
  --slice-radius-xl: 18px;
  --slice-shadow-sm: 3px 3px 0 var(--font-primary-color);
  --slice-shadow-md: 4px 4px 0 var(--font-primary-color);
  --slice-shadow-lg: 6px 6px 0 var(--font-primary-color);
  --slice-focus-shadow: none;

  /* Tier 2 — family roles */
  --slice-action-border-color: var(--font-primary-color);
  --slice-action-shadow: var(--slice-shadow-sm);
  --slice-action-shadow-hover: var(--slice-shadow-md);
  --slice-action-shadow-active: 1px 1px 0 var(--font-primary-color);
  --slice-action-hover-transform: translate(-1px, -1px);
  --slice-action-active-transform: translate(2px, 2px);
  --slice-action-ripple-display: none;
  --slice-overlay-border-color: var(--font-primary-color);
}
```

You can also experiment visually and export ready-to-paste CSS from `/theme-creator` using the **Style preset** selector.
