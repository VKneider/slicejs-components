---
title: ImageCompare
route: /docs/display/image-compare
navLabel: ImageCompare
section: Display
group: Content
order: 49
description: Interactive touch, mouse, and keyboard before/after image comparator with pixel-aligned clip-path reveal, horizontal or vertical orientation, custom step, and programmatic control.
component: ImageCompareDocumentation
generate: true
tags: [visual, image, compare, slider, before-after, touch, mobile, media, vertical, theme]
---

# ImageCompare

## Overview

`ImageCompare` overlays two images with a draggable divider using CSS `clip-path` so both layers stay pixel-aligned at any viewport size. It supports `horizontal` and `vertical` orientations, touch and mouse dragging, double-click reset to `50%`, custom keyboard `step` increments, `disabled` lock state, and full ARIA slider semantics (`role="slider"`, `Arrow` keys, `Home`, `End`).

### Common use cases
- **Theme / Design System comparisons**: preview Light vs Dark mode or before/after token reskins side by side.
- **Photo editing, color grading & AI upscaling**: compare RAW vs graded exposures or noisy vs denoised frames.
- **UI & product redesigns**: inspect wireframe vs production UI with a horizontal or vertical curtain.
- **Real estate, architecture & geospatial maps**: compare day vs night lighting or historical vs current imagery.

```javascript title="Compare before and after images"
const compare = await slice.build('ImageCompare', {
   beforeSrc: '/images/day.jpg',
   afterSrc: '/images/night.jpg',
   beforeLabel: 'Before',
   afterLabel: 'After',
   position: 50,
   onPositionChange: (pos) => console.log(`Split at ${pos}%`),
});
```

## API

- `setPosition(percent, emit?)` — moves the divider programmatically (`0` to `100`).
- `currentPosition` — read-only current divider percentage (`0`–`100`).
- **Keyboard controls** (when handle is focused): `ArrowLeft`/`ArrowRight` (or `ArrowUp`/`ArrowDown` in vertical mode) move by `step` (`5%` default), `Home` jumps to `0%`, `End` jumps to `100%`, and double-clicking the handle resets to `50%`.

## Prop Scenarios

:::script label="Horizontal before/after with programmatic quick-jump controls" expected="Drag the divider, press Arrow keys, double-click to center, or click any quick-jump preset button"
const daySvg = 'data:image/svg+xml;utf8,' + encodeURIComponent(
   '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360"><defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#e0f2fe"/></linearGradient></defs><rect width="640" height="360" fill="url(#g1)"/><circle cx="510" cy="84" r="38" fill="#fde047"/><path d="M0 280 L180 150 L340 260 L480 160 L640 270 L640 360 L0 360 Z" fill="#0284c7"/><path d="M0 315 L140 230 L290 300 L440 220 L640 310 L640 360 L0 360 Z" fill="#0369a1"/></svg>'
);

const nightSvg = 'data:image/svg+xml;utf8,' + encodeURIComponent(
   '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360"><defs><linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0f172a"/><stop offset="100%" stop-color="#1e293b"/></linearGradient></defs><rect width="640" height="360" fill="url(#g2)"/><circle cx="510" cy="84" r="32" fill="#e2e8f0"/><circle cx="120" cy="60" r="2" fill="#fff"/><circle cx="240" cy="90" r="2" fill="#fff"/><circle cx="360" cy="45" r="2.5" fill="#fff"/><path d="M0 280 L180 150 L340 260 L480 160 L640 270 L640 360 L0 360 Z" fill="#1e1b4b"/><path d="M0 315 L140 230 L290 300 L440 220 L640 310 L640 360 L0 360 Z" fill="#0f172a"/></svg>'
);

const readout = document.createElement('span');
readout.style.cssText = 'font-size:.82rem;font-family:var(--slice-font-mono,monospace);color:var(--font-secondary-color);';
readout.textContent = 'Divider: 50%';

const cmp = await slice.build('ImageCompare', {
   beforeSrc: daySvg,
   afterSrc: nightSvg,
   beforeLabel: 'Daylight',
   afterLabel: 'Nightfall',
   position: 50,
   onPositionChange: (pos) => {
      readout.textContent = `Divider: ${Math.round(pos)}%`;
   },
});

const controls = document.createElement('div');
controls.style.cssText = 'display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:10px;';
for (const pct of [0, 25, 50, 75, 100]) {
   controls.appendChild(await slice.build('Button', {
      value: `${pct}%`,
      size: 'sm',
      variant: pct === 50 ? 'soft' : 'outlined',
      onClick: () => cmp.setPosition(pct),
   }));
}
controls.appendChild(readout);

const wrap = document.createElement('div');
wrap.style.cssText = 'width:100%;max-width:600px;';
wrap.append(cmp, controls);
return wrap;
:::

