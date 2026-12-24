---
title: Image
route: /docs/display/image
navLabel: Image
section: Display
group: Content
order: 47.5
description: Responsive, performance-optimized image component with layout presets, art-direction sources, CDN srcset loaders, blur-up/skeleton placeholders, fallback recovery, and Lightbox gallery zoom.
component: ImageDocumentation
generate: true
tags: [visual, image, media, responsive, picture, srcset, lazy, lightbox, gallery, preset, blur]
---

# Image

## Overview

`Image` wraps native `<picture>` and `<img>` with the optimizations real apps repeat everywhere: zero-CLS aspect-ratio presets (`card`, `hero`, `banner`, `avatar`, `thumbnail`, `square`, `portrait`), responsive resolution switching via `responsiveSrc`, art-direction `sources`, or a CDN `loader` + `widths` generator, shimmer/blur-up/color placeholders, automatic `fallbackSrc` + retryable error UI, and one-prop `zoomable` + `galleryGroup` integration with Slice's [Lightbox](/docs/display/lightbox).

### When to use it
- **Cards, heroes, banners, product grids and article media** where layout stability (zero CLS), hover polish, captions or badges matter.
- **Responsive or CDN-backed media** using `responsiveSrc`, `<source>` art direction (`sources`), or `loader` + `widths` to generate `srcset` automatically.
- **Click-to-zoom galleries**: set `zoomable: true` and share a `galleryGroup` name across sibling images to open a full-screen `Lightbox` gallery automatically.

### When not to use it
- **User initials or presence rings**: use [Avatar](/docs/display/avatar).
- **Before / after comparison slider**: use [ImageCompare](/docs/display/image-compare).
- **Interactive cropping before upload**: use [ImageCropper](/docs/display/image-cropper).

```javascript title="Responsive hero image with presets, blur-up, and zoom"
const hero = await slice.build('Image', {
   preset: 'hero',
   alt: 'Product dashboard overview',
   responsiveSrc: {
      sm: '/img/hero-640.webp',
      md: '/img/hero-1024.webp',
      lg: '/img/hero-1600.webp',
   },
   placeholder: 'blur',
   placeholderSrc: '/img/hero-tiny.webp',
   fetchPriority: 'high',
   loading: 'eager',
   zoomable: true,
   hoverEffect: 'zoom',
   badge: '4K HDR',
   caption: 'Responsive artwork automatically adapts per viewport.',
});
```

## API

- `retry()` — clears the error state and reloads the primary image source with a cache-busting query parameter.
- `openLightbox()` — opens the current image inside Slice's `Lightbox` (automatically collecting all connected sibling `Image` instances sharing the same `galleryGroup` in DOM order).
- `loader` + `widths` + `quality` — pass a CDN URL builder `({ src, width, quality }) => url` with `widths: [400, 800, 1200]` to auto-generate a responsive `srcset` from a single `src`.
- `getNaturalSize()` — returns `{ width, height }` of the loaded image.
- `status` — current load state (`'idle'`, `'loading'`, `'loaded'`, or `'error'`).
- `currentSrc` — resolved URL currently rendered by the browser's `<picture>` selection.
- `beforeDestroy()` — unregisters from `galleryGroup`, removes listeners, and destroys any lazily created `Lightbox`.

## Prop Scenarios

