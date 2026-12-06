---
title: AnimatedBackground
route: /docs/display/animated-background
navLabel: AnimatedBackground
section: Display
group: Content
order: 44
description: Seven CSS motion styles—aurora, mesh, orbs, beams, grid, waves and spotlight—with theme palettes, pause controls and automatic motion suspension.
component: AnimatedBackgroundDocumentation
generate: true
tags: [landing, background, animation, aurora, mesh, orbs, beams, grid, waves, spotlight, motion]
---

# AnimatedBackground

Add a decorative moving surface behind a section while its content remains still, readable and interactive. The effect uses CSS gradients and transform animations; it does not load an animation library, images or a canvas renderer.

## Quick Preview
:::component name="AnimatedBackground"
{
  "effect": "aurora",
  "minHeight": "280px",
  "colors": ["#3e7ec7", "#63cdb7", "#dda452"],
  "customColor": {
    "background": "#102f4e",
    "text": "#f7fafd",
    "accent": "#b7e7db"
  }
}
:::

## Choosing this component
Use it behind a landing-page introduction, a product example or a closing call to action where motion supports the message. Keep essential text immediately visible. Use ScrollStory for a sequence tied to scrolling; this component does not move or reveal the content. Avoid placing animated decoration behind dense reading, data tables or critical form workflows.

## Effects
| Effect | Appearance | Typical use |
| --- | --- | --- |
| `aurora` | Broad ribbons of light drifting across the edges | A product introduction |
| `mesh` | Overlapping soft color fields | A quieter feature or product section |
| `orbs` | More defined circular forms | A compact invitation or closing section |
| `beams` | Narrow diagonal columns of blurred light | A launch, campaign or technology header |
| `grid` | A moving technical grid with soft glow | A product, code or infrastructure section |
| `waves` | Wide overlapping bands that fold across the page | A fluid, editorial or atmospheric section |
| `spotlight` | Large pools of directional light | A focused showcase or presentation surface |

## API and behavior
- `effect` is `aurora` (default), `mesh`, `orbs`, `beams`, `grid`, `waves` or `spotlight`. Changing it updates the decoration, leaving content nodes intact. Invalid values return to `aurora`.
- `colors` is an array of up to four valid CSS color strings. Unsupported values are ignored. An empty array returns to theme-derived colors. `customColor: { background, text, accent }` controls the section's base surface, foreground and focus accent; `null` restores the theme.
- `intensity` is 0–1, default `.7`; zero also suspends invisible animation. `overlay` is 0–1, default `.45`, the opacity of a base-colored veil above the effect and below the content. Recheck contrast with your actual colors and content: these controls do not automatically guarantee contrast for an arbitrary palette.
- `speed` is `.1`–`3`, default `1`, relative to a 24-second base cycle. It changes CSS animation duration without rebuilding content. `minHeight` is a CSS minimum height, default `360px`; the section grows with its content.
- `content` accepts a Node, an already-built Slice component, text or an array. All text stays text. It is moved into and owned by the background; changes to effect, colors and motion preserve its identity and focus. Replaced/removed nodes and the final subtree are destroyed. A composite cannot be replaced by its own descendant. Use a separate instance for each section.
- `paused` expresses the application's requested pause, default `false`. Assigning it is silent. `pause()`, `play()` and `toggle()` change that request and invoke `onPauseChange(paused)` once when it changes. The built-in control uses the same methods.
- Read-only `running` reports actual motion: it is false offscreen, in a hidden page, while detached, when paused, with zero intensity, or when reduced motion/forced colors are active. `play()` never overrides those conditions.
- `controls` defaults to `true`, providing a native pause/resume button. `texts: { pause, play, paused }` overrides its built-in labels. Otherwise they follow the app's English/Spanish translator defaults. Under reduced motion, forced colors or zero intensity, the disabled control explains that the animation is paused.
- Motion pauses offscreen and in a hidden browser tab; returning resumes only when the requested pause allows it. Temporary detach suspends observation and reconnect restores it. If IntersectionObserver is unavailable, visibility falls back to page visibility and connection state.

## Effect gallery
Use the carousel to inspect each background without foreground cards, forms or sample text. The caption sits below the surface, so the effect itself remains unobstructed. Each visible surface retains its own pause control.