:::script label="Vertical split — Wireframe vs Production UI" expected="Drag the handle vertically (top to bottom) to compare a low-fidelity wireframe against the styled interface"
const wireframeSvg = 'data:image/svg+xml;utf8,' + encodeURIComponent(
   `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 420">
      <rect width="640" height="420" fill="#f8fafc"/>
      <rect x="28" y="24" width="584" height="52" rx="8" fill="#e2e8f0" stroke="#94a3b8" stroke-dasharray="6 4" stroke-width="2"/>
      <rect x="44" y="40" width="110" height="20" rx="4" fill="#cbd5e1"/>
      <rect x="480" y="38" width="116" height="24" rx="12" fill="#cbd5e1"/>
      <rect x="28" y="96" width="176" height="296" rx="8" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2"/>
      <rect x="44" y="118" width="120" height="14" rx="4" fill="#cbd5e1"/>
      <rect x="44" y="148" width="140" height="14" rx="4" fill="#e2e8f0"/>
      <rect x="44" y="178" width="100" height="14" rx="4" fill="#e2e8f0"/>
      <rect x="224" y="96" width="388" height="136" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-dasharray="6 4" stroke-width="2"/>
      <rect x="244" y="120" width="180" height="22" rx="4" fill="#cbd5e1"/>
      <rect x="244" y="156" width="320" height="14" rx="4" fill="#e2e8f0"/>
      <rect x="244" y="182" width="240" height="14" rx="4" fill="#e2e8f0"/>
      <rect x="224" y="252" width="186" height="140" rx="8" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2"/>
      <rect x="426" y="252" width="186" height="140" rx="8" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2"/>
   </svg>`
);

const polishedSvg = 'data:image/svg+xml;utf8,' + encodeURIComponent(
   `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 420">
      <defs>
         <linearGradient id="hero" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#6366f1"/><stop offset="100%" stop-color="#ec4899"/></linearGradient>
      </defs>
      <rect width="640" height="420" fill="#0b1120"/>
      <rect x="28" y="24" width="584" height="52" rx="12" fill="#162032" stroke="#334155" stroke-width="1.5"/>
      <rect x="44" y="40" width="110" height="20" rx="6" fill="#a78bfa"/>
      <rect x="480" y="36" width="116" height="28" rx="14" fill="#6366f1"/>
      <rect x="28" y="96" width="176" height="296" rx="12" fill="#111827" stroke="#1f2937" stroke-width="1.5"/>
      <rect x="44" y="118" width="120" height="14" rx="4" fill="#38bdf8"/>
      <rect x="44" y="148" width="140" height="14" rx="4" fill="#334155"/>
      <rect x="44" y="178" width="100" height="14" rx="4" fill="#334155"/>
      <rect x="224" y="96" width="388" height="136" rx="14" fill="url(#hero)"/>
      <rect x="244" y="120" width="180" height="22" rx="6" fill="#ffffff"/>
      <rect x="244" y="156" width="320" height="14" rx="4" fill="rgba(255,255,255,0.72)"/>
      <rect x="244" y="182" width="240" height="14" rx="4" fill="rgba(255,255,255,0.52)"/>
      <rect x="224" y="252" width="186" height="140" rx="12" fill="#162032" stroke="#334155" stroke-width="1.5"/>
      <rect x="426" y="252" width="186" height="140" rx="12" fill="#162032" stroke="#334155" stroke-width="1.5"/>
      <circle cx="272" cy="306" r="24" fill="#10b981"/>
      <circle cx="474" cy="306" r="24" fill="#f59e0b"/>
   </svg>`
);

const cmp = await slice.build('ImageCompare', {
   beforeSrc: wireframeSvg,
   afterSrc: polishedSvg,
   beforeLabel: 'Wireframe',
   afterLabel: 'Production UI',
   orientation: 'vertical',
   aspectRatio: '16 / 10',
   position: 45,
});

const wrap = document.createElement('div');
wrap.style.cssText = 'width:100%;max-width:580px;';
wrap.appendChild(cmp);
return wrap;
:::

:::script label="Photo color grading (RAW vs HDR) with 10% keyboard step" expected="Compare flat RAW exposure against color-graded output; focus the handle and press ArrowLeft/ArrowRight to step by 10%"
const rawSvg = 'data:image/svg+xml;utf8,' + encodeURIComponent(
   `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400">
      <defs><linearGradient id="r" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#94a3b8"/><stop offset="100%" stop-color="#cbd5e1"/></linearGradient></defs>
      <rect width="640" height="400" fill="url(#r)"/>
      <circle cx="460" cy="110" r="56" fill="#e2e8f0"/>
      <path d="M0 300 L170 175 L340 285 L500 165 L640 265 L640 400 L0 400 Z" fill="#64748b"/>
      <path d="M0 340 L220 245 L430 335 L640 250 L640 400 L0 400 Z" fill="#475569"/>
   </svg>`
);