:::script label="Layout presets & custom aspect ratios" expected="Displays avatar, thumbnail, square, card, portrait, banner, hero, and a custom 4/3 aspectRatio frame without layout shift"
const mkArt = (c1, c2, title, sub, w = 800, h = 500) => 'data:image/svg+xml;utf8,' + encodeURIComponent(
   `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">
      <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs>
      <rect width="${w}" height="${h}" fill="url(#g)"/>
      <circle cx="${Math.round(w * 0.8)}" cy="${Math.round(h * 0.25)}" r="${Math.round(Math.min(w, h) * 0.22)}" fill="rgba(255,255,255,0.16)"/>
      <circle cx="${Math.round(w * 0.2)}" cy="${Math.round(h * 0.82)}" r="${Math.round(Math.min(w, h) * 0.28)}" fill="rgba(255,255,255,0.10)"/>
      <text x="50%" y="48%" text-anchor="middle" fill="#fff" font-family="system-ui,sans-serif" font-size="${Math.round(Math.min(w, h) * 0.11)}" font-weight="700">${title}</text>
      <text x="50%" y="62%" text-anchor="middle" fill="rgba(255,255,255,0.86)" font-family="system-ui,sans-serif" font-size="${Math.round(Math.min(w, h) * 0.06)}">${sub}</text>
   </svg>`
);

const wrap = document.createElement('div');
wrap.style.cssText = 'display:flex;flex-direction:column;gap:16px;width:100%;max-width:780px;';

const compactRow = document.createElement('div');
compactRow.style.cssText = 'display:flex;align-items:flex-end;gap:16px;flex-wrap:wrap;';

const avatar = await slice.build('Image', {
   src: mkArt('#8b5cf6', '#ec4899', 'AV', '1:1', 300, 300),
   alt: 'Avatar preset',
   preset: 'avatar',
   width: '76px',
   caption: 'avatar',
});
const thumb = await slice.build('Image', {
   src: mkArt('#06b6d4', '#3b82f6', 'TH', '1:1', 300, 300),
   alt: 'Thumbnail preset',
   preset: 'thumbnail',
   width: '92px',
   caption: 'thumbnail',
});
const square = await slice.build('Image', {
   src: mkArt('#10b981', '#059669', 'Square', '1:1', 400, 400),
   alt: 'Square preset',
   preset: 'square',
   width: '130px',
   caption: 'square',
});
const portrait = await slice.build('Image', {
   src: mkArt('#f59e0b', '#ef4444', 'Portrait', '3:4', 360, 480),
   alt: 'Portrait preset',
   preset: 'portrait',
   width: '120px',
   caption: 'portrait (3:4)',
});
compactRow.append(avatar, thumb, square, portrait);

const wideGrid = document.createElement('div');
wideGrid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;width:100%;';

const card = await slice.build('Image', {
   src: mkArt('#6366f1', '#8b5cf6', 'Card', '16:10 preset'),
   alt: 'Card preset',
   preset: 'card',
   caption: 'preset: "card" (16:10)',
});
const hero = await slice.build('Image', {
   src: mkArt('#0ea5e9', '#6366f1', 'Hero', '16:9 preset', 960, 540),
   alt: 'Hero preset',
   preset: 'hero',
   caption: 'preset: "hero" (16:9)',
});
const customRatio = await slice.build('Image', {
   src: mkArt('#ec4899', '#f43f5e', 'Custom 4:3', 'aspectRatio prop', 640, 480),
   alt: 'Custom 4:3 ratio',
   aspectRatio: '4 / 3',
   caption: 'aspectRatio: "4 / 3"',
});
wideGrid.append(card, hero, customRatio);

const banner = await slice.build('Image', {
   src: mkArt('#0f172a', '#7c3aed', 'Banner Preset', '21:9 ultrawide framing', 1050, 450),
   alt: 'Banner preset',
   preset: 'banner',
   badge: '21:9',
   caption: 'preset: "banner" (21:9)',
});

wrap.append(compactRow, wideGrid, banner);
return wrap;
:::

:::script label="Hover effects, radii, fit, badges & captions" expected="Hover each card to compare zoom, lift, and dim effects, radius tokens (none/sm/lg/full), object-fit contain vs cover, and overlay vs below captions"
const mkArt = (c1, c2, title, sub, w = 800, h = 500) => 'data:image/svg+xml;utf8,' + encodeURIComponent(
   `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">
      <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs>
      <rect width="${w}" height="${h}" fill="url(#g)"/>
      <rect x="44" y="44" width="${w - 88}" height="${h - 88}" rx="28" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="4"/>
      <text x="50%" y="48%" text-anchor="middle" fill="#fff" font-family="system-ui,sans-serif" font-size="42" font-weight="700">${title}</text>
      <text x="50%" y="62%" text-anchor="middle" fill="rgba(255,255,255,0.88)" font-family="system-ui,sans-serif" font-size="22">${sub}</text>
   </svg>`
);

