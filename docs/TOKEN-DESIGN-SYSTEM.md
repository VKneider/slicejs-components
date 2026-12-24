# Slice.js Token Design System — Architecture & Implementation Contract

> **Status:** Active (v1.0) — supersedes the shelved `scale.css` spike in [`DESIGN_SYSTEM.md`](../DESIGN_SYSTEM.md).
> **Tracking feature:** [`features/0035-three-tier-responsive-token-design-system.md`](../features/0035-three-tier-responsive-token-design-system.md)
> **Normative authoring reference:** [`COMPONENT_API_STANDARDS.md`](../COMPONENT_API_STANDARDS.md) §11
> **Machine-checked registry:** [`scripts/token-contract.mjs`](../scripts/token-contract.mjs) + [`src/Components/Visual/tokenContract.test.js`](../src/Components/Visual/tokenContract.test.js)

This document defines the three-tier CSS token architecture, responsive ergonomics contract, component authoring rules, and subagent-ready phased execution plan for `slicejs-components` and the starter themes in `slice.js`.

---

## 1. Design Goals & Industry Benchmarks

The token system solves two real-world problems simultaneously:
1. **Cross-component rhythm:** Sibling controls (`Button`, `Input`, `Select`, `DatePicker`, `DropDown`, `Tabs`) share exact pixel heights, radii, focus rings, borders, and typographic rhythm by default.
2. **Zero-fork application skinning:** Products with distinct visual identities (e.g., Conclave's *Sticker Book* theme — bold `2px` ink borders, hard offset shadows with zero blur, chunky radii, separate display/body fonts, and no focus glow or button ripple) can reskin the entire library from one theme CSS file without editing or forking installed component files.

### Benchmark Alignment

| Standard / System | `sm` | `md` (default) | `lg` | Adoption in Slice |
|---|---|---|---|---|
| **Chakra UI / Material 3 / Shoelace / Radix Themes** | `32px` | `40px` | `48px` | Adopted as `2rem / 2.5rem / 3rem` on `pointer: fine` (`rem`-based for WCAG 1.4.4 zoom) |
| **Radix Themes `--scaling`** | — | `1` | — | Adopted as `--slice-density` multiplier (global on `:root`, or subtree-scoped via `[data-slice-density="compact"|"comfortable"]` or `[data-slice-density]` with custom `--slice-density`) |
| **WCAG 2.2 SC 2.5.8 (AA) & SC 2.5.5 (AAA)** | `≥ 24px` | `≥ 44px` | — | `sm` (32px) clears AA; coarse `md` (44px) and `--slice-touch-target` (44px) clear AAA |
| **Apple HIG & Material 3 touch targets** | `40px` | `44px` | `52px` | Applied automatically under `@media (pointer: coarse)` |
| **iOS Safari input auto-zoom prevention** | `≥ 16px` | `≥ 16px` | `≥ 16px` | `--slice-field-font-min: 1rem` under `@media (pointer: coarse)` |

---

## 2. Three-Tier Architecture

```text
Tier 1: System Tokens (Themes/*.css on :root)
  15 required color tokens + semantic surfaces, borders, radii, shadows,
  responsive control scale, typography, focus, motion, z-index.
        │
        ▼
Tier 2: Family Tokens (Themes/*.css on :root)
  --slice-field-*    Form fields (Input, Select, Textarea, DatePicker, ColorPicker)
  --slice-action-*   Action triggers (Button, DropDown trigger, Pagination buttons)
  --slice-overlay-*  Surfaces & overlays (Card, Modal, menus, TourOverlay, ToolTip)
        │
        ▼
Tier 3: Component Hooks (<Component>.css on the custom-element host)
  --slice-<component>-<slot>: var(--slice-<family>-..., var(--slice-<system>-..., <literal>))
```

### Non-Negotiable Invariants

1. **Standalone `slice get` safety:** Every global or family `var(--slice-...)` reference inside a component stylesheet MUST end in a literal fallback value so a component installed into an app without a token theme still renders cleanly.
2. **100% backward compatibility:** The 15 required color tokens (`--primary-color`, etc.), `--border-radius-slice`, `--slice-border`, `--card-shadow`, and legacy component variables (`--field-*`, `--select-*`, `--modal-*`, `--tabs-*`, `--nav-*`, `--tt-*`, `--tv-*`) remain supported as aliases or intermediate fallbacks.
3. **Exact single-line box geometry:** Single-line controls MUST set `box-sizing: border-box` and `height: var(--slice-<comp>-height)` (never `min-height` alone) so line-box metrics cannot introduce height drift between `Button`, `Input`, `Select`, `DatePicker`, and `DropDown`.
4. **No separate opt-in stylesheet:** Structural and responsive tokens live directly in the official themes (`LIGHT.css`, `DARK.css`, and `slice init` starter themes). Never require consumers to import a separate `scale.css` or `tokens.css`.
5. **No synthetic bold:** Font-weight tokens cap at `700` to comply with `src/Components/Visual/fontWeights.test.js`.
6. **Literal `allowedValues`:** Components declaring `size` must write `allowedValues: ['sm', 'md', 'lg']` (or their subset) inline or via statically resolvable top-level constants so `slice types generate` emits exact string unions, and reflect the active size on the host via `data-size`.

---

## 3. Canonical Token Catalog

The machine-readable source of truth is [`scripts/token-contract.mjs`](../scripts/token-contract.mjs).

### 3.1 Tier 1 — System Tokens

#### Colors (15 legacy required + semantic companions)
- **Required (15, unchanged):** `--primary-color`, `--primary-background-color`, `--primary-color-contrast`, `--primary-color-shade`, `--secondary-color`, `--secondary-background-color`, `--secondary-color-contrast`, `--tertiary-background-color`, `--font-primary-color`, `--font-secondary-color`, `--success-color`, `--warning-color`, `--danger-color`, `--medium-color`, `--disabled-color`.
- **Recommended color companions:** `--primary-color-rgb`, `--secondary-color-rgb`, `--info-color`, `--success-contrast`, `--warning-contrast`, `--danger-contrast`, `--info-contrast`, `--medium-contrast`, `--primary-color-readable`, `--success-color-readable`, `--warning-color-readable`, `--danger-color-readable`, `--info-color-readable`.

#### Surfaces
| Token | Role | Light default | Dark default |
|---|---|---|---|
| `--slice-surface` | Page canvas | `var(--primary-background-color)` | `var(--primary-background-color)` |
| `--slice-surface-raised` | Elevated surfaces (cards, inputs, modals, menus) | `var(--primary-background-color)` | `var(--tertiary-background-color)` |
| `--slice-surface-subtle` | Secondary surfaces, table headers, subtle hovers, filled inputs | `var(--secondary-background-color)` | `var(--secondary-background-color)` |
| `--slice-scrim` | Backdrop behind modals, lightboxes, tours | `rgb(10 6 20 / 0.5)` | `rgb(0 0 0 / 0.65)` |

#### Borders
| Token | Role | Default |
|---|---|---|
| `--slice-border-width` | Base border thickness | `var(--slice-border, 1px)` |
| `--slice-border-color` | Resting border color | `var(--slice-border-raised, color-mix(in srgb, var(--font-primary-color) 16%, transparent))` |
| `--slice-border-color-strong` | Emphasized / ink border | `color-mix(in srgb, var(--font-primary-color) 28%, transparent)` |
| `--slice-border-color-subtle` | Internal dividers & table hairlines | `color-mix(in srgb, var(--font-primary-color) 10%, transparent)` |
| `--slice-border-raised` | Floating surface border (retained & aliased) | `rgba(var(--primary-color-rgb), 0.16)` (Light) / `0.28` (Dark) |

#### Radii
| Token | Semantic role | Default |
|---|---|---|
| `--slice-radius-xs` | Checkboxes, marks, micro-controls | `4px` |
| `--slice-radius-sm` | Compact controls (`sm`), badges, menu items, tooltips | `6px` |
| `--slice-radius-md` | Standard controls (`Button`, `Input`, `Select`, `DatePicker`, `DropDown`, `Tabs`) | `var(--border-radius-slice, 8px)` |
| `--slice-radius-lg` | Surfaces & popovers (`Card`, `Alert`, `Toast`, `Table`, dropdown menus) | `12px` |
| `--slice-radius-xl` | Major overlays (`Modal`, `Drawer`, `Sheet`, `TourOverlay`) | `16px` |
| `--slice-radius-full` | Pills, switches, circular avatars | `9999px` |

#### Elevation / Shadows
| Token | Semantic role |
|---|---|
| `--slice-shadow-xs` | Micro-elevation (slider thumbs, active segmented items, subtle buttons) |
| `--slice-shadow-sm` | Resting elevated surfaces (`Card`, `Form`) |
| `--slice-shadow-md` | Floating menus & popovers (`Select` menu, `DropDown`, `ToolTip`, `Toast`, hover cards) |
| `--slice-shadow-lg` | Top-level overlays (`Modal`, `DatePicker` popover, sticky `Navbar`, `BottomNav`) |

#### Responsive Control Scale & Layout Rhythm
| Token | Fine pointer (desktop) | Coarse pointer (`@media (pointer: coarse)`) | Narrow viewport (`≤ 640px`) |
|---|---|---|---|
| `--slice-density` | `1` | `1` | `1` |
| `--slice-control-height-sm` | `calc(2rem * var(--slice-density))` (32px) | `calc(2.5rem * var(--slice-density))` (40px) | — |
| `--slice-control-height-md` | `calc(2.5rem * var(--slice-density))` (40px) | `calc(2.75rem * var(--slice-density))` (44px) | — |
| `--slice-control-height-lg` | `calc(3rem * var(--slice-density))` (48px) | `calc(3.25rem * var(--slice-density))` (52px) | — |
| `--slice-control-px-sm` | `0.625rem` (10px) | `0.75rem` (12px) | — |
| `--slice-control-px-md` | `0.75rem` (12px) | `0.875rem` (14px) | — |
| `--slice-control-px-lg` | `1rem` (16px) | `1.125rem` (18px) | — |
| `--slice-control-gap-sm` | `0.375rem` (6px) | *(inherits)* | — |
| `--slice-control-gap-md` | `0.5rem` (8px) | *(inherits)* | — |
| `--slice-control-gap-lg` | `0.625rem` (10px) | *(inherits)* | — |
| `--slice-control-font-sm` | `0.8125rem` (13px) | *(inherits)* | — |
| `--slice-control-font-md` | `0.875rem` (14px) | *(inherits)* | — |
| `--slice-control-font-lg` | `1rem` (16px) | *(inherits)* | — |
| `--slice-field-font-min` | `0px` | `1rem` (16px — prevents iOS Safari zoom) | — |
| `--slice-touch-target` | `2rem` (32px) | `2.75rem` (44px — Apple HIG / WCAG AAA) | — |
| `--slice-gutter` | `clamp(0.75rem, 2vw, 1.5rem)` | *(fluid)* | `0.75rem` |
| `--slice-surface-pad-sm` | `0.75rem` (12px) | *(inherits)* | `0.75rem` |
| `--slice-surface-pad-md` | `1rem` (16px) | *(inherits)* | `0.875rem` |
| `--slice-surface-pad-lg` | `1.5rem` (24px) | *(inherits)* | `1.125rem` |

#### Typography, Focus, Motion & Z-Index
- **Typography:** `--slice-font-sans`, `--slice-font-display`, `--slice-font-mono`, `--slice-text-xs` (`0.75rem`), `--slice-text-sm` (`0.8125rem`), `--slice-text-md` (`0.875rem`), `--slice-text-lg` (`1rem`), `--slice-text-heading` (`clamp(1.05rem, 0.98rem + 0.35vw, 1.25rem)`), `--slice-font-weight-medium` (`500`), `--slice-font-weight-semibold` (`600`), `--slice-font-weight-bold` (`700`).
- **Focus & states:** `--slice-focus-ring-color`, `--slice-focus-ring-width` (`2px`), `--slice-focus-ring-offset` (`2px`), `--slice-focus-shadow`, `--slice-disabled-opacity` (`0.55`).
- **Motion:** `--slice-duration-fast` (`120ms`), `--slice-duration-base` (`200ms`), `--slice-duration-slow` (`300ms`), `--slice-ease-standard` (`cubic-bezier(0.2, 0.8, 0.2, 1)`). Under `@media (prefers-reduced-motion: reduce)`, all three durations collapse to `0.01ms`.
- **Z-Index:** `--slice-z-sticky` (`100`), `--slice-z-fixed` (`200`), `--slice-z-dropdown` (`1000`), `--slice-z-modal` (`2000`), `--slice-z-tooltip` (`3000`), `--slice-z-toast` (`4000`).

### 3.2 Tier 2 — Family Tokens

| Family | Tokens |
|---|---|
| **Fields** (`Input`, `Select`, `Textarea`, `DatePicker`, `ColorPicker`) | `--slice-field-bg`, `--slice-field-border-width`, `--slice-field-border-color`, `--slice-field-border-hover`, `--slice-field-border-focus`, `--slice-field-radius`, `--slice-field-shadow`, `--slice-field-focus-shadow` |
| **Actions** (`Button`, `DropDown` trigger, `Pagination` buttons) | `--slice-action-border-width`, `--slice-action-border-color`, `--slice-action-radius`, `--slice-action-shadow`, `--slice-action-shadow-hover`, `--slice-action-shadow-active`, `--slice-action-hover-transform`, `--slice-action-active-transform`, `--slice-action-ripple-display` |
| **Overlays & Surfaces** (`Card`, `Modal`, menus, `TourOverlay`, `ToolTip`) | `--slice-overlay-bg`, `--slice-overlay-border-width`, `--slice-overlay-border-color`, `--slice-overlay-radius`, `--slice-overlay-shadow` |

> **Cascade rule:** Only Tier 2 tokens with non-passthrough defaults (`--slice-field-shadow`, `--slice-action-border-color`, `--slice-action-shadow*`, `--slice-action-*-transform`, `--slice-action-ripple-display`) are declared on `:root` in canonical themes (`LIGHT.css`/`DARK.css`). Pass-through family hooks (`--slice-field-border-width`, `--slice-action-radius`, `--slice-overlay-*`, etc.) remain unset (`initial`) on `:root` so Tier 1 overrides cascade cleanly into subtrees (e.g. `ThemeCreator` previews), while themes can set any Tier 2 hook explicitly to diverge per family. Guarded by `tokenContract.test.js`.

---

## 4. Authoring Patterns for Subagents (Migration Playbook)

Every subagent migrating a batch of components MUST follow these rules verbatim:

1. **Read before editing:** Read `COMPONENT_API_STANDARDS.md` §11, `scripts/token-contract.mjs`, and each target component's `.js`, `.html`, `.css`, and `.spec.js`.
2. **Host-scoped Tier 3 hooks:** Declare `--slice-<kebab-component>-*` on the custom-element selector (`slice-button`, `slice-input`, `slice-card`, etc.) reading from Tier 2 → Tier 1 → legacy alias (if any) → literal fallback.
3. **Never drop backward-compatible local variables:** If a component already documents `--field-height`, `--select-height`, `--modal-radius`, `--tabs-height`, `--nav-height`, `--tt-bg`, or `--tv-row-height`, keep them as the first fallback or alias so existing apps overriding them keep working.
4. **Preserve CSS encapsulation & `[hidden]` companions:** Never introduce unscoped selectors; keep `[hidden] { display: none; }` companions intact.
5. **Single-line control height parity:**
   - Use `box-sizing: border-box; height: var(--slice-<comp>-height);` (do not rely on vertical padding alone to determine box height).
   - For form fields (`Input`, `Select`, `Textarea`, `DatePicker`), compute font size as `max(var(--slice-<comp>-font-size), var(--slice-field-font-min, 0px))` and add a local `@media (pointer: coarse)` fallback setting `--slice-field-font-min: 1rem` so standalone `slice get` installs stay iOS zoom-safe.
6. **Touch targets for small inner buttons:** Controls smaller than `44px` (`clear`, `close`, password toggle, checkbox, switch) must expand their hit area to `var(--slice-touch-target, 44px)` under `@media (pointer: coarse)` using `::after` or padding without distorting desktop layout.
7. **Single default export rule:** Never add named exports to `<Component>.js` (breaks production bundling).
8. **Verify after every batch:**
   - Append each migrated component name to `MIGRATED_COMPONENTS` in `scripts/token-contract.mjs`
   - Run `node --import "./scripts/register-path-resolve.js" --test src/Components/Visual/tokenContract.test.js src/Components/Visual/fontWeights.test.js`
   - Run Playwright specs for every modified component + `tests/token-rhythm.spec.js`
   - Run `pnpm run build` in `repos/slicejs-components` before marking a phase done.

---

## 5. Subagent Batch Plan

Each batch is intentionally disjoint by directory so sibling batches within a phase can run in parallel without merge conflicts.

### Phase 0 — Foundation *(completed first, sequential)*
- Deliverables: `COMPONENT_API_STANDARDS.md` §11, `docs/TOKEN-DESIGN-SYSTEM.md`, `features/0035-*.md`, `DESIGN_SYSTEM.md` & `BACKLOG.md` updates, `src/public/Themes/token-contract.{js,test.js}`, `src/public/Themes/{LIGHT,DARK}.css`, `repos/slice.js/src/public/Themes/{Light,Dark,Slice}.css` + `sliceStyles.css`, `tests/token-rhythm.spec.js`, `repos/slice.js_docs/markdown/themes.md`, and `slice-js-developer` skill sync.

### Phase 1 — Form & Action Controls *(2 parallel subagents → 1 integration check)*

| Batch | Components | Key Verification |
|---|---|---|
| **1A — Single-line controls** | `Button`, `Input`, `Select`, `DatePicker`, `DropDown`, `ColorPicker` | Exact height parity `32/40/48px` (fine) & `40/44/52px` (coarse), iOS `≥ 16px` field font, `--slice-action-*` & `--slice-field-*` wiring, `Button` ripple opt-out, literal `allowedValues` + `data-size` |
| **1B — Choice, multiline & form** | `Textarea`, `Checkbox`, `RadioGroup`, `Switch`, `Slider`, `Form` | Field/focus/radius/border/touch-target tokens, `Input`↔`Textarea` shared rule parity (`Textarea.spec.js`) |
| **1C — Integration & spike retirement** | Retire `scale.css`, `spike/recipes.js`, `tests/design-scale*.spec.js`; expand `tests/token-rhythm.spec.js` with Phase 1 height/density/touch assertions | Full `pnpm test:components:gate` green |

### Phase 2 — Surfaces, Overlays, Status & Core Data *(3 parallel subagents → 1 integration check)*

| Batch | Components | Key Verification |
|---|---|---|
| **2A — Overlays** | `Modal`, `ConfirmActionModal`, `TourOverlay`, `ToolTip`, `Toast` | `--slice-overlay-*`, `--slice-scrim`, `--slice-radius-xl`/`lg`/`sm`, `--slice-shadow-lg`/`md`, `--slice-font-display`, `--slice-gutter`, `--slice-z-*` |
| **2B — Cards & status** | `Card`, `Alert`, `Callout`, `Badge`, `Chip` | `--slice-surface-raised`, `--slice-border-*`, `--slice-radius-*`, `--slice-shadow-*`, `--slice-font-display`, `--slice-surface-pad-*` |
| **2C — Strips & data** | `Tabs`, `Pagination`, `Table`, `DataList`, `DescriptionList` | `--slice-control-height-*` on `Tabs`/`Pagination`, `--slice-surface-subtle`, `--slice-border-color-subtle`, `--slice-z-sticky`/`dropdown` |
| **2D — Skinning E2E gate** | Add Conclave *Sticker Book* token-only skin test in `tests/token-rhythm.spec.js` across `Button`, `Input`, `Select`, `DropDown`, `Card`, `Modal`, `TourOverlay` | Full `pnpm test:components:gate` green |

### Phase 3 — Navigation, Catalog Completion & Tooling *(4 parallel subagents → 1 tooling/docs batch)*

| Batch | Components |
|---|---|
| **3A — Navigation & layout (12)** | `Navbar`, `SideMenu`, `BottomNav`, `MegaMenu`, `Breadcrumbs`, `TreeView`, `TreeItem`, `Layout`, `Grid`, `DockLayout`, `SplitPane`, `Details` |
| **3B — Feedback, identity & pickers (12)** | `Avatar`, `AvatarGroup`, `EmptyState`, `ErrorState`, `FileUpload`, `Loading`, `NotFound`, `ProgressBar`, `Rating`, `Stepper`, `ThemeSelector`, `ThemeSwitcher` |
| **3C — Data display & editorial (10)** | `CodeVisualizer`, `ComponentShowcase`, `DemoBox`, `FeatureList`, `Heatmap`, `JsonViewer`, `MiniInspector`, `PropsTable`, `Quote`, `SectionHeader` |
| **3D — Motion, media & containers (8)** | `AnimatedBackground`, `ElementCarrousel`, `Lightbox`, `Marquee`, `OverflowList`, `ScrollStory`, `Timeline`, `TransferList` |
| **3E — `ThemeCreator` + docs + final gate** | Structural presets in `ThemeCreator` (*Default*, *Compact*, *Sharp*, *Sticker Book*), `src/markdown/guides/design-tokens.md` (+ `docs:generate:components` + `og:generate`), strict all-component check in `token-contract.test.js`, final `slice.js_docs` + skill sync, `test:components:gate`, `verify:conclave`, `build:conclave`, `doctor` |

*Exempt components (5):* `Icon`, `Link`, `MultiRoute`, `Route`, `UpdateProbe`.
