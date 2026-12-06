---
id: "0032"
title: "HeroSection compositions and design criteria"
repo: "slicejs-components"
status: planned
area: components
priority: low
created: 2026-12-05
updated: 2026-12-06
target: "Sequential landing-page work"
owners: []
related: []
depends_on: []
blocks: []
---

# HeroSection compositions and design criteria

## Summary
Multiple distinct Slice.js hero compositions grounded in usability, performance and product-specific visual direction.

## Problem / motivation
The user requested reusable, distinctive motion for landing pages, built one component at a time.

## Proposed direction
Research first. Evaluate product-demo, typography-led and ecosystem-showcase compositions for the same Slice.js product. Meaningful headings/CTA immediately visible; actual product visuals; responsive assets, reduced motion, native links and local theme support. Implement designs sequentially after the first components.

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

- 2026-12-06: Keep heroes as composition recipes. No dedicated HeroSection API was started; navigation and motion remain compositions of existing catalog components.
