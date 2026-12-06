---
title: Marquee
route: /docs/display/marquee
navLabel: Marquee
section: Display
group: Content
order: 46
description: A continuous informational strip with one accessible source list, inert native visual copies, pixel-based speed and static fallbacks for interactive content or reduced motion.
component: MarqueeDocumentation
generate: true
tags: [landing, marquee, logos, strip, animation, motion, cards]
---

# Marquee

Move an informational row of logos, images, text or non-interactive components at a constant pixel speed. The source items remain a single accessible list. Repetition uses inert native visual snapshots; it never constructs duplicate Slice components.

## Quick Preview
:::component name="Marquee"
props:
  ariaLabel: "Pieces of Slice.js"
  items: ["Navbar", "SideMenu", "Card", "Grid", "ScrollStory", "AnimatedBackground"]
  speed: 36
  gap: 24
:::

## Choosing this component
Use it for an informational logo strip, screenshots, component previews or a short repeated message. Use ElementCarrousel when visitors need to select slides, swipe through items or interact with cards. Marquee is horizontal and continuous; it does not select an active item or replace normal navigation.

## API and behavior
- `items` accepts text, Nodes/live components, or `{ id, text, image, imageAlt, content, path, href, target }`. Text is never parsed as HTML. `hidden: true` omits an entry; unique data IDs and Node identity preserve existing content across updates. Duplicate IDs use the first entry.
- `content` inside an entry takes precedence over its data/image fields. Supplied nodes move into and are owned by the strip. Removed/replaced content and the final subtree are destroyed; refreshing or reversing the strip preserves the originals. A composite is owned as a unit, including when an existing child is wrapped in a new parent.
- `speed` is pixels per second, default `36`, clamped to `1`–`300`. Updating it preserves the current animation position. `direction` is `normal` (toward inline-start) or `reverse`; direction follows RTL. One linear Web Animation moves the whole track; there is no perpetual JavaScript frame loop.
- `gap` is pixels, default `24`, clamped to `0`–`200`. `itemWidth` is an optional CSS width such as `260px`; empty uses each item's natural width. Size/content/image-load changes remeasure the strip and refill its visual repetition.
- `paused` expresses the requested pause. Assigning it is silent. `pause()`, `play()` and `toggle()` notify `onPauseChange(paused)` once per actual request change. Read-only `running` also accounts for visibility, motion preference, hover and whether the content can safely repeat.
- `pauseOnHover` defaults to `true` on hover-capable fine pointers and applies to the moving viewport, not the pause control. Movement also pauses offscreen, in a hidden page or during temporary detach, without overwriting the requested pause.
- `controls: true` provides a native pause/resume control. `texts` can override `label`, `pause`, `play`, `static` and `empty`; otherwise built-in en/es texts follow the app translator. `ariaLabel` names the region. `fade: true` softens the moving row's edges; static content is never masked.
- `customColor: { background, text, accent }` sets the surface used by the control/empty state, the foreground and the focus accent. `null` restores the theme. Native visual snapshots refresh on root-theme, local appearance, size and source-DOM changes. Call `update()` after external stylesheet/ancestor changes that do not otherwise trigger observation.
- Data images use HTTP(S), relative, blob or raster base64 image URLs. `imageAlt` belongs to the original image; copies are decorative. Unsupported/broken images retain a text fallback. Paths/links are real native anchors with router-aware plain clicks.

## Safe static presentation
Reduced motion, forced colors or a missing Web Animations API show the original list wrapped into normal rows, without visual copies. Links, controls, editable content, media/canvas, embedded resources, shadow/third-party custom elements and complex SVG references also remain static, so there are no inert lookalike controls or duplicated actions. Basic SVG paths, including ordinary Slice Icons, can be copied visually without duplicated IDs.

The repetition budget is bounded: at most 32 extra groups, 200 source elements and 1600 copied elements. Content that exceeds it remains static. A plain native snapshot freezes computed styles; it is presentation, not a second live instance. Do not use it for synchronized app state, interactive project navigation or arbitrarily complex visuals.