const gradedSvg = 'data:image/svg+xml;utf8,' + encodeURIComponent(
   `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400">
      <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#312e81"/><stop offset="52%" stop-color="#db2777"/><stop offset="100%" stop-color="#f97316"/></linearGradient></defs>
      <rect width="640" height="400" fill="url(#g)"/>
      <circle cx="460" cy="110" r="56" fill="#fef08a"/>
      <circle cx="460" cy="110" r="88" fill="#fef08a" opacity="0.22"/>
      <path d="M0 300 L170 175 L340 285 L500 165 L640 265 L640 400 L0 400 Z" fill="#1e1b4b"/>
      <path d="M0 340 L220 245 L430 335 L640 250 L640 400 L0 400 Z" fill="#0f172a"/>
   </svg>`
);

const cmp = await slice.build('ImageCompare', {
   beforeSrc: rawSvg,
   afterSrc: gradedSvg,
   beforeLabel: 'RAW Flat',
   afterLabel: 'Color Graded',
   aspectRatio: '16 / 10',
   position: 35,
   step: 10,
});

const wrap = document.createElement('div');
wrap.style.cssText = 'width:100%;max-width:580px;';
wrap.appendChild(cmp);
return wrap;
:::

:::script label="Design system skin comparison & locked (disabled) state" expected="Compare two token skins side by side (Default vs Sticker Book), and toggle the disabled state to lock the divider"
const cleanSkin = 'data:image/svg+xml;utf8,' + encodeURIComponent(
   `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
      <rect width="640" height="360" fill="#fefbff"/>
      <rect x="64" y="48" width="512" height="264" rx="18" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
      <rect x="96" y="84" width="180" height="24" rx="6" fill="#1a0b2e"/>
      <rect x="96" y="122" width="380" height="14" rx="4" fill="#94a3b8"/>
      <rect x="96" y="150" width="320" height="14" rx="4" fill="#cbd5e1"/>
      <rect x="96" y="218" width="150" height="44" rx="10" fill="#9333ea"/>
      <rect x="262" y="218" width="150" height="44" rx="10" fill="#f3e8ff" stroke="#d8b4fe" stroke-width="1.5"/>
   </svg>`
);

const stickerSkin = 'data:image/svg+xml;utf8,' + encodeURIComponent(
   `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
      <rect width="640" height="360" fill="#fffdf7"/>
      <rect x="70" y="54" width="512" height="264" rx="16" fill="#1e293b"/>
      <rect x="64" y="48" width="512" height="264" rx="16" fill="#ffffff" stroke="#1e293b" stroke-width="3"/>
      <rect x="96" y="84" width="180" height="24" rx="6" fill="#1e293b"/>
      <rect x="96" y="122" width="380" height="14" rx="4" fill="#475569"/>
      <rect x="96" y="150" width="320" height="14" rx="4" fill="#64748b"/>
      <rect x="100" y="222" width="150" height="44" rx="12" fill="#1e293b"/>
      <rect x="96" y="218" width="150" height="44" rx="12" fill="#ff6b4a" stroke="#1e293b" stroke-width="2.5"/>
      <rect x="266" y="222" width="150" height="44" rx="12" fill="#1e293b"/>
      <rect x="262" y="218" width="150" height="44" rx="12" fill="#fde047" stroke="#1e293b" stroke-width="2.5"/>
   </svg>`
);

const cmp = await slice.build('ImageCompare', {
   beforeSrc: cleanSkin,
   afterSrc: stickerSkin,
   beforeLabel: 'Default Theme',
   afterLabel: 'Sticker Book Skin',
   position: 52,
});

const toggle = await slice.build('Switch', {
   label: 'Lock divider (disabled)',
   checked: false,
   onChange: (checked) => {
      cmp.disabled = checked;
      cmp.querySelector('.slice_image_compare')?.classList.toggle('is-disabled', checked);
   },
});

const wrap = document.createElement('div');
wrap.style.cssText = 'display:flex;flex-direction:column;gap:10px;width:100%;max-width:600px;';
wrap.append(cmp, toggle);
return wrap;
:::

## Best Practices

- Use matching dimensions or aspect ratios for `beforeSrc` and `afterSrc` so visual landmarks line up cleanly across the split line.
- Provide descriptive `beforeAlt` and `afterAlt` text for screen readers, and concise `beforeLabel`/`afterLabel` badges when the difference isn't self-evident.
- Use `orientation: 'vertical'` for tall mobile layouts or top-to-bottom architectural/UI reveals.

:::related
- [Image](/docs/display/image) - Responsive `<picture>` image component with presets, placeholders, and Lightbox zoom.
- [ImageCropper](/docs/display/image-cropper) - Studio canvas cropper with corner resize, straighten, flip, and Blob export.
- [Lightbox](/docs/display/lightbox) - Full-screen image gallery viewer with zoom and keyboard navigation.
- [Slider](/docs/input/slider) - Standalone range slider for numeric controls.
:::
