// Self-contained, contract-compliant CSS exporter for ThemeCreator.
//
// Produces a standalone Slice.js theme file implementing the full three-tier
// Token Design System contract (docs/TOKEN-DESIGN-SYSTEM.md):
//   - All 15 required color tokens + RGB channels + derived status contrasts
//   - `--info-color`, `--info-contrast`, and light/dark `--*-color-readable` tones
//   - All canonical Tier 1 structural tokens (`--slice-*`)
//   - Tier 2 non-passthrough defaults + any intentional Tier 2 overrides
//   - `[data-slice-density]` subtree scaling (`compact` / `comfortable`)
//   - `@media (pointer: coarse)` touch ergonomics (40/44/52px + 16px iOS floor)
//   - `@media (max-width: 640px)` compact gutters
//   - `@media (prefers-reduced-motion: reduce)` duration collapse
//   - Optional aurora mesh backdrop when glassmorphism blur is active

import { hexToHsv } from '../../shared/color/hex.js';

/**
 * Detect whether a token map targets a dark canvas from `--primary-background-color`.
 * @param {Record<string, string>} values
 * @returns {'light' | 'dark'}
 */
export function detectThemeMode(values) {
   const bg = String(values['--primary-background-color'] || '').trim();
   const hsv = hexToHsv(bg);
   return hsv && hsv.v <= 0.5 ? 'dark' : 'light';
}

/**
 * Build a complete, drop-in CSS theme file ready for `src/public/Themes/<Name>.css`.
 *
 * @param {string} themeName
 * @param {Record<string, string>} rawValues
 * @returns {string}
 */