## Compose actual Cards
This parser-generated live scenario uses real Card instances. The originals stay registered once; repetitions are inert visual copies.
:::script label="One set of Cards, decorative repetition" expected="Original Cards stay alive; visual copies do not run their constructors"
const cards = [];
for (const [title, text] of [
  ['Navbar', 'Structure the page navigation.'],
  ['Card', 'Give one piece of content its own space.'],
  ['Grid', 'Arrange the pieces to fit the content.'],
]) {
  cards.push(await slice.build('Card', { title, text }));
}
const marquee = await slice.build('Marquee', {
  ariaLabel: 'Component previews', items: cards, itemWidth: '240px', speed: 32,
});
return marquee;
:::

## Variants with existing visual components
Use different item sources without changing the strip's ownership model. The next examples compose Badge, Icon and Card from the existing catalog; each original is registered once, and decorative repetition remains inert.

:::script label="Badges and icons, reverse direction" expected="Existing Badge and Icon instances repeat visually in a reverse strip"
const items = [];
for (const [name, label] of [
  ['rocket', 'Fast setup'],
  ['palette', 'Themeable'],
  ['check-circle', 'Accessible'],
  ['shield-check', 'Typed'],
]) {
  const row = document.createElement('div');
  row.style.cssText = 'display:flex;align-items:center;gap:10px;padding:4px 12px';
  row.append(
    await slice.build('Icon', { name, size: 'md' }),
    await slice.build('Badge', { label, variant: 'soft', tone: 'accent' }),
  );
  items.push(row);
}
return slice.build('Marquee', {
  ariaLabel: 'Slice.js qualities', items, itemWidth: '190px', gap: 18,
  speed: 46, direction: 'reverse', fade: true,
});
:::

:::script label="Illustrated Cards as a visual strip" expected="Real Cards keep one accessible source list and gracefully use a static layout when needed"
const items = [];
for (const [src, alt, caption] of [
  ['/images/mega-menu/technology.svg', 'Technology illustration', 'Technology'],
  ['/images/mega-menu/home.svg', 'Home illustration', 'Home'],
  ['/images/mega-menu/outdoors.svg', 'Outdoors illustration', 'Outdoors'],
]) {
  const card = await slice.build('Card', {
    title: caption, image: src, imageAlt: alt,
  });
  items.push(card);
}
return slice.build('Marquee', {
  ariaLabel: 'Illustrated categories', items, itemWidth: '220px', gap: 20,
  speed: 28, pauseOnHover: true,
});
:::

## Static and interactive content
Interactive Slice controls deliberately disable repetition. They stay usable in the original list rather than becoming misleading inert copies. The control and normal Tab order continue to work.

:::script label="Interactive content remains usable" expected="Buttons and Inputs stay in a single static list instead of being visually duplicated"
const items = [];
for (const label of ['Create', 'Review', 'Publish']) {
  const panel = document.createElement('div');
  panel.style.cssText = 'display:grid;gap:10px;min-width:210px;padding:16px';
  const heading = document.createElement('strong');
  heading.textContent = label;
  const input = await slice.build('Input', { label: `${label} note`, placeholder: 'Add a note' });
  const button = await slice.build('Button', { value: label, variant: 'outlined', onClick: () => {} });
  panel.append(heading, input, button);
  items.push(panel);
}
return slice.build('Marquee', {
  ariaLabel: 'Workflow controls', items, itemWidth: '240px', gap: 16, controls: true,
});
:::

## Keyboard, semantics and cleanup
There is one ordered-in-DOM source list. Copies are hidden from assistive technology, inert, without copied IDs or autonomous custom elements. Native links/controls trigger a static layout and keep their normal keyboard behavior. Keyboard users can pause movement with the control. There is no repeated live announcement on each loop, no gesture interception and no deprecated HTML `marquee` element.

Keep the pause control or provide an equivalent external mechanism for continuous motion alongside other content. Reduced motion is not a substitute for a visible pause mechanism. Temporary detach suspends observers and keeps original content alive; reconnect resumes observation. Destruction cancels the animation, observers, global listeners and the owned subtree. Snapshot construction is bounded work during updates, not per-frame work; target-device performance still needs validation.
