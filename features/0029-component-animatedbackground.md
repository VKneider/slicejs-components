---
id: "0029"
title: "Component: AnimatedBackground"
repo: "slicejs-components"
status: done
area: components
priority: medium
created: 2026-12-05
updated: 2026-12-06
target: "Sequential landing-page work"
owners: []
related: ["src/Components/Visual/AnimatedBackground/AnimatedBackground.js", "src/markdown/animated-background.md"]
depends_on: []
blocks: []
---

# AnimatedBackground

## Summary
Decorative, configurable animated backgrounds for landing sections.

## Problem / motivation
The user requested reusable, distinctive motion for landing pages, built one component at a time.

## Proposed direction
Evaluate a restrained gradient/aurora first version, semantic content above the effect, pause/reduced-motion behavior and offscreen suspension. No implementation before ScrollStory is delivered.

## Scope
Independent registry component or composition, theme integration, mobile, keyboard and motion preferences. No framework changes or simultaneous implementation.

## Compatibility and risk
Additive behavior only. Define content ownership, resource cleanup and performance before implementation. No new dependency approved by this record.

## Validation plan
After its turn begins: real-runtime browser coverage, relevant unit/parser tests, docs generation and served production build. Capture an interactive demo and responsive screenshots.

## Documentation impact
Component Markdown or composition recipe, live examples and generated catalog. Research criteria live in docs/landing-page-design.md.

## Decision log
- 2026-12-05: Explicitly authorized by the user as sequential work. Planned; ScrollStory is the only component currently in progress. Demos focus on Slice.js.

- 2026-12-06: ScrollStory completed in 964b7c1. User said “continua”; start AnimatedBackground next. Scope: CSS aurora/mesh/orbs effects, content ownership, configurable colors/speed/intensity, explicit pause, offscreen/page visibility suspension and reduced motion. No new runtime dependency.

## Completion result
- Implemented aurora/mesh/orbs CSS effects, bounded speed/intensity/overlay, theme/palette overrides, normal-flow owned content and a native pause control with en/es labels.
- Explicit pause is separate from actual running state. Motion suspends offscreen, in hidden tabs, on detach, at zero intensity and with reduced motion/forced colors. Reconnect resumes observation without replacing content.
- Content survives palette/effect changes, including an existing Input promoted into a new Card; replaced and destroyed subtrees are released. Only the decorative layer clips overflow.
- 67 real-runtime Chromium integration tests passed across AnimatedBackground, ScrollStory, Card and Button; all 215 node/parser tests passed. Docs lint/generation, agent catalog, icon lint, teardown and OG checks passed.
- Production build passed; three live documentation examples and the live demo loaded without errors. Four responsive screenshots and a real effect-switching/pause recording captured. UI decisions and review are in docs/landing-page-design.md.
- No full-suite rerun: known unrelated baseline failures remain recorded in feature 0024. Firefox/Safari, field performance and arbitrary palettes are not verified. No framework/CLI/product changes, new dependency, version bump or publication.
- 2026-12-06: Second sequential component completed. Marquee is next; bento and HeroSection work remain planned.
