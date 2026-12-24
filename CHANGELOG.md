# Changelog

## [Unreleased]

## [2.2.0] - 2026-12-23

### Added

- **New Visual & Service components:** added `Image`, `ImageCompare`, `ImageCropper`, `PinInput`,
  `SignaturePad`, `SwipeActionItem`, `BroadcastService`, `GestureService`, `IdleService`,
  `MediaCaptureService`, `NetworkStatusService`, `PullToRefreshService`, `TaskQueueService`,
  `UndoRedoService`, `ViewportService`, and `WebCapabilitiesService` with full documentation pages
  and OG cards.
- **Three-tier responsive Token Design System:** rolled out Tier 1 system (`--slice-*`), Tier 2
  family (`--slice-field/action/overlay-*`), and Tier 3 component hook tokens across Visual
  components, starter themes, `ThemeCreator` / `ThemeOverride`, and `DESIGN_SYSTEM.md` with
  `@media (pointer: coarse)` touch/iOS ergonomics and `--slice-density` scaling.
- **`MultiRoute` `parentPath` & `routes.js` `children` integration:** `MultiRoute` can now
  resolve child routes directly from `slice.router.getChildRoutes(parentPath)` (including index
  child routes `path: ''`) for single-source-of-truth App Shell routing, with updated
  `MultiRoute` and `Route` documentation.
- Refreshed `agent/docs-manifest.json`, `agent/registry-manifest.json`, and
  `agent/CHANGELOG.components.md` across all 107 registry components.

## [2.1.0] - 2026-12-14

### Added

- DockLayout: dockable workspaces composed of Tabs and SplitPane, preserving live panel instances,
  with pointer/keyboard moves, four-edge splits, close veto, empty-group pruning and JSON restore.
- Tabs.moveTab and SplitPane.releasePanels transfer content ownership without destroying it.
- SplitPane: resizable horizontal/vertical workspaces, multiple live panels, percentage bounds,
  collapse/restore, pointer capture, keyboard resizing, RTL and en/es accessible labels.
- Grid `layout: 'masonry'`: natural-height cards, shortest-column packing, responsive/automatic
  columns, column spans and automatic relayout when content changes.
- Live documentation examples and allocation/packing tests. Browser validation and the new
  SplitPane OG card remain pending in the current environment.
- `ErrorState` visual component, `Button.loading` state, `DropDown` custom icon mounting,
  `ToolTipProvider.init` and native `title` suppression, `MultiRoute` atomic swap + Pattern A
  refresh, and app-route `Loading` defaults.
- Automatic generation of `agent/registry-manifest.json` (LF-normalized SHA-256 file/content
  hashes, `lastChanged`, and up to 5 `recentChanges` per component) and
  `agent/CHANGELOG.components.md` via `docs:agent` / `docs:registry`.
- Component docs parser now resolves `static props` constants, imports, spreads, and unions, and
  emits static bundle hints for `:::script` `slice.build()` calls.

### Fixed

- Grid now destroys nested Slice components inside removed plain DOM wrappers.
- `ScrollStory` docs demos restored `60vh` `stepHeight` and `stickyOffset` so chapters stick cleanly
  through scroll.
- Marked body-portaled `Toast` and `ToolTip` CSS selectors with `/* slice:unscoped */`.

### Removed

- Removed deprecated `LocalStorageManager` service in favor of `StorageService`.

## [2.0.0] - 2026-10-26

### Changed

- Renamed the repository and npm package to **`slicejs-components`** (Slice.js Components).
- Canonical GitHub repository: `https://github.com/VKneider/slicejs-components`.
- Canonical documentation site: `https://components.slicejs.com`.
- Registry URLs, the generated agent catalog and all raw Markdown URLs now use the new
  repository name. Old GitHub URLs redirect while compatibility lasts.
- This is a breaking rename for package and repository consumers.

## [1.5.0] - 2026-10-23

### Added

- Added the Slice.js Components agent catalog manifest at `agent/docs-manifest.json`.
- Added machine-readable metadata for Visual and Service component documentation.
- Added CLI and MCP integration points for retrieving authored Markdown and examples.

### Changed

- Adopted **Slice.js Components** as the public product name while retaining
  `slice.js_visual_library` as the legacy repository identifier.