const grid = document.createElement('div');
grid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:16px;width:100%;max-width:780px;';

const hoverZoom = await slice.build('Image', {
   src: mkArt('#6366f1', '#ec4899', 'Hover Zoom', 'radius: "lg"'),
   alt: 'Hover zoom effect',
   preset: 'card',
   radius: 'lg',
   hoverEffect: 'zoom',
   badge: 'ZOOM',
   caption: 'Caption below frame (default)',
});

const hoverLift = await slice.build('Image', {
   src: mkArt('#0ea5e9', '#10b981', 'Hover Lift', 'captionPosition: "overlay"'),
   alt: 'Hover lift effect',
   preset: 'card',
   radius: 'sm',
   hoverEffect: 'lift',
   badge: 'LIFT',
   caption: 'Overlay caption inside frame',
   captionPosition: 'overlay',
});

const hoverDim = await slice.build('Image', {
   src: mkArt('#f59e0b', '#ef4444', 'Hover Dim', 'radius: "none"'),
   alt: 'Hover dim effect',
   preset: 'card',
   radius: 'none',
   hoverEffect: 'dim',
   badge: 'DIM',
   caption: 'Sharp corners (radius: "none")',
});

const fitContain = await slice.build('Image', {
   src: mkArt('#334155', '#0f172a', 'Contain', 'Letterboxed 1:1 art', 400, 400),
   alt: 'Fit contain showcase',
   preset: 'card',
   fit: 'contain',
   placeholderColor: 'var(--slice-surface-subtle, #e2e8f0)',
   badge: 'CONTAIN',
   caption: 'fit: "contain" preserves full bounds',
});

grid.append(hoverZoom, hoverLift, hoverDim, fitContain);
return grid;
:::

:::script label="Zoomable Lightbox & galleryGroup" expected="Click any image or its zoom button to open a centered full-screen Lightbox; the three grouped images automatically form a navigable gallery with thumbnails"
const mkArt = (c1, c2, title, sub) => 'data:image/svg+xml;utf8,' + encodeURIComponent(
   `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 750">
      <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs>
      <rect width="1200" height="750" fill="url(#g)"/>
      <circle cx="960" cy="180" r="145" fill="rgba(255,255,255,0.16)"/>
      <circle cx="240" cy="580" r="200" fill="rgba(255,255,255,0.10)"/>
      <text x="80" y="370" fill="#fff" font-family="system-ui,sans-serif" font-size="68" font-weight="700">${title}</text>
      <text x="80" y="445" fill="rgba(255,255,255,0.88)" font-family="system-ui,sans-serif" font-size="34">${sub}</text>
   </svg>`
);

const wrap = document.createElement('div');
wrap.style.cssText = 'display:flex;flex-direction:column;gap:14px;width:100%;max-width:780px;';

const grid = document.createElement('div');
grid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;width:100%;';

const shots = [
   { c1: '#6366f1', c2: '#ec4899', title: 'Aurora Studio', sub: '1 / 3 · Gallery group', badge: '1 / 3', caption: 'Shot 1 — click image or zoom icon to browse gallery' },
   { c1: '#0ea5e9', c2: '#10b981', title: 'Ocean Telemetry', sub: '2 / 3 · Gallery group', badge: '2 / 3', caption: 'Shot 2 — use arrow keys or thumbnails in Lightbox' },
   { c1: '#f59e0b', c2: '#dc2626', title: 'Solar Forge', sub: '3 / 3 · Gallery group', badge: '3 / 3', caption: 'Shot 3 — click inside Lightbox to zoom 2.5x' },
];

