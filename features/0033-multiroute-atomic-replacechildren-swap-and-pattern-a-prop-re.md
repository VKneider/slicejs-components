---
id: "0033"
title: "MultiRoute atomic replaceChildren swap and Pattern A prop refresh"
repo: "slicejs-components"
status: done
area: components
priority: high
created: 2026-12-13
updated: 2026-12-13
target: "2.1.0"
owners: []
related: ["slice.js:0004"]
depends_on: []
blocks: []
---

# MultiRoute atomic replaceChildren swap and Pattern A prop refresh

## Summary

Fix two empirically verified bugs in `Visual/MultiRoute`:
1. Eliminate blank-frame flickering and detached `update()` execution by replacing `this.innerHTML = ''` + `this.appendChild(...)` with atomic `this.replaceChildren(...)` after `update()` (or keeping the cached view connected on same-component param transitions).
2. Propagate updated `params` and `metadata` to cached Pattern A components via `slice.setComponentProps(...)` instead of silently skipping them when `cachedComponent.props` is undefined.

## Problem / motivation

Verified directly in `src/Components/Visual/MultiRoute/MultiRoute.js` (lines 84–121):

1. **Blank outlet + detached `update()` (L86, L98–L102):**
   - `MultiRoute.render()` calls `this.innerHTML = ''` *before* `await cachedComponent.update()`, and only appends `cachedComponent` afterwards.
   - While `update()` awaits network or `slice.build` calls, the viewport goes blank (causing footer/layout jumps), and `this.isConnected` is `false` inside `update()` (requiring fragile `child.parentElement === container` workarounds).
   - On first visit (`L115–L116`), `this.innerHTML = ''; this.appendChild(newComponent);` executes two separate DOM mutations instead of atomic `this.replaceChildren(newComponent)`.
2. **Silent stale `params` on canonical Pattern A components (L89–L95):**
   - `if (cachedComponent.props) { cachedComponent.props = { ...cachedComponent.props, params, metadata }; }`
   - Canonical Pattern A components (`slice.controller.setComponentProps(this, props)`) do **not** assign `this.props = props`, so `cachedComponent.props` is `undefined` and `MultiRoute` never delivers updated route `params` or `metadata` on revisit!

## Proposed direction

1. On cached revisit:
   - Deliver updated `{ params, metadata: metadata || {} }` via `slice.setComponentProps(cachedComponent, { params, metadata: metadata || {} })` (and also update `cachedComponent.props` when present for backward compatibility).
   - Do **not** call `this.innerHTML = ''` before `await cachedComponent.update()`. Keep the current screen visible until `update()` finishes, then swap atomically with `this.replaceChildren(cachedComponent)` (no-op if `cachedComponent` is already the sole child).
2. On first visit and `renderFallback()`:
   - Use `this.replaceChildren(newComponent)` instead of `this.innerHTML = ''; this.appendChild(newComponent);`.

## Alternatives considered

- **Option A (Attach cached component BEFORE `await update()`):** Guarantees `this.isConnected === true` inside `update()`, at the cost of briefly showing stale DOM from the previous param before `update()` finishes.
- **Option B (Keep previous view visible during `await update()`, then `replaceChildren(cachedComponent)`):** Zero blank frame and no stale flash of the incoming view; requires documenting whether `isConnected` is false when switching between two *different* cached components (while staying `true` on same-component param changes!).

## Scope

### In scope
- `src/Components/Visual/MultiRoute/MultiRoute.js`
- Playwright E2E spec covering atomic swap, Pattern A `params`/`metadata` refresh, and same-component param revisit.
- `src/markdown/multi-route.md` docs update.

### Out of scope
- Core `Router.handleRoute()` changes (tracked in `slice.js:0004`).

## Compatibility and risk

- **Public API impact:** None — existing components using `this.props.params` continue to work; Pattern A components using `static props = { params, metadata }` now work on revisit as expected.
- **Existing apps affected:** All App Shell + MultiRoute apps (Conclave, Docenkit, docs site, slicejs-lab).
- **Migration / breaking change:** Non-breaking.
- **Security / performance:** Eliminates redundant reflows and blank frames during route transitions.

## Validation plan

- Unit tests: `pnpm test:components`.
- Browser/e2e tests: new Playwright scenarios in `MultiRoute` spec verifying Pattern A `params` update, non-empty outlet during async `update()`, and atomic `replaceChildren`.
- Product check (Conclave): `pnpm test:conclave` (both `components` and `visual` projects).
- Artifact/release check: `pnpm docs:lint:components && pnpm docs:generate:components && pnpm build:components`.

## Documentation impact

- Framework docs pages: `components/multi-route.md` (if behavior notes change).
- Component docs: `repos/slicejs-components/src/markdown/multi-route.md`.
- Skill / agent guidance: update `references/core-model.md`, `references/gotchas-and-diagnostics.md`, `references/architecture-modularization.md` once shipped.
- Workspace docs: none.

## Open questions

- [x] Chose Option B: keep the current view visible during `await cachedComponent.update()`, then swap atomically with `replaceChildren()` (skipping DOM mutation when the same view stays active, so same-component param changes stay connected).
- [x] Guarded `slice.setComponentProps()` against `cachedComponent.constructor?.props` so only declared `params`/`metadata` props are refreshed (avoiding dev unknown-prop warnings).

## Decision log

- 2026-12-13 - Created as `proposed` after empirical reproduction against `MultiRoute.js`.
- 2026-12-13 - Promoted to `in-progress`, implemented in `MultiRoute.js` with Node unit tests (`MultiRoute.test.js`) and Playwright browser coverage (`MultiRoute.spec.js`), documented in `src/markdown/multi-route.md` + skill `v1.38.0`, and marked `done`.
