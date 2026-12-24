---
title: ImageCropper
route: /docs/display/image-cropper
navLabel: ImageCropper
section: Display
group: Content
order: 50
description: Studio-grade canvas image cropper with independent movable crop frame, anchored corner and edge handles, pointer-centered zoom, 90-degree rotate, fine straighten, flip H/V, circular masks, drag-and-drop upload, and Blob/File export.
component: ImageCropperDocumentation
generate: true
tags: [visual, image, cropper, canvas, avatar, photo, zoom, rotate, flip, straighten, upload]
---

# ImageCropper

## Overview

`ImageCropper` is an interactive canvas cropper designed for profile avatars, cover banners, and photo uploads. It fits the full image cleanly inside the stage and overlays an independent crop frame you can drag freely across the photo or resize from any corner or edge handle (with the opposite corner anchored 1:1 to your cursor while the image stays steady). Scroll or slide to zoom toward your cursor and pan the magnified image smoothly, straighten horizons from `-45°` to `+45°` without dark corners, rotate in `90°` steps, flip horizontally/vertically, drop local image files directly onto the stage, and export as `dataURL`, `Blob`, or `File`.

```javascript title="Crop a circular avatar and export as WebP File"
const cropper = await slice.build('ImageCropper', {
   src: '/uploads/portrait.jpg',
   shape: 'circle',
   outputWidth: 512,
   outputFormat: 'image/webp',
});

const file = await cropper.cropToFile('avatar.webp');
```

## API

- `cropToDataURL(options?) -> string` — exports the cropped area as a Base64 data URL.
- `cropToBlob(options?) -> Promise<Blob | null>` — exports the cropped area as a `Blob`.
- `cropToFile(filename?, options?) -> Promise<File | null>` — exports the cropped area as a `File`.
- `loadFile(file)` — loads a local `File` or `Blob` directly into the cropper (also triggered by drag-and-drop or the empty-state upload button when `allowUpload` is `true`).
- `rotateBy(degrees)` / `zoomBy(delta)` / `toggleFlipX()` / `toggleFlipY()` / `reset()` — programmatic transform helpers.
- **Keyboard shortcuts** (when the stage is focused): Arrow keys move the frame or pan when zoomed (`Shift` + Arrow for `20px`), `+` / `-` zoom, `R` rotates `90°`, `H` flips horizontally, `0` resets, and double-click re-centers.
- `beforeDestroy()` — cleans up listeners, `ResizeObserver`, and any object URLs synchronously.

## Prop Scenarios

:::script label="Full studio cropper with anchored corner/edge handles, straighten, flip & export" expected="Drag the crop frame across the photo, drag any corner or edge handle to resize without moving the image, zoom with the wheel or slider to pan, straighten or flip, then click Export Crop"
const artwork = 'data:image/svg+xml;utf8,' + encodeURIComponent(
   `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
      <defs>
         <linearGradient id="sky" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#1e1b4b"/>
            <stop offset="48%" stop-color="#6d28d9"/>
            <stop offset="100%" stop-color="#ec4899"/>
         </linearGradient>
         <linearGradient id="lake" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#312e81" stop-opacity="0.88"/>
            <stop offset="100%" stop-color="#0f172a"/>
         </linearGradient>
      </defs>
      <rect width="1200" height="800" fill="url(#sky)"/>
      <circle cx="880" cy="210" r="105" fill="#fde68a" opacity="0.94"/>
      <circle cx="880" cy="210" r="155" fill="#fde68a" opacity="0.18"/>
      <path d="M0 540 L260 320 L510 500 L790 280 L1200 520 L1200 800 L0 800 Z" fill="#1e1b4b" opacity="0.78"/>
      <path d="M0 610 L350 430 L680 590 L980 440 L1200 580 L1200 800 L0 800 Z" fill="url(#lake)"/>
      <rect x="0" y="655" width="1200" height="145" fill="rgba(15,23,42,0.55)"/>
      <line x1="740" y1="685" x2="1020" y2="685" stroke="#fde68a" stroke-width="5" stroke-opacity="0.45" stroke-linecap="round"/>
      <line x1="780" y1="710" x2="980" y2="710" stroke="#fde68a" stroke-width="4" stroke-opacity="0.30" stroke-linecap="round"/>
   </svg>`
);

const wrap = document.createElement('div');
wrap.style.cssText = 'display:flex;flex-direction:column;gap:14px;width:100%;max-width:640px;';

const cropper = await slice.build('ImageCropper', {
   src: artwork,
   aspectRatio: '16:9',
   height: 320,
   outputWidth: 640,
});

const footer = document.createElement('div');
footer.style.cssText = 'display:flex;align-items:center;gap:12px;flex-wrap:wrap;';

const preview = document.createElement('img');
preview.alt = 'Cropped output preview';
preview.style.cssText = 'height:72px;border-radius:var(--slice-radius-md,10px);border:var(--slice-border-width,1px) solid var(--slice-border-color,var(--medium-color));display:none;';

const meta = document.createElement('span');
meta.style.cssText = 'font-size:.8rem;color:var(--font-secondary-color);font-family:var(--slice-font-mono,monospace);';

const exportBtn = await slice.build('Button', {
   value: 'Export Crop',
   onClick: () => {
      const url = cropper.cropToDataURL();
      if (url) {
         preview.src = url;
         preview.style.display = 'block';
         meta.textContent = `Exported (${cropper.outputFormat}, ${Math.round(url.length / 1024)} KB base64)`;
      }
   },
});

