---
id: "0023"
title: "Component: MegaMenu"
repo: "slicejs-components"
status: done
area: components
priority: medium
created: 2026-12-05
updated: 2026-12-05
target: "Component registry"
owners: []
related: ["src/Components/Visual/MegaMenu/MegaMenu.js", "src/markdown/mega-menu.md"]
depends_on: []
blocks: []
---

# Component: MegaMenu

## Summary
A reusable navigation disclosure with grouped destinations in responsive columns and an optional footer.

## Problem / motivation
A store catalogue or product site needs several groups visible together. Navbar owns the header and DropDown owns nested command menus; neither exposes this grouped navigation surface.

## Proposed direction
An independent MegaMenu Visual component, composed with Navbar.actions or mounted in a secondary category strip. Native links and buttons, top-layer panel, keyed DOM updates, theme tokens and built-in English/Spanish labels.

## Alternatives considered
- EnrichedNavbar: would couple catalogue navigation to the whole header.
- DropDown variant: its command-menu keyboard/ARIA model differs from a native navigation disclosure.

## Scope
- In scope: groups, icons, links/actions, footer, keyboard, outside dismissal, responsive columns, viewport positioning, reactive setters, tests and live docs.
- Out of scope: product data fetching, search, cart/account logic, nested submenus and a new Navbar API.

## Compatibility and risk
New component; existing props and components remain compatible. No dependencies or runtime changes. Dynamic content uses textContent; destinations reject script/data URLs. Icons and global listeners require explicit cleanup.

## Validation plan
Real runtime Playwright tests: keyboard, touch-sized layout, reactive updates, router/native navigation, clipping, destruction, Navbar composition. Existing node tests, icons lint, docs lint/generation, OG generation/check and production build. No Conclave change: framework and existing Navbar behaviour are unchanged.

## Documentation impact
New src/markdown/mega-menu.md; Navbar composition note; generated docs, registry, agent manifest and SEO/OG artifacts. Shared helper inventories updated. Framework skill refreshed from upstream with the CLI; no authored skill change.

## Decision log
- 2026-12-05: User requested implementation using a store screenshot. Accepted as an independent MegaMenu, composed with Navbar.actions; moved to in-progress.

## Validation results
- 215 node/parser tests passed.
- Final navigation group: all 76 tests passed, including 17 MegaMenu tests plus Navbar and DropDown.
- Production build passed. Served the production build, opened the new documentation page and mounted all four live examples with no page errors; the declarative preview makes MegaMenu statically discoverable to the bundler.
- Markdown lint, icon-name lint, teardown-hook check and OG check passed. Workspace doctor found no errors; the feature branch is its only expected warning.
- Broad browser run: 1600 passed, 2 skipped, 21 failures. Eighteen failures also reproduced on the unchanged baseline (App, ThemeCreator/ThemeOverride, StorageService, TourService and density-scale checks). Two other failures involve TourOverlay animation and router event timing, outside this change. One MegaMenu result was invalidated by an in-flight spec-title change; the full navigation group was rerun against the final spec.
- The standalone CLI `slice docs check` reports pre-existing absent category guides/event docs and generated-type drift in this docs-site repository. Used its required library-specific parser, Markdown lint and agent catalog generation; did not migrate the whole site to the app scaffold.
- No framework, CLI or Conclave behaviour changed. No versions bumped and nothing published.

## Completion decision
Implemented as an independent registry component, with a real Navbar.actions composition. Keyed refresh preserves focus; native links retain modifier-click behaviour; temporary detach/reattach reopens the native popover; all owned icons and global resources are destroyed. The optional footer and six-column store example follow the user's reference without embedding product-specific logic.