for (const shot of shots) {
   grid.appendChild(await slice.build('Image', {
      src: mkArt(shot.c1, shot.c2, shot.title, shot.sub),
      alt: shot.title,
      preset: 'card',
      badge: shot.badge,
      hoverEffect: 'zoom',
      zoomable: true,
      galleryGroup: 'image-docs-gallery',
      caption: shot.caption,
   }));
}

const singleRow = document.createElement('div');
singleRow.style.cssText = 'max-width:260px;';
singleRow.appendChild(await slice.build('Image', {
   src: mkArt('#1e293b', '#7c3aed', 'Single Zoom', 'Standalone zoomable image'),
   alt: 'Standalone zoomable image',
   preset: 'card',
   badge: 'SINGLE',
   hoverEffect: 'lift',
   zoomable: true,
   caption: 'Standalone zoomable (no galleryGroup)',
}));

wrap.append(grid, singleRow);
return wrap;
:::

:::script label="Placeholders, fallbackSrc & retryable error state" expected="Shows automatic fallbackSrc recovery, a broken image with a Retry button (plus a repair button), and a blur-up placeholder demo"
const mkArt = (c1, c2, title, sub) => 'data:image/svg+xml;utf8,' + encodeURIComponent(
   `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
      <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs>
      <rect width="800" height="500" fill="url(#g)"/>
      <text x="50%" y="48%" text-anchor="middle" fill="#fff" font-family="system-ui,sans-serif" font-size="40" font-weight="700">${title}</text>
      <text x="50%" y="62%" text-anchor="middle" fill="rgba(255,255,255,0.88)" font-family="system-ui,sans-serif" font-size="22">${sub}</text>
   </svg>`
);

const wrap = document.createElement('div');
wrap.style.cssText = 'display:flex;flex-direction:column;gap:12px;width:100%;max-width:780px;';

const grid = document.createElement('div');
grid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;width:100%;';

const fallbackImg = await slice.build('Image', {
   src: 'https://invalid.slicejs.local/missing-primary.png',
   fallbackSrc: mkArt('#f59e0b', '#ef4444', 'Auto Fallback', 'Recovered from broken URL'),
   alt: 'Fallback recovery showcase',
   preset: 'card',
   badge: 'FALLBACK',
   caption: 'Broken primary URL swaps to fallbackSrc',
});

const brokenImg = await slice.build('Image', {
   src: 'https://invalid.slicejs.local/broken-no-fallback.png',
   alt: 'Retryable broken image',
   preset: 'card',
   retryable: true,
   caption: 'Error state with built-in Retry button',
});

const tinyBlur = mkArt('#312e81', '#0284c7', 'LQIP', 'Blurred preview');
const blurImg = await slice.build('Image', {
   src: mkArt('#4f46e5', '#06b6d4', 'Blur-up Ready', 'placeholder: "blur"'),
   alt: 'Blur-up placeholder example',
   preset: 'card',
   placeholder: 'blur',
   placeholderSrc: tinyBlur,
   badge: 'BLUR-UP',
   caption: 'Crossfades from placeholderSrc on load',
});

grid.append(fallbackImg, brokenImg, blurImg);

const controls = document.createElement('div');
controls.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';
controls.appendChild(await slice.build('Button', {
   value: 'Fix broken image URL',
   size: 'sm',
   variant: 'outlined',
   onClick: () => {
      brokenImg.src = mkArt('#10b981', '#059669', 'Recovered!', 'Loaded after URL fix');
   },
}));
controls.appendChild(await slice.build('Button', {
   value: 'Break it again',
   size: 'sm',
   variant: 'ghost',
   onClick: () => {
      brokenImg.src = 'https://invalid.slicejs.local/broken-' + Date.now() + '.png';
   },
}));

wrap.append(grid, controls);
return wrap;
:::