export function generateThemeCss(themeName, rawValues) {
   const mode = detectThemeMode(rawValues);
   const isDark = mode === 'dark';

   /** @type {Record<string, string>} */
   const full = {
      // Required colors & RGB channels
      '--font-primary-color': rawValues['--font-primary-color'] || (isDark ? '#f8fafc' : '#1a0b2e'),
      '--font-secondary-color': rawValues['--font-secondary-color'] || (isDark ? '#94a3b8' : '#6b46c1'),
      '--primary-color': rawValues['--primary-color'] || '#9333ea',
      '--primary-color-rgb': rawValues['--primary-color-rgb'] || '147, 51, 234',
      '--primary-background-color': rawValues['--primary-background-color'] || (isDark ? '#0b1120' : '#fefbff'),
      '--primary-color-contrast': rawValues['--primary-color-contrast'] || '#ffffff',
      '--primary-color-shade': rawValues['--primary-color-shade'] || '#7c3aed',
      '--secondary-color': rawValues['--secondary-color'] || '#0891b2',
      '--secondary-color-rgb': rawValues['--secondary-color-rgb'] || '8, 145, 178',
      '--secondary-background-color': rawValues['--secondary-background-color'] || (isDark ? '#162032' : '#f0f9ff'),
      '--secondary-color-contrast': rawValues['--secondary-color-contrast'] || '#ffffff',
      '--tertiary-background-color': rawValues['--tertiary-background-color'] || (isDark ? '#1e293b' : '#f0f4ff'),
      '--success-color': rawValues['--success-color'] || '#059669',
      '--success-contrast': rawValues['--success-contrast'] || '#ffffff',
      '--info-color': rawValues['--info-color'] || (isDark ? '#38bdf8' : '#60a5fa'),
      '--info-contrast': rawValues['--info-contrast'] || (isDark ? '#041c2c' : '#0b1f3a'),
      '--warning-color': rawValues['--warning-color'] || '#d97706',
      '--warning-contrast': rawValues['--warning-contrast'] || '#ffffff',
      '--danger-color': rawValues['--danger-color'] || '#dc2626',
      '--danger-contrast': rawValues['--danger-contrast'] || '#ffffff',
      '--medium-color': rawValues['--medium-color'] || '#6b7280',
      '--medium-contrast': rawValues['--medium-contrast'] || '#ffffff',
      '--disabled-color': rawValues['--disabled-color'] || (isDark ? '#475569' : '#d1d5db'),

      // Readable status tones on tinted surfaces (Badge, Alert, Callout, Chip)
      '--primary-color-readable':
         rawValues['--primary-color-readable'] ||
         (isDark
            ? 'color-mix(in srgb, var(--primary-color) 88%, #fff)'
            : 'color-mix(in srgb, var(--primary-color) 88%, #000)'),
      '--success-color-readable':
         rawValues['--success-color-readable'] ||
         (isDark
            ? 'color-mix(in srgb, var(--success-color) 88%, #fff)'
            : 'color-mix(in srgb, var(--success-color) 72%, #000)'),
      '--warning-color-readable':
         rawValues['--warning-color-readable'] ||
         (isDark
            ? 'color-mix(in srgb, var(--warning-color) 88%, #fff)'
            : 'color-mix(in srgb, var(--warning-color) 66%, #000)'),
      '--danger-color-readable':
         rawValues['--danger-color-readable'] ||
         (isDark
            ? 'color-mix(in srgb, var(--danger-color) 88%, #fff)'
            : 'color-mix(in srgb, var(--danger-color) 84%, #000)'),
      '--info-color-readable':
         rawValues['--info-color-readable'] ||
         (isDark
            ? 'color-mix(in srgb, var(--info-color) 88%, #fff)'
            : 'color-mix(in srgb, var(--info-color) 64%, #000)'),

      // Tier 1 — Surfaces
      '--slice-surface': rawValues['--slice-surface'] || 'var(--primary-background-color)',
      '--slice-surface-raised':
         rawValues['--slice-surface-raised'] ||
         (isDark ? 'var(--tertiary-background-color)' : 'var(--primary-background-color)'),
      '--slice-surface-subtle': rawValues['--slice-surface-subtle'] || 'var(--secondary-background-color)',
      '--slice-scrim': rawValues['--slice-scrim'] || (isDark ? 'rgb(0 0 0 / 0.68)' : 'rgb(10 6 20 / 0.5)'),
      '--slice-surface-blur': rawValues['--slice-surface-blur'] || 'none',

      // Tier 1 — Borders
      '--slice-border-width': rawValues['--slice-border-width'] || 'var(--slice-border, 1px)',
      '--slice-border-raised':
         rawValues['--slice-border-raised'] ||
         (isDark ? 'rgba(var(--primary-color-rgb), 0.28)' : 'rgba(var(--primary-color-rgb), 0.16)'),
      '--slice-border-color': rawValues['--slice-border-color'] || 'var(--slice-border-raised)',
      '--slice-border-color-strong':
         rawValues['--slice-border-color-strong'] ||
         (isDark ? 'rgba(var(--primary-color-rgb), 0.45)' : 'rgba(var(--primary-color-rgb), 0.32)'),
      '--slice-border-color-subtle':
         rawValues['--slice-border-color-subtle'] ||
         (isDark
            ? 'color-mix(in srgb, var(--font-primary-color) 12%, transparent)'
            : 'color-mix(in srgb, var(--font-primary-color) 10%, transparent)'),

      // Tier 1 — Radii
      '--slice-radius-xs': rawValues['--slice-radius-xs'] || '4px',
      '--slice-radius-sm': rawValues['--slice-radius-sm'] || '6px',
      '--slice-radius-md': rawValues['--slice-radius-md'] || 'var(--border-radius-slice, 8px)',
      '--slice-radius-lg': rawValues['--slice-radius-lg'] || '12px',
      '--slice-radius-xl': rawValues['--slice-radius-xl'] || '16px',
      '--slice-radius-full': rawValues['--slice-radius-full'] || '9999px',

      // Tier 1 — Elevation
      '--slice-shadow-xs':
         rawValues['--slice-shadow-xs'] ||
         (isDark ? '0 1px 2px rgb(0 0 0 / 0.40)' : '0 1px 2px rgba(var(--primary-color-rgb), 0.08)'),
      '--slice-shadow-sm':
         rawValues['--slice-shadow-sm'] ||
         (isDark
            ? '0 1px 2px rgb(0 0 0 / 0.38), 0 2px 8px rgb(0 0 0 / 0.42)'
            : '0 1px 2px rgba(var(--primary-color-rgb), 0.06), 0 2px 8px rgba(var(--primary-color-rgb), 0.10)'),
      '--slice-shadow-md':
         rawValues['--slice-shadow-md'] ||
         (isDark
            ? '0 4px 12px rgb(0 0 0 / 0.48), 0 12px 28px -8px rgb(0 0 0 / 0.56)'
            : '0 4px 12px rgba(var(--primary-color-rgb), 0.12), 0 12px 28px -8px rgba(var(--primary-color-rgb), 0.18)'),
      '--slice-shadow-lg':
         rawValues['--slice-shadow-lg'] ||
         (isDark
            ? '0 8px 24px rgb(0 0 0 / 0.56), 0 24px 60px -16px rgb(0 0 0 / 0.68)'
            : '0 8px 24px rgba(var(--primary-color-rgb), 0.16), 0 24px 60px -16px rgba(var(--primary-color-rgb), 0.24)'),
      '--card-shadow': 'var(--slice-shadow-sm)',

      // Tier 1 — Responsive control rhythm
      '--slice-density': rawValues['--slice-density'] || '1',
      '--slice-control-height-sm': 'calc(2rem * var(--slice-density))',
      '--slice-control-height-md': 'calc(2.5rem * var(--slice-density))',
      '--slice-control-height-lg': 'calc(3rem * var(--slice-density))',
      '--slice-control-px-sm': rawValues['--slice-control-px-sm'] || '0.625rem',
      '--slice-control-px-md': rawValues['--slice-control-px-md'] || '0.75rem',
      '--slice-control-px-lg': rawValues['--slice-control-px-lg'] || '1rem',
      '--slice-control-gap-sm': rawValues['--slice-control-gap-sm'] || '0.375rem',
      '--slice-control-gap-md': rawValues['--slice-control-gap-md'] || '0.5rem',
      '--slice-control-gap-lg': rawValues['--slice-control-gap-lg'] || '0.625rem',
      '--slice-control-font-sm': rawValues['--slice-control-font-sm'] || '0.8125rem',
      '--slice-control-font-md': rawValues['--slice-control-font-md'] || '0.875rem',
      '--slice-control-font-lg': rawValues['--slice-control-font-lg'] || '1rem',
      '--slice-field-font-min': '0px',
      '--slice-touch-target': '2rem',

      // Tier 1 — Container rhythm
      '--slice-gutter': 'clamp(0.75rem, 2vw, 1.5rem)',
      '--slice-surface-pad-sm': '0.75rem',
      '--slice-surface-pad-md': '1rem',
      '--slice-surface-pad-lg': '1.5rem',

      // Tier 1 — Typography
      '--slice-font-sans':
         rawValues['--slice-font-sans'] ||
         'var(--font-family, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif)',
      '--slice-font-display': rawValues['--slice-font-display'] || 'var(--slice-font-sans)',
      '--slice-font-mono':
         rawValues['--slice-font-mono'] ||
         'var(--font-family-code, ui-monospace, "Cascadia Code", Consolas, monospace)',
      '--slice-text-xs': '0.75rem',
      '--slice-text-sm': '0.8125rem',
      '--slice-text-md': '0.875rem',
      '--slice-text-lg': '1rem',
      '--slice-text-heading': 'clamp(1.05rem, 0.98rem + 0.35vw, 1.25rem)',
      '--slice-font-weight-medium': '500',
      '--slice-font-weight-semibold': '600',
      '--slice-font-weight-bold': '700',

      // Tier 1 — Focus & states
      '--slice-focus-ring-color': rawValues['--slice-focus-ring-color'] || 'var(--primary-color)',
      '--slice-focus-ring-width': rawValues['--slice-focus-ring-width'] || '2px',
      '--slice-focus-ring-offset': rawValues['--slice-focus-ring-offset'] || '2px',
      '--slice-focus-shadow':
         rawValues['--slice-focus-shadow'] ||
         '0 0 0 3px color-mix(in srgb, var(--slice-focus-ring-color) 22%, transparent)',
      '--slice-disabled-opacity': rawValues['--slice-disabled-opacity'] || '0.55',

      // Tier 1 — Motion
      '--slice-duration-fast': rawValues['--slice-duration-fast'] || '120ms',
      '--slice-duration-base': rawValues['--slice-duration-base'] || '200ms',
      '--slice-duration-slow': rawValues['--slice-duration-slow'] || '300ms',
      '--slice-ease-standard': rawValues['--slice-ease-standard'] || 'cubic-bezier(0.2, 0.8, 0.2, 1)',

      // Tier 1 — Z-index
      '--slice-z-sticky': '100',
      '--slice-z-fixed': '200',
      '--slice-z-dropdown': '1000',
      '--slice-z-modal': '2000',
      '--slice-z-tooltip': '3000',
      '--slice-z-toast': '4000',

      // Tier 2 — Non-passthrough defaults
      '--slice-field-shadow': rawValues['--slice-field-shadow'] || 'none',
      '--slice-action-border-color': rawValues['--slice-action-border-color'] || 'transparent',
      '--slice-action-shadow': rawValues['--slice-action-shadow'] || 'none',
      '--slice-action-shadow-hover': rawValues['--slice-action-shadow-hover'] || 'none',
      '--slice-action-shadow-active': rawValues['--slice-action-shadow-active'] || 'none',
      '--slice-action-hover-transform': rawValues['--slice-action-hover-transform'] || 'none',
      '--slice-action-active-transform': rawValues['--slice-action-active-transform'] || 'translateY(2px)',
      '--slice-action-ripple-display': rawValues['--slice-action-ripple-display'] || 'block',
   };

   // Append any explicit Tier 2 pass-through overrides chosen by the preset/user
   for (const [cssVar, value] of Object.entries(rawValues)) {
      if (!(cssVar in full) && value !== undefined && value !== '') {
         full[cssVar] = value;
      }
   }

   const lines = Object.entries(full).map(([cssVar, value]) => `  ${cssVar}: ${value};`);
   const hasGlass = Boolean(full['--slice-surface-blur'] && full['--slice-surface-blur'] !== 'none');

   const glassBackdropBlock = hasGlass
      ? [
           '',
           '/* Luminous aurora backdrop so frosted glass surfaces visibly refract */',
           'body {',
           '  background:',
           isDark
              ? '    radial-gradient(at 14% 12%, rgb(124 58 237 / 0.34) 0px, transparent 50%),'
              : '    radial-gradient(at 15% 15%, rgb(167 139 250 / 0.32) 0px, transparent 52%),',
           isDark
              ? '    radial-gradient(at 86% 18%, rgb(6 182 212 / 0.28) 0px, transparent 48%),'
              : '    radial-gradient(at 85% 20%, rgb(56 189 248 / 0.30) 0px, transparent 50%),',
           isDark
              ? '    radial-gradient(at 72% 86%, rgb(236 72 153 / 0.22) 0px, transparent 50%),'
              : '    radial-gradient(at 70% 85%, rgb(244 114 182 / 0.24) 0px, transparent 52%),',
           isDark
              ? '    radial-gradient(at 18% 82%, rgb(16 185 129 / 0.20) 0px, transparent 48%),'
              : '    radial-gradient(at 18% 82%, rgb(45 212 191 / 0.24) 0px, transparent 50%),',
           '    var(--primary-background-color);',
           '  background-attachment: fixed;',
           '}',
        ]
      : [];

   return [
      `/* ${themeName} — Slice.js self-contained theme (${mode} mode) */`,
      '/* Generated by ThemeCreator — implements the full 3-tier responsive token contract. */',
      '',
      ':root {',
      ...lines,
      '}',
      ...glassBackdropBlock,
      '',
      '[data-slice-density] {',
      '  --slice-control-height-sm: calc(2rem * var(--slice-density));',
      '  --slice-control-height-md: calc(2.5rem * var(--slice-density));',
      '  --slice-control-height-lg: calc(3rem * var(--slice-density));',
      '}',
      '[data-slice-density="compact"] { --slice-density: 0.875; }',
      '[data-slice-density="comfortable"] { --slice-density: 1.1; }',
      '',
      '@media (pointer: coarse) {',
      '  :root,',
      '  [data-slice-density] {',
      '    --slice-control-height-sm: calc(2.5rem * var(--slice-density));',
      '    --slice-control-height-md: calc(2.75rem * var(--slice-density));',
      '    --slice-control-height-lg: calc(3.25rem * var(--slice-density));',
      '    --slice-control-px-sm: 0.75rem;',
      '    --slice-control-px-md: 0.875rem;',
      '    --slice-control-px-lg: 1.125rem;',
      '    --slice-field-font-min: 1rem;',
      '    --slice-touch-target: 2.75rem;',
      '  }',
      '}',
      '',
      '@media (max-width: 640px) {',
      '  :root {',
      '    --slice-gutter: 0.75rem;',
      '    --slice-surface-pad-md: 0.875rem;',
      '    --slice-surface-pad-lg: 1.125rem;',
      '  }',
      '}',
      '',
      '@media (prefers-reduced-motion: reduce) {',
      '  :root {',
      '    --slice-duration-fast: 0.01ms;',
      '    --slice-duration-base: 0.01ms;',
      '    --slice-duration-slow: 0.01ms;',
      '  }',
      '}',
      '',
   ].join('\n');
}