const freeBtn = await slice.build('Button', {
   value: 'Free Resize Mode',
   variant: 'outlined',
   size: 'sm',
   onClick: () => {
      cropper.shape = 'rect';
      cropper.aspectRatio = 'free';
   },
});

footer.append(exportBtn, freeBtn, preview, meta);
wrap.append(cropper, footer);
return wrap;
:::

:::script label="Circular avatar editor with live multi-size preview" expected="Move or resize the circular crop, zoom in to pan the face, rotate or flip, and watch all three avatar sizes (88px, 56px, 32px) update live"
const portrait = 'data:image/svg+xml;utf8,' + encodeURIComponent(
   `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
      <defs>
         <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0ea5e9"/>
            <stop offset="100%" stop-color="#6366f1"/>
         </linearGradient>
      </defs>
      <rect width="800" height="800" fill="url(#bg)"/>
      <circle cx="400" cy="310" r="145" fill="#fde68a"/>
      <path d="M160 760 C160 560 640 560 640 760 Z" fill="#1e293b"/>
      <circle cx="352" cy="295" r="14" fill="#0f172a"/>
      <circle cx="448" cy="295" r="14" fill="#0f172a"/>
      <path d="M352 355 Q400 398 448 355" fill="none" stroke="#0f172a" stroke-width="14" stroke-linecap="round"/>
   </svg>`
);

const wrap = document.createElement('div');
wrap.style.cssText = 'display:grid;grid-template-columns:minmax(260px,1fr) minmax(170px,220px);gap:16px;align-items:start;width:100%;max-width:680px;';

let rafId = 0;
const side = document.createElement('div');
side.style.cssText = 'display:flex;flex-direction:column;gap:12px;padding:14px;border-radius:var(--slice-radius-md,12px);border:var(--slice-border-width,1px) solid var(--slice-border-color,var(--medium-color));background:var(--slice-surface-subtle,var(--secondary-background-color));';

const title = document.createElement('strong');
title.style.cssText = 'font-size:.82rem;color:var(--font-primary-color);';
title.textContent = 'Live avatar previews';

const row = document.createElement('div');
row.style.cssText = 'display:flex;align-items:center;gap:12px;flex-wrap:wrap;';
const imgs = [88, 56, 32].map((sz) => {
   const img = document.createElement('img');
   img.alt = `${sz}px avatar preview`;
   img.style.cssText = `width:${sz}px;height:${sz}px;border-radius:9999px;object-fit:cover;border:2px solid var(--primary-color);background:var(--primary-background-color);`;
   row.appendChild(img);
   return img;
});

let cropper;
const syncPreview = () => {
   if (!cropper) return;
   const url = cropper.cropToDataURL({ width: 176 });
   if (!url) return;
   for (const img of imgs) img.src = url;
};

const schedulePreview = () => {
   if (rafId) return;
   rafId = requestAnimationFrame(() => {
      rafId = 0;
      syncPreview();
   });
};

cropper = await slice.build('ImageCropper', {
   src: portrait,
   shape: 'circle',
   height: 270,
   outputWidth: 256,
   outputFormat: 'image/png',
   onChange: schedulePreview,
});

const applyBtn = await slice.build('Button', {
   value: 'Refresh Preview',
   size: 'sm',
   variant: 'outlined',
   onClick: syncPreview,
});

side.append(title, row, applyBtn);
wrap.append(cropper, side);
setTimeout(syncPreview, 150);
return wrap;
:::

:::script label="Empty drop-zone & local file loading" expected="Drop any image file onto the stage, click Choose image, or click Load Sample Photo to test loadFile()"
const sample = 'data:image/svg+xml;utf8,' + encodeURIComponent(
   `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
      <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#10b981"/><stop offset="100%" stop-color="#0284c7"/></linearGradient></defs>
      <rect width="800" height="500" fill="url(#g)"/>
      <text x="50%" y="52%" text-anchor="middle" fill="#fff" font-family="system-ui,sans-serif" font-size="44" font-weight="700">Loaded into Cropper</text>
   </svg>`
);

const wrap = document.createElement('div');
wrap.style.cssText = 'display:flex;flex-direction:column;gap:10px;width:100%;max-width:560px;';

const cropper = await slice.build('ImageCropper', {
   src: '',
   aspectRatio: '4:3',
   height: 240,
   allowUpload: true,
});

const actions = document.createElement('div');
actions.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';
actions.appendChild(await slice.build('Button', {
   value: 'Load Sample Photo',
   size: 'sm',
   variant: 'outlined',
   onClick: () => { cropper.src = sample; },
}));
actions.appendChild(await slice.build('Button', {
   value: 'Clear Stage',
   size: 'sm',
   variant: 'ghost',
   onClick: () => { cropper.src = ''; },
}));

wrap.append(cropper, actions);
return wrap;
:::

## Best Practices

- Set `outputWidth` (for example `512` for avatars or `1200` for cover banners) to cap upload payload sizes regardless of the original camera photo resolution.
- Use `shape: 'circle'` with `outputFormat: 'image/png'` or `'image/webp'` when you want transparent circular avatar exports.
- Keep `showGrid: 'active'` (default) so the rule-of-thirds guides stay subtle at rest and sharpen automatically while the user drags, resizes, zooms, or straightens.

:::related
- [Image](/docs/display/image) - Responsive `<picture>` image component with presets, blur-up placeholders, and Lightbox zoom.
- [FileUpload](/docs/input/file-upload) - File dropzone and upload queue that pairs naturally with `cropToFile()`.
- [ImageCompare](/docs/display/image-compare) - Before/after split comparator for retouched or cropped results.
- [Lightbox](/docs/display/lightbox) - Full-screen modal image viewer with zoom and thumbnails.
:::