:::script label="All seven animated backgrounds" expected="A carousel presents aurora, mesh, orbs, beams, grid, waves and spotlight without foreground content"
const effects = [
  ['aurora', 'Aurora', ['#55c2ff', '#7ce6c7', '#f4bd61'], '#0f294d'],
  ['mesh', 'Mesh', ['#5d7cff', '#e66eb2', '#7bd9d0'], '#211d4c'],
  ['orbs', 'Orbs', ['#ff9b67', '#8d76e8', '#5ed2bd'], '#251b45'],
  ['beams', 'Beams', ['#79c8ff', '#4ff0c6', '#f9d66d'], '#0b2439'],
  ['grid', 'Grid', ['#55c5ff', '#8b6cff', '#5ee6a8'], '#111827'],
  ['waves', 'Waves', ['#4da4ff', '#8e6bff', '#4ee0c1'], '#102d45'],
  ['spotlight', 'Spotlight', ['#f3b45d', '#ed6d9f', '#79d4ff'], '#241b2f'],
];
const slides = [];
for (const [effect, label, colors, background] of effects) {
  const surface = await slice.build('AnimatedBackground', {
    effect, minHeight: '340px', controls: true, colors,
    customColor: { background, text: '#ffffff', accent: '#ffffff' },
  });
  surface.style.borderRadius = '12px';
  const figure = document.createElement('figure');
  figure.style.cssText = 'margin:0;display:grid;gap:12px';
  const caption = document.createElement('figcaption');
  caption.textContent = label;
  caption.style.cssText = 'font-size:.9rem;font-weight:600';
  figure.append(surface, caption);
  slides.push(figure);
}
return slice.build('ElementCarrousel', {
  label: 'Animated background styles', elements: slides,
  perView: 1, arrows: 'outside', indicators: 'count', peek: 0,
});
:::

## Palette variations
Compare the same effect families under light and dark palettes. The surfaces remain unobstructed; no Card, placeholder or sample content covers the motion.

:::script label="Light and dark background palettes" expected="Six unobstructed surfaces compare aurora, beams, grid and waves palettes"
const variants = [];
for (const [effect, colors, background, text] of [
  ['aurora', ['#55b8ff', '#8fe1c1', '#f5cb79'], '#dceefb', '#142c4b'],
  ['aurora', ['#7c9dff', '#d17ce5', '#5bd6c4'], '#171b3a', '#ffffff'],
  ['beams', ['#4e9eff', '#55dfb7', '#f6ce72'], '#e7f0f8', '#17324d'],
  ['beams', ['#6b8cff', '#48dcb7', '#ef8eaf'], '#121b35', '#ffffff'],
  ['grid', ['#3b82f6', '#14b8a6', '#a78bfa'], '#eef5ff', '#14213d'],
  ['waves', ['#4f8fff', '#8b5cf6', '#2dd4bf'], '#15233f', '#ffffff'],
]) {
  variants.push(await slice.build('AnimatedBackground', {
    effect, colors, minHeight: '220px', controls: true,
    customColor: { background, text, accent: text },
  }));
}
return slice.build('Grid', {
  columns: { 0: 1, 700: 2, 1100: 3 }, gap: 16, items: variants,
});
:::

## Accessibility and integration
The moving shapes and veil are decorative, `aria-hidden`, inert and non-interactive. Content keeps its own semantic headings, links, buttons and labels. Keyboard users can reach the native pause control. Reduced motion retains a static version; forced colors remove the decoration while preserving content. The background never captures pointer gestures or locks scrolling.

Keep `controls: true` for continuous motion alongside content. If you hide it, provide an equivalent, clearly available external pause/stop mechanism; the system motion preference alone is not that mechanism. The [W3C explanation of Pause, Stop, Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) describes why visitors need control of automatically moving information.

Only the effect layer clips overflow. The host/content do not become a scroll container or clip a child's focus ring, shadow or overlay. Adjust the section's spacing with `--slice-animated-background-padding`, and its radius with `--slice-animated-background-radius`. Content remains in the normal flow; setting a small minimum height never fixes it to a height that can crop controls.

The component uses at most four gradient surfaces with transform-only CSS motion and no perpetual JavaScript frame loop. This is an implementation budget, not a field performance guarantee. Test real page size, target devices and color contrast before shipping a composition.
