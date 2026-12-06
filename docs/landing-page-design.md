# Landing-page design direction

User direction, 2026-12-05: build ScrollStory, AnimatedBackground, Marquee and a project bento **one at a time**, then explore multiple HeroSection compositions. The subject for every demo is **Slice.js**, not a collection of unrelated fictional brands. These are design criteria and proposed compositions, not shipped HeroSection APIs.

## What a hero must communicate

The first screen should explain what Slice.js is, show something characteristic of its native-component model and offer one clear next action. Use real code or an interactive component as evidence. Do not invent customer counts, adoption statistics or testimonials. Supporting navigation and documentation remain available.

The headline and essential explanation are visible immediately. A person should not need to wait for an entrance sequence, play a video or scroll to reveal the rest of a sentence. Motion should demonstrate a relationship, respond to input or add one intentional visual moment.

## Research and its application

| Primary source | Relevant guidance | Application to Slice.js |
| --- | --- | --- |
| [NN/g: Homepage Design, 5 Fundamental Principles](https://www.nngroup.com/articles/homepage-design-principles/) | Explain the organization and purpose, use representative examples and prompt meaningful action; avoid delaying essential content with animation. | A concrete product description, immediately readable heading, native documentation link and actual component preview. |
| [NN/g: Picture-Superiority Effect](https://www.nngroup.com/articles/picture-superiority-effect/) | Meaningful, recognizable and distinctive imagery carries information better than generic abstract visuals. | Show actual Slice.js components, their code and their relationships. An animated background supports the composition; it does not substitute for evidence. |
| [Vercel: Web Interface Guidelines](https://vercel.com/design/guidelines) | Semantic controls, keyboard behavior, interruptible motion, deliberate alignment and responsive coverage. Prefer CSS/WAAPI where appropriate. | Native links/buttons, 44px chapter targets, static state cues, cancelable preview transitions and no scroll interception. |
| [web.dev: Optimize Largest Contentful Paint](https://web.dev/articles/optimize-lcp) | Discover and prioritize the primary image early; avoid lazy-loading the LCP image and deferring it behind JavaScript. | Keep hero media small and responsive; reserve dimensions. A future hero recipe must declare its image in the initial document or preload it. A JS-mounted docs demo alone cannot establish good field LCP. |
| [W3C: Animation from Interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions) | Offer a presentation that respects the user's motion preference. | Reduced-motion removes decorative travel and smooth scrolling while retaining content and explicit navigation. |

These sources inform the design. They do not establish that a particular composition improves conversion; that needs testing with the intended audience.

Additional design-workflow references evaluated: [subject-specific interface design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) and [Vercel's interface review workflow](https://github.com/vercel-labs/agent-skills/blob/main/skills/web-design-guidelines/SKILL.md). The workspace already has local design guidance; no remote package was installed and no project skill was modified.

## Visual direction for the first ScrollStory demo

The subject is building a real Slice.js interface: define a component, compose live elements, then preserve and update the result. The sequence justifies chapter order. Use a spacious, asymmetrical split with readable copy and a quiet persistent preview. Active state uses both a chapter control and a rule beside the text.

Demo palette: paper `#f7fafd`, ink `#213549`, deep blue `#163f74`, sky `#bedaf0`, amber `#e4a74d`, white `#ffffff`. The registry component itself uses theme tokens and accepts instance overrides; this palette belongs to the demo. Typography inherits the application's `--font-family` token, with a system-sans fallback; actual source uses the `--font-family-code` token. No all-caps decorative eyebrow above every heading, arbitrary numbered badges, obligatory gradient word or repeated shadowed cards.

## Three prospective HeroSection compositions

| Direction | Composition | Characteristic evidence | Mobile behavior |
| --- | --- | --- | --- |
| Product demo | Compact left-aligned heading and action beside a live, usable component; source and result can share a frame. | A real `slice.build` call and the element it creates. | Title and action first, full-width preview next; no desktop screenshot reduced until illegible. |
| Typography led | Large, carefully wrapped product statement with generous negative space and a small working example integrated into the reading flow. | Plain-language explanation of native components and lifecycle, with a concise code example. | Reflow the heading naturally; keep the core statement visible without animation. |
| Ecosystem showcase | One dominant component composition with supporting views of navigation, content and layout. | Real Navbar/SideMenu/Card/Grid examples rather than placeholder dashboards. | One useful preview at a time or a normal reading stack; no horizontal scroll trap. |

These are alternative structures, not the same split layout with different colors. Final content and APIs will be defined when HeroSection work begins.

## Review standard

Verify 390px, laptop and wide viewports, long translated text, keyboard focus, reduced motion, empty/error media and interrupted motion. Pause offscreen decorative loops. Use screenshots for composition and an actual running demo or recording for motion. Record what was checked; do not label an interface production-ready solely because a build passed.

## First delivery: interface review

Scope: ScrollStory and its Slice.js demo in Chromium, native custom elements and existing plain-CSS/theme conventions. No framework styles or existing control APIs changed.

| Category | Evidence inspected | Result |
| --- | --- | --- |
| Typography | Desktop and 390px full-page captures; chapter wrapping, source text, input labels and counter | Coherent demo type scale using the application's font token and code-font token; component inherits app typography. |
| Surfaces | Desktop preview, mobile Card and text previews, failed image and empty state | Mobile content grows naturally; images retain their ratio. Focused content remains visible across layout changes. |
| Motion | Initial render, interrupted slide, reduced-motion change, real scroll recording; paused intermediate animation frame | No entrance delay on first render. Selection animations cancel cleanly; reduced motion leaves a static, usable presentation. |
| Icons | No new icons in ScrollStory or its demo | Not applicable. |
| Performance | Source inspection, observer lifecycle tests, production build and live examples | Scroll work is queued at most once per frame, no perpetual animation loop, listeners suspended on detach and removed on destroy. No field performance claim. |

| Severity | Location | Before | After | Why |
| --- | --- | --- | --- | --- |
| HIGH | ScrollStory mobile live-content frame | A fixed ratio clipped tall controls and centered overflowing text above the visible edge. | Content previews use natural height in the reading stack; desktop overflow uses safe alignment. | Every control and the start of the text must remain reachable. |
| MEDIUM | ScrollStory live example host | A flex container could shrink the example below its intended desktop width. | Keep the generated scenario host full-width. | The actual available space should determine the responsive composition. |
| MEDIUM | ScrollStory responsive selection | A focused mobile preview could become inactive when expanding to desktop. | Preserve the focused chapter before applying desktop visibility. | Layout changes must not hide the user's active field. |
| LOW | ScrollStory live Card/Input | Inherited raised-border tokens retained the unrelated site purple. | Scope blue surface/border tokens in the generated scenario. | Live controls should follow the chosen example palette. |

Rejected candidates: a separate clone for every mobile preview would lose state and duplicate ownership; scroll interception would interfere with native navigation; adding GSAP would not improve this chapter-switching implementation enough to justify a runtime dependency.

Verification: 75 Chromium browser tests for ScrollStory/Card/Input passed, all 215 node/parser tests passed, docs/OG/icon/teardown checks passed, production built and all three live documentation examples mounted without errors. The live demo's input/counter also retained state in production. Firefox/Safari, field LCP and a manual 10%-speed animation-panel audit are not verified. No remaining actionable finding in the inspected scope; broader browser/performance validation remains outside this delivery.

## Second delivery: AnimatedBackground

2026-12-06: continue sequentially after ScrollStory. The moving surface stays behind one persistent Slice.js interface. Aurora uses drifting ribbons, mesh overlapping color fields, and orbs more defined circular forms. Effect switching is distinct from changing the eventual HeroSection composition; the three effects intentionally use the same foreground to make their differences and state preservation observable.

Use the existing product palette: dark blue `#102f4e`, light text `#f7fafd`, blue `#3e7ec7`, teal `#63cdb7`, amber `#dda452` and a muted blue `#758fd5`. Typography stays on the application's inherited font token. The demo shows an actual Card/Button and a concise construction example, not invented metrics or decorative placeholder charts.

[W3C Pause, Stop, Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) supports an available pause mechanism for automatically moving information alongside other content. The native control is enabled by default, independent of the system motion preference. [MDN overflow](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overflow) distinguishes clipping from creating a scroll container; only the decorative layer clips, leaving the supplied content's overflow and scrolling behavior alone.

Full review scope: AnimatedBackground and its Slice.js demo in Chromium at 1440px and 390px, plain CSS and current theme conventions.

| Category | Evidence inspected | Result |
| --- | --- | --- |
| Typography | Desktop/mobile captures and live Card code/count | The headline is immediately visible and wraps naturally. Code, labels and counter remain readable. |
| Surfaces | All three effects; natural-height mobile content; foreground/veil separation | No clipped controls or horizontal overflow. Only decoration clips. Arbitrary palettes still require contrast validation. |
| Motion | Real production recording; keyboard pause/resume phase test; offscreen/page visibility and reduced-motion/forced-color tests | Motion is controllable; preference/visibility suspension does not overwrite a requested pause. |
| Icons | No new icons | Not applicable. |
| Performance | CSS/source inspection, lifecycle tests and production build | At most four gradient surfaces, transform-only CSS motion, no perpetual JS frame loop and no runtime dependency. No field-performance claim. |

No actionable interface-polish findings remained in the inspected scope. Rejected candidates: a canvas/shader renderer adds complexity unnecessary for these effects; clipping the entire host can interfere with child overlays; replaying the foreground on every effect change would destroy state and distract from the comparison.

Verification: 67 Chromium integration tests (AnimatedBackground, ScrollStory, Card and Button), all 215 node/parser tests, authored docs generation/lint, icon lint, teardown and OG checks passed. Production built; three live documentation examples loaded without errors and the production demo retained its counter through effect changes. Four real screenshots and a pause/resume recording captured. Firefox/Safari, target-device profiling, arbitrary-palette contrast and a manual 10%-speed animation-panel audit are not verified.

## Third delivery: Marquee

2026-12-06: a continuous horizontal catalog strip, followed by a quieter reverse-moving concept strip. The demo retains the Slice.js paper/blue palette and inherited application typography; actual Card and Icon components supply the visual evidence. Speed, direction and adding a live Card are usable controls outside the moving region. Each strip has its own native pause control.

The reusable component has one accessible source list. Decorative repetitions are native, inert visual snapshots, without custom-element constructors or duplicated IDs. Interactive controls, linked cards, shadow-root content, media and unsupported SVG references intentionally produce a complete static list. This preserves usable content instead of presenting copies of controls that cannot be operated. Computed-style snapshots are bounded; complex or excessive content also remains static. Use ElementCarrousel for interactive slides.

| Review area | Evidence and result |
| --- | --- |
| Typography and surfaces | Real desktop and 390px captures; readable headings and labels, responsive static image/long-label case, no document horizontal overflow. Only the moving viewport clips. |
| Motion | Linear native Web Animation; speed and direction preserve the current visual phase. Native pause, fine-pointer hover pause, page/offscreen suspension, reduced-motion and forced-colors static states verified. |
| Icons and identity | Actual catalog SVG icons in the originals and native geometric snapshots in repetitions; no additional registered Slice components or duplicate IDs. |
| Lifecycle and performance | Reordering/update/detach preserve owned originals; replacement and final teardown destroy owned subtrees. One animation, no perpetual JavaScript frame loop, explicit snapshot budgets. No field-performance claim. |

Verification: 83 relevant Chromium integration tests and all 215 node/parser tests passed; Markdown, icons, teardown and OG checks passed. Production build and four served live documentation strips verified. Five screenshots and an actual demo recording captured. Firefox/Safari, manual animation-panel slow-motion review and target-device profiling remain unverified. Broader repository failures are recorded in feature 0024.

## Priority after the requested landing components

Prefer compositions made from the existing navigation, layout and motion components over a dedicated HeroSection or project-specific layout API. Any future entrance-motion or pointer enhancement should preserve native controls, motion preferences and owned component state; until that requirement has a clear API, keep examples composed from the existing catalog.