:::script label="CDN loader + widths auto-srcset & metadata inspector" expected="Uses loader + widths + quality to generate a responsive srcset automatically and reports status, srcset, and natural dimensions"
const mkArt = (w, q) => 'data:image/svg+xml;utf8,' + encodeURIComponent(
   `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${Math.round(w * 0.625)}" viewBox="0 0 800 500">
      <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f172a"/><stop offset="100%" stop-color="#6366f1"/></linearGradient></defs>
      <rect width="800" height="500" fill="url(#g)"/>
      <text x="50%" y="46%" text-anchor="middle" fill="#fff" font-family="system-ui,sans-serif" font-size="42" font-weight="700">CDN Loader</text>
      <text x="50%" y="60%" text-anchor="middle" fill="#cbd5e1" font-family="monospace" font-size="22">width=${w}px · quality=${q}</text>
   </svg>`
);

const wrap = document.createElement('div');
wrap.style.cssText = 'display:grid;grid-template-columns:minmax(220px,300px) minmax(0,1fr);gap:16px;align-items:start;width:100%;max-width:780px;';

const pre = document.createElement('pre');
pre.style.cssText = 'margin:0;padding:12px 14px;border-radius:var(--slice-radius-md,10px);border:var(--slice-border-width,1px) solid var(--slice-border-color,var(--medium-color));background:var(--slice-surface-subtle,var(--secondary-background-color));color:var(--font-primary-color);font-family:var(--slice-font-mono,monospace);font-size:0.78rem;line-height:1.5;overflow:auto;white-space:pre-wrap;word-break:break-word;';
pre.textContent = 'Loading image metadata…';

const cdnImg = await slice.build('Image', {
   src: 'hero-banner.webp',
   alt: 'CDN generated responsive image',
   preset: 'card',
   widths: [400, 800, 1200],
   quality: 85,
   sizes: '(max-width: 640px) 100vw, 400px',
   badge: 'SRCSET',
   loader: ({ src, width, quality }) => `${mkArt(width || 800, quality)}#src=${src}&w=${width || 800}&q=${quality}`,
   onLoad: ({ width, height, image }) => {
      const generatedSrcset = image.querySelector('img')?.getAttribute('srcset') || '';
      const entries = generatedSrcset.split(', ').map((part) => {
         const [url, desc] = part.split(' ');
         const hash = url.includes('#') ? url.slice(url.indexOf('#')) : url;
         return `${hash} ${desc || ''}`.trim();
      });
      pre.textContent = JSON.stringify({
         status: image.status,
         naturalSize: { width, height },
         sizes: image.sizes,
         generatedSrcset: entries,
      }, null, 2);
   },
});

wrap.append(cdnImg, pre);
return wrap;
:::

## Best Practices

- Set `loading: 'eager'` and `fetchPriority: 'high'` for above-the-fold hero images, and keep the default `loading: 'lazy'` for everything below the fold.
- Always pass a `preset` or explicit `aspectRatio` so the frame reserves its exact height before the image decodes, eliminating Cumulative Layout Shift (CLS).
- Group related zoomable cards with `galleryGroup` so users get keyboard navigation, thumbnails, and swipe gestures in `Lightbox` for free.

:::tip
`Lightbox` uses a direct native `<img>` internally to drive 60fps pinch/pan transforms without creating a circular dependency with `Image`, while `Image` lazily builds `Lightbox` on click and `Lightbox.attach(container, { selector: 'slice-image' })` reads `<slice-image>` sources and captions natively.
:::

:::related
- [Lightbox](/docs/display/lightbox) - Full-screen modal image viewer with zoom, pan, keyboard navigation, and thumbnails.
- [ImageCompare](/docs/display/image-compare) - Interactive before/after comparison slider for two images.
- [ImageCropper](/docs/display/image-cropper) - Client-side canvas cropper with zoom, rotation, aspect presets, and Blob export.
- [Avatar](/docs/display/avatar) - User identity image with initials fallback and presence badge.
:::
