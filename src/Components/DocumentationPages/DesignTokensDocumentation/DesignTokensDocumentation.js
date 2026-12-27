export default class DesignTokensDocumentation extends HTMLElement {
  constructor(props) {
    super();
    slice.attachTemplate(this);
    slice.controller.setComponentProps(this, props);
     this.debuggerProps = [];
     this._inlineLinks = [];
     this.scriptScenarios = [
    {
      label: "Live reskin gallery: one component tree, seven project aesthetics",
      expected: "seven preset buttons (Modern default, Sticker Book, Swiss Editorial, Linear Enterprise, Soft SaaS, Cyber Terminal, Warm Craft) above a scoped stage containing aligned Button, Input, Select, DropDown, Switch, and Checkbox controls plus Card, Alert, Badge, Tabs, and Pagination; clicking any preset swaps colors, radii, borders, elevation, typography, and density live with zero component CSS edits",
      kind: "script",
      content: "const PRESETS = {\n  default: { label: 'Modern default', density: null, vars: {} },\n  'sticker-book': {\n    label: 'Sticker Book (Conclave)',\n    density: null,\n    vars: {\n      '--font-primary-color': '#1a1a2e',\n      '--font-secondary-color': '#5b6078',\n      '--primary-color': '#ff6b4a',\n      '--primary-color-rgb': '255, 107, 74',\n      '--primary-background-color': '#fff8ef',\n      '--primary-color-contrast': '#1a1a2e',\n      '--primary-color-shade': '#ffe0d6',\n      '--secondary-color': '#17b8ab',\n      '--secondary-background-color': '#e0f7f4',\n      '--slice-surface': '#fff8ef',\n      '--slice-surface-raised': '#ffffff',\n      '--slice-surface-subtle': '#fff3e9',\n      '--slice-border-width': '2px',\n      '--slice-border-color': '#1a1a2e',\n      '--slice-border-color-strong': '#1a1a2e',\n      '--slice-radius-xs': '4px',\n      '--slice-radius-sm': '8px',\n      '--slice-radius-md': '10px',\n      '--slice-radius-lg': '14px',\n      '--slice-radius-xl': '18px',\n      '--slice-shadow-xs': '2px 2px 0 #1a1a2e',\n      '--slice-shadow-sm': '3px 3px 0 #1a1a2e',\n      '--slice-shadow-md': '4px 4px 0 #1a1a2e',\n      '--slice-focus-shadow': 'none',\n      '--slice-action-border-color': '#1a1a2e',\n      '--slice-action-shadow': '3px 3px 0 #1a1a2e',\n      '--slice-action-shadow-hover': '4px 4px 0 #1a1a2e',\n      '--slice-action-shadow-active': '1px 1px 0 #1a1a2e',\n      '--slice-action-hover-transform': 'translate(-1px, -1px)',\n      '--slice-action-active-transform': 'translate(2px, 2px)',\n      '--slice-action-ripple-display': 'none',\n      '--slice-overlay-border-color': '#1a1a2e',\n    },\n  },\n  'swiss-editorial': {\n    label: 'Swiss Editorial',\n    density: null,\n    vars: {\n      '--font-primary-color': '#09090b',\n      '--font-secondary-color': '#52525b',\n      '--primary-color': '#18181b',\n      '--primary-color-rgb': '24, 24, 27',\n      '--primary-background-color': '#fafafa',\n      '--primary-color-contrast': '#ffffff',\n      '--secondary-color': '#e11d48',\n      '--secondary-background-color': '#f4f4f5',\n      '--slice-surface': '#fafafa',\n      '--slice-surface-raised': '#ffffff',\n      '--slice-surface-subtle': '#f4f4f5',\n      '--slice-border-width': '1px',\n      '--slice-border-color': '#d4d4d8',\n      '--slice-border-color-strong': '#18181b',\n      '--slice-radius-xs': '0px',\n      '--slice-radius-sm': '2px',\n      '--slice-radius-md': '2px',\n      '--slice-radius-lg': '4px',\n      '--slice-radius-xl': '4px',\n      '--slice-radius-full': '2px',\n      '--slice-shadow-xs': 'none',\n      '--slice-shadow-sm': 'none',\n      '--slice-shadow-md': '0 4px 16px rgb(9 9 11 / 0.10)',\n      '--slice-font-display': 'Georgia, \"Times New Roman\", serif',\n      '--slice-action-border-color': '#18181b',\n      '--slice-action-ripple-display': 'none',\n    },\n  },\n  'linear-enterprise': {\n    label: 'Linear Enterprise',\n    density: 'compact',\n    vars: {\n      '--font-primary-color': '#f8fafc',\n      '--font-secondary-color': '#94a3b8',\n      '--primary-color': '#6366f1',\n      '--primary-color-rgb': '99, 102, 241',\n      '--primary-background-color': '#0b1120',\n      '--primary-color-contrast': '#ffffff',\n      '--primary-color-readable': '#a5b4fc',\n      '--success-color-readable': '#4ade80',\n      '--secondary-background-color': '#162032',\n      '--slice-surface': '#0b1120',\n      '--slice-surface-raised': '#111827',\n      '--slice-surface-subtle': '#162032',\n      '--slice-border-color': 'rgb(148 163 184 / 0.20)',\n      '--slice-border-color-strong': 'rgb(148 163 184 / 0.38)',\n      '--slice-radius-xs': '3px',\n      '--slice-radius-sm': '4px',\n      '--slice-radius-md': '6px',\n      '--slice-radius-lg': '8px',\n      '--slice-shadow-md': '0 8px 24px rgb(0 0 0 / 0.55)',\n      '--slice-action-border-color': 'rgb(255 255 255 / 0.12)',\n      '--slice-action-ripple-display': 'none',\n    },\n  },\n  'soft-saas': {\n    label: 'Soft SaaS',\n    density: 'comfortable',\n    vars: {\n      '--font-primary-color': '#0f172a',\n      '--font-secondary-color': '#475569',\n      '--primary-color': '#2563eb',\n      '--primary-color-rgb': '37, 99, 235',\n      '--primary-background-color': '#f4f7fb',\n      '--primary-color-contrast': '#ffffff',\n      '--secondary-background-color': '#e9f1fb',\n      '--slice-surface': '#f4f7fb',\n      '--slice-surface-raised': '#ffffff',\n      '--slice-surface-subtle': '#edf2f8',\n      '--slice-border-color': 'rgb(15 23 42 / 0.10)',\n      '--slice-radius-xs': '8px',\n      '--slice-radius-sm': '10px',\n      '--slice-radius-md': '14px',\n      '--slice-radius-lg': '18px',\n      '--slice-radius-xl': '24px',\n      '--slice-shadow-md': '0 8px 24px rgb(15 23 42 / 0.09), 0 16px 36px -12px rgb(37 99 235 / 0.16)',\n      '--slice-action-radius': '9999px',\n      '--slice-action-shadow': '0 3px 10px -2px rgb(37 99 235 / 0.35)',\n    },\n  },\n  'cyber-terminal': {\n    label: 'Cyber Terminal',\n    density: 'compact',\n    vars: {\n      '--font-primary-color': '#e6edf3',\n      '--font-secondary-color': '#8b949e',\n      '--primary-color': '#22c55e',\n      '--primary-color-rgb': '34, 197, 94',\n      '--primary-background-color': '#05070a',\n      '--primary-color-contrast': '#03150a',\n      '--primary-color-readable': '#4ade80',\n      '--success-color-readable': '#4ade80',\n      '--secondary-background-color': '#0d131b',\n      '--slice-surface': '#05070a',\n      '--slice-surface-raised': '#0b1016',\n      '--slice-surface-subtle': '#111822',\n      '--slice-border-color': '#24303e',\n      '--slice-border-color-strong': 'rgb(34 197 94 / 0.55)',\n      '--slice-radius-xs': '0px',\n      '--slice-radius-sm': '2px',\n      '--slice-radius-md': '2px',\n      '--slice-radius-lg': '4px',\n      '--slice-radius-full': '4px',\n      '--slice-font-sans': 'ui-monospace, \"Cascadia Code\", Consolas, monospace',\n      '--slice-font-display': 'ui-monospace, \"Cascadia Code\", Consolas, monospace',\n      '--slice-shadow-md': '0 8px 24px rgb(0 0 0 / 0.7), 0 0 0 1px rgb(34 197 94 / 0.30)',\n      '--slice-action-border-color': 'rgb(34 197 94 / 0.75)',\n      '--slice-action-ripple-display': 'none',\n    },\n  },\n  'warm-craft': {\n    label: 'Warm Craft',\n    density: null,\n    vars: {\n      '--font-primary-color': '#2c1810',\n      '--font-secondary-color': '#6b4e3d',\n      '--primary-color': '#9a3412',\n      '--primary-color-rgb': '154, 52, 18',\n      '--primary-background-color': '#faf6f0',\n      '--primary-color-contrast': '#fffdf9',\n      '--secondary-background-color': '#f3ece2',\n      '--slice-surface': '#faf6f0',\n      '--slice-surface-raised': '#fffdf9',\n      '--slice-surface-subtle': '#f3ece2',\n      '--slice-border-color': '#e3d7c8',\n      '--slice-radius-md': '10px',\n      '--slice-radius-lg': '14px',\n      '--slice-font-display': 'Georgia, \"Times New Roman\", serif',\n      '--slice-shadow-md': '0 8px 24px rgb(44 24 16 / 0.11)',\n      '--slice-action-ripple-display': 'none',\n    },\n  },\n};\n\nconst ALL_VARS = [...new Set(Object.values(PRESETS).flatMap((p) => Object.keys(p.vars)))];\n\nconst root = document.createElement('div');\nroot.style.cssText = 'display:flex;flex-direction:column;gap:14px;';\n\nconst bar = document.createElement('div');\nbar.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;';\n\nconst stage = document.createElement('div');\nstage.style.cssText = 'display:flex;flex-direction:column;gap:14px;padding:18px;border-radius:var(--slice-radius-lg,12px);background:var(--slice-surface,var(--primary-background-color));color:var(--font-primary-color);border:1px dashed color-mix(in srgb, var(--font-primary-color) 22%, transparent);';\n\nconst row = document.createElement('div');\nrow.style.cssText = 'display:flex;flex-wrap:wrap;align-items:center;gap:10px;';\n\nconst row2 = document.createElement('div');\nrow2.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;';\n\nconst buttons = new Map();\nconst applyPreset = (key) => {\n  const preset = PRESETS[key];\n  for (const v of ALL_VARS) stage.style.removeProperty(v);\n  for (const [k, val] of Object.entries(preset.vars)) stage.style.setProperty(k, val);\n  if (preset.density) stage.setAttribute('data-slice-density', preset.density);\n  else stage.removeAttribute('data-slice-density');\n  for (const [k, b] of buttons) b.variant = k === key ? 'filled' : 'outlined';\n};\n\nfor (const [key, preset] of Object.entries(PRESETS)) {\n  const b = await slice.build('Button', {\n    value: preset.label,\n    size: 'sm',\n    variant: key === 'default' ? 'filled' : 'outlined',\n    onClick: () => applyPreset(key),\n  });\n  buttons.set(key, b);\n  bar.appendChild(b);\n}\n\nconst cta = await slice.build('Button', { value: 'Save changes' });\nconst input = await slice.build('Input', { value: 'design@slicejs.com' });\nconst select = await slice.build('Select', {\n  options: [{ label: 'Production', value: 'prod' }, { label: 'Staging', value: 'stage' }],\n  selected: 'prod',\n});\nconst dropdown = await slice.build('DropDown', {\n  label: 'Actions',\n  options: [{ text: 'Duplicate', callback: () => {} }, { text: 'Export', callback: () => {} }],\n});\nconst sw = await slice.build('Switch', { label: 'Auto-sync', checked: true });\nconst cb = await slice.build('Checkbox', { label: 'Verified', checked: true });\n\nconst card = await slice.build('Card', {\n  title: 'Token-driven surface',\n  text: 'Borders, radii, elevation, density, and display typography respond live to Tier 1 and Tier 2 CSS custom properties.',\n  variant: 'elevated',\n});\nconst alert = await slice.build('Alert', {\n  tone: 'success',\n  title: 'Zero component forks',\n  message: 'All 75 visual components share the same contract and adapt automatically.',\n});\n\nrow.append(cta, input, select, dropdown, sw, cb);\nrow2.append(card, alert);\nstage.append(row, row2);\nroot.append(bar, stage);\nmount(root);",
      run: async function (component, slice, document, mount) {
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
}
    }
  ];
  }

  async init() {
    this.markdownPath = "guides/design-tokens.md";
    this.markdownContent = "---\ntitle: Design Tokens and Skinning\nroute: /docs/guides/design-tokens\nnavLabel: Design tokens\nsection: Guides\ngroup: Applications\norder: 3\ndescription: How Slice.js Components share geometry, borders, radii, elevation, density, focus rings, motion, and responsive touch ergonomics across all 75 visual components through a three-tier CSS token system — enabling full brand skins with zero component forks.\ncomponent: DesignTokensDocumentation\ngenerate: true\ntags: [guide, tokens, themes, design-system, responsive, skinning, density, customization]\n---\n\n# Design Tokens and Skinning\n\n## Overview\nSlice.js Components ship a **three-tier CSS custom property architecture** so sibling controls (`Button`, `Input`, `Select`, `DatePicker`, `DropDown`, `ColorPicker`, `Tabs`) share exact pixel heights, radii, borders, shadows, focus rings, motion, and touch ergonomics — while letting any application completely reskin the library from one theme CSS file without editing installed component stylesheets.\n\n## Three-tier architecture\n\n1. **Tier 1 — System tokens (`:root` in themes):** the 15 required color tokens (`--primary-color`, `--primary-background-color`, `--font-primary-color`, …) plus semantic `--slice-*` structural tokens: surfaces, borders, 5-step radii, 4-step elevation shadows, responsive control heights, typography, focus rings, motion durations, and `z-index` layers.\n2. **Tier 2 — Family tokens (`:root` or subtree):** semantic role hooks for **fields** (`--slice-field-*`), **actions** (`--slice-action-*`), and **surfaces/overlays** (`--slice-overlay-*`). Pass-through hooks remain unset on `:root` in canonical themes so Tier 1 overrides cascade cleanly into subtrees (such as `ThemeCreator` previews), while custom themes can set any Tier 2 hook to give buttons, fields, and modals distinct treatments.\n3. **Tier 3 — Component hooks (`slice-<name>` host):** component-scoped `--slice-<component>-*` variables chaining Tier 2 → Tier 1 → legacy aliases → **literal fallback**. Because every reference ends in a literal value, standalone `slice get` installs never depend on a global token stylesheet.\n\n## Built-in control rhythm & responsiveness\n\nAll single-line controls share one `rem`-based 8px scale (`height` + `box-sizing: border-box`) that adapts automatically to input precision and user preferences:\n\n| Size | Desktop (`pointer: fine`) | Touch (`@media (pointer: coarse)`) | Compact (`data-slice-density=\"compact\"`) |\n| --- | --- | --- | --- |\n| `sm` | `2rem` (`32px`) | `2.5rem` (`40px`) | `28px` |\n| `md` (default) | `2.5rem` (`40px`) | `2.75rem` (`44px` — Apple HIG / WCAG AAA) | `35px` |\n| `lg` | `3rem` (`48px`) | `3.25rem` (`52px` — Material 3) | `42px` |\n\n- **iOS Safari auto-zoom prevention:** under `@media (pointer: coarse)`, `--slice-field-font-min` switches to `1rem` (`16px`) so `Input`, `Select`, `DatePicker`, and `Textarea` never drop below 16px on touch devices.\n- **Touch targets:** small inner buttons (`clear`, `close`, password toggle, chip remove, rating stars) expand hit areas to `--slice-touch-target` (`44px`) on coarse pointers.\n- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` collapses `--slice-duration-fast|base|slow` to `0.01ms` at `:root`.\n\n:::script label=\"Live reskin gallery: one component tree, seven project aesthetics\" expected=\"seven preset buttons (Modern default, Sticker Book, Swiss Editorial, Linear Enterprise, Soft SaaS, Cyber Terminal, Warm Craft) above a scoped stage containing aligned Button, Input, Select, DropDown, Switch, and Checkbox controls plus Card, Alert, Badge, Tabs, and Pagination; clicking any preset swaps colors, radii, borders, elevation, typography, and density live with zero component CSS edits\"\nconst PRESETS = {\n  default: { label: 'Modern default', density: null, vars: {} },\n  'sticker-book': {\n    label: 'Sticker Book (Conclave)',\n    density: null,\n    vars: {\n      '--font-primary-color': '#1a1a2e',\n      '--font-secondary-color': '#5b6078',\n      '--primary-color': '#ff6b4a',\n      '--primary-color-rgb': '255, 107, 74',\n      '--primary-background-color': '#fff8ef',\n      '--primary-color-contrast': '#1a1a2e',\n      '--primary-color-shade': '#ffe0d6',\n      '--secondary-color': '#17b8ab',\n      '--secondary-background-color': '#e0f7f4',\n      '--slice-surface': '#fff8ef',\n      '--slice-surface-raised': '#ffffff',\n      '--slice-surface-subtle': '#fff3e9',\n      '--slice-border-width': '2px',\n      '--slice-border-color': '#1a1a2e',\n      '--slice-border-color-strong': '#1a1a2e',\n      '--slice-radius-xs': '4px',\n      '--slice-radius-sm': '8px',\n      '--slice-radius-md': '10px',\n      '--slice-radius-lg': '14px',\n      '--slice-radius-xl': '18px',\n      '--slice-shadow-xs': '2px 2px 0 #1a1a2e',\n      '--slice-shadow-sm': '3px 3px 0 #1a1a2e',\n      '--slice-shadow-md': '4px 4px 0 #1a1a2e',\n      '--slice-focus-shadow': 'none',\n      '--slice-action-border-color': '#1a1a2e',\n      '--slice-action-shadow': '3px 3px 0 #1a1a2e',\n      '--slice-action-shadow-hover': '4px 4px 0 #1a1a2e',\n      '--slice-action-shadow-active': '1px 1px 0 #1a1a2e',\n      '--slice-action-hover-transform': 'translate(-1px, -1px)',\n      '--slice-action-active-transform': 'translate(2px, 2px)',\n      '--slice-action-ripple-display': 'none',\n      '--slice-overlay-border-color': '#1a1a2e',\n    },\n  },\n  'swiss-editorial': {\n    label: 'Swiss Editorial',\n    density: null,\n    vars: {\n      '--font-primary-color': '#09090b',\n      '--font-secondary-color': '#52525b',\n      '--primary-color': '#18181b',\n      '--primary-color-rgb': '24, 24, 27',\n      '--primary-background-color': '#fafafa',\n      '--primary-color-contrast': '#ffffff',\n      '--secondary-color': '#e11d48',\n      '--secondary-background-color': '#f4f4f5',\n      '--slice-surface': '#fafafa',\n      '--slice-surface-raised': '#ffffff',\n      '--slice-surface-subtle': '#f4f4f5',\n      '--slice-border-width': '1px',\n      '--slice-border-color': '#d4d4d8',\n      '--slice-border-color-strong': '#18181b',\n      '--slice-radius-xs': '0px',\n      '--slice-radius-sm': '2px',\n      '--slice-radius-md': '2px',\n      '--slice-radius-lg': '4px',\n      '--slice-radius-xl': '4px',\n      '--slice-radius-full': '2px',\n      '--slice-shadow-xs': 'none',\n      '--slice-shadow-sm': 'none',\n      '--slice-shadow-md': '0 4px 16px rgb(9 9 11 / 0.10)',\n      '--slice-font-display': 'Georgia, \"Times New Roman\", serif',\n      '--slice-action-border-color': '#18181b',\n      '--slice-action-ripple-display': 'none',\n    },\n  },\n  'linear-enterprise': {\n    label: 'Linear Enterprise',\n    density: 'compact',\n    vars: {\n      '--font-primary-color': '#f8fafc',\n      '--font-secondary-color': '#94a3b8',\n      '--primary-color': '#6366f1',\n      '--primary-color-rgb': '99, 102, 241',\n      '--primary-background-color': '#0b1120',\n      '--primary-color-contrast': '#ffffff',\n      '--primary-color-readable': '#a5b4fc',\n      '--success-color-readable': '#4ade80',\n      '--secondary-background-color': '#162032',\n      '--slice-surface': '#0b1120',\n      '--slice-surface-raised': '#111827',\n      '--slice-surface-subtle': '#162032',\n      '--slice-border-color': 'rgb(148 163 184 / 0.20)',\n      '--slice-border-color-strong': 'rgb(148 163 184 / 0.38)',\n      '--slice-radius-xs': '3px',\n      '--slice-radius-sm': '4px',\n      '--slice-radius-md': '6px',\n      '--slice-radius-lg': '8px',\n      '--slice-shadow-md': '0 8px 24px rgb(0 0 0 / 0.55)',\n      '--slice-action-border-color': 'rgb(255 255 255 / 0.12)',\n      '--slice-action-ripple-display': 'none',\n    },\n  },\n  'soft-saas': {\n    label: 'Soft SaaS',\n    density: 'comfortable',\n    vars: {\n      '--font-primary-color': '#0f172a',\n      '--font-secondary-color': '#475569',\n      '--primary-color': '#2563eb',\n      '--primary-color-rgb': '37, 99, 235',\n      '--primary-background-color': '#f4f7fb',\n      '--primary-color-contrast': '#ffffff',\n      '--secondary-background-color': '#e9f1fb',\n      '--slice-surface': '#f4f7fb',\n      '--slice-surface-raised': '#ffffff',\n      '--slice-surface-subtle': '#edf2f8',\n      '--slice-border-color': 'rgb(15 23 42 / 0.10)',\n      '--slice-radius-xs': '8px',\n      '--slice-radius-sm': '10px',\n      '--slice-radius-md': '14px',\n      '--slice-radius-lg': '18px',\n      '--slice-radius-xl': '24px',\n      '--slice-shadow-md': '0 8px 24px rgb(15 23 42 / 0.09), 0 16px 36px -12px rgb(37 99 235 / 0.16)',\n      '--slice-action-radius': '9999px',\n      '--slice-action-shadow': '0 3px 10px -2px rgb(37 99 235 / 0.35)',\n    },\n  },\n  'cyber-terminal': {\n    label: 'Cyber Terminal',\n    density: 'compact',\n    vars: {\n      '--font-primary-color': '#e6edf3',\n      '--font-secondary-color': '#8b949e',\n      '--primary-color': '#22c55e',\n      '--primary-color-rgb': '34, 197, 94',\n      '--primary-background-color': '#05070a',\n      '--primary-color-contrast': '#03150a',\n      '--primary-color-readable': '#4ade80',\n      '--success-color-readable': '#4ade80',\n      '--secondary-background-color': '#0d131b',\n      '--slice-surface': '#05070a',\n      '--slice-surface-raised': '#0b1016',\n      '--slice-surface-subtle': '#111822',\n      '--slice-border-color': '#24303e',\n      '--slice-border-color-strong': 'rgb(34 197 94 / 0.55)',\n      '--slice-radius-xs': '0px',\n      '--slice-radius-sm': '2px',\n      '--slice-radius-md': '2px',\n      '--slice-radius-lg': '4px',\n      '--slice-radius-full': '4px',\n      '--slice-font-sans': 'ui-monospace, \"Cascadia Code\", Consolas, monospace',\n      '--slice-font-display': 'ui-monospace, \"Cascadia Code\", Consolas, monospace',\n      '--slice-shadow-md': '0 8px 24px rgb(0 0 0 / 0.7), 0 0 0 1px rgb(34 197 94 / 0.30)',\n      '--slice-action-border-color': 'rgb(34 197 94 / 0.75)',\n      '--slice-action-ripple-display': 'none',\n    },\n  },\n  'warm-craft': {\n    label: 'Warm Craft',\n    density: null,\n    vars: {\n      '--font-primary-color': '#2c1810',\n      '--font-secondary-color': '#6b4e3d',\n      '--primary-color': '#9a3412',\n      '--primary-color-rgb': '154, 52, 18',\n      '--primary-background-color': '#faf6f0',\n      '--primary-color-contrast': '#fffdf9',\n      '--secondary-background-color': '#f3ece2',\n      '--slice-surface': '#faf6f0',\n      '--slice-surface-raised': '#fffdf9',\n      '--slice-surface-subtle': '#f3ece2',\n      '--slice-border-color': '#e3d7c8',\n      '--slice-radius-md': '10px',\n      '--slice-radius-lg': '14px',\n      '--slice-font-display': 'Georgia, \"Times New Roman\", serif',\n      '--slice-shadow-md': '0 8px 24px rgb(44 24 16 / 0.11)',\n      '--slice-action-ripple-display': 'none',\n    },\n  },\n};\n\nconst ALL_VARS = [...new Set(Object.values(PRESETS).flatMap((p) => Object.keys(p.vars)))];\n\nconst root = document.createElement('div');\nroot.style.cssText = 'display:flex;flex-direction:column;gap:14px;';\n\nconst bar = document.createElement('div');\nbar.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;';\n\nconst stage = document.createElement('div');\nstage.style.cssText = 'display:flex;flex-direction:column;gap:14px;padding:18px;border-radius:var(--slice-radius-lg,12px);background:var(--slice-surface,var(--primary-background-color));color:var(--font-primary-color);border:1px dashed color-mix(in srgb, var(--font-primary-color) 22%, transparent);';\n\nconst row = document.createElement('div');\nrow.style.cssText = 'display:flex;flex-wrap:wrap;align-items:center;gap:10px;';\n\nconst row2 = document.createElement('div');\nrow2.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;';\n\nconst buttons = new Map();\nconst applyPreset = (key) => {\n  const preset = PRESETS[key];\n  for (const v of ALL_VARS) stage.style.removeProperty(v);\n  for (const [k, val] of Object.entries(preset.vars)) stage.style.setProperty(k, val);\n  if (preset.density) stage.setAttribute('data-slice-density', preset.density);\n  else stage.removeAttribute('data-slice-density');\n  for (const [k, b] of buttons) b.variant = k === key ? 'filled' : 'outlined';\n};\n\nfor (const [key, preset] of Object.entries(PRESETS)) {\n  const b = await slice.build('Button', {\n    value: preset.label,\n    size: 'sm',\n    variant: key === 'default' ? 'filled' : 'outlined',\n    onClick: () => applyPreset(key),\n  });\n  buttons.set(key, b);\n  bar.appendChild(b);\n}\n\nconst cta = await slice.build('Button', { value: 'Save changes' });\nconst input = await slice.build('Input', { value: 'design@slicejs.com' });\nconst select = await slice.build('Select', {\n  options: [{ label: 'Production', value: 'prod' }, { label: 'Staging', value: 'stage' }],\n  selected: 'prod',\n});\nconst dropdown = await slice.build('DropDown', {\n  label: 'Actions',\n  options: [{ text: 'Duplicate', callback: () => {} }, { text: 'Export', callback: () => {} }],\n});\nconst sw = await slice.build('Switch', { label: 'Auto-sync', checked: true });\nconst cb = await slice.build('Checkbox', { label: 'Verified', checked: true });\n\nconst card = await slice.build('Card', {\n  title: 'Token-driven surface',\n  text: 'Borders, radii, elevation, density, and display typography respond live to Tier 1 and Tier 2 CSS custom properties.',\n  variant: 'elevated',\n});\nconst alert = await slice.build('Alert', {\n  tone: 'success',\n  title: 'Zero component forks',\n  message: 'All 75 visual components share the same contract and adapt automatically.',\n});\n\nrow.append(cta, input, select, dropdown, sw, cb);\nrow2.append(card, alert);\nstage.append(row, row2);\nroot.append(bar, stage);\nmount(root);\n:::\n\n## Ready-to-use reskin presets\n\nA full catalog of standalone drop-in theme stylesheets (spanning signature aesthetics, production design systems, developer palettes, and industry/high-contrast themes) ships under `src/public/Themes/presets/`. Copy any file flat into your app's `src/public/Themes/` folder to reskin every component with zero CSS forks — or customize colors, density, radii, borders, elevation, and optional glass blur live and export a self-contained CSS file from `/theme-creator`.\n\nFor the complete preset catalog, installation rules (`ThemeManager` naming, `sliceConfig.json`, runtime switching), and a step-by-step custom preset starter template for agents and developers, see [Using and Creating CSS Theme Presets](/docs/guides/theme-presets).\n\nBelow are the signature archetypes included in the catalog:\n\n| Preset file | Aesthetic archetype | Mode & Density | Signature tokens |\n| --- | --- | --- | --- |\n| `presets/glassmorphism.css` | Glassmorphism — Apple Liquid Glass | Light · `1.04` | Optional `--slice-surface-blur` (`18px`) & `--slice-overlay-blur` (`26px`), translucent frosted surfaces, specular white rims, `Inter` + `Plus Jakarta Sans` |\n| `presets/glassmorphism-dark.css` | Glassmorphism Dark — Midnight Liquid Glass | Dark · `1.04` | Deep midnight frosted panels (`rgb(22 32 56 / 0.58)`), crisp white specular hairlines, `--slice-surface-blur` (`18px`) + dark aurora backdrop |\n| `presets/sticker-book.css` | Conclave — Playful Neo-Brutalist | Light · `1.0` | `2px` ink borders, `3/4/6px` hard offset shadows, `Fredoka` + `Plus Jakarta Sans`, mechanical press |\n| `presets/claymorphism.css` | Claymorphism — Puffy 3D Clay | Light · `1.06` | Dual inner gloss/shade 3D clay shadows, `18–28px` plump radii, pill actions, `Fredoka` + `Nunito` |\n| `presets/swiss-editorial.css` | Swiss Modernism 2.0 | Light · `1.0` | `0–2px` architectural corners, flat cards, `Playfair Display` + `Inter`, stark monochrome ink |\n| `presets/linear-enterprise.css` | Compact Enterprise SaaS | Dark · `0.875` | Layered slate canvas, `28/35/42px` controls, `Fira Sans` + `Fira Code`, subtle dark elevation |\n| `presets/soft-saas.css` | Soft UI Evolution | Light · `1.05` | Full pill actions (`9999px`), `14–24px` radii, airy multi-layer shadows, `Varela Round` + `Nunito Sans` |\n| `presets/cyber-terminal.css` | OLED Developer Terminal | Dark · `0.9` | Obsidian `#05070a`, phosphor green `#22c55e`, 100% `JetBrains Mono`, sharp `2px` corners |\n| `presets/warm-craft.css` | Artisan Boutique Editorial | Light · `1.02` | Warm parchment `#faf6f0`, terracotta `#9a3412`, `Cormorant Garamond` + `Cabin` |\n\n## Skinning an app in one CSS file\n\nPlace your overrides under `:root` inside `src/public/Themes/<YourTheme>.css`. Pair the 15 required color tokens with any Tier 1 or Tier 2 `--slice-*` tokens:\n\n```css\n:root {\n  /* Tier 1 — geometry, borders, hard offset shadows, focus */\n  --slice-border-width: 2px;\n  --slice-radius-md: 10px;\n  --slice-radius-lg: 14px;\n  --slice-radius-xl: 18px;\n  --slice-shadow-sm: 3px 3px 0 var(--font-primary-color);\n  --slice-shadow-md: 4px 4px 0 var(--font-primary-color);\n  --slice-shadow-lg: 6px 6px 0 var(--font-primary-color);\n  --slice-focus-shadow: none;\n\n  /* Tier 2 — family roles */\n  --slice-action-border-color: var(--font-primary-color);\n  --slice-action-shadow: var(--slice-shadow-sm);\n  --slice-action-shadow-hover: var(--slice-shadow-md);\n  --slice-action-shadow-active: 1px 1px 0 var(--font-primary-color);\n  --slice-action-hover-transform: translate(-1px, -1px);\n  --slice-action-active-transform: translate(2px, 2px);\n  --slice-action-ripple-display: none;\n  --slice-overlay-border-color: var(--font-primary-color);\n}\n```\n\nYou can also experiment visually and export ready-to-paste CSS from `/theme-creator` using the **Style preset** selector.\n";
    if (true) {
      await this.setupCopyButton();
    }
      {
         const container = this.querySelector('[data-block-id="doc-block-1"]');
         if (container) {
            const lines = ["| Size | Desktop (`pointer: fine`) | Touch (`@media (pointer: coarse)`) | Compact (`data-slice-density=\"compact\"`) |","| --- | --- | --- | --- |","| `sm` | `2rem` (`32px`) | `2.5rem` (`40px`) | `28px` |","| `md` (default) | `2.5rem` (`40px`) | `2.75rem` (`44px` — Apple HIG / WCAG AAA) | `35px` |","| `lg` | `3rem` (`48px`) | `3.25rem` (`52px` — Material 3) | `42px` |"];
            const clean = (line) => {
               let value = line.trim();
               if (value.startsWith('|')) {
                  value = value.slice(1);
               }
               if (value.endsWith('|')) {
                  value = value.slice(0, -1);
               }
               // An escaped pipe (|) is a character inside the cell - a union
               // type, a value in prose - not a column break. Splitting on it
               // dropped every column after it (the description, usually).
               // (No regex here: this code lives in a template string, so every
               // backslash would have to be doubled, and a missed one shipped a
               // broken regex that killed the whole page.)
               const ESCAPED_PIPE = String.fromCharCode(92) + '|';
               const MARK = String.fromCharCode(1);
               return value
                  .split(ESCAPED_PIPE)
                  .join(MARK)
                  .split('|')
                  .map((cell) => cell.split(MARK).join('|').trim());
            };

            const formatCell = (text) => {
               let output = text
                  .replace(/&/g, '&amp;')
                  .replace(/</g, '&lt;')
                  .replace(/>/g, '&gt;');

               const applyBold = (input) => {
                  let result = '';
                  let index = 0;
                  while (index < input.length) {
                     const start = input.indexOf('**', index);
                     if (start === -1) {
                        result += input.slice(index);
                        break;
                     }
                     const end = input.indexOf('**', start + 2);
                     if (end === -1) {
                        result += input.slice(index);
                        break;
                     }
                     result += input.slice(index, start) + '<strong>' + input.slice(start + 2, end) + '</strong>';
                     index = end + 2;
                  }
                  return result;
               };

               const applyInlineCode = (input) => {
                  const parts = input.split(String.fromCharCode(96));
                  if (parts.length === 1) return input;
                  return parts
                     .map((part, idx) => (idx % 2 === 1 ? '<code>' + part + '</code>' : part))
                     .join('');
               };

               output = applyBold(output);
               output = applyInlineCode(output);
               // Internal links arrived as tokens; turn them into the same
               // placeholders the page replaces with Link components.
               output = output.replace(/SLICE_INLINE_LINK_(\d+)_TOKEN/g, '<span data-inline-link="$1"></span>');
               // External/unsafe links left in the cell become plain anchors.
               output = output.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (match, label, href) => {
                  if (!/^(?:https?:\/\/|\/\/|\/|#|mailto:|tel:)/i.test(href)) return label;
                  const external = /^(?:https?:\/\/|\/\/)/i.test(href);
                  const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : '';
                  return '<a href="' + href.replace(/"/g, '&quot;') + '"' + attrs + '>' + label + '</a>';
               });
               return output;
            };

            const headers = lines.length > 0 ? clean(lines[0]) : [];
            // Cells carry trusted inline markup (code/bold) from the parser, so
            // they use Table's explicit { html } opt-in (Table escapes plain strings).
            const rows = lines.slice(2).map((line) => clean(line).map((cell) => ({ html: formatCell(cell) })));
            const table = await slice.build('Table', { headers, rows });
            container.appendChild(table);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-3"]');
         if (container) {
            const lines = ["| Preset file | Aesthetic archetype | Mode & Density | Signature tokens |","| --- | --- | --- | --- |","| `presets/glassmorphism.css` | Glassmorphism — Apple Liquid Glass | Light · `1.04` | Optional `--slice-surface-blur` (`18px`) & `--slice-overlay-blur` (`26px`), translucent frosted surfaces, specular white rims, `Inter` + `Plus Jakarta Sans` |","| `presets/glassmorphism-dark.css` | Glassmorphism Dark — Midnight Liquid Glass | Dark · `1.04` | Deep midnight frosted panels (`rgb(22 32 56 / 0.58)`), crisp white specular hairlines, `--slice-surface-blur` (`18px`) + dark aurora backdrop |","| `presets/sticker-book.css` | Conclave — Playful Neo-Brutalist | Light · `1.0` | `2px` ink borders, `3/4/6px` hard offset shadows, `Fredoka` + `Plus Jakarta Sans`, mechanical press |","| `presets/claymorphism.css` | Claymorphism — Puffy 3D Clay | Light · `1.06` | Dual inner gloss/shade 3D clay shadows, `18–28px` plump radii, pill actions, `Fredoka` + `Nunito` |","| `presets/swiss-editorial.css` | Swiss Modernism 2.0 | Light · `1.0` | `0–2px` architectural corners, flat cards, `Playfair Display` + `Inter`, stark monochrome ink |","| `presets/linear-enterprise.css` | Compact Enterprise SaaS | Dark · `0.875` | Layered slate canvas, `28/35/42px` controls, `Fira Sans` + `Fira Code`, subtle dark elevation |","| `presets/soft-saas.css` | Soft UI Evolution | Light · `1.05` | Full pill actions (`9999px`), `14–24px` radii, airy multi-layer shadows, `Varela Round` + `Nunito Sans` |","| `presets/cyber-terminal.css` | OLED Developer Terminal | Dark · `0.9` | Obsidian `#05070a`, phosphor green `#22c55e`, 100% `JetBrains Mono`, sharp `2px` corners |","| `presets/warm-craft.css` | Artisan Boutique Editorial | Light · `1.02` | Warm parchment `#faf6f0`, terracotta `#9a3412`, `Cormorant Garamond` + `Cabin` |"];
            const clean = (line) => {
               let value = line.trim();
               if (value.startsWith('|')) {
                  value = value.slice(1);
               }
               if (value.endsWith('|')) {
                  value = value.slice(0, -1);
               }
               // An escaped pipe (|) is a character inside the cell - a union
               // type, a value in prose - not a column break. Splitting on it
               // dropped every column after it (the description, usually).
               // (No regex here: this code lives in a template string, so every
               // backslash would have to be doubled, and a missed one shipped a
               // broken regex that killed the whole page.)
               const ESCAPED_PIPE = String.fromCharCode(92) + '|';
               const MARK = String.fromCharCode(1);
               return value
                  .split(ESCAPED_PIPE)
                  .join(MARK)
                  .split('|')
                  .map((cell) => cell.split(MARK).join('|').trim());
            };

            const formatCell = (text) => {
               let output = text
                  .replace(/&/g, '&amp;')
                  .replace(/</g, '&lt;')
                  .replace(/>/g, '&gt;');

               const applyBold = (input) => {
                  let result = '';
                  let index = 0;
                  while (index < input.length) {
                     const start = input.indexOf('**', index);
                     if (start === -1) {
                        result += input.slice(index);
                        break;
                     }
                     const end = input.indexOf('**', start + 2);
                     if (end === -1) {
                        result += input.slice(index);
                        break;
                     }
                     result += input.slice(index, start) + '<strong>' + input.slice(start + 2, end) + '</strong>';
                     index = end + 2;
                  }
                  return result;
               };

               const applyInlineCode = (input) => {
                  const parts = input.split(String.fromCharCode(96));
                  if (parts.length === 1) return input;
                  return parts
                     .map((part, idx) => (idx % 2 === 1 ? '<code>' + part + '</code>' : part))
                     .join('');
               };

               output = applyBold(output);
               output = applyInlineCode(output);
               // Internal links arrived as tokens; turn them into the same
               // placeholders the page replaces with Link components.
               output = output.replace(/SLICE_INLINE_LINK_(\d+)_TOKEN/g, '<span data-inline-link="$1"></span>');
               // External/unsafe links left in the cell become plain anchors.
               output = output.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (match, label, href) => {
                  if (!/^(?:https?:\/\/|\/\/|\/|#|mailto:|tel:)/i.test(href)) return label;
                  const external = /^(?:https?:\/\/|\/\/)/i.test(href);
                  const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : '';
                  return '<a href="' + href.replace(/"/g, '&quot;') + '"' + attrs + '>' + label + '</a>';
               });
               return output;
            };

            const headers = lines.length > 0 ? clean(lines[0]) : [];
            // Cells carry trusted inline markup (code/bold) from the parser, so
            // they use Table's explicit { html } opt-in (Table escapes plain strings).
            const rows = lines.slice(2).map((line) => clean(line).map((cell) => ({ html: formatCell(cell) })));
            const table = await slice.build('Table', { headers, rows });
            container.appendChild(table);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-4"]');
         if (container) {
            const code = await slice.build('CodeVisualizer', {
               value: ":root {\n  /* Tier 1 — geometry, borders, hard offset shadows, focus */\n  --slice-border-width: 2px;\n  --slice-radius-md: 10px;\n  --slice-radius-lg: 14px;\n  --slice-radius-xl: 18px;\n  --slice-shadow-sm: 3px 3px 0 var(--font-primary-color);\n  --slice-shadow-md: 4px 4px 0 var(--font-primary-color);\n  --slice-shadow-lg: 6px 6px 0 var(--font-primary-color);\n  --slice-focus-shadow: none;\n\n  /* Tier 2 — family roles */\n  --slice-action-border-color: var(--font-primary-color);\n  --slice-action-shadow: var(--slice-shadow-sm);\n  --slice-action-shadow-hover: var(--slice-shadow-md);\n  --slice-action-shadow-active: 1px 1px 0 var(--font-primary-color);\n  --slice-action-hover-transform: translate(-1px, -1px);\n  --slice-action-active-transform: translate(2px, 2px);\n  --slice-action-ripple-display: none;\n  --slice-overlay-border-color: var(--font-primary-color);\n}",
               language: "css"
            });
            if (null) {
               const label = document.createElement('div');
               label.classList.add('code-block-title');
               label.textContent = null;
               container.appendChild(label);
            }
            container.appendChild(code);
         }
      }
      {
         const links = [{"text":"Using and Creating CSS Theme Presets","path":"/docs/guides/theme-presets"}];
         for (const [index, linkProps] of links.entries()) {
            const placeholder = this.querySelector('[data-inline-link="' + index + '"]');
            if (!placeholder) continue;
            const link = await slice.build('Link', linkProps);
            placeholder.replaceWith(link);
            this._inlineLinks.push(link);
         }
      }
    await this.renderScriptScenarios();
  }

  async update() {
    // Refresh dynamic content here if needed
  }

   beforeDestroy() {
     for (const link of this._inlineLinks) {
       if (typeof slice.isComponentAlive !== 'function' || slice.isComponentAlive(link)) {
         slice.controller.destroyComponent(link);
       }
     }
     this._inlineLinks = [];
   }

  async setupCopyButton() {
    const container = this.querySelector('[data-copy-md]');
    if (!container) return;

    const copyMenu = await slice.build('CopyMarkdownMenu', {
      markdownPath: this.markdownPath,
      markdownContent: this.markdownContent,
      label: 'Copy as markdown'
    });

    container.appendChild(copyMenu);
  }

  async renderScriptScenarios() {
    if (!Array.isArray(this.scriptScenarios) || this.scriptScenarios.length === 0) return;
    const host = this.querySelector('.documentation-content');
    if (!host) return;

      // Render where the author put the :::script blocks.
      //
      // The markdown parser already emits one <div class="script-block"> at the
      // position of each block, in document order, and those divs come from the same
      // parse as this.scriptScenarios â€” so the counts always line up. They used to be
      // ignored: every scenario was appended in one lump to the end of
      // .documentation-content under a second, generated <h2>Prop Scenarios</h2>. The
      // result was that the heading an author wrote sat over nothing at all â€” the divs
      // were never filled, nothing in the repo reads .script-block â€” the real demos were
      // exiled below the props table, and 38 of 53 pages showed the heading twice.
      const blocks = [...this.querySelectorAll('.script-block')];
      const inPlace = blocks.length === this.scriptScenarios.length;

      const section = document.createElement('section');
      if (!inPlace) {
         // Fallback, kept so a future parser change that desyncs the two cannot
         // silently drop every demo. An author-placed heading already exists in the
         // in-place case, so only invent one when we are building the section.
         section.classList.add('doc-script-scenarios');

         const title = document.createElement('h2');
         title.textContent = 'Prop Scenarios';
         section.appendChild(title);

         const subtitle = document.createElement('p');
         subtitle.classList.add('doc-script-subtitle');
         subtitle.textContent = 'Interactive demos validating component behavior.';
         section.appendChild(subtitle);
      }
      for (const [index, scenario] of this.scriptScenarios.entries()) {
      const demobox = await slice.build('DemoBox', {
        label: scenario.label,
        expected: scenario.expected || ''
      });

      const code = await slice.build('CodeVisualizer', {
        value: scenario.content,
        language: 'javascript'
      });

      const errorMessage = document.createElement('p');
      errorMessage.classList.add('doc-script-error');
      errorMessage.hidden = true;

      const executeScenario = async () => {
        demobox.clear();
        errorMessage.hidden = true;
        errorMessage.textContent = '';

        const createBuildFallbackNode = (name) => {
          const fallback = document.createElement('div');
          fallback.style.padding = '10px';
          fallback.style.border = '1px dashed var(--warning-color)';
          fallback.style.borderRadius = '8px';
          fallback.style.background = 'color-mix(in srgb, var(--primary-background-color) 85%, var(--warning-color))';
          fallback.style.color = 'var(--font-primary-color)';
          fallback.textContent = String(name || '')
            ? 'Component "' + String(name) + '" is not registered in this build yet.'
            : 'Requested component is not registered in this build yet.';
          return fallback;
        };

        const safeSlice = Object.create(slice);
        safeSlice.build = async (name, props) => {
          const built = await slice.build(name, props);
          if (built instanceof Node) {
            return built;
          }
          if (Array.isArray(built)) {
            const fragment = document.createDocumentFragment();
            let hasNode = false;
            built.forEach((item) => {
              if (item instanceof Node) {
                fragment.appendChild(item);
                hasNode = true;
              }
            });
            if (hasNode) {
              return fragment;
            }
          }
          return built ?? createBuildFallbackNode(name);
        };

        const mount = (node) => {
          if (node instanceof Node) {
            demobox.appendDemo(node);
          }
        };

        try {
          const fn = scenario.run;
          if (typeof fn !== 'function') {
            throw new TypeError('Precompiled scenario runner is missing.');
          }
          const result = await fn(this, safeSlice, document, mount);

          if (result instanceof Node) {
            demobox.appendDemo(result);
          } else if (Array.isArray(result)) {
            result.forEach((item) => {
              if (item instanceof Node) {
                demobox.appendDemo(item);
              }
            });
          }
        } catch (error) {
          errorMessage.textContent = 'Live preview error: ' + error.message;
          errorMessage.hidden = false;
        }
      };
      (inPlace ? blocks[index] : section).appendChild(demobox);
      demobox.appendCode(code);
      (inPlace ? blocks[index] : section).appendChild(errorMessage);

      await executeScenario();
    }
      if (!inPlace) host.appendChild(section);
  }
  // Static dependency hints for the production bundler (DependencyAnalyzer).
  // Listing every slice.build() target from :::script scenarios keeps them in
  // dist/bundles even when a demo constructs names dynamically or runs lazily.
  static _bundleScriptDependencies(props) {
    return [
      () => slice.build("Alert", props),
      () => slice.build("Button", props),
      () => slice.build("Card", props),
      () => slice.build("Checkbox", props),
      () => slice.build("DropDown", props),
      () => slice.build("Input", props),
      () => slice.build("Select", props),
      () => slice.build("Switch", props)
    ];
  }
}

customElements.define('slice-designtokensdocumentation', DesignTokensDocumentation);
