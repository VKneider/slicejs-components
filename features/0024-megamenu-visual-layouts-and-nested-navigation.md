---
id: "0024"
title: "MegaMenu visual layouts and nested navigation"
repo: "slicejs-components"
status: done
area: components
priority: medium
created: 2026-12-05
updated: 2026-12-05
target: "Component registry"
owners: []
related: ["src/Components/Visual/MegaMenu/MegaMenu.js", "src/Components/Visual/MegaMenu/MegaMenu.rich.spec.js", "src/markdown/mega-menu.md"]
depends_on: []
blocks: []
---

# MegaMenu visual layouts and nested navigation

## Summary
Optional group images with fallback, featured content node ownership, columns/featured/sidebar layouts, descriptions/badges, nested navigation with Back and focus restoration, responsive layout and live docs.

## Problem / motivation
The user requested richer visual navigation and explicit same-panel nested navigation after reviewing the initial MegaMenu.

## Proposed direction and scope
Optional group images with fallback, featured content node ownership, columns/featured/sidebar layouts, descriptions/badges, nested navigation with Back and focus restoration, responsive layout and live docs. Existing defaults and public props remain compatible. No framework changes or external runtime dependencies.

## Compatibility and risk
Keep existing behaviours as defaults. Use native controls and textContent; clean up borrowed/owned component content and global handlers. Images must not trigger layout jumps and broken images must leave useful labels.

## Validation plan
Targeted real-runtime browser tests, existing navigation tests, node/parser tests, docs generation, icon/teardown checks, production build and served docs smoke; screenshots of the new cases. The previous full gate has documented failures outside these components.

## Documentation impact
Update authored component Markdown and regenerate pages/catalog/OG. Shared content ownership inventory if helpers are reused.

## Decision log
- 2026-12-05: User accepted the proposed improvements with “Vale, procede”; implementation authorized and moved to in-progress.
- 2026-12-05: Completed images with fallback, text descriptions/badges, three layouts, owned featured nodes and recursive same-panel navigation. Stable IDs retain the current path during updates; Back restores opener focus and scroll. Featured composites remain owned as a unit.
- 2026-12-06: Added `mode: 'inline'` for an always-visible panel and a fixed sidebar body height so category and nested-navigation transitions do not resize the panel.

## Validation result
- 89 navigation browser tests passed against the final source (MegaMenu, DropDown and Navbar), including nine new rich MegaMenu cases. Footer descriptions render once, alongside their action.
- All 215 node/parser tests passed. Markdown lint/generation, agent catalog generation, icon lint, teardown checks and OG validation passed.
- Production build passed. Served production, captured five real-runtime screenshots and mounted all seven MegaMenu documentation examples plus the DropDown drilldown example without page errors.
- Broad browser run: 1615 passed, 2 skipped, 20 failed. Eighteen failures also reproduce on the unchanged baseline: App, ThemeCreator/ThemeOverride, StorageService, DataList and density scale. ThreeAimTrainer passed in the baseline and in an isolated final-source rerun. The social-card failure used a server manifest cached before concurrent OG regeneration; it passed with a fresh server and the final artifacts. Both isolated integration reruns passed.
- Workspace doctor: no errors; only the expected untracked-upstream warning for the feature branch. No framework/CLI/Conclave changes, versions bumped or publication.
