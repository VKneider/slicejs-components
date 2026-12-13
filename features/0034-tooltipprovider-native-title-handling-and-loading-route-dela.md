---
id: "0034"
title: "ToolTipProvider native title handling and Loading route delay defaults"
repo: "slicejs-components"
status: done
area: components
priority: medium
created: 2026-12-13
updated: 2026-12-13
target: "2.1.0"
owners: []
related: ["slice.js:0004"]
depends_on: []
blocks: []
---

# ToolTipProvider native title handling and Loading route delay defaults

## Summary

Eliminate two recurring UI polish traps observed in production Slice apps:
1. Prevent double tooltips (native browser `title` + `ToolTipProvider` bubble) by automatically warning/handling native `title` attributes on `[data-tooltip]` triggers.
2. Evaluate smarter default `delayMs` / `minVisibleMs` behavior in `Visual/Loading` when used as the app-level route overlay so fast local route transitions don't flash a 220ms fade-out.

## Problem / motivation

Verified in `ToolTipProvider.js` and `Loading.js`:

1. **`ToolTipProvider` (`src/Components/Service/ToolTipProvider/ToolTipProvider.js`):**
   - `ToolTipProvider` listens for `pointerover`/`focusin` on `[data-tooltip]` elements without checking or suppressing a native `title="..."` attribute.
   - If a developer leaves `title="..."` on a button alongside `data-tooltip="..."`, the browser displays its native OS tooltip right on top of Slice's styled tooltip bubble.
2. **`Visual/Loading` (`src/Components/Visual/Loading/Loading.js` L171–L175):**
   - `delayMs` defaults to `0` and `minVisibleMs` defaults to `0`, even though `Loading.js`'s own top-of-file documentation recommends `delayMs: 150, minVisibleMs: 300`.
   - When `sliceConfig.json` has `"loading": { "enabled": true }` with no `delayMs`, every 0ms local navigation mounts `Loading` synchronously on frame 0 and plays a 220ms exit fade.

## Proposed direction

1. In `ToolTipProvider`:
   - When attaching or hovering a trigger with `data-tooltip` that also has a non-empty `title` attribute: either log a one-time dev warning via `slice.logger.logWarning` or temporarily stash/remove `title` while showing (migrating to `aria-label` if absent so accessibility is preserved).
2. In `Visual/Loading`:
   - Keep `delayMs: 0` when explicitly passed (`{ delayMs: 0 }`) or for targeted container overlays, OR apply a default `delayMs: 150, minVisibleMs: 300` when instantiated as the app-level `slice.loading` overlay and `sliceConfig.loading` did not explicitly specify `delayMs`.

## Alternatives considered

- **Option A (Suppress `title` silently at runtime in `ToolTipProvider`):** Fixes double tooltips automatically, though static audits (`tooltip-dedupe`) are still useful to keep templates clean.
- **Option B (Dev warning only):** Keeps DOM untouched, surfaces the bug immediately in console.

## Scope

### In scope
- `src/Components/Service/ToolTipProvider/ToolTipProvider.js` + Playwright spec
- `src/Components/Visual/Loading/Loading.js` + Playwright spec
- Component Markdown docs (`tool-tip-provider.md`, `loading.md`)

### Out of scope
- Starter `sliceConfig.json` template (tracked in `slice.js:0004`).

## Compatibility and risk

- **Public API impact:** None for `ToolTipProvider`; for `Loading`, any test expecting `loader.visible === true` synchronously with default props must be checked carefully (existing `Loading` specs may rely on `delayMs: 0` when calling `loading.start()` directly — hence limiting any non-zero default to `slice.loading` or handling via `sliceConfig.json` in `slice.js:0004` is safer!).
- **Existing apps affected:** Apps using `ToolTipProvider` or `loading.enabled: true`.
- **Migration / breaking change:** Must preserve `delayMs: 0` for imperative `slice.build('Loading', ...)` if existing specs assert immediate visibility.

## Validation plan

- Unit tests: `pnpm test:components`.
- Browser/e2e tests: `ToolTipProvider` and `Loading` Playwright specs (`pnpm test:components:gate`).
- Product check (Conclave): `pnpm test:conclave`.

## Documentation impact

- Component docs: `src/markdown/tool-tip-provider.md`, `src/markdown/loading.md`.
- Skill / agent guidance: `references/gotchas-and-diagnostics.md`, `references/architecture-modularization.md`.

## Open questions

- [x] For `ToolTipProvider`, strip native `title` at runtime, migrate it to `aria-label` on icon-only controls without an accessible name, warn once per element, and restore on `detach()`.
- [x] For `Loading`, keep `delayMs: 0` / `minVisibleMs: 0` for imperative `slice.build('Loading')` instances and apply `150` / `300` fallback only when `this === slice.loading` (app route overlay) and `sliceConfig.loading` omits them (still honoring explicit `0`).

## Decision log

- 2026-12-13 - Created as `proposed` after empirical reproduction against `ToolTipProvider.js` and `Loading.js`.
- 2026-12-13 - Promoted to `in-progress`, implemented in `ToolTipProvider.js` and `Loading.js` with Playwright browser specs (42/42 passing across `MultiRoute`, `ToolTipProvider`, and `Loading`), documented in `tooltip-provider.md` / `loading.md` + skill `v1.38.0`, and marked `done`.
