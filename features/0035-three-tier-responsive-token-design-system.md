---
id: "0035"
title: "Three-tier responsive token design system"
repo: "slicejs-components"
status: done
area: components
priority: high
created: 2026-12-21
updated: 2026-12-21
target: "2.2.0"
owners: []
related: []
depends_on: []
blocks: []
---

# Three-tier responsive token design system

## Summary

Establish a production-grade, three-tier CSS custom property token system across `slicejs-components` and the `slice init` starter themes in `slice.js`:

1. **Tier 1 — System tokens (`--slice-*` + the 15 existing required color tokens):** surfaces, borders, 5-step radius scale, 4-step elevation scale, unified `rem`-based control density (`32 / 40 / 48px` on fine pointers, `40 / 44 / 52px` on coarse pointers), iOS 16px auto-zoom guard, fluid containers/display typography, focus rings, disabled opacity, motion durations/easing, and `z-index` layers.
2. **Tier 2 — Family tokens (`--slice-field-*`, `--slice-action-*`, `--slice-overlay-*`):** semantic role defaults shared across form fields, action controls (including opt-out decorative effects such as button ripple), and floating surfaces/overlays — enabling complete visual skins (such as Conclave's *Sticker Book* aesthetic) from a single theme file with zero component forks.
3. **Tier 3 — Component hooks (`--slice-<component>-*`):** host-scoped custom properties on every visual component, always terminating in literal fallbacks so standalone `slice get` installs never depend on a global token stylesheet.

## Problem / motivation

Auditing all 74 directories under `src/Components/Visual/` and real production usage in `conclave` exposed five structural gaps:

1. **Four incompatible control height scales:** `Input`/`Select`/`DatePicker` use `32/42/50px`, `Tabs`/`SideMenu` use `32/40/48px`, `DropDown` uses `28/36/44px`, `Button` uses `auto` (~41px at `md`, ~30px at `sm`), and the shelved `scale.css` spike used `28/36/44px`. Side-by-side controls in toolbars and forms misalign visibly.
2. **Three competing token conventions:** `slice init` ships the 15 legacy colors + `--border-radius-slice` (5px) + `--slice-border` (1px) + `--box-shadow-primary`; `slicejs-components` themes added `--slice-shadow-sm|md|lg`, `--slice-surface-raised`, `--slice-border-raised`, and `--*-readable` without documenting them in `COMPONENT_API_STANDARDS.md` §11 or syncing them to `slice.js`; components split between `--slice-<comp>-*` and ad-hoc short prefixes (`--field-*`, `--select-*`, `--modal-*`, `--tabs-*`, `--nav-*`, `--tt-*`, `--tv-*`).
3. **Hardcoded geometry, focus rings, and `z-index`:** Only 21/72 styled components consume `--border-radius-slice`; focus styles vary arbitrarily between hardcoded `box-shadow` glows and `outline` rules; `z-index` values range across uncoordinated magic numbers (`10`, `20`, `30`, `50`, `100`, `200`, `1000`, `1100`, `10000`, `11000`).
4. **Real-world theming friction (`conclave`):** Achieving Conclave's *Sticker Book* skin required hand-patching `Button.css`, `Input.css`, `Select.css`, `DropDown.css`, and `Modal.css` locally because the library lacked family-level border/shadow/focus/motion/display-font hooks.
5. **No responsive token layer:** Touch target ergonomics (WCAG 2.2 AA 24px / AAA 44px, Apple HIG 44pt, Material 3 48dp) and the iOS Safari 16px input auto-zoom rule were left to individual components instead of handled cleanly at the token layer via `@media (pointer: coarse)`.

## Proposed direction

Full technical architecture, token tables, CSS templates, and Conclave zero-fork proof live in [`docs/TOKEN-DESIGN-SYSTEM.md`](../docs/TOKEN-DESIGN-SYSTEM.md) and [`COMPONENT_API_STANDARDS.md`](../COMPONENT_API_STANDARDS.md) §11.

### Phased rollout (subagent-ready execution batches)

#### Phase 0 — Contracts, starter themes, docs, and automated guards *(completed in initial PR)*
- Canonical contract in `COMPONENT_API_STANDARDS.md` §11 and `docs/TOKEN-DESIGN-SYSTEM.md`.
- Mark `DESIGN_SYSTEM.md` spike as superseded and cross-reference `BACKLOG.md`.
- Canonical token registry module `scripts/token-contract.mjs` + unit test `src/Components/Visual/tokenContract.test.js`.
- Update `src/public/Themes/LIGHT.css` & `DARK.css` (starter themes in `repos/slice.js` are deferred to Phase 3E once `slicejs-components` migration is proven).
- Add Playwright E2E guard `tests/token-rhythm.spec.js` (Phase 0 assertions: `:root` token presence in `LIGHT`/`DARK`, `@media (pointer: coarse)` responsive heights + 16px field font floor, `--slice-density` scaling, `prefers-reduced-motion` collapse).
- Update `repos/slice.js_docs/markdown/themes.md` + `slice-js-developer` skill (`references/config-theming-cli.md`, `VERSION`, `manifest.json`) and sync.

#### Phase 1 — Form & Action Controls *(12 components, 2 parallel subagent batches)*
- **Batch 1A (Single-Line Controls — exact height parity `sm/md/lg`):**
  - Scope: `Button`, `Input`, `Select`, `DatePicker`, `DropDown`, `ColorPicker`.
  - Requirements:
    - Consume Tier 2 (`--slice-action-*` / `--slice-field-*`) and Tier 1 (`--slice-control-height-*`, `--slice-control-px-*`, `--slice-control-font-*`, `--slice-radius-*`, `--slice-focus-*`, `--slice-duration-*`, `--slice-z-dropdown`) via host-scoped Tier 3 `--slice-<comp>-*` hooks with literal fallbacks.
    - Use `height` + `box-sizing: border-box` on the painted single-line control box so `sm`/`md`/`lg` measure identically (`32 / 40 / 48px` fine, `40 / 44 / 52px` coarse).
    - Keep backward-compatible aliases (`--field-*`, `--select-*`, `--border-radius-slice`, `--slice-border`) as intermediate fallbacks.
    - Include `@media (pointer: coarse) { --slice-field-font-min: 1rem; }` on form fields so standalone `slice get` installs remain iOS zoom-safe.
    - Make `Button` ripple (`::after`) controllable via `--slice-action-ripple-display`, and hover/active transforms/shadows via `--slice-action-*`.
    - Ensure literal `allowedValues: ['sm', 'md', 'lg']` in `static props` and `data-size` on host (preserving `size` behavior and `slice types generate` union emission).
- **Batch 1B (Choice, Multiline, Form Container & Spike Retirement):**
  - Scope: `Textarea`, `Checkbox`, `RadioGroup`, `Switch`, `Slider`, `Form`.
  - Requirements:
    - Wire Tier 1/2/3 tokens (surface, border, radius, focus ring, touch target hit-area on coarse pointers, disabled opacity, motion).
    - Keep `Input`/`Textarea` shared floating-label/shake parity (`Textarea.spec.js`).
    - Retire shelved spike files (`src/public/Themes/scale.css`, `src/Components/spike/recipes.js`, `tests/design-scale*.spec.js`) once `Button`/`Input`/`Checkbox`/`ColorPicker`/`Textarea` no longer import `spike/recipes.js`.
- **Phase 1 Gate:**
  - Extend `tests/token-rhythm.spec.js` to mount `Button`, `Input`, `Select`, `DatePicker`, `DropDown` side-by-side at `sm`, `md`, `lg` and assert exact height parity (`<= 0.5px`) in both fine and coarse pointer emulation, plus `font-size >= 16px` on form fields under `pointer: coarse`, plus `--slice-density: 0.875`.
  - Run `pnpm test:components:gate` (and update any affected component spec box-height expectations).

#### Phase 2 — Surfaces, Overlays, Status & Core Data *(15 components, 3 parallel subagent batches)*
- **Batch 2A (Overlays & Floating Layers):** `Modal`, `ConfirmActionModal`, `TourOverlay`, `ToolTip`, `Toast`.
  - Wire `--slice-overlay-*`, `--slice-scrim`, `--slice-radius-xl`/`lg`/`sm`, `--slice-shadow-lg`/`md`, `--slice-font-display`, `--slice-gutter`, `--slice-surface-pad-*`, `--slice-z-*`, `--slice-duration-*`. Preserve `--modal-*` and `--tt-*` aliases.
- **Batch 2B (Cards, Banners & Status):** `Card`, `Alert`, `Callout`, `Badge`, `Chip`.
  - Wire `--slice-surface-raised`, `--slice-border-*`, `--slice-radius-lg`/`sm`/`full`, `--slice-shadow-sm`/`md`/`lg`, `--slice-font-display`, `--slice-surface-pad-*`, `--slice-focus-*`.
- **Batch 2C (Navigation Strips & Data Views):** `Tabs`, `Pagination`, `Table`, `DataList`, `DescriptionList`.
  - Wire `--slice-control-height-*` on `Tabs` triggers and `Pagination` buttons, `--slice-surface-subtle` on table headers/hover rows, `--slice-border-color-subtle` on dividers, `--slice-radius-lg`/`md`, `--slice-z-sticky`/`dropdown`. Preserve `--tabs-*` aliases.
- **Phase 2 Gate:**
  - Add the **Sticker Book Skinning E2E test** to `tests/token-rhythm.spec.js`: apply the Conclave-equivalent token block (thick borders, hard offset shadows, chunky radii, display font, zero focus glow, no button ripple) on a container and assert computed styles across `Button`, `Input`, `Select`, `DropDown`, `Card`, `Modal`, and `TourOverlay` with zero component CSS edits.
  - Run `pnpm test:components:gate`.

#### Phase 3 — Navigation, Remaining Catalog, `ThemeCreator` & Final Ecosystem Sync *(42 components + tooling, 5 batches)*
- **Batch 3A (Navigation & Structural Layout — 12):** `Navbar`, `SideMenu`, `BottomNav`, `MegaMenu`, `Breadcrumbs`, `TreeView`, `TreeItem`, `Layout`, `Grid`, `DockLayout`, `SplitPane`, `Details`.
- **Batch 3B (Feedback, Progress, Identity & Theme Controls — 12):** `Avatar`, `AvatarGroup`, `EmptyState`, `ErrorState`, `FileUpload`, `Loading`, `NotFound`, `ProgressBar`, `Rating`, `Stepper`, `ThemeSelector`, `ThemeSwitcher`.
- **Batch 3C (Data Display, Editorial & Docs Primitives — 10):** `CodeVisualizer`, `ComponentShowcase`, `DemoBox`, `FeatureList`, `Heatmap`, `JsonViewer`, `MiniInspector`, `PropsTable`, `Quote`, `SectionHeader`.
- **Batch 3D (Motion, Media & Specialized Containers — 8):** `AnimatedBackground`, `ElementCarrousel`, `Lightbox`, `Marquee`, `OverflowList`, `ScrollStory`, `Timeline`, `TransferList`.
- **Batch 3E (`ThemeCreator` Structural Presets + Final Docs & Verification):**
  - Extend `ThemeCreator` with structural preset controls (radius, border width, shadow style, density, focus style, button ripple) and reference presets (*Modern Default*, *Compact Enterprise*, *Sharp*, *Sticker Book*).
  - Add/update component docs guide (`src/markdown/guides/design-tokens.md` + regenerate pages, agent manifest, and OG image) and final `slice.js_docs` + `slice-js-developer` skill update.
  - Sync starter themes in `repos/slice.js/src/public/Themes/{Light,Dark,Slice}.css` and re-enable sibling theme parity validation once `slicejs-components` is verified.
  - Enable strict all-component mode in `token-contract.test.js` (every styled visual component audited).
  - Run full ecosystem gate: `pnpm test:components:gate`, `pnpm test:framework`, `pnpm verify:conclave`, `pnpm build:conclave`, `pnpm check:skill`, `pnpm doctor`.

*Exempt from visual surface tokens (5 structural/non-box/test components):* `Icon`, `Link`, `MultiRoute`, `Route`, `UpdateProbe`.

## Alternatives considered

- **2-tier system only (System -> Component):** Simpler token count, but cannot cleanly differentiate form fields vs action buttons vs overlays globally — skins like Conclave would still need per-component CSS hooks on 10+ components.
- **Separate mandatory `tokens.css` / `scale.css` file:** Rejected by the shelved spike (`DESIGN_SYSTEM.md`): breaks standalone `slice get` ergonomics and silently degrades when apps forget to import it.
- **Renaming the 15 legacy color tokens to `--slice-color-*`:** Unnecessary churn for existing themes and `ThemeCreator`; keeping the 15 color names intact guarantees zero breaking changes.

## Scope

### In scope
- `repos/slicejs-components`: `COMPONENT_API_STANDARDS.md`, `DESIGN_SYSTEM.md`, `BACKLOG.md`, `docs/TOKEN-DESIGN-SYSTEM.md`, `src/public/Themes/{LIGHT,DARK}.css`, `scripts/token-contract.mjs`, `src/Components/Visual/tokenContract.test.js`, `tests/token-rhythm.spec.js`, all 69 styled visual components across Phases 1–3, and `ThemeCreator`.
- `repos/slice.js`: `src/public/Themes/{Light,Dark,Slice}.css` and `src/public/Styles/sliceStyles.css` (starter themes copied by `slice init`).
- `repos/slice.js_docs`: `markdown/themes.md` and `skill/slice-js-developer/` (+ workspace `pnpm sync:skill`).

### Out of scope
- Refactoring `repos/conclave` away from its existing local CSS overrides (separate follow-up once Phases 1–2 ship and Conclave opts to re-sync).
- Changing `StylesManager` / `ThemeManager` JS runtime APIs (pure CSS cascade suffices).
- Breaking renames of public component props or removal of legacy theme tokens.

## Compatibility and risk

- **Public API impact:** Additive CSS custom properties; existing 15 color tokens, `--border-radius-slice`, `--slice-border`, `--card-shadow`, and legacy component vars (`--field-*`, `--select-*`, `--modal-*`, `--tabs-*`, `--nav-*`, `--tt-*`, `--tv-*`) remain supported as aliases/fallbacks.
- **Box-height shift in Phase 1:** `Input`, `Select`, and `DatePicker` move from `42px` to `40px` (`2.5rem`) at `md` and `50px` to `48px` (`3rem`) at `lg` to align with `Button`, `DropDown`, `Tabs`, `SideMenu`, and the 8px market standard. Affected Playwright assertions and visual baselines must be reviewed during Phase 1.
- **Standalone `slice get` safety:** Guarded by `token-contract.test.js` requiring literal fallbacks on every global/family token reference.

## Validation plan

- Phase 0: `node --test` on `token-contract.test.js`, `pnpm test:framework`, Playwright `tests/token-rhythm.spec.js`, `pnpm docs:generate`, `pnpm docs:llm`, `pnpm check:skill`, `pnpm doctor`.
- Phases 1–3: `pnpm test:components:gate` after every phase, `pnpm verify:conclave` + `pnpm build:conclave` before closing Phase 3.

## Documentation impact

- `repos/slicejs-components/COMPONENT_API_STANDARDS.md` §11 (canonical token specification)
- `repos/slicejs-components/docs/TOKEN-DESIGN-SYSTEM.md` (architecture & migration manual)
- `repos/slicejs-components/DESIGN_SYSTEM.md` & `BACKLOG.md` (spike retirement & cross-references)
- `repos/slice.js_docs/markdown/themes.md` + regenerated `llm.txt`
- `repos/slice.js_docs/skill/slice-js-developer/references/config-theming-cli.md` (+ `VERSION`, `manifest.json`, synced to workspace)
- Phase 3: `repos/slicejs-components/src/markdown/guides/design-tokens.md` + regenerated docs, agent manifest, and OG card.

## Open questions

- [x] Control height scale & responsiveness: `32/40/48px` (`2/2.5/3rem`) fine pointer, `40/44/52px` coarse pointer, `16px` iOS field floor, `--slice-density` multiplier.
- [x] Architecture depth: 3 tiers (`System` -> `Family` -> `Component`).
- [x] Legacy 15 color tokens: keep names unchanged; use `--slice-*` for structural/surface/family tokens.
- [x] Decorative button ripple & `ThemeCreator`: opt-out via `--slice-action-ripple-display`; extend `ThemeCreator` in Phase 3.

## Decision log

- 2026-12-21 - Created feature `0035`, locked v1.0 specification after full 74-component audit, industry benchmark review, and Conclave Sticker Book stress test; promoted to `in-progress` and started Phase 0 (contracts, starter themes, automated guards, docs, and skill).
- 2026-12-21 - Completed Phase 1 (12 form & action controls, exact 32/40/48px fine and 40/44/52px coarse parity + 16px iOS field floor, retired `scale.css`/`recipes.js`, separated Tier 2 pass-through hooks from `:root` so Tier 1 overrides cascade into subtrees, added JS `setProperty`/inline-style guard to `tokenContract.test.js`).
- 2026-12-21 - Completed Phase 2 (15 surfaces, overlays, status & data components + Conclave Sticker Book zero-fork E2E skin test) and Phase 3A–3E (all 42 remaining visual components -> 69/69 migrated + 5 exempt = 100% directory coverage guard; extended `ThemeCreator` with `default`/`compact`/`sharp`/`sticker-book` presets; added `/docs/guides/design-tokens` + regenerated docs, agent manifest, and 92 OG cards; synced `repos/slice.js` starter themes + re-enabled sibling theme parity guard; verified Conclave build, `slicejs-components` build, unit suites, Playwright E2E, skill sync, and `doctor`). Marked `done`.
- 2026-12-22 - Visual audit & `ui-ux-pro-max` reskin stress-test pass: fixed `Switch.css` inner-box thumb centering across arbitrary `--slice-border-width`, aligned `Switch.css` and `Checkbox.css` chip containers to exact `32/40/48px` shared control rhythm (plus compact/coarse scaling), improved unchecked `Switch` track contrast, preserved checked `RadioGroup` card shadow, and kept `Card` outlined variant flat when `--slice-overlay-shadow` is set. Added optional `--slice-surface-blur` (default `none`) & `--slice-overlay-blur` hooks across 48 visual components. Shipped 8 standalone token-only reskin presets under `src/public/Themes/presets/` (`glassmorphism`, `sticker-book`, `claymorphism`, `swiss-editorial`, `linear-enterprise`, `soft-saas`, `cyber-terminal`, `warm-craft`), validated automatically in `tokenContract.test.js`, wired into `ThemeCreator` with an on-demand 35-component `previewShowcase.js` module and `/docs/guides/design-tokens`, and verified visually in Chromium.
