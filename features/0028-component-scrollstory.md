---
id: "0028"
title: "Component: ScrollStory"
repo: "slicejs-components"
status: done
area: components
priority: high
created: 2026-12-05
updated: 2026-12-05
target: "Landing-page components, first delivery"
owners: []
related: ["src/Components/Visual/ScrollStory/ScrollStory.js", "src/markdown/scroll-story.md", "docs/landing-page-design.md"]
depends_on: []
blocks: []
---

# Component: ScrollStory

## Summary
Present a sequence of benefits or steps with media that changes as the visitor scrolls through the story.

## Problem / motivation
Product and service landing pages need a visual narrative beyond a static feature list: text steps can explain the product while a preview remains visible and changes with each step.

## Proposed direction
Propose a Visual component with text steps and an adjacent sticky preview. Change active media/content by scroll position, with keyboard-accessible step controls. Explore a simple step-switching first version before continuous scrub or pinned timelines. Preserve native scrolling; stack content on small screens and provide a reduced-motion presentation.

## Alternatives considered
Compose Timeline with media; use Tabs for explicit selection; build a custom scroll animation per site.

## Scope
In scope for evaluation: reusable motion, mobile layouts, theme integration, semantic content, reduced-motion behavior and lifecycle cleanup. First implementation: sticky split view with mediaPosition start/end, fade/slide/none transitions, stable keyed content nodes, explicit chapter controls and stacked mobile reading.
Out of scope: a complete landing-page builder, app-specific marketing copy, replacing existing layout components, and framework changes.

## Compatibility and risk
Additive registry proposal. Evaluate ownership of supplied nodes before defining the API. Stop observers, listeners, timers and animations when destroyed; avoid running animations offscreen. Keep content usable on touch devices and without motion. No new dependency approved by this proposal.

## Validation plan
After approval: real-runtime browser coverage for effects, keyboard, mobile, reactive updates, reduced motion and teardown. Existing component/parser checks, generated docs and a served production build. A live landing-page demo should demonstrate the effect, since screenshots cannot convey motion. No tests or build needed for this proposal-only record.

## Documentation impact
If approved: authored component Markdown with live examples, variants, use cases and accessibility behavior; generate pages/catalog with the repository pipeline. No current runtime, registry or generated documentation change.

## Open questions
Image/video versus arbitrary Slice preview nodes; step-switching versus continuous progress; whether a complex timeline justifies an optional dependency.

## Decision log
- 2026-12-05: User requested ideas for reusable, animated and visually engaging landing-page components. Recorded as proposed for discussion; the implementation was not authorized at that point.

- 2026-12-05: User authorized ScrollStory, AnimatedBackground, Marquee and a project bento, one at a time. Start with ScrollStory; keep the remaining work planned. User chose Slice.js as the sole subject for demos and HeroSection designs. Native APIs and CSS suffice; no animation dependency added.

## Completion result
- Built ScrollStory with CSS/WAAPI only: native document/container scrolling, persistent keyed media/content, start/end layouts, fade/slide/none, chapter controls, focus-aware selection, reduced motion and mobile natural-height previews.
- 75 real-runtime Chromium integration tests passed (13 ScrollStory/demo cases plus Card and Input); all 215 node/parser tests passed.
- Docs lint/generation, agent catalog, icon lint, teardown check and OG check passed. Production build passed; all three documentation examples and the real demo's state retention passed a served-production smoke.
- Four responsive screenshots and a seven-second real interaction recording captured. UI research, decisions and review are in docs/landing-page-design.md. Demo typography inherits the app font tokens and does not ship an additional typeface.
- Full browser suite was not repeated: earlier unrelated baseline failures remain recorded in feature 0024. Firefox/Safari and field performance are not verified. No versions bumped or publication.
- 2026-12-05: First sequential component delivered. AnimatedBackground is next, followed by Marquee, the project bento and HeroSection compositions centered on Slice.js.
