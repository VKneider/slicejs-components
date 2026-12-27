export default class ImageDocumentation extends HTMLElement {
  constructor(props) {
    super();
    slice.attachTemplate(this);
    slice.controller.setComponentProps(this, props);
     this.debuggerProps = [];
     this._inlineLinks = [];
     this.scriptScenarios = [
    {
      label: "Layout presets & custom aspect ratios",
      expected: "Displays avatar, thumbnail, square, card, portrait, banner, hero, and a custom 4/3 aspectRatio frame without layout shift",
      kind: "script",
      content: "const mkArt = (c1, c2, title, sub, w = 800, h = 500) => 'data:image/svg+xml;utf8,' + encodeURIComponent(\n   `<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 ${w} ${h}\">\n      <defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0%\" stop-color=\"${c1}\"/><stop offset=\"100%\" stop-color=\"${c2}\"/></linearGradient></defs>\n      <rect width=\"${w}\" height=\"${h}\" fill=\"url(#g)\"/>\n      <circle cx=\"${Math.round(w * 0.8)}\" cy=\"${Math.round(h * 0.25)}\" r=\"${Math.round(Math.min(w, h) * 0.22)}\" fill=\"rgba(255,255,255,0.16)\"/>\n      <circle cx=\"${Math.round(w * 0.2)}\" cy=\"${Math.round(h * 0.82)}\" r=\"${Math.round(Math.min(w, h) * 0.28)}\" fill=\"rgba(255,255,255,0.10)\"/>\n      <text x=\"50%\" y=\"48%\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"system-ui,sans-serif\" font-size=\"${Math.round(Math.min(w, h) * 0.11)}\" font-weight=\"700\">${title}</text>\n      <text x=\"50%\" y=\"62%\" text-anchor=\"middle\" fill=\"rgba(255,255,255,0.86)\" font-family=\"system-ui,sans-serif\" font-size=\"${Math.round(Math.min(w, h) * 0.06)}\">${sub}</text>\n   </svg>`\n);\n\nconst wrap = document.createElement('div');\nwrap.style.cssText = 'display:flex;flex-direction:column;gap:16px;width:100%;max-width:780px;';\n\nconst compactRow = document.createElement('div');\ncompactRow.style.cssText = 'display:flex;align-items:flex-end;gap:16px;flex-wrap:wrap;';\n\nconst avatar = await slice.build('Image', {\n   src: mkArt('#8b5cf6', '#ec4899', 'AV', '1:1', 300, 300),\n   alt: 'Avatar preset',\n   preset: 'avatar',\n   width: '76px',\n   caption: 'avatar',\n});\nconst thumb = await slice.build('Image', {\n   src: mkArt('#06b6d4', '#3b82f6', 'TH', '1:1', 300, 300),\n   alt: 'Thumbnail preset',\n   preset: 'thumbnail',\n   width: '92px',\n   caption: 'thumbnail',\n});\nconst square = await slice.build('Image', {\n   src: mkArt('#10b981', '#059669', 'Square', '1:1', 400, 400),\n   alt: 'Square preset',\n   preset: 'square',\n   width: '130px',\n   caption: 'square',\n});\nconst portrait = await slice.build('Image', {\n   src: mkArt('#f59e0b', '#ef4444', 'Portrait', '3:4', 360, 480),\n   alt: 'Portrait preset',\n   preset: 'portrait',\n   width: '120px',\n   caption: 'portrait (3:4)',\n});\ncompactRow.append(avatar, thumb, square, portrait);\n\nconst wideGrid = document.createElement('div');\nwideGrid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;width:100%;';\n\nconst card = await slice.build('Image', {\n   src: mkArt('#6366f1', '#8b5cf6', 'Card', '16:10 preset'),\n   alt: 'Card preset',\n   preset: 'card',\n   caption: 'preset: \"card\" (16:10)',\n});\nconst hero = await slice.build('Image', {\n   src: mkArt('#0ea5e9', '#6366f1', 'Hero', '16:9 preset', 960, 540),\n   alt: 'Hero preset',\n   preset: 'hero',\n   caption: 'preset: \"hero\" (16:9)',\n});\nconst customRatio = await slice.build('Image', {\n   src: mkArt('#ec4899', '#f43f5e', 'Custom 4:3', 'aspectRatio prop', 640, 480),\n   alt: 'Custom 4:3 ratio',\n   aspectRatio: '4 / 3',\n   caption: 'aspectRatio: \"4 / 3\"',\n});\nwideGrid.append(card, hero, customRatio);\n\nconst banner = await slice.build('Image', {\n   src: mkArt('#0f172a', '#7c3aed', 'Banner Preset', '21:9 ultrawide framing', 1050, 450),\n   alt: 'Banner preset',\n   preset: 'banner',\n   badge: '21:9',\n   caption: 'preset: \"banner\" (21:9)',\n});\n\nwrap.append(compactRow, wideGrid, banner);\nreturn wrap;",
      run: async function (component, slice, document, mount) {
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
}
    },
    {
      label: "Hover effects, radii, fit, badges & captions",
      expected: "Hover each card to compare zoom, lift, and dim effects, radius tokens (none/sm/lg/full), object-fit contain vs cover, and overlay vs below captions",
      kind: "script",
      content: "const mkArt = (c1, c2, title, sub, w = 800, h = 500) => 'data:image/svg+xml;utf8,' + encodeURIComponent(\n   `<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 ${w} ${h}\">\n      <defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0%\" stop-color=\"${c1}\"/><stop offset=\"100%\" stop-color=\"${c2}\"/></linearGradient></defs>\n      <rect width=\"${w}\" height=\"${h}\" fill=\"url(#g)\"/>\n      <rect x=\"44\" y=\"44\" width=\"${w - 88}\" height=\"${h - 88}\" rx=\"28\" fill=\"none\" stroke=\"rgba(255,255,255,0.28)\" stroke-width=\"4\"/>\n      <text x=\"50%\" y=\"48%\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"system-ui,sans-serif\" font-size=\"42\" font-weight=\"700\">${title}</text>\n      <text x=\"50%\" y=\"62%\" text-anchor=\"middle\" fill=\"rgba(255,255,255,0.88)\" font-family=\"system-ui,sans-serif\" font-size=\"22\">${sub}</text>\n   </svg>`\n);\n\nconst grid = document.createElement('div');\ngrid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:16px;width:100%;max-width:780px;';\n\nconst hoverZoom = await slice.build('Image', {\n   src: mkArt('#6366f1', '#ec4899', 'Hover Zoom', 'radius: \"lg\"'),\n   alt: 'Hover zoom effect',\n   preset: 'card',\n   radius: 'lg',\n   hoverEffect: 'zoom',\n   badge: 'ZOOM',\n   caption: 'Caption below frame (default)',\n});\n\nconst hoverLift = await slice.build('Image', {\n   src: mkArt('#0ea5e9', '#10b981', 'Hover Lift', 'captionPosition: \"overlay\"'),\n   alt: 'Hover lift effect',\n   preset: 'card',\n   radius: 'sm',\n   hoverEffect: 'lift',\n   badge: 'LIFT',\n   caption: 'Overlay caption inside frame',\n   captionPosition: 'overlay',\n});\n\nconst hoverDim = await slice.build('Image', {\n   src: mkArt('#f59e0b', '#ef4444', 'Hover Dim', 'radius: \"none\"'),\n   alt: 'Hover dim effect',\n   preset: 'card',\n   radius: 'none',\n   hoverEffect: 'dim',\n   badge: 'DIM',\n   caption: 'Sharp corners (radius: \"none\")',\n});\n\nconst fitContain = await slice.build('Image', {\n   src: mkArt('#334155', '#0f172a', 'Contain', 'Letterboxed 1:1 art', 400, 400),\n   alt: 'Fit contain showcase',\n   preset: 'card',\n   fit: 'contain',\n   placeholderColor: 'var(--slice-surface-subtle, #e2e8f0)',\n   badge: 'CONTAIN',\n   caption: 'fit: \"contain\" preserves full bounds',\n});\n\ngrid.append(hoverZoom, hoverLift, hoverDim, fitContain);\nreturn grid;",
      run: async function (component, slice, document, mount) {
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
}
    },
    {
      label: "Zoomable Lightbox & galleryGroup",
      expected: "Click any image or its zoom button to open a centered full-screen Lightbox; the three grouped images automatically form a navigable gallery with thumbnails",
      kind: "script",
      content: "const mkArt = (c1, c2, title, sub) => 'data:image/svg+xml;utf8,' + encodeURIComponent(\n   `<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1200 750\">\n      <defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0%\" stop-color=\"${c1}\"/><stop offset=\"100%\" stop-color=\"${c2}\"/></linearGradient></defs>\n      <rect width=\"1200\" height=\"750\" fill=\"url(#g)\"/>\n      <circle cx=\"960\" cy=\"180\" r=\"145\" fill=\"rgba(255,255,255,0.16)\"/>\n      <circle cx=\"240\" cy=\"580\" r=\"200\" fill=\"rgba(255,255,255,0.10)\"/>\n      <text x=\"80\" y=\"370\" fill=\"#fff\" font-family=\"system-ui,sans-serif\" font-size=\"68\" font-weight=\"700\">${title}</text>\n      <text x=\"80\" y=\"445\" fill=\"rgba(255,255,255,0.88)\" font-family=\"system-ui,sans-serif\" font-size=\"34\">${sub}</text>\n   </svg>`\n);\n\nconst wrap = document.createElement('div');\nwrap.style.cssText = 'display:flex;flex-direction:column;gap:14px;width:100%;max-width:780px;';\n\nconst grid = document.createElement('div');\ngrid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;width:100%;';\n\nconst shots = [\n   { c1: '#6366f1', c2: '#ec4899', title: 'Aurora Studio', sub: '1 / 3 · Gallery group', badge: '1 / 3', caption: 'Shot 1 — click image or zoom icon to browse gallery' },\n   { c1: '#0ea5e9', c2: '#10b981', title: 'Ocean Telemetry', sub: '2 / 3 · Gallery group', badge: '2 / 3', caption: 'Shot 2 — use arrow keys or thumbnails in Lightbox' },\n   { c1: '#f59e0b', c2: '#dc2626', title: 'Solar Forge', sub: '3 / 3 · Gallery group', badge: '3 / 3', caption: 'Shot 3 — click inside Lightbox to zoom 2.5x' },\n];\n\nfor (const shot of shots) {\n   grid.appendChild(await slice.build('Image', {\n      src: mkArt(shot.c1, shot.c2, shot.title, shot.sub),\n      alt: shot.title,\n      preset: 'card',\n      badge: shot.badge,\n      hoverEffect: 'zoom',\n      zoomable: true,\n      galleryGroup: 'image-docs-gallery',\n      caption: shot.caption,\n   }));\n}\n\nconst singleRow = document.createElement('div');\nsingleRow.style.cssText = 'max-width:260px;';\nsingleRow.appendChild(await slice.build('Image', {\n   src: mkArt('#1e293b', '#7c3aed', 'Single Zoom', 'Standalone zoomable image'),\n   alt: 'Standalone zoomable image',\n   preset: 'card',\n   badge: 'SINGLE',\n   hoverEffect: 'lift',\n   zoomable: true,\n   caption: 'Standalone zoomable (no galleryGroup)',\n}));\n\nwrap.append(grid, singleRow);\nreturn wrap;",
      run: async function (component, slice, document, mount) {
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
}
    },
    {
      label: "Placeholders, fallbackSrc & retryable error state",
      expected: "Shows automatic fallbackSrc recovery, a broken image with a Retry button (plus a repair button), and a blur-up placeholder demo",
      kind: "script",
      content: "const mkArt = (c1, c2, title, sub) => 'data:image/svg+xml;utf8,' + encodeURIComponent(\n   `<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 500\">\n      <defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0%\" stop-color=\"${c1}\"/><stop offset=\"100%\" stop-color=\"${c2}\"/></linearGradient></defs>\n      <rect width=\"800\" height=\"500\" fill=\"url(#g)\"/>\n      <text x=\"50%\" y=\"48%\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"system-ui,sans-serif\" font-size=\"40\" font-weight=\"700\">${title}</text>\n      <text x=\"50%\" y=\"62%\" text-anchor=\"middle\" fill=\"rgba(255,255,255,0.88)\" font-family=\"system-ui,sans-serif\" font-size=\"22\">${sub}</text>\n   </svg>`\n);\n\nconst wrap = document.createElement('div');\nwrap.style.cssText = 'display:flex;flex-direction:column;gap:12px;width:100%;max-width:780px;';\n\nconst grid = document.createElement('div');\ngrid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;width:100%;';\n\nconst fallbackImg = await slice.build('Image', {\n   src: 'data:image/png;base64,invalid-primary',\n   fallbackSrc: mkArt('#f59e0b', '#ef4444', 'Auto Fallback', 'Recovered from broken URL'),\n   alt: 'Fallback recovery showcase',\n   preset: 'card',\n   badge: 'FALLBACK',\n   caption: 'Broken primary URL swaps to fallbackSrc',\n});\n\nconst brokenImg = await slice.build('Image', {\n   src: 'data:image/png;base64,invalid-broken',\n   alt: 'Retryable broken image',\n   preset: 'card',\n   retryable: true,\n   caption: 'Error state with built-in Retry button',\n});\n\nconst tinyBlur = mkArt('#312e81', '#0284c7', 'LQIP', 'Blurred preview');\nconst blurImg = await slice.build('Image', {\n   src: mkArt('#4f46e5', '#06b6d4', 'Blur-up Ready', 'placeholder: \"blur\"'),\n   alt: 'Blur-up placeholder example',\n   preset: 'card',\n   placeholder: 'blur',\n   placeholderSrc: tinyBlur,\n   badge: 'BLUR-UP',\n   caption: 'Crossfades from placeholderSrc on load',\n});\n\ngrid.append(fallbackImg, brokenImg, blurImg);\n\nconst controls = document.createElement('div');\ncontrols.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';\ncontrols.appendChild(await slice.build('Button', {\n   value: 'Fix broken image URL',\n   size: 'sm',\n   variant: 'outlined',\n   onClick: () => {\n      brokenImg.src = mkArt('#10b981', '#059669', 'Recovered!', 'Loaded after URL fix');\n   },\n}));\ncontrols.appendChild(await slice.build('Button', {\n   value: 'Break it again',\n   size: 'sm',\n   variant: 'ghost',\n   onClick: () => {\n      brokenImg.src = 'data:image/png;base64,invalid-' + Date.now();\n   },\n}));\n\nwrap.append(grid, controls);\nreturn wrap;",
      run: async function (component, slice, document, mount) {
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
   src: 'data:image/png;base64,invalid-primary',
   fallbackSrc: mkArt('#f59e0b', '#ef4444', 'Auto Fallback', 'Recovered from broken URL'),
   alt: 'Fallback recovery showcase',
   preset: 'card',
   badge: 'FALLBACK',
   caption: 'Broken primary URL swaps to fallbackSrc',
});

const brokenImg = await slice.build('Image', {
   src: 'data:image/png;base64,invalid-broken',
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
      brokenImg.src = 'data:image/png;base64,invalid-' + Date.now();
   },
}));

wrap.append(grid, controls);
return wrap;
}
    },
    {
      label: "CDN loader + widths auto-srcset & metadata inspector",
      expected: "Uses loader + widths + quality to generate a responsive srcset automatically and reports status, srcset, and natural dimensions",
      kind: "script",
      content: "const mkArt = (w, q) => 'data:image/svg+xml;utf8,' + encodeURIComponent(\n   `<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"${w}\" height=\"${Math.round(w * 0.625)}\" viewBox=\"0 0 800 500\">\n      <defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#0f172a\"/><stop offset=\"100%\" stop-color=\"#6366f1\"/></linearGradient></defs>\n      <rect width=\"800\" height=\"500\" fill=\"url(#g)\"/>\n      <text x=\"50%\" y=\"46%\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"system-ui,sans-serif\" font-size=\"42\" font-weight=\"700\">CDN Loader</text>\n      <text x=\"50%\" y=\"60%\" text-anchor=\"middle\" fill=\"#cbd5e1\" font-family=\"monospace\" font-size=\"22\">width=${w}px · quality=${q}</text>\n   </svg>`\n);\n\nconst wrap = document.createElement('div');\nwrap.style.cssText = 'display:grid;grid-template-columns:minmax(220px,300px) minmax(0,1fr);gap:16px;align-items:start;width:100%;max-width:780px;';\n\nconst pre = document.createElement('pre');\npre.style.cssText = 'margin:0;padding:12px 14px;border-radius:var(--slice-radius-md,10px);border:var(--slice-border-width,1px) solid var(--slice-border-color,var(--medium-color));background:var(--slice-surface-subtle,var(--secondary-background-color));color:var(--font-primary-color);font-family:var(--slice-font-mono,monospace);font-size:0.78rem;line-height:1.5;overflow:auto;white-space:pre-wrap;word-break:break-word;';\npre.textContent = 'Loading image metadata…';\n\nconst cdnImg = await slice.build('Image', {\n   src: 'hero-banner.webp',\n   alt: 'CDN generated responsive image',\n   preset: 'card',\n   widths: [400, 800, 1200],\n   quality: 85,\n   sizes: '(max-width: 640px) 100vw, 400px',\n   badge: 'SRCSET',\n   loader: ({ src, width, quality }) => `${mkArt(width || 800, quality)}#src=${src}&w=${width || 800}&q=${quality}`,\n   onLoad: ({ width, height, image }) => {\n      const generatedSrcset = image.querySelector('img')?.getAttribute('srcset') || '';\n      const entries = generatedSrcset.split(', ').map((part) => {\n         const [url, desc] = part.split(' ');\n         const hash = url.includes('#') ? url.slice(url.indexOf('#')) : url;\n         return `${hash} ${desc || ''}`.trim();\n      });\n      pre.textContent = JSON.stringify({\n         status: image.status,\n         naturalSize: { width, height },\n         sizes: image.sizes,\n         generatedSrcset: entries,\n      }, null, 2);\n   },\n});\n\nwrap.append(cdnImg, pre);\nreturn wrap;",
      run: async function (component, slice, document, mount) {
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
}
    }
  ];
  }

  async init() {
    this.markdownPath = "image.md";
    this.markdownContent = "---\ntitle: Image\nroute: /docs/display/image\nnavLabel: Image\nsection: Display\ngroup: Content\norder: 47.5\ndescription: Responsive, performance-optimized image component with layout presets, art-direction sources, CDN srcset loaders, blur-up/skeleton placeholders, fallback recovery, and Lightbox gallery zoom.\ncomponent: ImageDocumentation\ngenerate: true\ntags: [visual, image, media, responsive, picture, srcset, lazy, lightbox, gallery, preset, blur]\n---\n\n# Image\n\n## Overview\n\n`Image` wraps native `<picture>` and `<img>` with the optimizations real apps repeat everywhere: zero-CLS aspect-ratio presets (`card`, `hero`, `banner`, `avatar`, `thumbnail`, `square`, `portrait`), responsive resolution switching via `responsiveSrc`, art-direction `sources`, or a CDN `loader` + `widths` generator, shimmer/blur-up/color placeholders, automatic `fallbackSrc` + retryable error UI, and one-prop `zoomable` + `galleryGroup` integration with Slice's [Lightbox](/docs/display/lightbox).\n\n### When to use it\n- **Cards, heroes, banners, product grids and article media** where layout stability (zero CLS), hover polish, captions or badges matter.\n- **Responsive or CDN-backed media** using `responsiveSrc`, `<source>` art direction (`sources`), or `loader` + `widths` to generate `srcset` automatically.\n- **Click-to-zoom galleries**: set `zoomable: true` and share a `galleryGroup` name across sibling images to open a full-screen `Lightbox` gallery automatically.\n\n### When not to use it\n- **User initials or presence rings**: use [Avatar](/docs/display/avatar).\n- **Before / after comparison slider**: use [ImageCompare](/docs/display/image-compare).\n- **Interactive cropping before upload**: use [ImageCropper](/docs/display/image-cropper).\n\n```javascript title=\"Responsive hero image with presets, blur-up, and zoom\"\nconst hero = await slice.build('Image', {\n   preset: 'hero',\n   alt: 'Product dashboard overview',\n   responsiveSrc: {\n      sm: '/img/hero-640.webp',\n      md: '/img/hero-1024.webp',\n      lg: '/img/hero-1600.webp',\n   },\n   placeholder: 'blur',\n   placeholderSrc: '/img/hero-tiny.webp',\n   fetchPriority: 'high',\n   loading: 'eager',\n   zoomable: true,\n   hoverEffect: 'zoom',\n   badge: '4K HDR',\n   caption: 'Responsive artwork automatically adapts per viewport.',\n});\n```\n\n## API\n\n- `retry()` — clears the error state and reloads the primary image source with a cache-busting query parameter.\n- `openLightbox()` — opens the current image inside Slice's `Lightbox` (automatically collecting all connected sibling `Image` instances sharing the same `galleryGroup` in DOM order).\n- `loader` + `widths` + `quality` — pass a CDN URL builder `({ src, width, quality }) => url` with `widths: [400, 800, 1200]` to auto-generate a responsive `srcset` from a single `src`.\n- `getNaturalSize()` — returns `{ width, height }` of the loaded image.\n- `status` — current load state (`'idle'`, `'loading'`, `'loaded'`, or `'error'`).\n- `currentSrc` — resolved URL currently rendered by the browser's `<picture>` selection.\n- `beforeDestroy()` — unregisters from `galleryGroup`, removes listeners, and destroys any lazily created `Lightbox`.\n\n## Prop Scenarios\n\n:::script label=\"Layout presets & custom aspect ratios\" expected=\"Displays avatar, thumbnail, square, card, portrait, banner, hero, and a custom 4/3 aspectRatio frame without layout shift\"\nconst mkArt = (c1, c2, title, sub, w = 800, h = 500) => 'data:image/svg+xml;utf8,' + encodeURIComponent(\n   `<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 ${w} ${h}\">\n      <defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0%\" stop-color=\"${c1}\"/><stop offset=\"100%\" stop-color=\"${c2}\"/></linearGradient></defs>\n      <rect width=\"${w}\" height=\"${h}\" fill=\"url(#g)\"/>\n      <circle cx=\"${Math.round(w * 0.8)}\" cy=\"${Math.round(h * 0.25)}\" r=\"${Math.round(Math.min(w, h) * 0.22)}\" fill=\"rgba(255,255,255,0.16)\"/>\n      <circle cx=\"${Math.round(w * 0.2)}\" cy=\"${Math.round(h * 0.82)}\" r=\"${Math.round(Math.min(w, h) * 0.28)}\" fill=\"rgba(255,255,255,0.10)\"/>\n      <text x=\"50%\" y=\"48%\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"system-ui,sans-serif\" font-size=\"${Math.round(Math.min(w, h) * 0.11)}\" font-weight=\"700\">${title}</text>\n      <text x=\"50%\" y=\"62%\" text-anchor=\"middle\" fill=\"rgba(255,255,255,0.86)\" font-family=\"system-ui,sans-serif\" font-size=\"${Math.round(Math.min(w, h) * 0.06)}\">${sub}</text>\n   </svg>`\n);\n\nconst wrap = document.createElement('div');\nwrap.style.cssText = 'display:flex;flex-direction:column;gap:16px;width:100%;max-width:780px;';\n\nconst compactRow = document.createElement('div');\ncompactRow.style.cssText = 'display:flex;align-items:flex-end;gap:16px;flex-wrap:wrap;';\n\nconst avatar = await slice.build('Image', {\n   src: mkArt('#8b5cf6', '#ec4899', 'AV', '1:1', 300, 300),\n   alt: 'Avatar preset',\n   preset: 'avatar',\n   width: '76px',\n   caption: 'avatar',\n});\nconst thumb = await slice.build('Image', {\n   src: mkArt('#06b6d4', '#3b82f6', 'TH', '1:1', 300, 300),\n   alt: 'Thumbnail preset',\n   preset: 'thumbnail',\n   width: '92px',\n   caption: 'thumbnail',\n});\nconst square = await slice.build('Image', {\n   src: mkArt('#10b981', '#059669', 'Square', '1:1', 400, 400),\n   alt: 'Square preset',\n   preset: 'square',\n   width: '130px',\n   caption: 'square',\n});\nconst portrait = await slice.build('Image', {\n   src: mkArt('#f59e0b', '#ef4444', 'Portrait', '3:4', 360, 480),\n   alt: 'Portrait preset',\n   preset: 'portrait',\n   width: '120px',\n   caption: 'portrait (3:4)',\n});\ncompactRow.append(avatar, thumb, square, portrait);\n\nconst wideGrid = document.createElement('div');\nwideGrid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;width:100%;';\n\nconst card = await slice.build('Image', {\n   src: mkArt('#6366f1', '#8b5cf6', 'Card', '16:10 preset'),\n   alt: 'Card preset',\n   preset: 'card',\n   caption: 'preset: \"card\" (16:10)',\n});\nconst hero = await slice.build('Image', {\n   src: mkArt('#0ea5e9', '#6366f1', 'Hero', '16:9 preset', 960, 540),\n   alt: 'Hero preset',\n   preset: 'hero',\n   caption: 'preset: \"hero\" (16:9)',\n});\nconst customRatio = await slice.build('Image', {\n   src: mkArt('#ec4899', '#f43f5e', 'Custom 4:3', 'aspectRatio prop', 640, 480),\n   alt: 'Custom 4:3 ratio',\n   aspectRatio: '4 / 3',\n   caption: 'aspectRatio: \"4 / 3\"',\n});\nwideGrid.append(card, hero, customRatio);\n\nconst banner = await slice.build('Image', {\n   src: mkArt('#0f172a', '#7c3aed', 'Banner Preset', '21:9 ultrawide framing', 1050, 450),\n   alt: 'Banner preset',\n   preset: 'banner',\n   badge: '21:9',\n   caption: 'preset: \"banner\" (21:9)',\n});\n\nwrap.append(compactRow, wideGrid, banner);\nreturn wrap;\n:::\n\n:::script label=\"Hover effects, radii, fit, badges & captions\" expected=\"Hover each card to compare zoom, lift, and dim effects, radius tokens (none/sm/lg/full), object-fit contain vs cover, and overlay vs below captions\"\nconst mkArt = (c1, c2, title, sub, w = 800, h = 500) => 'data:image/svg+xml;utf8,' + encodeURIComponent(\n   `<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 ${w} ${h}\">\n      <defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0%\" stop-color=\"${c1}\"/><stop offset=\"100%\" stop-color=\"${c2}\"/></linearGradient></defs>\n      <rect width=\"${w}\" height=\"${h}\" fill=\"url(#g)\"/>\n      <rect x=\"44\" y=\"44\" width=\"${w - 88}\" height=\"${h - 88}\" rx=\"28\" fill=\"none\" stroke=\"rgba(255,255,255,0.28)\" stroke-width=\"4\"/>\n      <text x=\"50%\" y=\"48%\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"system-ui,sans-serif\" font-size=\"42\" font-weight=\"700\">${title}</text>\n      <text x=\"50%\" y=\"62%\" text-anchor=\"middle\" fill=\"rgba(255,255,255,0.88)\" font-family=\"system-ui,sans-serif\" font-size=\"22\">${sub}</text>\n   </svg>`\n);\n\nconst grid = document.createElement('div');\ngrid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:16px;width:100%;max-width:780px;';\n\nconst hoverZoom = await slice.build('Image', {\n   src: mkArt('#6366f1', '#ec4899', 'Hover Zoom', 'radius: \"lg\"'),\n   alt: 'Hover zoom effect',\n   preset: 'card',\n   radius: 'lg',\n   hoverEffect: 'zoom',\n   badge: 'ZOOM',\n   caption: 'Caption below frame (default)',\n});\n\nconst hoverLift = await slice.build('Image', {\n   src: mkArt('#0ea5e9', '#10b981', 'Hover Lift', 'captionPosition: \"overlay\"'),\n   alt: 'Hover lift effect',\n   preset: 'card',\n   radius: 'sm',\n   hoverEffect: 'lift',\n   badge: 'LIFT',\n   caption: 'Overlay caption inside frame',\n   captionPosition: 'overlay',\n});\n\nconst hoverDim = await slice.build('Image', {\n   src: mkArt('#f59e0b', '#ef4444', 'Hover Dim', 'radius: \"none\"'),\n   alt: 'Hover dim effect',\n   preset: 'card',\n   radius: 'none',\n   hoverEffect: 'dim',\n   badge: 'DIM',\n   caption: 'Sharp corners (radius: \"none\")',\n});\n\nconst fitContain = await slice.build('Image', {\n   src: mkArt('#334155', '#0f172a', 'Contain', 'Letterboxed 1:1 art', 400, 400),\n   alt: 'Fit contain showcase',\n   preset: 'card',\n   fit: 'contain',\n   placeholderColor: 'var(--slice-surface-subtle, #e2e8f0)',\n   badge: 'CONTAIN',\n   caption: 'fit: \"contain\" preserves full bounds',\n});\n\ngrid.append(hoverZoom, hoverLift, hoverDim, fitContain);\nreturn grid;\n:::\n\n:::script label=\"Zoomable Lightbox & galleryGroup\" expected=\"Click any image or its zoom button to open a centered full-screen Lightbox; the three grouped images automatically form a navigable gallery with thumbnails\"\nconst mkArt = (c1, c2, title, sub) => 'data:image/svg+xml;utf8,' + encodeURIComponent(\n   `<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1200 750\">\n      <defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0%\" stop-color=\"${c1}\"/><stop offset=\"100%\" stop-color=\"${c2}\"/></linearGradient></defs>\n      <rect width=\"1200\" height=\"750\" fill=\"url(#g)\"/>\n      <circle cx=\"960\" cy=\"180\" r=\"145\" fill=\"rgba(255,255,255,0.16)\"/>\n      <circle cx=\"240\" cy=\"580\" r=\"200\" fill=\"rgba(255,255,255,0.10)\"/>\n      <text x=\"80\" y=\"370\" fill=\"#fff\" font-family=\"system-ui,sans-serif\" font-size=\"68\" font-weight=\"700\">${title}</text>\n      <text x=\"80\" y=\"445\" fill=\"rgba(255,255,255,0.88)\" font-family=\"system-ui,sans-serif\" font-size=\"34\">${sub}</text>\n   </svg>`\n);\n\nconst wrap = document.createElement('div');\nwrap.style.cssText = 'display:flex;flex-direction:column;gap:14px;width:100%;max-width:780px;';\n\nconst grid = document.createElement('div');\ngrid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;width:100%;';\n\nconst shots = [\n   { c1: '#6366f1', c2: '#ec4899', title: 'Aurora Studio', sub: '1 / 3 · Gallery group', badge: '1 / 3', caption: 'Shot 1 — click image or zoom icon to browse gallery' },\n   { c1: '#0ea5e9', c2: '#10b981', title: 'Ocean Telemetry', sub: '2 / 3 · Gallery group', badge: '2 / 3', caption: 'Shot 2 — use arrow keys or thumbnails in Lightbox' },\n   { c1: '#f59e0b', c2: '#dc2626', title: 'Solar Forge', sub: '3 / 3 · Gallery group', badge: '3 / 3', caption: 'Shot 3 — click inside Lightbox to zoom 2.5x' },\n];\n\nfor (const shot of shots) {\n   grid.appendChild(await slice.build('Image', {\n      src: mkArt(shot.c1, shot.c2, shot.title, shot.sub),\n      alt: shot.title,\n      preset: 'card',\n      badge: shot.badge,\n      hoverEffect: 'zoom',\n      zoomable: true,\n      galleryGroup: 'image-docs-gallery',\n      caption: shot.caption,\n   }));\n}\n\nconst singleRow = document.createElement('div');\nsingleRow.style.cssText = 'max-width:260px;';\nsingleRow.appendChild(await slice.build('Image', {\n   src: mkArt('#1e293b', '#7c3aed', 'Single Zoom', 'Standalone zoomable image'),\n   alt: 'Standalone zoomable image',\n   preset: 'card',\n   badge: 'SINGLE',\n   hoverEffect: 'lift',\n   zoomable: true,\n   caption: 'Standalone zoomable (no galleryGroup)',\n}));\n\nwrap.append(grid, singleRow);\nreturn wrap;\n:::\n\n:::script label=\"Placeholders, fallbackSrc & retryable error state\" expected=\"Shows automatic fallbackSrc recovery, a broken image with a Retry button (plus a repair button), and a blur-up placeholder demo\"\nconst mkArt = (c1, c2, title, sub) => 'data:image/svg+xml;utf8,' + encodeURIComponent(\n   `<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 800 500\">\n      <defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0%\" stop-color=\"${c1}\"/><stop offset=\"100%\" stop-color=\"${c2}\"/></linearGradient></defs>\n      <rect width=\"800\" height=\"500\" fill=\"url(#g)\"/>\n      <text x=\"50%\" y=\"48%\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"system-ui,sans-serif\" font-size=\"40\" font-weight=\"700\">${title}</text>\n      <text x=\"50%\" y=\"62%\" text-anchor=\"middle\" fill=\"rgba(255,255,255,0.88)\" font-family=\"system-ui,sans-serif\" font-size=\"22\">${sub}</text>\n   </svg>`\n);\n\nconst wrap = document.createElement('div');\nwrap.style.cssText = 'display:flex;flex-direction:column;gap:12px;width:100%;max-width:780px;';\n\nconst grid = document.createElement('div');\ngrid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;width:100%;';\n\nconst fallbackImg = await slice.build('Image', {\n   src: 'data:image/png;base64,invalid-primary',\n   fallbackSrc: mkArt('#f59e0b', '#ef4444', 'Auto Fallback', 'Recovered from broken URL'),\n   alt: 'Fallback recovery showcase',\n   preset: 'card',\n   badge: 'FALLBACK',\n   caption: 'Broken primary URL swaps to fallbackSrc',\n});\n\nconst brokenImg = await slice.build('Image', {\n   src: 'data:image/png;base64,invalid-broken',\n   alt: 'Retryable broken image',\n   preset: 'card',\n   retryable: true,\n   caption: 'Error state with built-in Retry button',\n});\n\nconst tinyBlur = mkArt('#312e81', '#0284c7', 'LQIP', 'Blurred preview');\nconst blurImg = await slice.build('Image', {\n   src: mkArt('#4f46e5', '#06b6d4', 'Blur-up Ready', 'placeholder: \"blur\"'),\n   alt: 'Blur-up placeholder example',\n   preset: 'card',\n   placeholder: 'blur',\n   placeholderSrc: tinyBlur,\n   badge: 'BLUR-UP',\n   caption: 'Crossfades from placeholderSrc on load',\n});\n\ngrid.append(fallbackImg, brokenImg, blurImg);\n\nconst controls = document.createElement('div');\ncontrols.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';\ncontrols.appendChild(await slice.build('Button', {\n   value: 'Fix broken image URL',\n   size: 'sm',\n   variant: 'outlined',\n   onClick: () => {\n      brokenImg.src = mkArt('#10b981', '#059669', 'Recovered!', 'Loaded after URL fix');\n   },\n}));\ncontrols.appendChild(await slice.build('Button', {\n   value: 'Break it again',\n   size: 'sm',\n   variant: 'ghost',\n   onClick: () => {\n      brokenImg.src = 'data:image/png;base64,invalid-' + Date.now();\n   },\n}));\n\nwrap.append(grid, controls);\nreturn wrap;\n:::\n\n:::script label=\"CDN loader + widths auto-srcset & metadata inspector\" expected=\"Uses loader + widths + quality to generate a responsive srcset automatically and reports status, srcset, and natural dimensions\"\nconst mkArt = (w, q) => 'data:image/svg+xml;utf8,' + encodeURIComponent(\n   `<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"${w}\" height=\"${Math.round(w * 0.625)}\" viewBox=\"0 0 800 500\">\n      <defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#0f172a\"/><stop offset=\"100%\" stop-color=\"#6366f1\"/></linearGradient></defs>\n      <rect width=\"800\" height=\"500\" fill=\"url(#g)\"/>\n      <text x=\"50%\" y=\"46%\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"system-ui,sans-serif\" font-size=\"42\" font-weight=\"700\">CDN Loader</text>\n      <text x=\"50%\" y=\"60%\" text-anchor=\"middle\" fill=\"#cbd5e1\" font-family=\"monospace\" font-size=\"22\">width=${w}px · quality=${q}</text>\n   </svg>`\n);\n\nconst wrap = document.createElement('div');\nwrap.style.cssText = 'display:grid;grid-template-columns:minmax(220px,300px) minmax(0,1fr);gap:16px;align-items:start;width:100%;max-width:780px;';\n\nconst pre = document.createElement('pre');\npre.style.cssText = 'margin:0;padding:12px 14px;border-radius:var(--slice-radius-md,10px);border:var(--slice-border-width,1px) solid var(--slice-border-color,var(--medium-color));background:var(--slice-surface-subtle,var(--secondary-background-color));color:var(--font-primary-color);font-family:var(--slice-font-mono,monospace);font-size:0.78rem;line-height:1.5;overflow:auto;white-space:pre-wrap;word-break:break-word;';\npre.textContent = 'Loading image metadata…';\n\nconst cdnImg = await slice.build('Image', {\n   src: 'hero-banner.webp',\n   alt: 'CDN generated responsive image',\n   preset: 'card',\n   widths: [400, 800, 1200],\n   quality: 85,\n   sizes: '(max-width: 640px) 100vw, 400px',\n   badge: 'SRCSET',\n   loader: ({ src, width, quality }) => `${mkArt(width || 800, quality)}#src=${src}&w=${width || 800}&q=${quality}`,\n   onLoad: ({ width, height, image }) => {\n      const generatedSrcset = image.querySelector('img')?.getAttribute('srcset') || '';\n      const entries = generatedSrcset.split(', ').map((part) => {\n         const [url, desc] = part.split(' ');\n         const hash = url.includes('#') ? url.slice(url.indexOf('#')) : url;\n         return `${hash} ${desc || ''}`.trim();\n      });\n      pre.textContent = JSON.stringify({\n         status: image.status,\n         naturalSize: { width, height },\n         sizes: image.sizes,\n         generatedSrcset: entries,\n      }, null, 2);\n   },\n});\n\nwrap.append(cdnImg, pre);\nreturn wrap;\n:::\n\n## Best Practices\n\n- Set `loading: 'eager'` and `fetchPriority: 'high'` for above-the-fold hero images, and keep the default `loading: 'lazy'` for everything below the fold.\n- Always pass a `preset` or explicit `aspectRatio` so the frame reserves its exact height before the image decodes, eliminating Cumulative Layout Shift (CLS).\n- Group related zoomable cards with `galleryGroup` so users get keyboard navigation, thumbnails, and swipe gestures in `Lightbox` for free.\n\n:::tip\n`Lightbox` uses a direct native `<img>` internally to drive 60fps pinch/pan transforms without creating a circular dependency with `Image`, while `Image` lazily builds `Lightbox` on click and `Lightbox.attach(container, { selector: 'slice-image' })` reads `<slice-image>` sources and captions natively.\n:::\n\n:::related\n- [Lightbox](/docs/display/lightbox) - Full-screen modal image viewer with zoom, pan, keyboard navigation, and thumbnails.\n- [ImageCompare](/docs/display/image-compare) - Interactive before/after comparison slider for two images.\n- [ImageCropper](/docs/display/image-cropper) - Client-side canvas cropper with zoom, rotation, aspect presets, and Blob export.\n- [Avatar](/docs/display/avatar) - User identity image with initials fallback and presence badge.\n:::\n";
    if (true) {
      await this.setupCopyButton();
    }
      {
         const container = this.querySelector('[data-block-id="doc-block-1"]');
         if (container) {
            const code = await slice.build('CodeVisualizer', {
               value: "const hero = await slice.build('Image', {\n   preset: 'hero',\n   alt: 'Product dashboard overview',\n   responsiveSrc: {\n      sm: '/img/hero-640.webp',\n      md: '/img/hero-1024.webp',\n      lg: '/img/hero-1600.webp',\n   },\n   placeholder: 'blur',\n   placeholderSrc: '/img/hero-tiny.webp',\n   fetchPriority: 'high',\n   loading: 'eager',\n   zoomable: true,\n   hoverEffect: 'zoom',\n   badge: '4K HDR',\n   caption: 'Responsive artwork automatically adapts per viewport.',\n});",
               language: "javascript"
            });
            if ("Responsive hero image with presets, blur-up, and zoom") {
               const label = document.createElement('div');
               label.classList.add('code-block-title');
               label.textContent = "Responsive hero image with presets, blur-up, and zoom";
               container.appendChild(label);
            }
            container.appendChild(code);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-7"]');
         if (container) {
            const body = document.createElement('div');
            body.className = 'doc-callout-body';
            body.innerHTML = "<p><code>Lightbox</code> uses a direct native <code>&lt;img&gt;</code> internally to drive 60fps pinch/pan transforms without creating a circular dependency with <code>Image</code>, while <code>Image</code> lazily builds <code>Lightbox</code> on click and <code>Lightbox.attach(container, { selector: 'slice-image' })</code> reads <code>&lt;slice-image&gt;</code> sources and captions natively.</p>";
            const callout = await slice.build('Callout', {
               tone: "success",
               variant: "soft",
               title: "Tip",
               content: Array.from(body.childNodes)
            });
            container.appendChild(callout || body);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-8"]');
         if (container) {
            const items = [{"title":"Lightbox","path":"/docs/display/lightbox","text":"Full-screen modal image viewer with zoom, pan, keyboard navigation, and thumbnails."},{"title":"ImageCompare","path":"/docs/display/image-compare","text":"Interactive before/after comparison slider for two images."},{"title":"ImageCropper","path":"/docs/display/image-cropper","text":"Client-side canvas cropper with zoom, rotation, aspect presets, and Blob export."},{"title":"Avatar","path":"/docs/display/avatar","text":"User identity image with initials fallback and presence badge."}];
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
         const container = this.querySelector('[data-block-id="doc-block-9"]');
         if (container) {
            let props = {};
            if ("{\"props\":[{\"path\":\"src\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"alt\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"preset\",\"type\":\"string\",\"required\":false,\"default\":\"default\",\"allowedValues\":[\"default\",\"avatar\",\"thumbnail\",\"square\",\"card\",\"banner\",\"hero\",\"portrait\"]},{\"path\":\"sources\",\"type\":\"array\",\"required\":false,\"default\":\"[]\",\"allowedValues\":[]},{\"path\":\"responsiveSrc\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"srcset\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"sizes\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"loader\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"widths\",\"type\":\"array\",\"required\":false,\"default\":\"[]\",\"allowedValues\":[]},{\"path\":\"quality\",\"type\":\"number\",\"required\":false,\"default\":\"80\",\"allowedValues\":[]},{\"path\":\"aspectRatio\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"fit\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[\"\",\"cover\",\"contain\",\"fill\",\"none\",\"scale-down\"]},{\"path\":\"position\",\"type\":\"string\",\"required\":false,\"default\":\"center\",\"allowedValues\":[]},{\"path\":\"radius\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"width\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"height\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"loading\",\"type\":\"string\",\"required\":false,\"default\":\"lazy\",\"allowedValues\":[\"lazy\",\"eager\"]},{\"path\":\"decoding\",\"type\":\"string\",\"required\":false,\"default\":\"async\",\"allowedValues\":[\"async\",\"sync\",\"auto\"]},{\"path\":\"fetchPriority\",\"type\":\"string\",\"required\":false,\"default\":\"auto\",\"allowedValues\":[\"auto\",\"high\",\"low\"]},{\"path\":\"placeholder\",\"type\":\"string\",\"required\":false,\"default\":\"skeleton\",\"allowedValues\":[\"skeleton\",\"blur\",\"color\",\"none\"]},{\"path\":\"placeholderSrc\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"placeholderColor\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"fallbackSrc\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"retryable\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"zoomable\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"galleryGroup\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"hoverEffect\",\"type\":\"string\",\"required\":false,\"default\":\"none\",\"allowedValues\":[\"none\",\"zoom\",\"lift\",\"dim\"]},{\"path\":\"caption\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"captionPosition\",\"type\":\"string\",\"required\":false,\"default\":\"below\",\"allowedValues\":[\"below\",\"overlay\"]},{\"path\":\"badge\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"draggable\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"onLoad\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onError\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onClick\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}") {
               try {
                  props = JSON.parse("{\"props\":[{\"path\":\"src\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"alt\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"preset\",\"type\":\"string\",\"required\":false,\"default\":\"default\",\"allowedValues\":[\"default\",\"avatar\",\"thumbnail\",\"square\",\"card\",\"banner\",\"hero\",\"portrait\"]},{\"path\":\"sources\",\"type\":\"array\",\"required\":false,\"default\":\"[]\",\"allowedValues\":[]},{\"path\":\"responsiveSrc\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"srcset\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"sizes\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"loader\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"widths\",\"type\":\"array\",\"required\":false,\"default\":\"[]\",\"allowedValues\":[]},{\"path\":\"quality\",\"type\":\"number\",\"required\":false,\"default\":\"80\",\"allowedValues\":[]},{\"path\":\"aspectRatio\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"fit\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[\"\",\"cover\",\"contain\",\"fill\",\"none\",\"scale-down\"]},{\"path\":\"position\",\"type\":\"string\",\"required\":false,\"default\":\"center\",\"allowedValues\":[]},{\"path\":\"radius\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"width\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"height\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"loading\",\"type\":\"string\",\"required\":false,\"default\":\"lazy\",\"allowedValues\":[\"lazy\",\"eager\"]},{\"path\":\"decoding\",\"type\":\"string\",\"required\":false,\"default\":\"async\",\"allowedValues\":[\"async\",\"sync\",\"auto\"]},{\"path\":\"fetchPriority\",\"type\":\"string\",\"required\":false,\"default\":\"auto\",\"allowedValues\":[\"auto\",\"high\",\"low\"]},{\"path\":\"placeholder\",\"type\":\"string\",\"required\":false,\"default\":\"skeleton\",\"allowedValues\":[\"skeleton\",\"blur\",\"color\",\"none\"]},{\"path\":\"placeholderSrc\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"placeholderColor\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"fallbackSrc\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"retryable\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"zoomable\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"galleryGroup\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"hoverEffect\",\"type\":\"string\",\"required\":false,\"default\":\"none\",\"allowedValues\":[\"none\",\"zoom\",\"lift\",\"dim\"]},{\"path\":\"caption\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"captionPosition\",\"type\":\"string\",\"required\":false,\"default\":\"below\",\"allowedValues\":[\"below\",\"overlay\"]},{\"path\":\"badge\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"draggable\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"onLoad\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onError\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onClick\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}");
               } catch (error) {
                  console.warn('Invalid component props JSON:', error);
               }
            }
            const component = await slice.build('PropsTable', props);
            container.appendChild(component);
         }
       }
      {
         const links = [{"text":"Lightbox","path":"/docs/display/lightbox"},{"text":"Avatar","path":"/docs/display/avatar"},{"text":"ImageCompare","path":"/docs/display/image-compare"},{"text":"ImageCropper","path":"/docs/display/image-cropper"}];
         for (const [index, linkProps] of links.entries()) {
            const placeholder = this.querySelector('[data-inline-link="' + index + '"]');
            if (!placeholder) continue;
            const link = await slice.build('Link', linkProps);
            placeholder.replaceWith(link);
            this._inlineLinks.push(link);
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
      () => slice.build("Image", props)
    ];
  }
}

customElements.define('slice-imagedocumentation', ImageDocumentation);
