export default class ThemePresetsDocumentation extends HTMLElement {
  constructor(props) {
    super();
    slice.attachTemplate(this);
    slice.controller.setComponentProps(this, props);
     this.debuggerProps = [];
     this._inlineLinks = [];
     this.scriptScenarios = [
    {
      label: "Preset and custom brand token sandbox",
      expected: "three buttons (Linear Dark, Soft SaaS, Custom Coral Brand) that reskin the same Button, Input, Select, Badge, and Card in place via CSS custom properties with zero component CSS edits",
      kind: "script",
      content: "const THEMES = {\n  linear: {\n    label: 'Linear Dark',\n    density: 'compact',\n    vars: {\n      '--font-primary-color': '#f8fafc',\n      '--font-secondary-color': '#94a3b8',\n      '--primary-color': '#6366f1',\n      '--primary-color-rgb': '99, 102, 241',\n      '--primary-background-color': '#0b1120',\n      '--primary-color-contrast': '#ffffff',\n      '--primary-color-readable': '#a5b4fc',\n      '--secondary-background-color': '#162032',\n      '--slice-surface': '#0b1120',\n      '--slice-surface-raised': '#111827',\n      '--slice-surface-subtle': '#162032',\n      '--slice-border-width': '1px',\n      '--slice-border-color': 'rgb(148 163 184 / 0.22)',\n      '--slice-radius-sm': '4px',\n      '--slice-radius-md': '6px',\n      '--slice-radius-lg': '8px',\n      '--slice-shadow-sm': '0 2px 6px rgb(0 0 0 / 0.45)',\n      '--slice-action-radius': '6px',\n      '--slice-action-border-color': 'rgb(255 255 255 / 0.12)',\n      '--slice-action-shadow': 'none',\n      '--slice-action-ripple-display': 'none',\n    },\n  },\n  soft: {\n    label: 'Soft SaaS',\n    density: 'comfortable',\n    vars: {\n      '--font-primary-color': '#0f172a',\n      '--font-secondary-color': '#475569',\n      '--primary-color': '#2563eb',\n      '--primary-color-rgb': '37, 99, 235',\n      '--primary-background-color': '#f4f7fb',\n      '--primary-color-contrast': '#ffffff',\n      '--primary-color-readable': '#1d4ed8',\n      '--secondary-background-color': '#e9f1fb',\n      '--slice-surface': '#f4f7fb',\n      '--slice-surface-raised': '#ffffff',\n      '--slice-surface-subtle': '#edf2f8',\n      '--slice-border-width': '1px',\n      '--slice-border-color': 'rgb(15 23 42 / 0.10)',\n      '--slice-radius-sm': '10px',\n      '--slice-radius-md': '14px',\n      '--slice-radius-lg': '18px',\n      '--slice-shadow-sm': '0 6px 20px rgb(15 23 42 / 0.08)',\n      '--slice-action-radius': '9999px',\n      '--slice-action-border-color': 'transparent',\n      '--slice-action-shadow': '0 3px 10px -2px rgb(37 99 235 / 0.35)',\n      '--slice-action-ripple-display': 'block',\n    },\n  },\n  custom: {\n    label: 'Custom Coral Brand',\n    density: null,\n    vars: {\n      '--font-primary-color': '#1f1613',\n      '--font-secondary-color': '#6b534a',\n      '--primary-color': '#e14d2a',\n      '--primary-color-rgb': '225, 77, 42',\n      '--primary-background-color': '#fffaf5',\n      '--primary-color-contrast': '#ffffff',\n      '--primary-color-readable': '#b93815',\n      '--secondary-background-color': '#fceee3',\n      '--slice-surface': '#fffaf5',\n      '--slice-surface-raised': '#ffffff',\n      '--slice-surface-subtle': '#fceee3',\n      '--slice-border-width': '2px',\n      '--slice-border-color': '#1f1613',\n      '--slice-radius-sm': '6px',\n      '--slice-radius-md': '10px',\n      '--slice-radius-lg': '14px',\n      '--slice-shadow-sm': '3px 3px 0 #1f1613',\n      '--slice-action-radius': '10px',\n      '--slice-action-border-color': '#1f1613',\n      '--slice-action-shadow': '3px 3px 0 #1f1613',\n      '--slice-action-ripple-display': 'none',\n    },\n  },\n};\n\nconst ALL_KEYS = [...new Set(Object.values(THEMES).flatMap((t) => Object.keys(t.vars)))];\nconst root = document.createElement('div');\nroot.style.cssText = 'display:flex;flex-direction:column;gap:12px;';\n\nconst bar = document.createElement('div');\nbar.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;';\n\nconst stage = document.createElement('div');\nstage.style.cssText = 'display:flex;flex-direction:column;gap:12px;padding:16px;border-radius:var(--slice-radius-lg,12px);background:var(--slice-surface,var(--primary-background-color));color:var(--font-primary-color);border:var(--slice-border-width,1px) solid var(--slice-border-color,rgba(0,0,0,0.12));';\n\nconst buttons = new Map();\nconst apply = (id) => {\n  const theme = THEMES[id];\n  for (const k of ALL_KEYS) stage.style.removeProperty(k);\n  for (const [k, v] of Object.entries(theme.vars)) stage.style.setProperty(k, v);\n  if (theme.density) stage.setAttribute('data-slice-density', theme.density);\n  else stage.removeAttribute('data-slice-density');\n  for (const [k, b] of buttons) b.variant = k === id ? 'filled' : 'outlined';\n};\n\nfor (const [id, theme] of Object.entries(THEMES)) {\n  const btn = await slice.build('Button', {\n    value: theme.label,\n    size: 'sm',\n    variant: id === 'linear' ? 'filled' : 'outlined',\n    onClick: () => apply(id),\n  });\n  buttons.set(id, btn);\n  bar.appendChild(btn);\n}\n\nconst controls = document.createElement('div');\ncontrols.style.cssText = 'display:flex;flex-wrap:wrap;align-items:center;gap:10px;';\nconst cta = await slice.build('Button', { value: 'Deploy theme' });\nconst field = await slice.build('Input', { value: 'MyBrand.css' });\nconst select = await slice.build('Select', {\n  options: [{ label: 'Light mode', value: 'light' }, { label: 'Dark mode', value: 'dark' }],\n  selected: 'dark',\n});\nconst badge = await slice.build('Badge', { value: 'Token-driven', tone: 'primary', variant: 'subtle' });\ncontrols.append(cta, field, select, badge);\n\nconst card = await slice.build('Card', {\n  title: 'Pure CSS preset contract',\n  text: 'Swap colors, borders, radii, shadows, and density from one theme file without touching component stylesheets.',\n  variant: 'elevated',\n});\n\nstage.append(controls, card);\nroot.append(bar, stage);\napply('linear');\nreturn root;",
      run: async function (component, slice, document, mount) {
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
}
    }
  ];
  }

