---
id: "0025"
title: "DropDown selectable drilldown mode"
repo: "slicejs-components"
status: done
area: components
priority: medium
created: 2026-12-05
updated: 2026-12-05
target: "Component registry"
owners: []
related: ["src/Components/Visual/DropDown/DropDown.js", "src/Components/Visual/DropDown/DropDown.drilldown.spec.js", "src/markdown/dropdown.md"]
depends_on: []
blocks: []
---

# DropDown selectable drilldown mode

## Summary
Add submenuMode auto/drilldown, preserve automatic placement by default, cover parent while retaining its scroll/state, keyboard/back navigation, async children and reactive mode changes.

## Problem / motivation
The user requested richer visual navigation and explicit same-panel nested navigation after reviewing the initial MegaMenu.

## Proposed direction and scope
Add submenuMode auto/drilldown, preserve automatic placement by default, cover parent while retaining its scroll/state, keyboard/back navigation, async children and reactive mode changes. Existing defaults and public props remain compatible. No framework changes or external runtime dependencies.

## Compatibility and risk
Keep automatic placement as the default. In drilldown mode, expose only the active page to pointer, keyboard and screen readers, while preserving the previous panel's geometry, state and scroll. Async results must not revive disposed submenus.

## Validation plan
Targeted real-runtime browser tests, existing navigation tests, node/parser tests, docs generation, icon/teardown checks, production build and served docs smoke; screenshots of the new cases. The previous full gate has documented failures outside these components.

## Documentation impact
Update authored component Markdown and regenerate pages/catalog/OG. Shared content ownership inventory if helpers are reused.

## Decision log
- 2026-12-05: User accepted the proposed improvements with “Vale, procede”; implementation authorized and moved to in-progress.
- 2026-12-05: Completed explicit auto/drilldown selection, covered inactive pages, Back/keyboard restoration, async loading and reactive mode changes. No fixed nesting depth and no new runtime dependency.

## Validation result
- Four new drilldown browser cases passed: desktop geometry and accessible inactive pages, runtime mode changes/default fallback, explicit activation instead of hover, and async loading/stale responses.
- All 89 navigation tests passed against the final source, including existing cascading, adaptive stacking and Navbar integration cases. All 215 node/parser tests passed.
- Authored Markdown and generated live docs updated; OG assets regenerated and checked. Production build and served documentation smoke passed. Five current screenshots include desktop drilldown.
- Full-suite outcome and baseline comparison are recorded in feature 0024. The final isolated social-card and ThreeAimTrainer integration reruns both passed.
- No framework, CLI or Conclave changes; no versions bumped or publication.
