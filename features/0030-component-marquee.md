---
id: "0030"
title: "Component: Marquee"
repo: "slicejs-components"
status: done
area: components
priority: medium
created: 2026-12-05
updated: 2026-12-06
target: "Sequential landing-page work"
owners: []
related: ["src/Components/Visual/Marquee/Marquee.js", "src/markdown/marquee.md"]
depends_on: []
blocks: []
---

# Marquee

## Summary
A continuous strip of existing content for logos, screenshots or project previews.

## Problem / motivation
The user requested reusable, distinctive motion for landing pages, built one component at a time.

## Proposed direction
Preserve a single accessible source list; decorative clones must be inert. Configurable speed/direction, explicit pause, reduced-motion static presentation and robust resize/content measurement. Implement after AnimatedBackground.

## Scope
Independent registry component or composition, theme integration, mobile, keyboard and motion preferences. No framework changes or simultaneous implementation.

## Compatibility and risk
Additive behavior only. Define content ownership, resource cleanup and performance before implementation. No new dependency approved by this record.

## Validation plan
83 real-runtime Chromium integration tests passed (Marquee, AnimatedBackground, ScrollStory, Card and Button), including 16 Marquee cases. All 215 node/parser tests passed. Authored Markdown lint/generation, icon lint, teardown and OG checks passed. Production build and served documentation smoke verified separately; five real screenshots and a recording capture speed, direction, content updates and pause. The earlier broad-gate failures remain documented in feature 0024; no claim that the entire repository gate passes. Firefox/Safari and target-device profiling remain unverified.

## Documentation impact
Component Markdown or composition recipe, live examples and generated catalog. Research criteria live in docs/landing-page-design.md.

## Decision log
- 2026-12-05: Explicitly authorized by the user as sequential work. Planned; ScrollStory is the only component currently in progress. Demos focus on Slice.js.

- 2026-12-06: User requested continuation, one component at a time. Restored earlier deliveries from their saved, digest-verified patches after workspace maintenance. Start Marquee. Repeat only informational content using native inert snapshots; interactive/media content uses a complete static list. No runtime dependency.
- 2026-12-06: Delivered continuous horizontal motion, stable live-node ownership, native visual copies, phase-preserving speed/direction changes, RTL, pause, responsive measurement, visibility suspension and static reduced-motion/forced-color presentation. Snapshot work has explicit element/copy budgets. Images fall back to text on failure. The Slice.js demo composes real Card/Icon instances without registering duplicate components.
