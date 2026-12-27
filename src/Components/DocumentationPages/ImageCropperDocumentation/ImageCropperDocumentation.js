export default class ImageCropperDocumentation extends HTMLElement {
  constructor(props) {
    super();
    slice.attachTemplate(this);
    slice.controller.setComponentProps(this, props);
     this.debuggerProps = [];
     this._inlineLinks = [];
     this.scriptScenarios = [
    {
      label: "Full studio cropper with anchored corner/edge handles, straighten, flip & export",
      expected: "Drag the crop frame across the photo, drag any corner or edge handle to resize without moving the image, zoom with the wheel or slider to pan, straighten or flip, then click Export Crop",
      kind: "script",
      content: "const artwork = 'data:image/svg+xml;utf8,' + encodeURIComponent(\n   `<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1200\" height=\"800\" viewBox=\"0 0 1200 800\">\n      <defs>\n         <linearGradient id=\"sky\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\n            <stop offset=\"0%\" stop-color=\"#1e1b4b\"/>\n            <stop offset=\"48%\" stop-color=\"#6d28d9\"/>\n            <stop offset=\"100%\" stop-color=\"#ec4899\"/>\n         </linearGradient>\n         <linearGradient id=\"lake\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n            <stop offset=\"0%\" stop-color=\"#312e81\" stop-opacity=\"0.88\"/>\n            <stop offset=\"100%\" stop-color=\"#0f172a\"/>\n         </linearGradient>\n      </defs>\n      <rect width=\"1200\" height=\"800\" fill=\"url(#sky)\"/>\n      <circle cx=\"880\" cy=\"210\" r=\"105\" fill=\"#fde68a\" opacity=\"0.94\"/>\n      <circle cx=\"880\" cy=\"210\" r=\"155\" fill=\"#fde68a\" opacity=\"0.18\"/>\n      <path d=\"M0 540 L260 320 L510 500 L790 280 L1200 520 L1200 800 L0 800 Z\" fill=\"#1e1b4b\" opacity=\"0.78\"/>\n      <path d=\"M0 610 L350 430 L680 590 L980 440 L1200 580 L1200 800 L0 800 Z\" fill=\"url(#lake)\"/>\n      <rect x=\"0\" y=\"655\" width=\"1200\" height=\"145\" fill=\"rgba(15,23,42,0.55)\"/>\n      <line x1=\"740\" y1=\"685\" x2=\"1020\" y2=\"685\" stroke=\"#fde68a\" stroke-width=\"5\" stroke-opacity=\"0.45\" stroke-linecap=\"round\"/>\n      <line x1=\"780\" y1=\"710\" x2=\"980\" y2=\"710\" stroke=\"#fde68a\" stroke-width=\"4\" stroke-opacity=\"0.30\" stroke-linecap=\"round\"/>\n   </svg>`\n);\n\nconst wrap = document.createElement('div');\nwrap.style.cssText = 'display:flex;flex-direction:column;gap:14px;width:100%;max-width:640px;';\n\nconst cropper = await slice.build('ImageCropper', {\n   src: artwork,\n   aspectRatio: '16:9',\n   height: 320,\n   outputWidth: 640,\n});\n\nconst footer = document.createElement('div');\nfooter.style.cssText = 'display:flex;align-items:center;gap:12px;flex-wrap:wrap;';\n\nconst preview = document.createElement('img');\npreview.alt = 'Cropped output preview';\npreview.style.cssText = 'height:72px;border-radius:var(--slice-radius-md,10px);border:var(--slice-border-width,1px) solid var(--slice-border-color,var(--medium-color));display:none;';\n\nconst meta = document.createElement('span');\nmeta.style.cssText = 'font-size:.8rem;color:var(--font-secondary-color);font-family:var(--slice-font-mono,monospace);';\n\nconst exportBtn = await slice.build('Button', {\n   value: 'Export Crop',\n   onClick: () => {\n      const url = cropper.cropToDataURL();\n      if (url) {\n         preview.src = url;\n         preview.style.display = 'block';\n         meta.textContent = `Exported (${cropper.outputFormat}, ${Math.round(url.length / 1024)} KB base64)`;\n      }\n   },\n});\n\nconst freeBtn = await slice.build('Button', {\n   value: 'Free Resize Mode',\n   variant: 'outlined',\n   size: 'sm',\n   onClick: () => {\n      cropper.shape = 'rect';\n      cropper.aspectRatio = 'free';\n   },\n});\n\nfooter.append(exportBtn, freeBtn, preview, meta);\nwrap.append(cropper, footer);\nreturn wrap;",
      run: async function (component, slice, document, mount) {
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
}
    },
    {
      label: "Circular avatar editor with live multi-size preview",
      expected: "Move or resize the circular crop, zoom in to pan the face, rotate or flip, and watch all three avatar sizes (88px, 56px, 32px) update live",
      kind: "script",
      content: "const portrait = 'data:image/svg+xml;utf8,' + encodeURIComponent(\n   `<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"800\" height=\"800\" viewBox=\"0 0 800 800\">\n      <defs>\n         <linearGradient id=\"bg\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\n            <stop offset=\"0%\" stop-color=\"#0ea5e9\"/>\n            <stop offset=\"100%\" stop-color=\"#6366f1\"/>\n         </linearGradient>\n      </defs>\n      <rect width=\"800\" height=\"800\" fill=\"url(#bg)\"/>\n      <circle cx=\"400\" cy=\"310\" r=\"145\" fill=\"#fde68a\"/>\n      <path d=\"M160 760 C160 560 640 560 640 760 Z\" fill=\"#1e293b\"/>\n      <circle cx=\"352\" cy=\"295\" r=\"14\" fill=\"#0f172a\"/>\n      <circle cx=\"448\" cy=\"295\" r=\"14\" fill=\"#0f172a\"/>\n      <path d=\"M352 355 Q400 398 448 355\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"14\" stroke-linecap=\"round\"/>\n   </svg>`\n);\n\nconst wrap = document.createElement('div');\nwrap.style.cssText = 'display:grid;grid-template-columns:minmax(260px,1fr) minmax(170px,220px);gap:16px;align-items:start;width:100%;max-width:680px;';\n\nlet rafId = 0;\nconst side = document.createElement('div');\nside.style.cssText = 'display:flex;flex-direction:column;gap:12px;padding:14px;border-radius:var(--slice-radius-md,12px);border:var(--slice-border-width,1px) solid var(--slice-border-color,var(--medium-color));background:var(--slice-surface-subtle,var(--secondary-background-color));';\n\nconst title = document.createElement('strong');\ntitle.style.cssText = 'font-size:.82rem;color:var(--font-primary-color);';\ntitle.textContent = 'Live avatar previews';\n\nconst row = document.createElement('div');\nrow.style.cssText = 'display:flex;align-items:center;gap:12px;flex-wrap:wrap;';\nconst imgs = [88, 56, 32].map((sz) => {\n   const img = document.createElement('img');\n   img.alt = `${sz}px avatar preview`;\n   img.style.cssText = `width:${sz}px;height:${sz}px;border-radius:9999px;object-fit:cover;border:2px solid var(--primary-color);background:var(--primary-background-color);`;\n   row.appendChild(img);\n   return img;\n});\n\nlet cropper;\nconst syncPreview = () => {\n   if (!cropper) return;\n   const url = cropper.cropToDataURL({ width: 176 });\n   if (!url) return;\n   for (const img of imgs) img.src = url;\n};\n\nconst schedulePreview = () => {\n   if (rafId) return;\n   rafId = requestAnimationFrame(() => {\n      rafId = 0;\n      syncPreview();\n   });\n};\n\ncropper = await slice.build('ImageCropper', {\n   src: portrait,\n   shape: 'circle',\n   height: 270,\n   outputWidth: 256,\n   outputFormat: 'image/png',\n   onChange: schedulePreview,\n});\n\nconst applyBtn = await slice.build('Button', {\n   value: 'Refresh Preview',\n   size: 'sm',\n   variant: 'outlined',\n   onClick: syncPreview,\n});\n\nside.append(title, row, applyBtn);\nwrap.append(cropper, side);\nsetTimeout(syncPreview, 150);\nreturn wrap;",
      run: async function (component, slice, document, mount) {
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
}
    },
    {
      label: "Empty drop-zone & local file loading",
      expected: "Drop any image file onto the stage, click Choose image, or click Load Sample Photo to test loadFile()",
      kind: "script",
      content: "const sample = 'data:image/svg+xml;utf8,' + encodeURIComponent(\n   `<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"800\" height=\"500\" viewBox=\"0 0 800 500\">\n      <defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#10b981\"/><stop offset=\"100%\" stop-color=\"#0284c7\"/></linearGradient></defs>\n      <rect width=\"800\" height=\"500\" fill=\"url(#g)\"/>\n      <text x=\"50%\" y=\"52%\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"system-ui,sans-serif\" font-size=\"44\" font-weight=\"700\">Loaded into Cropper</text>\n   </svg>`\n);\n\nconst wrap = document.createElement('div');\nwrap.style.cssText = 'display:flex;flex-direction:column;gap:10px;width:100%;max-width:560px;';\n\nconst cropper = await slice.build('ImageCropper', {\n   src: '',\n   aspectRatio: '4:3',\n   height: 240,\n   allowUpload: true,\n});\n\nconst actions = document.createElement('div');\nactions.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';\nactions.appendChild(await slice.build('Button', {\n   value: 'Load Sample Photo',\n   size: 'sm',\n   variant: 'outlined',\n   onClick: () => { cropper.src = sample; },\n}));\nactions.appendChild(await slice.build('Button', {\n   value: 'Clear Stage',\n   size: 'sm',\n   variant: 'ghost',\n   onClick: () => { cropper.src = ''; },\n}));\n\nwrap.append(cropper, actions);\nreturn wrap;",
      run: async function (component, slice, document, mount) {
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
}
    }
  ];
  }

  async init() {
    this.markdownPath = "image-cropper.md";
    this.markdownContent = "---\ntitle: ImageCropper\nroute: /docs/display/image-cropper\nnavLabel: ImageCropper\nsection: Display\ngroup: Content\norder: 50\ndescription: Studio-grade canvas image cropper with independent movable crop frame, anchored corner and edge handles, pointer-centered zoom, 90-degree rotate, fine straighten, flip H/V, circular masks, drag-and-drop upload, and Blob/File export.\ncomponent: ImageCropperDocumentation\ngenerate: true\ntags: [visual, image, cropper, canvas, avatar, photo, zoom, rotate, flip, straighten, upload]\n---\n\n# ImageCropper\n\n## Overview\n\n`ImageCropper` is an interactive canvas cropper designed for profile avatars, cover banners, and photo uploads. It fits the full image cleanly inside the stage and overlays an independent crop frame you can drag freely across the photo or resize from any corner or edge handle (with the opposite corner anchored 1:1 to your cursor while the image stays steady). Scroll or slide to zoom toward your cursor and pan the magnified image smoothly, straighten horizons from `-45°` to `+45°` without dark corners, rotate in `90°` steps, flip horizontally/vertically, drop local image files directly onto the stage, and export as `dataURL`, `Blob`, or `File`.\n\n```javascript title=\"Crop a circular avatar and export as WebP File\"\nconst cropper = await slice.build('ImageCropper', {\n   src: '/uploads/portrait.jpg',\n   shape: 'circle',\n   outputWidth: 512,\n   outputFormat: 'image/webp',\n});\n\nconst file = await cropper.cropToFile('avatar.webp');\n```\n\n## API\n\n- `cropToDataURL(options?) -> string` — exports the cropped area as a Base64 data URL.\n- `cropToBlob(options?) -> Promise<Blob | null>` — exports the cropped area as a `Blob`.\n- `cropToFile(filename?, options?) -> Promise<File | null>` — exports the cropped area as a `File`.\n- `loadFile(file)` — loads a local `File` or `Blob` directly into the cropper (also triggered by drag-and-drop or the empty-state upload button when `allowUpload` is `true`).\n- `rotateBy(degrees)` / `zoomBy(delta)` / `toggleFlipX()` / `toggleFlipY()` / `reset()` — programmatic transform helpers.\n- **Keyboard shortcuts** (when the stage is focused): Arrow keys move the frame or pan when zoomed (`Shift` + Arrow for `20px`), `+` / `-` zoom, `R` rotates `90°`, `H` flips horizontally, `0` resets, and double-click re-centers.\n- `beforeDestroy()` — cleans up listeners, `ResizeObserver`, and any object URLs synchronously.\n\n## Prop Scenarios\n\n:::script label=\"Full studio cropper with anchored corner/edge handles, straighten, flip & export\" expected=\"Drag the crop frame across the photo, drag any corner or edge handle to resize without moving the image, zoom with the wheel or slider to pan, straighten or flip, then click Export Crop\"\nconst artwork = 'data:image/svg+xml;utf8,' + encodeURIComponent(\n   `<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1200\" height=\"800\" viewBox=\"0 0 1200 800\">\n      <defs>\n         <linearGradient id=\"sky\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\n            <stop offset=\"0%\" stop-color=\"#1e1b4b\"/>\n            <stop offset=\"48%\" stop-color=\"#6d28d9\"/>\n            <stop offset=\"100%\" stop-color=\"#ec4899\"/>\n         </linearGradient>\n         <linearGradient id=\"lake\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n            <stop offset=\"0%\" stop-color=\"#312e81\" stop-opacity=\"0.88\"/>\n            <stop offset=\"100%\" stop-color=\"#0f172a\"/>\n         </linearGradient>\n      </defs>\n      <rect width=\"1200\" height=\"800\" fill=\"url(#sky)\"/>\n      <circle cx=\"880\" cy=\"210\" r=\"105\" fill=\"#fde68a\" opacity=\"0.94\"/>\n      <circle cx=\"880\" cy=\"210\" r=\"155\" fill=\"#fde68a\" opacity=\"0.18\"/>\n      <path d=\"M0 540 L260 320 L510 500 L790 280 L1200 520 L1200 800 L0 800 Z\" fill=\"#1e1b4b\" opacity=\"0.78\"/>\n      <path d=\"M0 610 L350 430 L680 590 L980 440 L1200 580 L1200 800 L0 800 Z\" fill=\"url(#lake)\"/>\n      <rect x=\"0\" y=\"655\" width=\"1200\" height=\"145\" fill=\"rgba(15,23,42,0.55)\"/>\n      <line x1=\"740\" y1=\"685\" x2=\"1020\" y2=\"685\" stroke=\"#fde68a\" stroke-width=\"5\" stroke-opacity=\"0.45\" stroke-linecap=\"round\"/>\n      <line x1=\"780\" y1=\"710\" x2=\"980\" y2=\"710\" stroke=\"#fde68a\" stroke-width=\"4\" stroke-opacity=\"0.30\" stroke-linecap=\"round\"/>\n   </svg>`\n);\n\nconst wrap = document.createElement('div');\nwrap.style.cssText = 'display:flex;flex-direction:column;gap:14px;width:100%;max-width:640px;';\n\nconst cropper = await slice.build('ImageCropper', {\n   src: artwork,\n   aspectRatio: '16:9',\n   height: 320,\n   outputWidth: 640,\n});\n\nconst footer = document.createElement('div');\nfooter.style.cssText = 'display:flex;align-items:center;gap:12px;flex-wrap:wrap;';\n\nconst preview = document.createElement('img');\npreview.alt = 'Cropped output preview';\npreview.style.cssText = 'height:72px;border-radius:var(--slice-radius-md,10px);border:var(--slice-border-width,1px) solid var(--slice-border-color,var(--medium-color));display:none;';\n\nconst meta = document.createElement('span');\nmeta.style.cssText = 'font-size:.8rem;color:var(--font-secondary-color);font-family:var(--slice-font-mono,monospace);';\n\nconst exportBtn = await slice.build('Button', {\n   value: 'Export Crop',\n   onClick: () => {\n      const url = cropper.cropToDataURL();\n      if (url) {\n         preview.src = url;\n         preview.style.display = 'block';\n         meta.textContent = `Exported (${cropper.outputFormat}, ${Math.round(url.length / 1024)} KB base64)`;\n      }\n   },\n});\n\nconst freeBtn = await slice.build('Button', {\n   value: 'Free Resize Mode',\n   variant: 'outlined',\n   size: 'sm',\n   onClick: () => {\n      cropper.shape = 'rect';\n      cropper.aspectRatio = 'free';\n   },\n});\n\nfooter.append(exportBtn, freeBtn, preview, meta);\nwrap.append(cropper, footer);\nreturn wrap;\n:::\n\n:::script label=\"Circular avatar editor with live multi-size preview\" expected=\"Move or resize the circular crop, zoom in to pan the face, rotate or flip, and watch all three avatar sizes (88px, 56px, 32px) update live\"\nconst portrait = 'data:image/svg+xml;utf8,' + encodeURIComponent(\n   `<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"800\" height=\"800\" viewBox=\"0 0 800 800\">\n      <defs>\n         <linearGradient id=\"bg\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\n            <stop offset=\"0%\" stop-color=\"#0ea5e9\"/>\n            <stop offset=\"100%\" stop-color=\"#6366f1\"/>\n         </linearGradient>\n      </defs>\n      <rect width=\"800\" height=\"800\" fill=\"url(#bg)\"/>\n      <circle cx=\"400\" cy=\"310\" r=\"145\" fill=\"#fde68a\"/>\n      <path d=\"M160 760 C160 560 640 560 640 760 Z\" fill=\"#1e293b\"/>\n      <circle cx=\"352\" cy=\"295\" r=\"14\" fill=\"#0f172a\"/>\n      <circle cx=\"448\" cy=\"295\" r=\"14\" fill=\"#0f172a\"/>\n      <path d=\"M352 355 Q400 398 448 355\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"14\" stroke-linecap=\"round\"/>\n   </svg>`\n);\n\nconst wrap = document.createElement('div');\nwrap.style.cssText = 'display:grid;grid-template-columns:minmax(260px,1fr) minmax(170px,220px);gap:16px;align-items:start;width:100%;max-width:680px;';\n\nlet rafId = 0;\nconst side = document.createElement('div');\nside.style.cssText = 'display:flex;flex-direction:column;gap:12px;padding:14px;border-radius:var(--slice-radius-md,12px);border:var(--slice-border-width,1px) solid var(--slice-border-color,var(--medium-color));background:var(--slice-surface-subtle,var(--secondary-background-color));';\n\nconst title = document.createElement('strong');\ntitle.style.cssText = 'font-size:.82rem;color:var(--font-primary-color);';\ntitle.textContent = 'Live avatar previews';\n\nconst row = document.createElement('div');\nrow.style.cssText = 'display:flex;align-items:center;gap:12px;flex-wrap:wrap;';\nconst imgs = [88, 56, 32].map((sz) => {\n   const img = document.createElement('img');\n   img.alt = `${sz}px avatar preview`;\n   img.style.cssText = `width:${sz}px;height:${sz}px;border-radius:9999px;object-fit:cover;border:2px solid var(--primary-color);background:var(--primary-background-color);`;\n   row.appendChild(img);\n   return img;\n});\n\nlet cropper;\nconst syncPreview = () => {\n   if (!cropper) return;\n   const url = cropper.cropToDataURL({ width: 176 });\n   if (!url) return;\n   for (const img of imgs) img.src = url;\n};\n\nconst schedulePreview = () => {\n   if (rafId) return;\n   rafId = requestAnimationFrame(() => {\n      rafId = 0;\n      syncPreview();\n   });\n};\n\ncropper = await slice.build('ImageCropper', {\n   src: portrait,\n   shape: 'circle',\n   height: 270,\n   outputWidth: 256,\n   outputFormat: 'image/png',\n   onChange: schedulePreview,\n});\n\nconst applyBtn = await slice.build('Button', {\n   value: 'Refresh Preview',\n   size: 'sm',\n   variant: 'outlined',\n   onClick: syncPreview,\n});\n\nside.append(title, row, applyBtn);\nwrap.append(cropper, side);\nsetTimeout(syncPreview, 150);\nreturn wrap;\n:::\n\n:::script label=\"Empty drop-zone & local file loading\" expected=\"Drop any image file onto the stage, click Choose image, or click Load Sample Photo to test loadFile()\"\nconst sample = 'data:image/svg+xml;utf8,' + encodeURIComponent(\n   `<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"800\" height=\"500\" viewBox=\"0 0 800 500\">\n      <defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#10b981\"/><stop offset=\"100%\" stop-color=\"#0284c7\"/></linearGradient></defs>\n      <rect width=\"800\" height=\"500\" fill=\"url(#g)\"/>\n      <text x=\"50%\" y=\"52%\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"system-ui,sans-serif\" font-size=\"44\" font-weight=\"700\">Loaded into Cropper</text>\n   </svg>`\n);\n\nconst wrap = document.createElement('div');\nwrap.style.cssText = 'display:flex;flex-direction:column;gap:10px;width:100%;max-width:560px;';\n\nconst cropper = await slice.build('ImageCropper', {\n   src: '',\n   aspectRatio: '4:3',\n   height: 240,\n   allowUpload: true,\n});\n\nconst actions = document.createElement('div');\nactions.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';\nactions.appendChild(await slice.build('Button', {\n   value: 'Load Sample Photo',\n   size: 'sm',\n   variant: 'outlined',\n   onClick: () => { cropper.src = sample; },\n}));\nactions.appendChild(await slice.build('Button', {\n   value: 'Clear Stage',\n   size: 'sm',\n   variant: 'ghost',\n   onClick: () => { cropper.src = ''; },\n}));\n\nwrap.append(cropper, actions);\nreturn wrap;\n:::\n\n## Best Practices\n\n- Set `outputWidth` (for example `512` for avatars or `1200` for cover banners) to cap upload payload sizes regardless of the original camera photo resolution.\n- Use `shape: 'circle'` with `outputFormat: 'image/png'` or `'image/webp'` when you want transparent circular avatar exports.\n- Keep `showGrid: 'active'` (default) so the rule-of-thirds guides stay subtle at rest and sharpen automatically while the user drags, resizes, zooms, or straightens.\n\n:::related\n- [Image](/docs/display/image) - Responsive `<picture>` image component with presets, blur-up placeholders, and Lightbox zoom.\n- [FileUpload](/docs/input/file-upload) - File dropzone and upload queue that pairs naturally with `cropToFile()`.\n- [ImageCompare](/docs/display/image-compare) - Before/after split comparator for retouched or cropped results.\n- [Lightbox](/docs/display/lightbox) - Full-screen modal image viewer with zoom and thumbnails.\n:::\n";
    if (true) {
      await this.setupCopyButton();
    }
      {
         const container = this.querySelector('[data-block-id="doc-block-1"]');
         if (container) {
            const code = await slice.build('CodeVisualizer', {
               value: "const cropper = await slice.build('ImageCropper', {\n   src: '/uploads/portrait.jpg',\n   shape: 'circle',\n   outputWidth: 512,\n   outputFormat: 'image/webp',\n});\n\nconst file = await cropper.cropToFile('avatar.webp');",
               language: "javascript"
            });
            if ("Crop a circular avatar and export as WebP File") {
               const label = document.createElement('div');
               label.classList.add('code-block-title');
               label.textContent = "Crop a circular avatar and export as WebP File";
               container.appendChild(label);
            }
            container.appendChild(code);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-5"]');
         if (container) {
            const items = [{"title":"Image","path":"/docs/display/image","text":"Responsive <picture> image component with presets, blur-up placeholders, and Lightbox zoom."},{"title":"FileUpload","path":"/docs/input/file-upload","text":"File dropzone and upload queue that pairs naturally with cropToFile()."},{"title":"ImageCompare","path":"/docs/display/image-compare","text":"Before/after split comparator for retouched or cropped results."},{"title":"Lightbox","path":"/docs/display/lightbox","text":"Full-screen modal image viewer with zoom and thumbnails."}];
            const cards = [];
            for (const item of items) {
               const card = await slice.build('Card', {
                  title: item.title,
                  text: item.text || '',
                  // The small mark beside the title, not the banner: a page
                  // of four related links should not be four big arrows.
                  headerIcon: 'arrow-right',
                  interactive: true,
                  onClick: () => {
                     if (/^https?:/i.test(item.path)) {
                        window.open(item.path, '_blank', 'noopener,noreferrer');
                     } else {
                        slice.router.navigate(item.path);
                     }
                  }
               });
               if (card) cards.push(card);
            }
            const grid = await slice.build('Grid', {
               columns: items.length === 4 ? 2 : Math.min(3, Math.max(1, cards.length)),
               gap: '14px',
               items: cards
            });
            if (grid) container.appendChild(grid);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-6"]');
         if (container) {
            let props = {};
            if ("{\"props\":[{\"path\":\"src\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"aspectRatio\",\"type\":\"string\",\"required\":false,\"default\":\"1:1\",\"allowedValues\":[]},{\"path\":\"shape\",\"type\":\"string\",\"required\":false,\"default\":\"rect\",\"allowedValues\":[\"rect\",\"circle\"]},{\"path\":\"zoom\",\"type\":\"number\",\"required\":false,\"default\":\"1\",\"allowedValues\":[]},{\"path\":\"minZoom\",\"type\":\"number\",\"required\":false,\"default\":\"1\",\"allowedValues\":[]},{\"path\":\"maxZoom\",\"type\":\"number\",\"required\":false,\"default\":\"4\",\"allowedValues\":[]},{\"path\":\"rotation\",\"type\":\"number\",\"required\":false,\"default\":\"0\",\"allowedValues\":[]},{\"path\":\"flipX\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"flipY\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"height\",\"type\":\"number\",\"required\":false,\"default\":\"320\",\"allowedValues\":[]},{\"path\":\"showControls\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"allowUpload\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"showGrid\",\"type\":\"string\",\"required\":false,\"default\":\"active\",\"allowedValues\":[\"active\",\"always\",\"never\"]},{\"path\":\"outputFormat\",\"type\":\"string\",\"required\":false,\"default\":\"image/png\",\"allowedValues\":[\"image/png\",\"image/jpeg\",\"image/webp\"]},{\"path\":\"outputQuality\",\"type\":\"number\",\"required\":false,\"default\":\"0.92\",\"allowedValues\":[]},{\"path\":\"outputWidth\",\"type\":\"number\",\"required\":false,\"default\":\"0\",\"allowedValues\":[]},{\"path\":\"onChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onCrop\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}") {
               try {
                  props = JSON.parse("{\"props\":[{\"path\":\"src\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"aspectRatio\",\"type\":\"string\",\"required\":false,\"default\":\"1:1\",\"allowedValues\":[]},{\"path\":\"shape\",\"type\":\"string\",\"required\":false,\"default\":\"rect\",\"allowedValues\":[\"rect\",\"circle\"]},{\"path\":\"zoom\",\"type\":\"number\",\"required\":false,\"default\":\"1\",\"allowedValues\":[]},{\"path\":\"minZoom\",\"type\":\"number\",\"required\":false,\"default\":\"1\",\"allowedValues\":[]},{\"path\":\"maxZoom\",\"type\":\"number\",\"required\":false,\"default\":\"4\",\"allowedValues\":[]},{\"path\":\"rotation\",\"type\":\"number\",\"required\":false,\"default\":\"0\",\"allowedValues\":[]},{\"path\":\"flipX\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"flipY\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"height\",\"type\":\"number\",\"required\":false,\"default\":\"320\",\"allowedValues\":[]},{\"path\":\"showControls\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"allowUpload\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"showGrid\",\"type\":\"string\",\"required\":false,\"default\":\"active\",\"allowedValues\":[\"active\",\"always\",\"never\"]},{\"path\":\"outputFormat\",\"type\":\"string\",\"required\":false,\"default\":\"image/png\",\"allowedValues\":[\"image/png\",\"image/jpeg\",\"image/webp\"]},{\"path\":\"outputQuality\",\"type\":\"number\",\"required\":false,\"default\":\"0.92\",\"allowedValues\":[]},{\"path\":\"outputWidth\",\"type\":\"number\",\"required\":false,\"default\":\"0\",\"allowedValues\":[]},{\"path\":\"onChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onCrop\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}");
               } catch (error) {
                  console.warn('Invalid component props JSON:', error);
               }
            }
            const component = await slice.build('PropsTable', props);
            container.appendChild(component);
         }
       }
    await this.renderScriptScenarios();
  }

  async update() {
    // Refresh dynamic content here if needed
  }

   beforeDestroy() {
     for (const link of this._inlineLinks) {
       if (typeof slice.isComponentAlive !== 'function' || slice.isComponentAlive(link)) {
         slice.controller.destroyComponent(link);
       }
     }
     this._inlineLinks = [];
   }

  async setupCopyButton() {
    const container = this.querySelector('[data-copy-md]');
    if (!container) return;

    const copyMenu = await slice.build('CopyMarkdownMenu', {
      markdownPath: this.markdownPath,
      markdownContent: this.markdownContent,
      label: 'Copy as markdown'
    });

    container.appendChild(copyMenu);
  }

  async renderScriptScenarios() {
    if (!Array.isArray(this.scriptScenarios) || this.scriptScenarios.length === 0) return;
    const host = this.querySelector('.documentation-content');
    if (!host) return;

      // Render where the author put the :::script blocks.
      //
      // The markdown parser already emits one <div class="script-block"> at the
      // position of each block, in document order, and those divs come from the same
      // parse as this.scriptScenarios â€” so the counts always line up. They used to be
      // ignored: every scenario was appended in one lump to the end of
      // .documentation-content under a second, generated <h2>Prop Scenarios</h2>. The
      // result was that the heading an author wrote sat over nothing at all â€” the divs
      // were never filled, nothing in the repo reads .script-block â€” the real demos were
      // exiled below the props table, and 38 of 53 pages showed the heading twice.
      const blocks = [...this.querySelectorAll('.script-block')];
      const inPlace = blocks.length === this.scriptScenarios.length;

      const section = document.createElement('section');
      if (!inPlace) {
         // Fallback, kept so a future parser change that desyncs the two cannot
         // silently drop every demo. An author-placed heading already exists in the
         // in-place case, so only invent one when we are building the section.
         section.classList.add('doc-script-scenarios');

         const title = document.createElement('h2');
         title.textContent = 'Prop Scenarios';
         section.appendChild(title);

         const subtitle = document.createElement('p');
         subtitle.classList.add('doc-script-subtitle');
         subtitle.textContent = 'Interactive demos validating component behavior.';
         section.appendChild(subtitle);
      }
      for (const [index, scenario] of this.scriptScenarios.entries()) {
      const demobox = await slice.build('DemoBox', {
        label: scenario.label,
        expected: scenario.expected || ''
      });

      const code = await slice.build('CodeVisualizer', {
        value: scenario.content,
        language: 'javascript'
      });

      const errorMessage = document.createElement('p');
      errorMessage.classList.add('doc-script-error');
      errorMessage.hidden = true;

      const executeScenario = async () => {
        demobox.clear();
        errorMessage.hidden = true;
        errorMessage.textContent = '';

        const createBuildFallbackNode = (name) => {
          const fallback = document.createElement('div');
          fallback.style.padding = '10px';
          fallback.style.border = '1px dashed var(--warning-color)';
          fallback.style.borderRadius = '8px';
          fallback.style.background = 'color-mix(in srgb, var(--primary-background-color) 85%, var(--warning-color))';
          fallback.style.color = 'var(--font-primary-color)';
          fallback.textContent = String(name || '')
            ? 'Component "' + String(name) + '" is not registered in this build yet.'
            : 'Requested component is not registered in this build yet.';
          return fallback;
        };

        const safeSlice = Object.create(slice);
        safeSlice.build = async (name, props) => {
          const built = await slice.build(name, props);
          if (built instanceof Node) {
            return built;
          }
          if (Array.isArray(built)) {
            const fragment = document.createDocumentFragment();
            let hasNode = false;
            built.forEach((item) => {
              if (item instanceof Node) {
                fragment.appendChild(item);
                hasNode = true;
              }
            });
            if (hasNode) {
              return fragment;
            }
          }
          return built ?? createBuildFallbackNode(name);
        };

        const mount = (node) => {
          if (node instanceof Node) {
            demobox.appendDemo(node);
          }
        };

        try {
          const fn = scenario.run;
          if (typeof fn !== 'function') {
            throw new TypeError('Precompiled scenario runner is missing.');
          }
          const result = await fn(this, safeSlice, document, mount);

          if (result instanceof Node) {
            demobox.appendDemo(result);
          } else if (Array.isArray(result)) {
            result.forEach((item) => {
              if (item instanceof Node) {
                demobox.appendDemo(item);
              }
            });
          }
        } catch (error) {
          errorMessage.textContent = 'Live preview error: ' + error.message;
          errorMessage.hidden = false;
        }
      };
      (inPlace ? blocks[index] : section).appendChild(demobox);
      demobox.appendCode(code);
      (inPlace ? blocks[index] : section).appendChild(errorMessage);

      await executeScenario();
    }
      if (!inPlace) host.appendChild(section);
  }
  // Static dependency hints for the production bundler (DependencyAnalyzer).
  // Listing every slice.build() target from :::script scenarios keeps them in
  // dist/bundles even when a demo constructs names dynamically or runs lazily.
  static _bundleScriptDependencies(props) {
    return [
      () => slice.build("Button", props),
      () => slice.build("ImageCropper", props)
    ];
  }
}

customElements.define('slice-imagecropperdocumentation', ImageCropperDocumentation);