  async init() {
    this.markdownPath = "guides/theme-presets.md";
    this.markdownContent = "---\ntitle: Using and Creating CSS Theme Presets\nroute: /docs/guides/theme-presets\nnavLabel: CSS theme presets\nsection: Guides\ngroup: Applications\norder: 4\ndescription: Practical guide for AI agents and developers on discovering, installing, and switching official Slice.js CSS theme presets, and authoring compliant custom presets using the three-tier token contract.\ncomponent: ThemePresetsDocumentation\ngenerate: true\ntags: [guide, presets, css, themes, agents, skinning, tokens, custom-theme, theme-creator, design-system]\n---\n\n# Using and Creating CSS Theme Presets\n\n## Overview\n\nSlice.js Components ship a catalog of **standalone, pure-CSS theme presets** under `src/public/Themes/presets/`. Each preset is a single `.css` file that defines the full three-tier Slice.js token contract (colors, surfaces, borders, radii, elevation, density, typography, focus rings, motion, z-index layers, family hooks, and responsive touch/a11y media queries).\n\nDropping one preset file into a Slice.js app reskins all Visual components automatically — with **zero JavaScript changes** and **zero edits to installed component stylesheets**.\n\nThis guide is written as a direct playbook for both **AI agents** (reading via MCP or `slice docs`) and **developers**:\n\n1. **Part 1** explains how to fetch, install, configure, and switch official CSS presets.\n2. **Part 2** explains how to author a compliant custom CSS preset from scratch (or contribute a new preset to `slicejs-components`).\n\n---\n\n## Part 1 — Consuming an Official CSS Preset\n\n### Step 1: Pick a preset from the catalog\n\nEvery official preset CSS file is publicly accessible over HTTP from two URLs:\n\n```text\n# Canonical GitHub raw source (recommended for pinning or CI)\nhttps://raw.githubusercontent.com/VKneider/slicejs-components/master/src/public/Themes/presets/<id>.css\n\n# Deployed static mirror on Slice.js Components\nhttps://components.slicejs.com/Themes/presets/<id>.css\n```\n\nRelated public token references for agents:\n\n```text\n# Canonical base themes (Light / Dark)\nhttps://raw.githubusercontent.com/VKneider/slicejs-components/master/src/public/Themes/LIGHT.css\nhttps://raw.githubusercontent.com/VKneider/slicejs-components/master/src/public/Themes/DARK.css\n\n# Machine-readable canonical token contract (all required Tier 1 / Tier 2 token names)\nhttps://raw.githubusercontent.com/VKneider/slicejs-components/master/scripts/token-contract.mjs\n```\n\nAll presets are self-contained and validated by `tokenContract.test.js`.\n\n#### Signature aesthetics\n\n| Preset file (`<id>.css`) | Mode | Structural style | Visual character |\n| --- | --- | --- | --- |\n| `glassmorphism.css` | Light | `glassmorphism` | Apple Liquid Glass — frosted blur (`18px`/`26px`), specular rims, aurora backdrop, Slice violet |\n| `glassmorphism-dark.css` | Dark | `glassmorphism-dark` | Midnight Liquid Glass — deep frosted panels, crisp white specular hairlines, dark aurora backdrop |\n| `sticker-book.css` | Light | `sticker-book` | Playful neo-brutalist — `2px` ink outlines, hard zero-blur offset shadows, mechanical press |\n| `claymorphism.css` | Light | `claymorphism` | Inflated 3D clay surfaces, dual inner gloss/shade shadows, plump radii & pill actions |\n| `swiss-editorial.css` | Light | `swiss-editorial` | Architectural `0–2px` corners, flat cards, monochrome ink & serif display |\n| `linear-enterprise.css` | Dark | `compact` | Layered dark slate hierarchy, compact `0.875` density (`28/35/42px` controls), crisp indigo |\n| `soft-saas.css` | Light | `soft-saas` | Airy cloud surfaces, cobalt pill actions (`9999px`), soft multi-layer shadows |\n| `cyber-terminal.css` | Dark | `cyber-terminal` | OLED obsidian `#05070a`, phosphor green `#22c55e`, 100% monospace, sharp `2px` corners |\n| `warm-craft.css` | Light | `warm-craft` | Warm parchment `#faf6f0`, terracotta `#9a3412` & boutique serif display |\n\n#### Production systems\n\n| Preset file (`<id>.css`) | Mode | Structural style | Visual character |\n| --- | --- | --- | --- |\n| `vercel-light.css` | Light | `sharp` | Stark monochrome engineering minimalism & crisp `1px` hairlines |\n| `vercel-dark.css` | Dark | `sharp` | True black OLED canvas, stark white ink & hairline borders |\n| `supabase-light.css` | Light | `compact` | Clean developer light surfaces with crisp emerald accents |\n| `supabase-dark.css` | Dark | `compact` | Charcoal database studio paired with vibrant emerald green |\n| `stripe-fintech.css` | Light | `soft-saas` | Blurple `#635bff`, deep navy ink & luminous fintech elevation |\n| `claude-light.css` | Light | `warm-craft` | Warm ivory paper, terracotta ink & calm editorial hierarchy |\n| `claude-dark.css` | Dark | `warm-craft` | Warm stone charcoal (zero cold blue) with soft terracotta |\n| `notion-light.css` | Light | `e-ink-paper` | Distraction-free digital paper, zero shadows & warm charcoal ink |\n| `notion-dark.css` | Dark | `e-ink-paper` | Quiet matte charcoal paper, flat borders & calm azure accents |\n| `shopify-polaris.css` | Light | `polaris-tactile` | Commerce admin clarity — cool canvas, tactile bevels & merchant green |\n| `duolingo-playful.css` | Light | `gamified-3d` | Gamified 3D keycap buttons, feather green & bouncy tactile feedback |\n| `material-expressive.css` | Light | `material-expressive` | Material 3 tonal surfaces, expressive pill controls & dynamic indigo |\n\n#### Developer & industry themes\n\n| Preset file (`<id>.css`) | Category | Mode | Structural style | Visual character |\n| --- | --- | --- | --- | --- |\n| `catppuccin-latte.css` | Developer | Light | `soft-saas` | Soothing pastel light canvas with mauve primary & sapphire secondary |\n| `catppuccin-mocha.css` | Developer | Dark | `compact` | Cozy dark espresso surfaces with mauve & sky pastels |\n| `tokyo-night.css` | Developer | Dark | `compact` | Midnight indigo skies lit by electric blue, purple & cyan |\n| `nord-light.css` | Developer | Light | `default` | Arctic Snow Storm surfaces with calm frost-blue hierarchy |\n| `nord-dark.css` | Developer | Dark | `default` | Polar Night slate blues & crisp arctic frost accents |\n| `rose-pine.css` | Developer | Dark | `warm-craft` | Low-fatigue nocturnal plum with warm rose, iris & foam accents |\n| `neumorphism-soft.css` | Industry | Light | `neumorphism` | Extruded monochromatic Soft UI with recessed fields & tactile pillows |\n| `healthcare-clinical.css` | Industry | Light | `soft-saas` | Calm clinical whites, medical sky blue & healing teal surfaces |\n| `luxury-obsidian.css` | Industry | Dark | `swiss-editorial` | Obsidian dark mode, champagne gold borders & serif display |\n| `high-contrast-light.css` | Industry | Light | `high-contrast-aaa` | WCAG AAA light theme — `2px` ink borders & `3px` focus ring |\n| `high-contrast-dark.css` | Industry | Dark | `high-contrast-aaa` | WCAG AAA dark theme — pure black, bright borders & yellow focus |\n\n### Step 2: Fetch and place the preset flat inside `src/public/Themes/`\n\n> Note: `slice get` installs Visual and Service components only — it does not install CSS themes. Fetch the `.css` file directly over HTTP (or copy it from a local checkout), and if you are in an offline environment without HTTP access, use the complete standalone starter template in Part 2.\n\nDownload or copy the chosen `.css` file **directly** into your application's `src/public/Themes/` directory (never inside a nested subfolder). You may keep the slug name or rename it to match your app's naming convention:\n\n```bash title=\"Fetch an official preset directly into src/public/Themes/\"\ncurl -fsSL https://raw.githubusercontent.com/VKneider/slicejs-components/master/src/public/Themes/presets/linear-enterprise.css \\\n  -o src/public/Themes/LinearEnterprise.css\n```\n\n```text\nsrc/\n  public/\n    Themes/\n      LinearEnterprise.css   # fetched from presets/linear-enterprise.css\n      SoftSaaS.css           # fetched from presets/soft-saas.css\n```\n\n:::warning\n`ThemeManager.applyTheme(name)` strictly validates theme names against `/^[A-Za-z0-9_-]+$/` and fetches `${slice.paths.themes}/${name}.css`. Passing a nested path like `\"presets/linear-enterprise\"` or including `.css` fails with `Invalid theme name`. Always place theme files flat under `src/public/Themes/` and reference only the basename without `.css`.\n:::\n\n### Step 3: Activate it in `src/sliceConfig.json`\n\nPoint `themeManager.defaultTheme` to the filename (without `.css`) and verify `paths.themes` is `\"/Themes\"`:\n\n```json title=\"src/sliceConfig.json\"\n{\n  \"stylesManager\": {\n    \"requestedStyles\": [\"sliceStyles\"]\n  },\n  \"themeManager\": {\n    \"enabled\": true,\n    \"defaultTheme\": \"LinearEnterprise\",\n    \"saveThemeLocally\": true,\n    \"useBrowserTheme\": false\n  },\n  \"paths\": {\n    \"themes\": \"/Themes\",\n    \"styles\": \"/Styles\"\n  }\n}\n```\n\n- `stylesManager.requestedStyles` loads `src/public/Styles/sliceStyles.css` first; `ThemeManager` injects the active theme stylesheet after it so theme tokens always win.\n- If `useBrowserTheme: true` is enabled, `ThemeManager` auto-switches between `'Light'` and `'Dark'` when `prefers-color-scheme` changes (unless the user saved a manual theme in `localStorage` under `sliceTheme`). Keep `useBrowserTheme: false` if your app does not ship `Light.css` and `Dark.css`.\n\n### Step 4: Switch presets at runtime\n\nUse `slice.setTheme(name)` programmatically, or mount [`ThemeSwitcher`](/docs/input/theme-switcher) for a multi-theme control:\n\n```javascript title=\"Switch between installed presets at runtime\"\n// Programmatic switch (async: fetches and caches /Themes/SoftSaaS.css once per session)\nawait slice.setTheme('SoftSaaS');\nconsole.log(slice.theme); // \"SoftSaaS\"\n\n// UI switcher cycling through any registered theme files in src/public/Themes/\nconst switcher = await slice.build('ThemeSwitcher', {\n  label: 'Theme',\n  themes: ['LinearEnterprise', 'SoftSaaS', 'Glassmorphism'],\n  display: {\n    LinearEnterprise: { label: 'Linear Dark', icon: 'moon' },\n    SoftSaaS: { label: 'Soft Light', icon: 'sun' },\n    Glassmorphism: { label: 'Liquid Glass', icon: 'palette' },\n  },\n});\n```\n\nWhen a theme is applied, `ThemeManager` automatically:\n1. Sets `data-slice-theme=\"<ThemeName>\"` on `<html>` (useful for rare non-variable selectors like `[data-slice-theme=\"LinearEnterprise\"] .brand-logo { filter: invert(1); }`).\n2. Syncs `<meta name=\"theme-color\">` and `<meta name=\"color-scheme\">` from `--primary-background-color`.\n3. Emits `theme:change` on `slice.events` (`{ theme, previous }`).\n\n> Use [`ThemeSelector`](/docs/input/theme-selector) only when your app uses the exact `'LIGHT'` / `'DARK'` pair. For custom or preset theme names, always use [`ThemeSwitcher`](/docs/input/theme-switcher) or call `slice.setTheme()`.\n\n### Live preview: switching presets vs. a custom brand override\n\n:::script label=\"Preset and custom brand token sandbox\" expected=\"three buttons (Linear Dark, Soft SaaS, Custom Coral Brand) that reskin the same Button, Input, Select, Badge, and Card in place via CSS custom properties with zero component CSS edits\"\nconst THEMES = {\n  linear: {\n    label: 'Linear Dark',\n    density: 'compact',\n    vars: {\n      '--font-primary-color': '#f8fafc',\n      '--font-secondary-color': '#94a3b8',\n      '--primary-color': '#6366f1',\n      '--primary-color-rgb': '99, 102, 241',\n      '--primary-background-color': '#0b1120',\n      '--primary-color-contrast': '#ffffff',\n      '--primary-color-readable': '#a5b4fc',\n      '--secondary-background-color': '#162032',\n      '--slice-surface': '#0b1120',\n      '--slice-surface-raised': '#111827',\n      '--slice-surface-subtle': '#162032',\n      '--slice-border-width': '1px',\n      '--slice-border-color': 'rgb(148 163 184 / 0.22)',\n      '--slice-radius-sm': '4px',\n      '--slice-radius-md': '6px',\n      '--slice-radius-lg': '8px',\n      '--slice-shadow-sm': '0 2px 6px rgb(0 0 0 / 0.45)',\n      '--slice-action-radius': '6px',\n      '--slice-action-border-color': 'rgb(255 255 255 / 0.12)',\n      '--slice-action-shadow': 'none',\n      '--slice-action-ripple-display': 'none',\n    },\n  },\n  soft: {\n    label: 'Soft SaaS',\n    density: 'comfortable',\n    vars: {\n      '--font-primary-color': '#0f172a',\n      '--font-secondary-color': '#475569',\n      '--primary-color': '#2563eb',\n      '--primary-color-rgb': '37, 99, 235',\n      '--primary-background-color': '#f4f7fb',\n      '--primary-color-contrast': '#ffffff',\n      '--primary-color-readable': '#1d4ed8',\n      '--secondary-background-color': '#e9f1fb',\n      '--slice-surface': '#f4f7fb',\n      '--slice-surface-raised': '#ffffff',\n      '--slice-surface-subtle': '#edf2f8',\n      '--slice-border-width': '1px',\n      '--slice-border-color': 'rgb(15 23 42 / 0.10)',\n      '--slice-radius-sm': '10px',\n      '--slice-radius-md': '14px',\n      '--slice-radius-lg': '18px',\n      '--slice-shadow-sm': '0 6px 20px rgb(15 23 42 / 0.08)',\n      '--slice-action-radius': '9999px',\n      '--slice-action-border-color': 'transparent',\n      '--slice-action-shadow': '0 3px 10px -2px rgb(37 99 235 / 0.35)',\n      '--slice-action-ripple-display': 'block',\n    },\n  },\n  custom: {\n    label: 'Custom Coral Brand',\n    density: null,\n    vars: {\n      '--font-primary-color': '#1f1613',\n      '--font-secondary-color': '#6b534a',\n      '--primary-color': '#e14d2a',\n      '--primary-color-rgb': '225, 77, 42',\n      '--primary-background-color': '#fffaf5',\n      '--primary-color-contrast': '#ffffff',\n      '--primary-color-readable': '#b93815',\n      '--secondary-background-color': '#fceee3',\n      '--slice-surface': '#fffaf5',\n      '--slice-surface-raised': '#ffffff',\n      '--slice-surface-subtle': '#fceee3',\n      '--slice-border-width': '2px',\n      '--slice-border-color': '#1f1613',\n      '--slice-radius-sm': '6px',\n      '--slice-radius-md': '10px',\n      '--slice-radius-lg': '14px',\n      '--slice-shadow-sm': '3px 3px 0 #1f1613',\n      '--slice-action-radius': '10px',\n      '--slice-action-border-color': '#1f1613',\n      '--slice-action-shadow': '3px 3px 0 #1f1613',\n      '--slice-action-ripple-display': 'none',\n    },\n  },\n};\n\nconst ALL_KEYS = [...new Set(Object.values(THEMES).flatMap((t) => Object.keys(t.vars)))];\nconst root = document.createElement('div');\nroot.style.cssText = 'display:flex;flex-direction:column;gap:12px;';\n\nconst bar = document.createElement('div');\nbar.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;';\n\nconst stage = document.createElement('div');\nstage.style.cssText = 'display:flex;flex-direction:column;gap:12px;padding:16px;border-radius:var(--slice-radius-lg,12px);background:var(--slice-surface,var(--primary-background-color));color:var(--font-primary-color);border:var(--slice-border-width,1px) solid var(--slice-border-color,rgba(0,0,0,0.12));';\n\nconst buttons = new Map();\nconst apply = (id) => {\n  const theme = THEMES[id];\n  for (const k of ALL_KEYS) stage.style.removeProperty(k);\n  for (const [k, v] of Object.entries(theme.vars)) stage.style.setProperty(k, v);\n  if (theme.density) stage.setAttribute('data-slice-density', theme.density);\n  else stage.removeAttribute('data-slice-density');\n  for (const [k, b] of buttons) b.variant = k === id ? 'filled' : 'outlined';\n};\n\nfor (const [id, theme] of Object.entries(THEMES)) {\n  const btn = await slice.build('Button', {\n    value: theme.label,\n    size: 'sm',\n    variant: id === 'linear' ? 'filled' : 'outlined',\n    onClick: () => apply(id),\n  });\n  buttons.set(id, btn);\n  bar.appendChild(btn);\n}\n\nconst controls = document.createElement('div');\ncontrols.style.cssText = 'display:flex;flex-wrap:wrap;align-items:center;gap:10px;';\nconst cta = await slice.build('Button', { value: 'Deploy theme' });\nconst field = await slice.build('Input', { value: 'MyBrand.css' });\nconst select = await slice.build('Select', {\n  options: [{ label: 'Light mode', value: 'light' }, { label: 'Dark mode', value: 'dark' }],\n  selected: 'dark',\n});\nconst badge = await slice.build('Badge', { value: 'Token-driven', tone: 'primary', variant: 'subtle' });\ncontrols.append(cta, field, select, badge);\n\nconst card = await slice.build('Card', {\n  title: 'Pure CSS preset contract',\n  text: 'Swap colors, borders, radii, shadows, and density from one theme file without touching component stylesheets.',\n  variant: 'elevated',\n});\n\nstage.append(controls, card);\nroot.append(bar, stage);\napply('linear');\nreturn root;\n:::\n\n### Special cases: Glassmorphism backdrops, Google Fonts & subtree density\n\n- **Glassmorphism blur (`glassmorphism.css`, `glassmorphism-dark.css`):** Translucent surfaces (`--slice-surface-blur`, `--slice-overlay-blur`) only look frosted when there is color or imagery behind them. Both presets ship a subtle `body` radial-gradient backdrop. If your app overrides `body { background: ... }`, keep a textured or gradient background behind glass panels.\n- **External fonts:** Several signature presets include `@import url(\"https://fonts.googleapis.com/...\")` at the top of the file. If your app enforces a strict CSP (`style-src 'self'`, `font-src 'self'`), remove the `@import` line and either self-host the font files in `src/public/` or keep the system font stack fallback.\n- **Per-section density:** You can keep a comfortable global theme while tightening a dense toolbar or data table with `data-slice-density`:\n\n```html title=\"Override density on a single subtree\"\n<section data-slice-density=\"compact\">\n  <!-- Controls inside resolve to 28px / 35px / 42px on desktop and still scale up on touch -->\n</section>\n```\n\n---\n\n## Part 2 — Creating Your Own CSS Theme Preset\n\nWhen creating a custom theme for a brand or product, **always declare tokens on `:root`** (never on `body`), and save the file at `src/public/Themes/<YourTheme>.css`.\n\n### Minimal override vs. complete standalone preset\n\n- **App-only minimal theme:** If your app loads `src/public/Styles/sliceStyles.css`, defining the 15 required color tokens plus the specific `--slice-*` overrides you want to change is enough — `sliceStyles.css` supplies the base structural and media-query defaults.\n- **Complete standalone preset (recommended for agents & reusable themes):** Define the **full canonical token contract** in one `.css` file so the theme works identically across any Slice.js app, passes `tokenContract.test.js`, and matches the exact output of `/theme-creator`.\n\n### The 5 required sections of a compliant preset\n\n#### 1. The 15 required colors + recommended companions\n\nEvery theme **must** define these 15 core variables:\n\n| Group | Required variables |\n| --- | --- |\n| **Text** | `--font-primary-color`, `--font-secondary-color` |\n| **Primary** | `--primary-color`, `--primary-background-color`, `--primary-color-contrast`, `--primary-color-shade` |\n| **Secondary & surfaces** | `--secondary-color`, `--secondary-background-color`, `--secondary-color-contrast`, `--tertiary-background-color` |\n| **Semantic & neutral** | `--success-color`, `--warning-color`, `--danger-color`, `--medium-color`, `--disabled-color` |\n\nPair them with the **13 recommended companions** so tinted badges, alerts, callouts, and `rgba()` borders maintain ≥ 4.5:1 readability:\n\n- Raw RGB triplets (comma-separated numbers only, **not** `rgb(...)`): `--primary-color-rgb: 99, 102, 241;`, `--secondary-color-rgb: 34, 197, 94;`\n- Info & status contrasts: `--info-color`, `--info-contrast`, `--success-contrast`, `--warning-contrast`, `--danger-contrast`, `--medium-contrast`\n- Readable tones on tinted backgrounds: `--primary-color-readable`, `--success-color-readable`, `--warning-color-readable`, `--danger-color-readable`, `--info-color-readable` (use `color-mix(in srgb, var(--<tone>-color) 88%, #fff)` on dark themes or `... 72%, #000` on light themes).\n\n#### 2. Tier 1 — System structural tokens (`--slice-*`)\n\n| Group | Tokens | Guidance |\n| --- | --- | --- |\n| **Surfaces** | `--slice-surface`, `--slice-surface-raised`, `--slice-surface-subtle`, `--slice-scrim`, `--slice-surface-blur` | Set `--slice-surface-blur: none;` unless building a frosted-glass theme. |\n| **Borders** | `--slice-border-width`, `--slice-border-raised`, `--slice-border-color`, `--slice-border-color-strong`, `--slice-border-color-subtle` | Raise `--slice-border-width: 2px;` for neo-brutalist or AAA high-contrast skins. |\n| **Radii** | `--slice-radius-xs`, `sm`, `md`, `lg`, `xl`, `full` | Keep a monotonic scale (e.g. `0/2/4/6/8px` sharp, `4/6/8/12/16px` standard, `10/14/18/24/28px` soft/clay). |\n| **Elevation** | `--slice-shadow-xs`, `sm`, `md`, `lg` (+ `--card-shadow: var(--slice-shadow-sm)`) | Use `none` for editorial/paper themes, hard `Xpx Ypx 0` offsets for brutalism, or soft diffused shadows for SaaS. |\n| **Control rhythm** | `--slice-density`, `--slice-control-height-sm\\|md\\|lg`, `--slice-control-px-sm\\|md\\|lg`, `--slice-control-gap-sm\\|md\\|lg`, `--slice-control-font-sm\\|md\\|lg`, `--slice-field-font-min`, `--slice-touch-target` | Always compute heights as `calc(2rem * var(--slice-density))`, `calc(2.5rem * var(--slice-density))`, `calc(3rem * var(--slice-density))` so sibling controls stay pixel-aligned. |\n| **Container rhythm** | `--slice-gutter`, `--slice-surface-pad-sm\\|md\\|lg` | Controls page/card spacing and narrows automatically under `@media (max-width: 640px)`. |\n| **Typography** | `--slice-font-sans`, `--slice-font-display`, `--slice-font-mono`, `--slice-text-xs\\|sm\\|md\\|lg\\|heading`, `--slice-font-weight-medium\\|semibold\\|bold` | Cap font weights at `700` (avoid synthetic bold `800`/`900`). |\n| **Focus & states** | `--slice-focus-ring-color`, `--slice-focus-ring-width`, `--slice-focus-ring-offset`, `--slice-focus-shadow`, `--slice-disabled-opacity` | Keep focus visibly distinguishable on both light and dark surfaces. |\n| **Motion** | `--slice-duration-fast`, `base`, `slow`, `--slice-ease-standard` | Must collapse to `0.01ms` under `@media (prefers-reduced-motion: reduce)`. |\n| **Z-index** | `--slice-z-sticky` (`100`), `fixed` (`200`), `dropdown` (`1000`), `modal` (`2000`), `tooltip` (`3000`), `toast` (`4000`) | Keep the canonical stacking order so tooltips and toasts never hide behind modals. |\n\n#### 3. Tier 2 — Family tokens (Fields, Actions, Overlays)\n\nTier 2 separates **non-passthrough defaults** (declared on `:root` in every theme) from **pass-through overrides** (only declare these when a family should intentionally diverge from Tier 1):\n\n| Family | Always declare on `:root` (non-passthrough) | Optional override hooks (pass-through) |\n| --- | --- | --- |\n| **Fields** (`Input`, `Select`, `Textarea`, `DatePicker`, `ColorPicker`) | `--slice-field-shadow` (`none`) | `--slice-field-bg`, `--slice-field-border-width`, `--slice-field-border-color`, `--slice-field-border-hover`, `--slice-field-border-focus`, `--slice-field-radius`, `--slice-field-focus-shadow` |\n| **Actions** (`Button`, `DropDown` trigger, `Pagination`) | `--slice-action-border-color`, `--slice-action-shadow`, `--slice-action-shadow-hover`, `--slice-action-shadow-active`, `--slice-action-hover-transform`, `--slice-action-active-transform`, `--slice-action-ripple-display` (`block` or `none`) | `--slice-action-border-width`, `--slice-action-radius` (e.g. `9999px` for pill buttons) |\n| **Overlays** (`Card`, `Modal`, menus, `TourOverlay`, `ToolTip`) | *(none)* | `--slice-overlay-bg`, `--slice-overlay-border-width`, `--slice-overlay-border-color`, `--slice-overlay-radius`, `--slice-overlay-shadow`, `--slice-overlay-blur` |\n\n#### 4 & 5. Subtree density + 3 mandatory responsive & accessibility media blocks\n\nEvery standalone preset must end with `[data-slice-density]` rules plus the three canonical media blocks:\n- `@media (pointer: coarse)` — expands controls to `40 / 44 / 52px`, sets `--slice-touch-target: 2.75rem`, and locks `--slice-field-font-min: 1rem` (`16px`) to prevent iOS Safari input auto-zoom.\n- `@media (max-width: 640px)` — tightens `--slice-gutter`, `--slice-surface-pad-md`, and `--slice-surface-pad-lg`.\n- `@media (prefers-reduced-motion: reduce)` — sets `--slice-duration-fast|base|slow: 0.01ms`.\n\n### Copy-paste starter template for a custom preset\n\n:::details title=\"Complete standalone custom preset template (src/public/Themes/MyBrand.css)\"\n```css title=\"src/public/Themes/MyBrand.css\"\n/* MyBrand — Custom Slice.js Theme Preset (light mode) */\n\n:root {\n  /* 1. Required 15 colors */\n  --font-primary-color: #111827;\n  --font-secondary-color: #4b5563;\n\n  --primary-color: #2563eb;\n  --primary-background-color: #f8fafc;\n  --primary-color-contrast: #ffffff;\n  --primary-color-shade: #1d4ed8;\n\n  --secondary-color: #0d9488;\n  --secondary-background-color: #f1f5f9;\n  --secondary-color-contrast: #ffffff;\n  --tertiary-background-color: #e2e8f0;\n\n  --success-color: #059669;\n  --warning-color: #d97706;\n  --danger-color: #dc2626;\n  --medium-color: #64748b;\n  --disabled-color: #cbd5e1;\n\n  /* Recommended color companions */\n  --primary-color-rgb: 37, 99, 235;\n  --secondary-color-rgb: 13, 148, 136;\n  --info-color: #0284c7;\n  --info-contrast: #ffffff;\n  --success-contrast: #ffffff;\n  --warning-contrast: #ffffff;\n  --danger-contrast: #ffffff;\n  --medium-contrast: #ffffff;\n\n  --primary-color-readable: color-mix(in srgb, var(--primary-color) 88%, #000);\n  --success-color-readable: color-mix(in srgb, var(--success-color) 72%, #000);\n  --warning-color-readable: color-mix(in srgb, var(--warning-color) 66%, #000);\n  --danger-color-readable: color-mix(in srgb, var(--danger-color) 84%, #000);\n  --info-color-readable: color-mix(in srgb, var(--info-color) 72%, #000);\n\n  /* 2. Tier 1 — Surfaces, borders, radii, elevation */\n  --slice-surface: var(--primary-background-color);\n  --slice-surface-raised: #ffffff;\n  --slice-surface-subtle: var(--secondary-background-color);\n  --slice-scrim: rgb(15 23 42 / 0.5);\n  --slice-surface-blur: none;\n\n  --slice-border-width: 1px;\n  --slice-border-raised: rgba(var(--primary-color-rgb), 0.16);\n  --slice-border-color: #e2e8f0;\n  --slice-border-color-strong: #94a3b8;\n  --slice-border-color-subtle: color-mix(in srgb, var(--font-primary-color) 10%, transparent);\n\n  --slice-radius-xs: 4px;\n  --slice-radius-sm: 6px;\n  --slice-radius-md: 8px;\n  --slice-radius-lg: 12px;\n  --slice-radius-xl: 16px;\n  --slice-radius-full: 9999px;\n\n  --slice-shadow-xs: 0 1px 2px rgb(15 23 42 / 0.06);\n  --slice-shadow-sm: 0 1px 3px rgb(15 23 42 / 0.08), 0 2px 8px rgb(15 23 42 / 0.06);\n  --slice-shadow-md: 0 4px 12px rgb(15 23 42 / 0.10), 0 12px 28px -8px rgb(15 23 42 / 0.14);\n  --slice-shadow-lg: 0 8px 24px rgb(15 23 42 / 0.14), 0 24px 60px -16px rgb(15 23 42 / 0.20);\n  --card-shadow: var(--slice-shadow-sm);\n\n  /* Tier 1 — Responsive control & container rhythm */\n  --slice-density: 1;\n  --slice-control-height-sm: calc(2rem * var(--slice-density));\n  --slice-control-height-md: calc(2.5rem * var(--slice-density));\n  --slice-control-height-lg: calc(3rem * var(--slice-density));\n  --slice-control-px-sm: 0.625rem;\n  --slice-control-px-md: 0.75rem;\n  --slice-control-px-lg: 1rem;\n  --slice-control-gap-sm: 0.375rem;\n  --slice-control-gap-md: 0.5rem;\n  --slice-control-gap-lg: 0.625rem;\n  --slice-control-font-sm: 0.8125rem;\n  --slice-control-font-md: 0.875rem;\n  --slice-control-font-lg: 1rem;\n  --slice-field-font-min: 0px;\n  --slice-touch-target: 2rem;\n\n  --slice-gutter: clamp(0.75rem, 2vw, 1.5rem);\n  --slice-surface-pad-sm: 0.75rem;\n  --slice-surface-pad-md: 1rem;\n  --slice-surface-pad-lg: 1.5rem;\n\n  /* Tier 1 — Typography, focus, motion, z-index */\n  --slice-font-sans: system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;\n  --slice-font-display: var(--slice-font-sans);\n  --slice-font-mono: ui-monospace, \"Cascadia Code\", Consolas, monospace;\n  --slice-text-xs: 0.75rem;\n  --slice-text-sm: 0.8125rem;\n  --slice-text-md: 0.875rem;\n  --slice-text-lg: 1rem;\n  --slice-text-heading: clamp(1.05rem, 0.98rem + 0.35vw, 1.25rem);\n  --slice-font-weight-medium: 500;\n  --slice-font-weight-semibold: 600;\n  --slice-font-weight-bold: 700;\n\n  --slice-focus-ring-color: var(--primary-color);\n  --slice-focus-ring-width: 2px;\n  --slice-focus-ring-offset: 2px;\n  --slice-focus-shadow: 0 0 0 3px color-mix(in srgb, var(--slice-focus-ring-color) 22%, transparent);\n  --slice-disabled-opacity: 0.55;\n\n  --slice-duration-fast: 120ms;\n  --slice-duration-base: 200ms;\n  --slice-duration-slow: 300ms;\n  --slice-ease-standard: cubic-bezier(0.2, 0.8, 0.2, 1);\n\n  --slice-z-sticky: 100;\n  --slice-z-fixed: 200;\n  --slice-z-dropdown: 1000;\n  --slice-z-modal: 2000;\n  --slice-z-tooltip: 3000;\n  --slice-z-toast: 4000;\n\n  /* 3. Tier 2 — Family defaults (plus optional overrides like --slice-action-radius) */\n  --slice-field-shadow: none;\n  --slice-action-border-color: transparent;\n  --slice-action-shadow: none;\n  --slice-action-shadow-hover: none;\n  --slice-action-shadow-active: none;\n  --slice-action-hover-transform: none;\n  --slice-action-active-transform: translateY(1px);\n  --slice-action-ripple-display: block;\n}\n\n/* 4. Subtree density */\n[data-slice-density] {\n  --slice-control-height-sm: calc(2rem * var(--slice-density));\n  --slice-control-height-md: calc(2.5rem * var(--slice-density));\n  --slice-control-height-lg: calc(3rem * var(--slice-density));\n}\n[data-slice-density=\"compact\"] { --slice-density: 0.875; }\n[data-slice-density=\"comfortable\"] { --slice-density: 1.1; }\n\n/* 5. Responsive touch ergonomics, mobile gutters & reduced motion */\n@media (pointer: coarse) {\n  :root,\n  [data-slice-density] {\n    --slice-control-height-sm: calc(2.5rem * var(--slice-density));\n    --slice-control-height-md: calc(2.75rem * var(--slice-density));\n    --slice-control-height-lg: calc(3.25rem * var(--slice-density));\n    --slice-control-px-sm: 0.75rem;\n    --slice-control-px-md: 0.875rem;\n    --slice-control-px-lg: 1.125rem;\n    --slice-field-font-min: 1rem;\n    --slice-touch-target: 2.75rem;\n  }\n}\n\n@media (max-width: 640px) {\n  :root {\n    --slice-gutter: 0.75rem;\n    --slice-surface-pad-md: 0.875rem;\n    --slice-surface-pad-lg: 1.125rem;\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  :root {\n    --slice-duration-fast: 0.01ms;\n    --slice-duration-base: 0.01ms;\n    --slice-duration-slow: 0.01ms;\n  }\n}\n```\n:::\n\n### Fine-tuning a single component (Tier 3 hooks) & custom app components\n\nAvoid editing installed files under `src/Components/Visual/` — doing so creates local forks that complicate `slice sync`. Instead, target Tier 3 component hooks on the custom-element host inside your theme or app stylesheet:\n\n```css title=\"Customize one component cleanly without forking it\"\n/* Override only Cards inside your MyBrand theme */\nslice-card {\n  --slice-card-radius: var(--slice-radius-xl, 16px);\n  --slice-card-border-color: var(--slice-border-color-strong);\n}\n```\n\nWhen authoring your own app components, consume Tier 1/2 tokens with literal fallbacks so they adapt automatically whenever the active preset changes:\n\n```css title=\"Make custom app components theme-aware\"\nmy-metric-tile {\n  display: block;\n  background: var(--slice-surface-raised, var(--primary-background-color));\n  color: var(--font-primary-color);\n  border: var(--slice-border-width, 1px) solid var(--slice-border-color, #e2e8f0);\n  border-radius: var(--slice-radius-lg, 12px);\n  box-shadow: var(--slice-shadow-sm, none);\n  padding: var(--slice-surface-pad-md, 1rem);\n  font-family: var(--slice-font-sans, system-ui, sans-serif);\n}\n```\n\n### Visual export & contributing a preset to `slicejs-components`\n\n:::tip\nNeed a fast starting point? Open `/theme-creator`, pick any **Design System** or **Style Preset**, tweak colors, density, radii, borders, shadows, or glass blur live, and export a complete contract-compliant CSS file in one click.\n:::\n\nIf you are contributing a new official preset directly inside the `slicejs-components` repository:\n\n1. Register a structural style (if needed) in `STYLE_PRESETS` and the full palette entry in `DESIGN_SYSTEM_PRESETS` inside `src/Components/AppComponents/ThemeCreator/presets.js`.\n2. Generate the standalone CSS file into `src/public/Themes/presets/<id>.css`:\n   ```bash\n   node scripts/generate-preset-themes.mjs\n   ```\n   (The script preserves handcrafted preset files unless `--all` is passed.)\n3. Run the automated token-contract test suite to verify every required token, the three media blocks, and typo guards (`--foo--bar`):\n   ```bash\n   pnpm test\n   ```\n\n---\n\n## Agent Checklist & Common Pitfalls\n\n:::compare left=\"Do\" right=\"Don't\"\n- Copy preset `.css` files **flat** into `src/public/Themes/<Name>.css` and use `<Name>` (matching `/^[A-Za-z0-9_-]+$/`) in `sliceConfig.json`.\n- Declare all theme tokens on `:root`, with raw `R, G, B` triplets for `--primary-color-rgb` and `--secondary-color-rgb`.\n- Use `ThemeSwitcher` with an explicit `themes` array when using preset or custom theme names.\n- Customize aesthetics via Tier 1/2 tokens on `:root` or Tier 3 hooks on `slice-<name>`, keeping installed `Visual/` files unmodified.\n- Include the `[data-slice-density]` rules and all three media blocks (`pointer: coarse`, `max-width: 640px`, `prefers-reduced-motion: reduce`) in standalone presets.\n---\n- Do not pass `\"presets/linear-enterprise\"` or `\"MyBrand.css\"` to `defaultTheme` or `slice.setTheme()` — slashes and dots are rejected by `ThemeManager`.\n- Do not put theme variables on `body`, wrap `--primary-color-rgb` in `rgb(...)`, or invent undocumented `--slice-*` names.\n- Do not use `ThemeSelector` for custom preset lists — it is hardcoded to `'LIGHT'` and `'DARK'`.\n- Do not hardcode hex colors, shadows, or `z-index` values in component CSS, and do not edit files under `src/Components/Visual/` just to change borders or radii.\n- Do not skip `@media (pointer: coarse)` or `--slice-field-font-min: 1rem` — inputs will trigger iOS Safari auto-zoom and fail touch target guidelines.\n:::\n\n### Quick verification loop for agents\n\nAfter installing or creating a preset in a Slice.js app:\n\n1. Confirm `src/public/Themes/<ThemeName>.css` exists and matches `themeManager.defaultTheme` in `src/sliceConfig.json`.\n2. Run `slice doctor` and `slice build` to confirm there are no config or CSS bundling errors.\n3. Verify at runtime that `document.documentElement.getAttribute('data-slice-theme')` equals your theme name and that `--primary-color`, `--slice-surface-raised`, and `--slice-control-height-md` resolve to your expected values.\n\n:::related\n- [Design Tokens and Skinning](/docs/guides/design-tokens) - Deep dive into the three-tier architecture and control rhythm.\n- [ThemeSwitcher](/docs/input/theme-switcher) - Multi-theme cycling control with custom labels and icons.\n- [ThemeSelector](/docs/input/theme-selector) - Binary LIGHT/DARK icon toggle.\n- [CSS Conventions](/docs/internal/css-conventions) - Host scoping, explicit display, and keyframe naming rules.\n:::\n";
    if (true) {
      await this.setupCopyButton();
    }
      {
         const container = this.querySelector('[data-block-id="doc-block-1"]');
         if (container) {
            const code = await slice.build('CodeVisualizer', {
               value: "# Canonical GitHub raw source (recommended for pinning or CI)\nhttps://raw.githubusercontent.com/VKneider/slicejs-components/master/src/public/Themes/presets/<id>.css\n\n# Deployed static mirror on Slice.js Components\nhttps://components.slicejs.com/Themes/presets/<id>.css",
               language: "text"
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
         const container = this.querySelector('[data-block-id="doc-block-2"]');
         if (container) {
            const code = await slice.build('CodeVisualizer', {
               value: "# Canonical base themes (Light / Dark)\nhttps://raw.githubusercontent.com/VKneider/slicejs-components/master/src/public/Themes/LIGHT.css\nhttps://raw.githubusercontent.com/VKneider/slicejs-components/master/src/public/Themes/DARK.css\n\n# Machine-readable canonical token contract (all required Tier 1 / Tier 2 token names)\nhttps://raw.githubusercontent.com/VKneider/slicejs-components/master/scripts/token-contract.mjs",
               language: "text"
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
         const container = this.querySelector('[data-block-id="doc-block-3"]');
         if (container) {
            const lines = ["| Preset file (`<id>.css`) | Mode | Structural style | Visual character |","| --- | --- | --- | --- |","| `glassmorphism.css` | Light | `glassmorphism` | Apple Liquid Glass — frosted blur (`18px`/`26px`), specular rims, aurora backdrop, Slice violet |","| `glassmorphism-dark.css` | Dark | `glassmorphism-dark` | Midnight Liquid Glass — deep frosted panels, crisp white specular hairlines, dark aurora backdrop |","| `sticker-book.css` | Light | `sticker-book` | Playful neo-brutalist — `2px` ink outlines, hard zero-blur offset shadows, mechanical press |","| `claymorphism.css` | Light | `claymorphism` | Inflated 3D clay surfaces, dual inner gloss/shade shadows, plump radii & pill actions |","| `swiss-editorial.css` | Light | `swiss-editorial` | Architectural `0–2px` corners, flat cards, monochrome ink & serif display |","| `linear-enterprise.css` | Dark | `compact` | Layered dark slate hierarchy, compact `0.875` density (`28/35/42px` controls), crisp indigo |","| `soft-saas.css` | Light | `soft-saas` | Airy cloud surfaces, cobalt pill actions (`9999px`), soft multi-layer shadows |","| `cyber-terminal.css` | Dark | `cyber-terminal` | OLED obsidian `#05070a`, phosphor green `#22c55e`, 100% monospace, sharp `2px` corners |","| `warm-craft.css` | Light | `warm-craft` | Warm parchment `#faf6f0`, terracotta `#9a3412` & boutique serif display |"];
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
            const lines = ["| Preset file (`<id>.css`) | Mode | Structural style | Visual character |","| --- | --- | --- | --- |","| `vercel-light.css` | Light | `sharp` | Stark monochrome engineering minimalism & crisp `1px` hairlines |","| `vercel-dark.css` | Dark | `sharp` | True black OLED canvas, stark white ink & hairline borders |","| `supabase-light.css` | Light | `compact` | Clean developer light surfaces with crisp emerald accents |","| `supabase-dark.css` | Dark | `compact` | Charcoal database studio paired with vibrant emerald green |","| `stripe-fintech.css` | Light | `soft-saas` | Blurple `#635bff`, deep navy ink & luminous fintech elevation |","| `claude-light.css` | Light | `warm-craft` | Warm ivory paper, terracotta ink & calm editorial hierarchy |","| `claude-dark.css` | Dark | `warm-craft` | Warm stone charcoal (zero cold blue) with soft terracotta |","| `notion-light.css` | Light | `e-ink-paper` | Distraction-free digital paper, zero shadows & warm charcoal ink |","| `notion-dark.css` | Dark | `e-ink-paper` | Quiet matte charcoal paper, flat borders & calm azure accents |","| `shopify-polaris.css` | Light | `polaris-tactile` | Commerce admin clarity — cool canvas, tactile bevels & merchant green |","| `duolingo-playful.css` | Light | `gamified-3d` | Gamified 3D keycap buttons, feather green & bouncy tactile feedback |","| `material-expressive.css` | Light | `material-expressive` | Material 3 tonal surfaces, expressive pill controls & dynamic indigo |"];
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
         const container = this.querySelector('[data-block-id="doc-block-5"]');
         if (container) {
            const lines = ["| Preset file (`<id>.css`) | Category | Mode | Structural style | Visual character |","| --- | --- | --- | --- | --- |","| `catppuccin-latte.css` | Developer | Light | `soft-saas` | Soothing pastel light canvas with mauve primary & sapphire secondary |","| `catppuccin-mocha.css` | Developer | Dark | `compact` | Cozy dark espresso surfaces with mauve & sky pastels |","| `tokyo-night.css` | Developer | Dark | `compact` | Midnight indigo skies lit by electric blue, purple & cyan |","| `nord-light.css` | Developer | Light | `default` | Arctic Snow Storm surfaces with calm frost-blue hierarchy |","| `nord-dark.css` | Developer | Dark | `default` | Polar Night slate blues & crisp arctic frost accents |","| `rose-pine.css` | Developer | Dark | `warm-craft` | Low-fatigue nocturnal plum with warm rose, iris & foam accents |","| `neumorphism-soft.css` | Industry | Light | `neumorphism` | Extruded monochromatic Soft UI with recessed fields & tactile pillows |","| `healthcare-clinical.css` | Industry | Light | `soft-saas` | Calm clinical whites, medical sky blue & healing teal surfaces |","| `luxury-obsidian.css` | Industry | Dark | `swiss-editorial` | Obsidian dark mode, champagne gold borders & serif display |","| `high-contrast-light.css` | Industry | Light | `high-contrast-aaa` | WCAG AAA light theme — `2px` ink borders & `3px` focus ring |","| `high-contrast-dark.css` | Industry | Dark | `high-contrast-aaa` | WCAG AAA dark theme — pure black, bright borders & yellow focus |"];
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
         const container = this.querySelector('[data-block-id="doc-block-6"]');
         if (container) {
            const code = await slice.build('CodeVisualizer', {
               value: "curl -fsSL https://raw.githubusercontent.com/VKneider/slicejs-components/master/src/public/Themes/presets/linear-enterprise.css \\\n  -o src/public/Themes/LinearEnterprise.css",
               language: "bash"
            });
            if ("Fetch an official preset directly into src/public/Themes/") {
               const label = document.createElement('div');
               label.classList.add('code-block-title');
               label.textContent = "Fetch an official preset directly into src/public/Themes/";
               container.appendChild(label);
            }
            container.appendChild(code);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-7"]');
         if (container) {
            const code = await slice.build('CodeVisualizer', {
               value: "src/\n  public/\n    Themes/\n      LinearEnterprise.css   # fetched from presets/linear-enterprise.css\n      SoftSaaS.css           # fetched from presets/soft-saas.css",
               language: "text"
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
         const container = this.querySelector('[data-block-id="doc-block-8"]');
         if (container) {
            const body = document.createElement('div');
            body.className = 'doc-callout-body';
            body.innerHTML = "<p><code>ThemeManager.applyTheme(name)</code> strictly validates theme names against <code>/^[A-Za-z0-9_-]+$/</code> and fetches <code>${slice.paths.themes}/${name}.css</code>. Passing a nested path like <code>\"presets/linear-enterprise\"</code> or including <code>.css</code> fails with <code>Invalid theme name</code>. Always place theme files flat under <code>src/public/Themes/</code> and reference only the basename without <code>.css</code>.</p>";
            const callout = await slice.build('Callout', {
               tone: "warning",
               variant: "soft",
               title: "Warning",
               content: Array.from(body.childNodes)
            });
            container.appendChild(callout || body);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-9"]');
         if (container) {
            const code = await slice.build('CodeVisualizer', {
               value: "{\n  \"stylesManager\": {\n    \"requestedStyles\": [\"sliceStyles\"]\n  },\n  \"themeManager\": {\n    \"enabled\": true,\n    \"defaultTheme\": \"LinearEnterprise\",\n    \"saveThemeLocally\": true,\n    \"useBrowserTheme\": false\n  },\n  \"paths\": {\n    \"themes\": \"/Themes\",\n    \"styles\": \"/Styles\"\n  }\n}",
               language: "json"
            });
            if ("src/sliceConfig.json") {
               const label = document.createElement('div');
               label.classList.add('code-block-title');
               label.textContent = "src/sliceConfig.json";
               container.appendChild(label);
            }
            container.appendChild(code);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-10"]');
         if (container) {
            const code = await slice.build('CodeVisualizer', {
               value: "// Programmatic switch (async: fetches and caches /Themes/SoftSaaS.css once per session)\nawait slice.setTheme('SoftSaaS');\nconsole.log(slice.theme); // \"SoftSaaS\"\n\n// UI switcher cycling through any registered theme files in src/public/Themes/\nconst switcher = await slice.build('ThemeSwitcher', {\n  label: 'Theme',\n  themes: ['LinearEnterprise', 'SoftSaaS', 'Glassmorphism'],\n  display: {\n    LinearEnterprise: { label: 'Linear Dark', icon: 'moon' },\n    SoftSaaS: { label: 'Soft Light', icon: 'sun' },\n    Glassmorphism: { label: 'Liquid Glass', icon: 'palette' },\n  },\n});",
               language: "javascript"
            });
            if ("Switch between installed presets at runtime") {
               const label = document.createElement('div');
               label.classList.add('code-block-title');
               label.textContent = "Switch between installed presets at runtime";
               container.appendChild(label);
            }
            container.appendChild(code);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-12"]');
         if (container) {
            const code = await slice.build('CodeVisualizer', {
               value: "<section data-slice-density=\"compact\">\n  <!-- Controls inside resolve to 28px / 35px / 42px on desktop and still scale up on touch -->\n</section>",
               language: "html"
            });
            if ("Override density on a single subtree") {
               const label = document.createElement('div');
               label.classList.add('code-block-title');
               label.textContent = "Override density on a single subtree";
               container.appendChild(label);
            }
            container.appendChild(code);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-13"]');
         if (container) {
            const lines = ["| Group | Required variables |","| --- | --- |","| **Text** | `--font-primary-color`, `--font-secondary-color` |","| **Primary** | `--primary-color`, `--primary-background-color`, `--primary-color-contrast`, `--primary-color-shade` |","| **Secondary & surfaces** | `--secondary-color`, `--secondary-background-color`, `--secondary-color-contrast`, `--tertiary-background-color` |","| **Semantic & neutral** | `--success-color`, `--warning-color`, `--danger-color`, `--medium-color`, `--disabled-color` |"];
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
         const container = this.querySelector('[data-block-id="doc-block-14"]');
         if (container) {
            const lines = ["| Group | Tokens | Guidance |","| --- | --- | --- |","| **Surfaces** | `--slice-surface`, `--slice-surface-raised`, `--slice-surface-subtle`, `--slice-scrim`, `--slice-surface-blur` | Set `--slice-surface-blur: none;` unless building a frosted-glass theme. |","| **Borders** | `--slice-border-width`, `--slice-border-raised`, `--slice-border-color`, `--slice-border-color-strong`, `--slice-border-color-subtle` | Raise `--slice-border-width: 2px;` for neo-brutalist or AAA high-contrast skins. |","| **Radii** | `--slice-radius-xs`, `sm`, `md`, `lg`, `xl`, `full` | Keep a monotonic scale (e.g. `0/2/4/6/8px` sharp, `4/6/8/12/16px` standard, `10/14/18/24/28px` soft/clay). |","| **Elevation** | `--slice-shadow-xs`, `sm`, `md`, `lg` (+ `--card-shadow: var(--slice-shadow-sm)`) | Use `none` for editorial/paper themes, hard `Xpx Ypx 0` offsets for brutalism, or soft diffused shadows for SaaS. |","| **Control rhythm** | `--slice-density`, `--slice-control-height-sm\\|md\\|lg`, `--slice-control-px-sm\\|md\\|lg`, `--slice-control-gap-sm\\|md\\|lg`, `--slice-control-font-sm\\|md\\|lg`, `--slice-field-font-min`, `--slice-touch-target` | Always compute heights as `calc(2rem * var(--slice-density))`, `calc(2.5rem * var(--slice-density))`, `calc(3rem * var(--slice-density))` so sibling controls stay pixel-aligned. |","| **Container rhythm** | `--slice-gutter`, `--slice-surface-pad-sm\\|md\\|lg` | Controls page/card spacing and narrows automatically under `@media (max-width: 640px)`. |","| **Typography** | `--slice-font-sans`, `--slice-font-display`, `--slice-font-mono`, `--slice-text-xs\\|sm\\|md\\|lg\\|heading`, `--slice-font-weight-medium\\|semibold\\|bold` | Cap font weights at `700` (avoid synthetic bold `800`/`900`). |","| **Focus & states** | `--slice-focus-ring-color`, `--slice-focus-ring-width`, `--slice-focus-ring-offset`, `--slice-focus-shadow`, `--slice-disabled-opacity` | Keep focus visibly distinguishable on both light and dark surfaces. |","| **Motion** | `--slice-duration-fast`, `base`, `slow`, `--slice-ease-standard` | Must collapse to `0.01ms` under `@media (prefers-reduced-motion: reduce)`. |","| **Z-index** | `--slice-z-sticky` (`100`), `fixed` (`200`), `dropdown` (`1000`), `modal` (`2000`), `tooltip` (`3000`), `toast` (`4000`) | Keep the canonical stacking order so tooltips and toasts never hide behind modals. |"];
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
         const container = this.querySelector('[data-block-id="doc-block-15"]');
         if (container) {
            const lines = ["| Family | Always declare on `:root` (non-passthrough) | Optional override hooks (pass-through) |","| --- | --- | --- |","| **Fields** (`Input`, `Select`, `Textarea`, `DatePicker`, `ColorPicker`) | `--slice-field-shadow` (`none`) | `--slice-field-bg`, `--slice-field-border-width`, `--slice-field-border-color`, `--slice-field-border-hover`, `--slice-field-border-focus`, `--slice-field-radius`, `--slice-field-focus-shadow` |","| **Actions** (`Button`, `DropDown` trigger, `Pagination`) | `--slice-action-border-color`, `--slice-action-shadow`, `--slice-action-shadow-hover`, `--slice-action-shadow-active`, `--slice-action-hover-transform`, `--slice-action-active-transform`, `--slice-action-ripple-display` (`block` or `none`) | `--slice-action-border-width`, `--slice-action-radius` (e.g. `9999px` for pill buttons) |","| **Overlays** (`Card`, `Modal`, menus, `TourOverlay`, `ToolTip`) | *(none)* | `--slice-overlay-bg`, `--slice-overlay-border-width`, `--slice-overlay-border-color`, `--slice-overlay-radius`, `--slice-overlay-shadow`, `--slice-overlay-blur` |"];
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
         const container = this.querySelector('[data-block-id="doc-block-16"]');
         if (container) {
            const body = document.createElement('div');
            body.className = 'doc-details-body';
            body.innerHTML = "<p>```css title=\"src/public/Themes/MyBrand.css\" /<em> MyBrand — Custom Slice.js Theme Preset (light mode) </em>/</p><p>:root { /<em> 1. Required 15 colors </em>/ --font-primary-color: #111827; --font-secondary-color: #4b5563;</p><p>--primary-color: #2563eb; --primary-background-color: #f8fafc; --primary-color-contrast: #ffffff; --primary-color-shade: #1d4ed8;</p><p>--secondary-color: #0d9488; --secondary-background-color: #f1f5f9; --secondary-color-contrast: #ffffff; --tertiary-background-color: #e2e8f0;</p><p>--success-color: #059669; --warning-color: #d97706; --danger-color: #dc2626; --medium-color: #64748b; --disabled-color: #cbd5e1;</p><p>/<em> Recommended color companions </em>/ --primary-color-rgb: 37, 99, 235; --secondary-color-rgb: 13, 148, 136; --info-color: #0284c7; --info-contrast: #ffffff; --success-contrast: #ffffff; --warning-contrast: #ffffff; --danger-contrast: #ffffff; --medium-contrast: #ffffff;</p><p>--primary-color-readable: color-mix(in srgb, var(--primary-color) 88%, #000); --success-color-readable: color-mix(in srgb, var(--success-color) 72%, #000); --warning-color-readable: color-mix(in srgb, var(--warning-color) 66%, #000); --danger-color-readable: color-mix(in srgb, var(--danger-color) 84%, #000); --info-color-readable: color-mix(in srgb, var(--info-color) 72%, #000);</p><p>/<em> 2. Tier 1 — Surfaces, borders, radii, elevation </em>/ --slice-surface: var(--primary-background-color); --slice-surface-raised: #ffffff; --slice-surface-subtle: var(--secondary-background-color); --slice-scrim: rgb(15 23 42 / 0.5); --slice-surface-blur: none;</p><p>--slice-border-width: 1px; --slice-border-raised: rgba(var(--primary-color-rgb), 0.16); --slice-border-color: #e2e8f0; --slice-border-color-strong: #94a3b8; --slice-border-color-subtle: color-mix(in srgb, var(--font-primary-color) 10%, transparent);</p><p>--slice-radius-xs: 4px; --slice-radius-sm: 6px; --slice-radius-md: 8px; --slice-radius-lg: 12px; --slice-radius-xl: 16px; --slice-radius-full: 9999px;</p><p>--slice-shadow-xs: 0 1px 2px rgb(15 23 42 / 0.06); --slice-shadow-sm: 0 1px 3px rgb(15 23 42 / 0.08), 0 2px 8px rgb(15 23 42 / 0.06); --slice-shadow-md: 0 4px 12px rgb(15 23 42 / 0.10), 0 12px 28px -8px rgb(15 23 42 / 0.14); --slice-shadow-lg: 0 8px 24px rgb(15 23 42 / 0.14), 0 24px 60px -16px rgb(15 23 42 / 0.20); --card-shadow: var(--slice-shadow-sm);</p><p>/<em> Tier 1 — Responsive control &amp; container rhythm </em>/ --slice-density: 1; --slice-control-height-sm: calc(2rem <em> var(--slice-density)); --slice-control-height-md: calc(2.5rem </em> var(--slice-density)); --slice-control-height-lg: calc(3rem * var(--slice-density)); --slice-control-px-sm: 0.625rem; --slice-control-px-md: 0.75rem; --slice-control-px-lg: 1rem; --slice-control-gap-sm: 0.375rem; --slice-control-gap-md: 0.5rem; --slice-control-gap-lg: 0.625rem; --slice-control-font-sm: 0.8125rem; --slice-control-font-md: 0.875rem; --slice-control-font-lg: 1rem; --slice-field-font-min: 0px; --slice-touch-target: 2rem;</p><p>--slice-gutter: clamp(0.75rem, 2vw, 1.5rem); --slice-surface-pad-sm: 0.75rem; --slice-surface-pad-md: 1rem; --slice-surface-pad-lg: 1.5rem;</p><p>/<em> Tier 1 — Typography, focus, motion, z-index </em>/ --slice-font-sans: system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif; --slice-font-display: var(--slice-font-sans); --slice-font-mono: ui-monospace, \"Cascadia Code\", Consolas, monospace; --slice-text-xs: 0.75rem; --slice-text-sm: 0.8125rem; --slice-text-md: 0.875rem; --slice-text-lg: 1rem; --slice-text-heading: clamp(1.05rem, 0.98rem + 0.35vw, 1.25rem); --slice-font-weight-medium: 500; --slice-font-weight-semibold: 600; --slice-font-weight-bold: 700;</p><p>--slice-focus-ring-color: var(--primary-color); --slice-focus-ring-width: 2px; --slice-focus-ring-offset: 2px; --slice-focus-shadow: 0 0 0 3px color-mix(in srgb, var(--slice-focus-ring-color) 22%, transparent); --slice-disabled-opacity: 0.55;</p><p>--slice-duration-fast: 120ms; --slice-duration-base: 200ms; --slice-duration-slow: 300ms; --slice-ease-standard: cubic-bezier(0.2, 0.8, 0.2, 1);</p><p>--slice-z-sticky: 100; --slice-z-fixed: 200; --slice-z-dropdown: 1000; --slice-z-modal: 2000; --slice-z-tooltip: 3000; --slice-z-toast: 4000;</p><p>/<em> 3. Tier 2 — Family defaults (plus optional overrides like --slice-action-radius) </em>/ --slice-field-shadow: none; --slice-action-border-color: transparent; --slice-action-shadow: none; --slice-action-shadow-hover: none; --slice-action-shadow-active: none; --slice-action-hover-transform: none; --slice-action-active-transform: translateY(1px); --slice-action-ripple-display: block; }</p><p>/<em> 4. Subtree density </em>/ [data-slice-density] { --slice-control-height-sm: calc(2rem <em> var(--slice-density)); --slice-control-height-md: calc(2.5rem </em> var(--slice-density)); --slice-control-height-lg: calc(3rem * var(--slice-density)); } [data-slice-density=\"compact\"] { --slice-density: 0.875; } [data-slice-density=\"comfortable\"] { --slice-density: 1.1; }</p><p>/<em> 5. Responsive touch ergonomics, mobile gutters &amp; reduced motion </em>/ @media (pointer: coarse) { :root, [data-slice-density] { --slice-control-height-sm: calc(2.5rem <em> var(--slice-density)); --slice-control-height-md: calc(2.75rem </em> var(--slice-density)); --slice-control-height-lg: calc(3.25rem * var(--slice-density)); --slice-control-px-sm: 0.75rem; --slice-control-px-md: 0.875rem; --slice-control-px-lg: 1.125rem; --slice-field-font-min: 1rem; --slice-touch-target: 2.75rem; } }</p><p>@media (max-width: 640px) { :root { --slice-gutter: 0.75rem; --slice-surface-pad-md: 0.875rem; --slice-surface-pad-lg: 1.125rem; } }</p><p>@media (prefers-reduced-motion: reduce) { :root { --slice-duration-fast: 0.01ms; --slice-duration-base: 0.01ms; --slice-duration-slow: 0.01ms; } } ```</p>";
            const details = await slice.build('Details', {
               title: "Complete standalone custom preset template (src/public/Themes/MyBrand.css)",
               content: Array.from(body.childNodes)
            });
            container.appendChild(details || body);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-17"]');
         if (container) {
            const code = await slice.build('CodeVisualizer', {
               value: "/* Override only Cards inside your MyBrand theme */\nslice-card {\n  --slice-card-radius: var(--slice-radius-xl, 16px);\n  --slice-card-border-color: var(--slice-border-color-strong);\n}",
               language: "css"
            });
            if ("Customize one component cleanly without forking it") {
               const label = document.createElement('div');
               label.classList.add('code-block-title');
               label.textContent = "Customize one component cleanly without forking it";
               container.appendChild(label);
            }
            container.appendChild(code);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-18"]');
         if (container) {
            const code = await slice.build('CodeVisualizer', {
               value: "my-metric-tile {\n  display: block;\n  background: var(--slice-surface-raised, var(--primary-background-color));\n  color: var(--font-primary-color);\n  border: var(--slice-border-width, 1px) solid var(--slice-border-color, #e2e8f0);\n  border-radius: var(--slice-radius-lg, 12px);\n  box-shadow: var(--slice-shadow-sm, none);\n  padding: var(--slice-surface-pad-md, 1rem);\n  font-family: var(--slice-font-sans, system-ui, sans-serif);\n}",
               language: "css"
            });
            if ("Make custom app components theme-aware") {
               const label = document.createElement('div');
               label.classList.add('code-block-title');
               label.textContent = "Make custom app components theme-aware";
               container.appendChild(label);
            }
            container.appendChild(code);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-19"]');
         if (container) {
            const body = document.createElement('div');
            body.className = 'doc-callout-body';
            body.innerHTML = "<p>Need a fast starting point? Open <code>/theme-creator</code>, pick any <strong>Design System</strong> or <strong>Style Preset</strong>, tweak colors, density, radii, borders, shadows, or glass blur live, and export a complete contract-compliant CSS file in one click.</p>";
            const callout = await slice.build('Callout', {
               tone: "success",
               variant: "soft",
               title: "Tip",
               content: Array.from(body.childNodes)
            });
            container.appendChild(callout || body);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-20"]');
         if (container) {
            const buildSide = async (side) => {
               const body = document.createElement('div');
               body.className = 'doc-callout-body';
               body.innerHTML = side.html;
               const callout = await slice.build('Callout', {
                  tone: side.tone,
                  title: side.title,
                  content: Array.from(body.childNodes)
               });
               return callout || body;
            };
            const left = await buildSide({"title":"Do","tone":"success","html":"<ul><li>Copy preset <code>.css</code> files <strong>flat</strong> into <code>src/public/Themes/&lt;Name&gt;.css</code> and use <code>&lt;Name&gt;</code> (matching <code>/^[A-Za-z0-9_-]+$/</code>) in <code>sliceConfig.json</code>.</li><li>Declare all theme tokens on <code>:root</code>, with raw <code>R, G, B</code> triplets for <code>--primary-color-rgb</code> and <code>--secondary-color-rgb</code>.</li><li>Use <code>ThemeSwitcher</code> with an explicit <code>themes</code> array when using preset or custom theme names.</li><li>Customize aesthetics via Tier 1/2 tokens on <code>:root</code> or Tier 3 hooks on <code>slice-&lt;name&gt;</code>, keeping installed <code>Visual/</code> files unmodified.</li><li>Include the <code>[data-slice-density]</code> rules and all three media blocks (<code>pointer: coarse</code>, <code>max-width: 640px</code>, <code>prefers-reduced-motion: reduce</code>) in standalone presets.</li></ul>"});
            const right = await buildSide({"title":"Don't","tone":"danger","html":"<ul><li>Do not pass <code>\"presets/linear-enterprise\"</code> or <code>\"MyBrand.css\"</code> to <code>defaultTheme</code> or <code>slice.setTheme()</code> — slashes and dots are rejected by <code>ThemeManager</code>.</li><li>Do not put theme variables on <code>body</code>, wrap <code>--primary-color-rgb</code> in <code>rgb(...)</code>, or invent undocumented <code>--slice-*</code> names.</li><li>Do not use <code>ThemeSelector</code> for custom preset lists — it is hardcoded to <code>'LIGHT'</code> and <code>'DARK'</code>.</li><li>Do not hardcode hex colors, shadows, or <code>z-index</code> values in component CSS, and do not edit files under <code>src/Components/Visual/</code> just to change borders or radii.</li><li>Do not skip <code>@media (pointer: coarse)</code> or <code>--slice-field-font-min: 1rem</code> — inputs will trigger iOS Safari auto-zoom and fail touch target guidelines.</li></ul>"});
            const grid = await slice.build('Grid', {
               columns: 2,
               gap: '14px',
               items: [left, right]
            });
            if (grid) container.appendChild(grid);
            else {
               container.appendChild(left);
               container.appendChild(right);
            }
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-21"]');
         if (container) {
            const items = [{"title":"Design Tokens and Skinning","path":"/docs/guides/design-tokens","text":"Deep dive into the three-tier architecture and control rhythm."},{"title":"ThemeSwitcher","path":"/docs/input/theme-switcher","text":"Multi-theme cycling control with custom labels and icons."},{"title":"ThemeSelector","path":"/docs/input/theme-selector","text":"Binary LIGHT/DARK icon toggle."},{"title":"CSS Conventions","path":"/docs/internal/css-conventions","text":"Host scoping, explicit display, and keyframe naming rules."}];
            const cards = [];
            for (const item of items) {
               const card = await slice.build('Card', {
                  title: item.title,
                  text: item.text || '',
                  // The small mark beside the title, not the banner: a page
                  // of four related links should not be four big arrows.
                  headerIcon: 'arrow-right',
                  interactive: true,
                  onClick: () => {
                     if (/^https?:/i.test(item.path)) {
                        window.open(item.path, '_blank', 'noopener,noreferrer');
                     } else {
                        slice.router.navigate(item.path);
                     }
                  }
               });
               if (card) cards.push(card);
            }
            const grid = await slice.build('Grid', {
               columns: items.length === 4 ? 2 : Math.min(3, Math.max(1, cards.length)),
               gap: '14px',
               items: cards
            });
            if (grid) container.appendChild(grid);
         }
      }
      {
         const links = [{"text":"`ThemeSwitcher`","path":"/docs/input/theme-switcher"},{"text":"`ThemeSelector`","path":"/docs/input/theme-selector"},{"text":"`ThemeSwitcher`","path":"/docs/input/theme-switcher"}];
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
      () => slice.build("Badge", props),
      () => slice.build("Button", props),
      () => slice.build("Card", props),
      () => slice.build("Input", props),
      () => slice.build("Select", props)
    ];
  }
}

customElements.define('slice-themepresetsdocumentation', ThemePresetsDocumentation);
