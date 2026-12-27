export default class ImageCompareDocumentation extends HTMLElement {
  constructor(props) {
    super();
    slice.attachTemplate(this);
    slice.controller.setComponentProps(this, props);
     this.debuggerProps = [];
     this._inlineLinks = [];
     this.scriptScenarios = [
    {
      label: "Horizontal before/after with programmatic quick-jump controls",
      expected: "Drag the divider, press Arrow keys, double-click to center, or click any quick-jump preset button",
      kind: "script",
      content: "const daySvg = 'data:image/svg+xml;utf8,' + encodeURIComponent(\n   '<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 360\"><defs><linearGradient id=\"g1\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#38bdf8\"/><stop offset=\"100%\" stop-color=\"#e0f2fe\"/></linearGradient></defs><rect width=\"640\" height=\"360\" fill=\"url(#g1)\"/><circle cx=\"510\" cy=\"84\" r=\"38\" fill=\"#fde047\"/><path d=\"M0 280 L180 150 L340 260 L480 160 L640 270 L640 360 L0 360 Z\" fill=\"#0284c7\"/><path d=\"M0 315 L140 230 L290 300 L440 220 L640 310 L640 360 L0 360 Z\" fill=\"#0369a1\"/></svg>'\n);\n\nconst nightSvg = 'data:image/svg+xml;utf8,' + encodeURIComponent(\n   '<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 360\"><defs><linearGradient id=\"g2\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#0f172a\"/><stop offset=\"100%\" stop-color=\"#1e293b\"/></linearGradient></defs><rect width=\"640\" height=\"360\" fill=\"url(#g2)\"/><circle cx=\"510\" cy=\"84\" r=\"32\" fill=\"#e2e8f0\"/><circle cx=\"120\" cy=\"60\" r=\"2\" fill=\"#fff\"/><circle cx=\"240\" cy=\"90\" r=\"2\" fill=\"#fff\"/><circle cx=\"360\" cy=\"45\" r=\"2.5\" fill=\"#fff\"/><path d=\"M0 280 L180 150 L340 260 L480 160 L640 270 L640 360 L0 360 Z\" fill=\"#1e1b4b\"/><path d=\"M0 315 L140 230 L290 300 L440 220 L640 310 L640 360 L0 360 Z\" fill=\"#0f172a\"/></svg>'\n);\n\nconst readout = document.createElement('span');\nreadout.style.cssText = 'font-size:.82rem;font-family:var(--slice-font-mono,monospace);color:var(--font-secondary-color);';\nreadout.textContent = 'Divider: 50%';\n\nconst cmp = await slice.build('ImageCompare', {\n   beforeSrc: daySvg,\n   afterSrc: nightSvg,\n   beforeLabel: 'Daylight',\n   afterLabel: 'Nightfall',\n   position: 50,\n   onPositionChange: (pos) => {\n      readout.textContent = `Divider: ${Math.round(pos)}%`;\n   },\n});\n\nconst controls = document.createElement('div');\ncontrols.style.cssText = 'display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:10px;';\nfor (const pct of [0, 25, 50, 75, 100]) {\n   controls.appendChild(await slice.build('Button', {\n      value: `${pct}%`,\n      size: 'sm',\n      variant: pct === 50 ? 'soft' : 'outlined',\n      onClick: () => cmp.setPosition(pct),\n   }));\n}\ncontrols.appendChild(readout);\n\nconst wrap = document.createElement('div');\nwrap.style.cssText = 'width:100%;max-width:600px;';\nwrap.append(cmp, controls);\nreturn wrap;",
      run: async function (component, slice, document, mount) {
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
}
    },
    {
      label: "Vertical split — Wireframe vs Production UI",
      expected: "Drag the handle vertically (top to bottom) to compare a low-fidelity wireframe against the styled interface",
      kind: "script",
      content: "const wireframeSvg = 'data:image/svg+xml;utf8,' + encodeURIComponent(\n   `<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 420\">\n      <rect width=\"640\" height=\"420\" fill=\"#f8fafc\"/>\n      <rect x=\"28\" y=\"24\" width=\"584\" height=\"52\" rx=\"8\" fill=\"#e2e8f0\" stroke=\"#94a3b8\" stroke-dasharray=\"6 4\" stroke-width=\"2\"/>\n      <rect x=\"44\" y=\"40\" width=\"110\" height=\"20\" rx=\"4\" fill=\"#cbd5e1\"/>\n      <rect x=\"480\" y=\"38\" width=\"116\" height=\"24\" rx=\"12\" fill=\"#cbd5e1\"/>\n      <rect x=\"28\" y=\"96\" width=\"176\" height=\"296\" rx=\"8\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\" stroke-width=\"2\"/>\n      <rect x=\"44\" y=\"118\" width=\"120\" height=\"14\" rx=\"4\" fill=\"#cbd5e1\"/>\n      <rect x=\"44\" y=\"148\" width=\"140\" height=\"14\" rx=\"4\" fill=\"#e2e8f0\"/>\n      <rect x=\"44\" y=\"178\" width=\"100\" height=\"14\" rx=\"4\" fill=\"#e2e8f0\"/>\n      <rect x=\"224\" y=\"96\" width=\"388\" height=\"136\" rx=\"8\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-dasharray=\"6 4\" stroke-width=\"2\"/>\n      <rect x=\"244\" y=\"120\" width=\"180\" height=\"22\" rx=\"4\" fill=\"#cbd5e1\"/>\n      <rect x=\"244\" y=\"156\" width=\"320\" height=\"14\" rx=\"4\" fill=\"#e2e8f0\"/>\n      <rect x=\"244\" y=\"182\" width=\"240\" height=\"14\" rx=\"4\" fill=\"#e2e8f0\"/>\n      <rect x=\"224\" y=\"252\" width=\"186\" height=\"140\" rx=\"8\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\" stroke-width=\"2\"/>\n      <rect x=\"426\" y=\"252\" width=\"186\" height=\"140\" rx=\"8\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\" stroke-width=\"2\"/>\n   </svg>`\n);\n\nconst polishedSvg = 'data:image/svg+xml;utf8,' + encodeURIComponent(\n   `<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 420\">\n      <defs>\n         <linearGradient id=\"hero\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#6366f1\"/><stop offset=\"100%\" stop-color=\"#ec4899\"/></linearGradient>\n      </defs>\n      <rect width=\"640\" height=\"420\" fill=\"#0b1120\"/>\n      <rect x=\"28\" y=\"24\" width=\"584\" height=\"52\" rx=\"12\" fill=\"#162032\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n      <rect x=\"44\" y=\"40\" width=\"110\" height=\"20\" rx=\"6\" fill=\"#a78bfa\"/>\n      <rect x=\"480\" y=\"36\" width=\"116\" height=\"28\" rx=\"14\" fill=\"#6366f1\"/>\n      <rect x=\"28\" y=\"96\" width=\"176\" height=\"296\" rx=\"12\" fill=\"#111827\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n      <rect x=\"44\" y=\"118\" width=\"120\" height=\"14\" rx=\"4\" fill=\"#38bdf8\"/>\n      <rect x=\"44\" y=\"148\" width=\"140\" height=\"14\" rx=\"4\" fill=\"#334155\"/>\n      <rect x=\"44\" y=\"178\" width=\"100\" height=\"14\" rx=\"4\" fill=\"#334155\"/>\n      <rect x=\"224\" y=\"96\" width=\"388\" height=\"136\" rx=\"14\" fill=\"url(#hero)\"/>\n      <rect x=\"244\" y=\"120\" width=\"180\" height=\"22\" rx=\"6\" fill=\"#ffffff\"/>\n      <rect x=\"244\" y=\"156\" width=\"320\" height=\"14\" rx=\"4\" fill=\"rgba(255,255,255,0.72)\"/>\n      <rect x=\"244\" y=\"182\" width=\"240\" height=\"14\" rx=\"4\" fill=\"rgba(255,255,255,0.52)\"/>\n      <rect x=\"224\" y=\"252\" width=\"186\" height=\"140\" rx=\"12\" fill=\"#162032\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n      <rect x=\"426\" y=\"252\" width=\"186\" height=\"140\" rx=\"12\" fill=\"#162032\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n      <circle cx=\"272\" cy=\"306\" r=\"24\" fill=\"#10b981\"/>\n      <circle cx=\"474\" cy=\"306\" r=\"24\" fill=\"#f59e0b\"/>\n   </svg>`\n);\n\nconst cmp = await slice.build('ImageCompare', {\n   beforeSrc: wireframeSvg,\n   afterSrc: polishedSvg,\n   beforeLabel: 'Wireframe',\n   afterLabel: 'Production UI',\n   orientation: 'vertical',\n   aspectRatio: '16 / 10',\n   position: 45,\n});\n\nconst wrap = document.createElement('div');\nwrap.style.cssText = 'width:100%;max-width:580px;';\nwrap.appendChild(cmp);\nreturn wrap;",
      run: async function (component, slice, document, mount) {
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
}
    },
    {
      label: "Photo color grading (RAW vs HDR) with 10% keyboard step",
      expected: "Compare flat RAW exposure against color-graded output; focus the handle and press ArrowLeft/ArrowRight to step by 10%",
      kind: "script",
      content: "const rawSvg = 'data:image/svg+xml;utf8,' + encodeURIComponent(\n   `<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 400\">\n      <defs><linearGradient id=\"r\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#94a3b8\"/><stop offset=\"100%\" stop-color=\"#cbd5e1\"/></linearGradient></defs>\n      <rect width=\"640\" height=\"400\" fill=\"url(#r)\"/>\n      <circle cx=\"460\" cy=\"110\" r=\"56\" fill=\"#e2e8f0\"/>\n      <path d=\"M0 300 L170 175 L340 285 L500 165 L640 265 L640 400 L0 400 Z\" fill=\"#64748b\"/>\n      <path d=\"M0 340 L220 245 L430 335 L640 250 L640 400 L0 400 Z\" fill=\"#475569\"/>\n   </svg>`\n);\n\nconst gradedSvg = 'data:image/svg+xml;utf8,' + encodeURIComponent(\n   `<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 400\">\n      <defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#312e81\"/><stop offset=\"52%\" stop-color=\"#db2777\"/><stop offset=\"100%\" stop-color=\"#f97316\"/></linearGradient></defs>\n      <rect width=\"640\" height=\"400\" fill=\"url(#g)\"/>\n      <circle cx=\"460\" cy=\"110\" r=\"56\" fill=\"#fef08a\"/>\n      <circle cx=\"460\" cy=\"110\" r=\"88\" fill=\"#fef08a\" opacity=\"0.22\"/>\n      <path d=\"M0 300 L170 175 L340 285 L500 165 L640 265 L640 400 L0 400 Z\" fill=\"#1e1b4b\"/>\n      <path d=\"M0 340 L220 245 L430 335 L640 250 L640 400 L0 400 Z\" fill=\"#0f172a\"/>\n   </svg>`\n);\n\nconst cmp = await slice.build('ImageCompare', {\n   beforeSrc: rawSvg,\n   afterSrc: gradedSvg,\n   beforeLabel: 'RAW Flat',\n   afterLabel: 'Color Graded',\n   aspectRatio: '16 / 10',\n   position: 35,\n   step: 10,\n});\n\nconst wrap = document.createElement('div');\nwrap.style.cssText = 'width:100%;max-width:580px;';\nwrap.appendChild(cmp);\nreturn wrap;",
      run: async function (component, slice, document, mount) {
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
}
    },
    {
      label: "Design system skin comparison & locked (disabled) state",
      expected: "Compare two token skins side by side (Default vs Sticker Book), and toggle the disabled state to lock the divider",
      kind: "script",
      content: "const cleanSkin = 'data:image/svg+xml;utf8,' + encodeURIComponent(\n   `<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 360\">\n      <rect width=\"640\" height=\"360\" fill=\"#fefbff\"/>\n      <rect x=\"64\" y=\"48\" width=\"512\" height=\"264\" rx=\"18\" fill=\"#ffffff\" stroke=\"#e2e8f0\" stroke-width=\"1.5\"/>\n      <rect x=\"96\" y=\"84\" width=\"180\" height=\"24\" rx=\"6\" fill=\"#1a0b2e\"/>\n      <rect x=\"96\" y=\"122\" width=\"380\" height=\"14\" rx=\"4\" fill=\"#94a3b8\"/>\n      <rect x=\"96\" y=\"150\" width=\"320\" height=\"14\" rx=\"4\" fill=\"#cbd5e1\"/>\n      <rect x=\"96\" y=\"218\" width=\"150\" height=\"44\" rx=\"10\" fill=\"#9333ea\"/>\n      <rect x=\"262\" y=\"218\" width=\"150\" height=\"44\" rx=\"10\" fill=\"#f3e8ff\" stroke=\"#d8b4fe\" stroke-width=\"1.5\"/>\n   </svg>`\n);\n\nconst stickerSkin = 'data:image/svg+xml;utf8,' + encodeURIComponent(\n   `<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 360\">\n      <rect width=\"640\" height=\"360\" fill=\"#fffdf7\"/>\n      <rect x=\"70\" y=\"54\" width=\"512\" height=\"264\" rx=\"16\" fill=\"#1e293b\"/>\n      <rect x=\"64\" y=\"48\" width=\"512\" height=\"264\" rx=\"16\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"3\"/>\n      <rect x=\"96\" y=\"84\" width=\"180\" height=\"24\" rx=\"6\" fill=\"#1e293b\"/>\n      <rect x=\"96\" y=\"122\" width=\"380\" height=\"14\" rx=\"4\" fill=\"#475569\"/>\n      <rect x=\"96\" y=\"150\" width=\"320\" height=\"14\" rx=\"4\" fill=\"#64748b\"/>\n      <rect x=\"100\" y=\"222\" width=\"150\" height=\"44\" rx=\"12\" fill=\"#1e293b\"/>\n      <rect x=\"96\" y=\"218\" width=\"150\" height=\"44\" rx=\"12\" fill=\"#ff6b4a\" stroke=\"#1e293b\" stroke-width=\"2.5\"/>\n      <rect x=\"266\" y=\"222\" width=\"150\" height=\"44\" rx=\"12\" fill=\"#1e293b\"/>\n      <rect x=\"262\" y=\"218\" width=\"150\" height=\"44\" rx=\"12\" fill=\"#fde047\" stroke=\"#1e293b\" stroke-width=\"2.5\"/>\n   </svg>`\n);\n\nconst cmp = await slice.build('ImageCompare', {\n   beforeSrc: cleanSkin,\n   afterSrc: stickerSkin,\n   beforeLabel: 'Default Theme',\n   afterLabel: 'Sticker Book Skin',\n   position: 52,\n});\n\nconst toggle = await slice.build('Switch', {\n   label: 'Lock divider (disabled)',\n   checked: false,\n   onChange: (checked) => {\n      cmp.disabled = checked;\n      cmp.querySelector('.slice_image_compare')?.classList.toggle('is-disabled', checked);\n   },\n});\n\nconst wrap = document.createElement('div');\nwrap.style.cssText = 'display:flex;flex-direction:column;gap:10px;width:100%;max-width:600px;';\nwrap.append(cmp, toggle);\nreturn wrap;",
      run: async function (component, slice, document, mount) {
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
}
    }
  ];
  }

  async init() {
    this.markdownPath = "image-compare.md";
    this.markdownContent = "---\ntitle: ImageCompare\nroute: /docs/display/image-compare\nnavLabel: ImageCompare\nsection: Display\ngroup: Content\norder: 49\ndescription: Interactive touch, mouse, and keyboard before/after image comparator with pixel-aligned clip-path reveal, horizontal or vertical orientation, custom step, and programmatic control.\ncomponent: ImageCompareDocumentation\ngenerate: true\ntags: [visual, image, compare, slider, before-after, touch, mobile, media, vertical, theme]\n---\n\n# ImageCompare\n\n## Overview\n\n`ImageCompare` overlays two images with a draggable divider using CSS `clip-path` so both layers stay pixel-aligned at any viewport size. It supports `horizontal` and `vertical` orientations, touch and mouse dragging, double-click reset to `50%`, custom keyboard `step` increments, `disabled` lock state, and full ARIA slider semantics (`role=\"slider\"`, `Arrow` keys, `Home`, `End`).\n\n### Common use cases\n- **Theme / Design System comparisons**: preview Light vs Dark mode or before/after token reskins side by side.\n- **Photo editing, color grading & AI upscaling**: compare RAW vs graded exposures or noisy vs denoised frames.\n- **UI & product redesigns**: inspect wireframe vs production UI with a horizontal or vertical curtain.\n- **Real estate, architecture & geospatial maps**: compare day vs night lighting or historical vs current imagery.\n\n```javascript title=\"Compare before and after images\"\nconst compare = await slice.build('ImageCompare', {\n   beforeSrc: '/images/day.jpg',\n   afterSrc: '/images/night.jpg',\n   beforeLabel: 'Before',\n   afterLabel: 'After',\n   position: 50,\n   onPositionChange: (pos) => console.log(`Split at ${pos}%`),\n});\n```\n\n## API\n\n- `setPosition(percent, emit?)` — moves the divider programmatically (`0` to `100`).\n- `currentPosition` — read-only current divider percentage (`0`–`100`).\n- **Keyboard controls** (when handle is focused): `ArrowLeft`/`ArrowRight` (or `ArrowUp`/`ArrowDown` in vertical mode) move by `step` (`5%` default), `Home` jumps to `0%`, `End` jumps to `100%`, and double-clicking the handle resets to `50%`.\n\n## Prop Scenarios\n\n:::script label=\"Horizontal before/after with programmatic quick-jump controls\" expected=\"Drag the divider, press Arrow keys, double-click to center, or click any quick-jump preset button\"\nconst daySvg = 'data:image/svg+xml;utf8,' + encodeURIComponent(\n   '<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 360\"><defs><linearGradient id=\"g1\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#38bdf8\"/><stop offset=\"100%\" stop-color=\"#e0f2fe\"/></linearGradient></defs><rect width=\"640\" height=\"360\" fill=\"url(#g1)\"/><circle cx=\"510\" cy=\"84\" r=\"38\" fill=\"#fde047\"/><path d=\"M0 280 L180 150 L340 260 L480 160 L640 270 L640 360 L0 360 Z\" fill=\"#0284c7\"/><path d=\"M0 315 L140 230 L290 300 L440 220 L640 310 L640 360 L0 360 Z\" fill=\"#0369a1\"/></svg>'\n);\n\nconst nightSvg = 'data:image/svg+xml;utf8,' + encodeURIComponent(\n   '<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 360\"><defs><linearGradient id=\"g2\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#0f172a\"/><stop offset=\"100%\" stop-color=\"#1e293b\"/></linearGradient></defs><rect width=\"640\" height=\"360\" fill=\"url(#g2)\"/><circle cx=\"510\" cy=\"84\" r=\"32\" fill=\"#e2e8f0\"/><circle cx=\"120\" cy=\"60\" r=\"2\" fill=\"#fff\"/><circle cx=\"240\" cy=\"90\" r=\"2\" fill=\"#fff\"/><circle cx=\"360\" cy=\"45\" r=\"2.5\" fill=\"#fff\"/><path d=\"M0 280 L180 150 L340 260 L480 160 L640 270 L640 360 L0 360 Z\" fill=\"#1e1b4b\"/><path d=\"M0 315 L140 230 L290 300 L440 220 L640 310 L640 360 L0 360 Z\" fill=\"#0f172a\"/></svg>'\n);\n\nconst readout = document.createElement('span');\nreadout.style.cssText = 'font-size:.82rem;font-family:var(--slice-font-mono,monospace);color:var(--font-secondary-color);';\nreadout.textContent = 'Divider: 50%';\n\nconst cmp = await slice.build('ImageCompare', {\n   beforeSrc: daySvg,\n   afterSrc: nightSvg,\n   beforeLabel: 'Daylight',\n   afterLabel: 'Nightfall',\n   position: 50,\n   onPositionChange: (pos) => {\n      readout.textContent = `Divider: ${Math.round(pos)}%`;\n   },\n});\n\nconst controls = document.createElement('div');\ncontrols.style.cssText = 'display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:10px;';\nfor (const pct of [0, 25, 50, 75, 100]) {\n   controls.appendChild(await slice.build('Button', {\n      value: `${pct}%`,\n      size: 'sm',\n      variant: pct === 50 ? 'soft' : 'outlined',\n      onClick: () => cmp.setPosition(pct),\n   }));\n}\ncontrols.appendChild(readout);\n\nconst wrap = document.createElement('div');\nwrap.style.cssText = 'width:100%;max-width:600px;';\nwrap.append(cmp, controls);\nreturn wrap;\n:::\n\n:::script label=\"Vertical split — Wireframe vs Production UI\" expected=\"Drag the handle vertically (top to bottom) to compare a low-fidelity wireframe against the styled interface\"\nconst wireframeSvg = 'data:image/svg+xml;utf8,' + encodeURIComponent(\n   `<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 420\">\n      <rect width=\"640\" height=\"420\" fill=\"#f8fafc\"/>\n      <rect x=\"28\" y=\"24\" width=\"584\" height=\"52\" rx=\"8\" fill=\"#e2e8f0\" stroke=\"#94a3b8\" stroke-dasharray=\"6 4\" stroke-width=\"2\"/>\n      <rect x=\"44\" y=\"40\" width=\"110\" height=\"20\" rx=\"4\" fill=\"#cbd5e1\"/>\n      <rect x=\"480\" y=\"38\" width=\"116\" height=\"24\" rx=\"12\" fill=\"#cbd5e1\"/>\n      <rect x=\"28\" y=\"96\" width=\"176\" height=\"296\" rx=\"8\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\" stroke-width=\"2\"/>\n      <rect x=\"44\" y=\"118\" width=\"120\" height=\"14\" rx=\"4\" fill=\"#cbd5e1\"/>\n      <rect x=\"44\" y=\"148\" width=\"140\" height=\"14\" rx=\"4\" fill=\"#e2e8f0\"/>\n      <rect x=\"44\" y=\"178\" width=\"100\" height=\"14\" rx=\"4\" fill=\"#e2e8f0\"/>\n      <rect x=\"224\" y=\"96\" width=\"388\" height=\"136\" rx=\"8\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-dasharray=\"6 4\" stroke-width=\"2\"/>\n      <rect x=\"244\" y=\"120\" width=\"180\" height=\"22\" rx=\"4\" fill=\"#cbd5e1\"/>\n      <rect x=\"244\" y=\"156\" width=\"320\" height=\"14\" rx=\"4\" fill=\"#e2e8f0\"/>\n      <rect x=\"244\" y=\"182\" width=\"240\" height=\"14\" rx=\"4\" fill=\"#e2e8f0\"/>\n      <rect x=\"224\" y=\"252\" width=\"186\" height=\"140\" rx=\"8\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\" stroke-width=\"2\"/>\n      <rect x=\"426\" y=\"252\" width=\"186\" height=\"140\" rx=\"8\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\" stroke-width=\"2\"/>\n   </svg>`\n);\n\nconst polishedSvg = 'data:image/svg+xml;utf8,' + encodeURIComponent(\n   `<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 420\">\n      <defs>\n         <linearGradient id=\"hero\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#6366f1\"/><stop offset=\"100%\" stop-color=\"#ec4899\"/></linearGradient>\n      </defs>\n      <rect width=\"640\" height=\"420\" fill=\"#0b1120\"/>\n      <rect x=\"28\" y=\"24\" width=\"584\" height=\"52\" rx=\"12\" fill=\"#162032\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n      <rect x=\"44\" y=\"40\" width=\"110\" height=\"20\" rx=\"6\" fill=\"#a78bfa\"/>\n      <rect x=\"480\" y=\"36\" width=\"116\" height=\"28\" rx=\"14\" fill=\"#6366f1\"/>\n      <rect x=\"28\" y=\"96\" width=\"176\" height=\"296\" rx=\"12\" fill=\"#111827\" stroke=\"#1f2937\" stroke-width=\"1.5\"/>\n      <rect x=\"44\" y=\"118\" width=\"120\" height=\"14\" rx=\"4\" fill=\"#38bdf8\"/>\n      <rect x=\"44\" y=\"148\" width=\"140\" height=\"14\" rx=\"4\" fill=\"#334155\"/>\n      <rect x=\"44\" y=\"178\" width=\"100\" height=\"14\" rx=\"4\" fill=\"#334155\"/>\n      <rect x=\"224\" y=\"96\" width=\"388\" height=\"136\" rx=\"14\" fill=\"url(#hero)\"/>\n      <rect x=\"244\" y=\"120\" width=\"180\" height=\"22\" rx=\"6\" fill=\"#ffffff\"/>\n      <rect x=\"244\" y=\"156\" width=\"320\" height=\"14\" rx=\"4\" fill=\"rgba(255,255,255,0.72)\"/>\n      <rect x=\"244\" y=\"182\" width=\"240\" height=\"14\" rx=\"4\" fill=\"rgba(255,255,255,0.52)\"/>\n      <rect x=\"224\" y=\"252\" width=\"186\" height=\"140\" rx=\"12\" fill=\"#162032\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n      <rect x=\"426\" y=\"252\" width=\"186\" height=\"140\" rx=\"12\" fill=\"#162032\" stroke=\"#334155\" stroke-width=\"1.5\"/>\n      <circle cx=\"272\" cy=\"306\" r=\"24\" fill=\"#10b981\"/>\n      <circle cx=\"474\" cy=\"306\" r=\"24\" fill=\"#f59e0b\"/>\n   </svg>`\n);\n\nconst cmp = await slice.build('ImageCompare', {\n   beforeSrc: wireframeSvg,\n   afterSrc: polishedSvg,\n   beforeLabel: 'Wireframe',\n   afterLabel: 'Production UI',\n   orientation: 'vertical',\n   aspectRatio: '16 / 10',\n   position: 45,\n});\n\nconst wrap = document.createElement('div');\nwrap.style.cssText = 'width:100%;max-width:580px;';\nwrap.appendChild(cmp);\nreturn wrap;\n:::\n\n:::script label=\"Photo color grading (RAW vs HDR) with 10% keyboard step\" expected=\"Compare flat RAW exposure against color-graded output; focus the handle and press ArrowLeft/ArrowRight to step by 10%\"\nconst rawSvg = 'data:image/svg+xml;utf8,' + encodeURIComponent(\n   `<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 400\">\n      <defs><linearGradient id=\"r\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#94a3b8\"/><stop offset=\"100%\" stop-color=\"#cbd5e1\"/></linearGradient></defs>\n      <rect width=\"640\" height=\"400\" fill=\"url(#r)\"/>\n      <circle cx=\"460\" cy=\"110\" r=\"56\" fill=\"#e2e8f0\"/>\n      <path d=\"M0 300 L170 175 L340 285 L500 165 L640 265 L640 400 L0 400 Z\" fill=\"#64748b\"/>\n      <path d=\"M0 340 L220 245 L430 335 L640 250 L640 400 L0 400 Z\" fill=\"#475569\"/>\n   </svg>`\n);\n\nconst gradedSvg = 'data:image/svg+xml;utf8,' + encodeURIComponent(\n   `<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 400\">\n      <defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#312e81\"/><stop offset=\"52%\" stop-color=\"#db2777\"/><stop offset=\"100%\" stop-color=\"#f97316\"/></linearGradient></defs>\n      <rect width=\"640\" height=\"400\" fill=\"url(#g)\"/>\n      <circle cx=\"460\" cy=\"110\" r=\"56\" fill=\"#fef08a\"/>\n      <circle cx=\"460\" cy=\"110\" r=\"88\" fill=\"#fef08a\" opacity=\"0.22\"/>\n      <path d=\"M0 300 L170 175 L340 285 L500 165 L640 265 L640 400 L0 400 Z\" fill=\"#1e1b4b\"/>\n      <path d=\"M0 340 L220 245 L430 335 L640 250 L640 400 L0 400 Z\" fill=\"#0f172a\"/>\n   </svg>`\n);\n\nconst cmp = await slice.build('ImageCompare', {\n   beforeSrc: rawSvg,\n   afterSrc: gradedSvg,\n   beforeLabel: 'RAW Flat',\n   afterLabel: 'Color Graded',\n   aspectRatio: '16 / 10',\n   position: 35,\n   step: 10,\n});\n\nconst wrap = document.createElement('div');\nwrap.style.cssText = 'width:100%;max-width:580px;';\nwrap.appendChild(cmp);\nreturn wrap;\n:::\n\n:::script label=\"Design system skin comparison & locked (disabled) state\" expected=\"Compare two token skins side by side (Default vs Sticker Book), and toggle the disabled state to lock the divider\"\nconst cleanSkin = 'data:image/svg+xml;utf8,' + encodeURIComponent(\n   `<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 360\">\n      <rect width=\"640\" height=\"360\" fill=\"#fefbff\"/>\n      <rect x=\"64\" y=\"48\" width=\"512\" height=\"264\" rx=\"18\" fill=\"#ffffff\" stroke=\"#e2e8f0\" stroke-width=\"1.5\"/>\n      <rect x=\"96\" y=\"84\" width=\"180\" height=\"24\" rx=\"6\" fill=\"#1a0b2e\"/>\n      <rect x=\"96\" y=\"122\" width=\"380\" height=\"14\" rx=\"4\" fill=\"#94a3b8\"/>\n      <rect x=\"96\" y=\"150\" width=\"320\" height=\"14\" rx=\"4\" fill=\"#cbd5e1\"/>\n      <rect x=\"96\" y=\"218\" width=\"150\" height=\"44\" rx=\"10\" fill=\"#9333ea\"/>\n      <rect x=\"262\" y=\"218\" width=\"150\" height=\"44\" rx=\"10\" fill=\"#f3e8ff\" stroke=\"#d8b4fe\" stroke-width=\"1.5\"/>\n   </svg>`\n);\n\nconst stickerSkin = 'data:image/svg+xml;utf8,' + encodeURIComponent(\n   `<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 640 360\">\n      <rect width=\"640\" height=\"360\" fill=\"#fffdf7\"/>\n      <rect x=\"70\" y=\"54\" width=\"512\" height=\"264\" rx=\"16\" fill=\"#1e293b\"/>\n      <rect x=\"64\" y=\"48\" width=\"512\" height=\"264\" rx=\"16\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"3\"/>\n      <rect x=\"96\" y=\"84\" width=\"180\" height=\"24\" rx=\"6\" fill=\"#1e293b\"/>\n      <rect x=\"96\" y=\"122\" width=\"380\" height=\"14\" rx=\"4\" fill=\"#475569\"/>\n      <rect x=\"96\" y=\"150\" width=\"320\" height=\"14\" rx=\"4\" fill=\"#64748b\"/>\n      <rect x=\"100\" y=\"222\" width=\"150\" height=\"44\" rx=\"12\" fill=\"#1e293b\"/>\n      <rect x=\"96\" y=\"218\" width=\"150\" height=\"44\" rx=\"12\" fill=\"#ff6b4a\" stroke=\"#1e293b\" stroke-width=\"2.5\"/>\n      <rect x=\"266\" y=\"222\" width=\"150\" height=\"44\" rx=\"12\" fill=\"#1e293b\"/>\n      <rect x=\"262\" y=\"218\" width=\"150\" height=\"44\" rx=\"12\" fill=\"#fde047\" stroke=\"#1e293b\" stroke-width=\"2.5\"/>\n   </svg>`\n);\n\nconst cmp = await slice.build('ImageCompare', {\n   beforeSrc: cleanSkin,\n   afterSrc: stickerSkin,\n   beforeLabel: 'Default Theme',\n   afterLabel: 'Sticker Book Skin',\n   position: 52,\n});\n\nconst toggle = await slice.build('Switch', {\n   label: 'Lock divider (disabled)',\n   checked: false,\n   onChange: (checked) => {\n      cmp.disabled = checked;\n      cmp.querySelector('.slice_image_compare')?.classList.toggle('is-disabled', checked);\n   },\n});\n\nconst wrap = document.createElement('div');\nwrap.style.cssText = 'display:flex;flex-direction:column;gap:10px;width:100%;max-width:600px;';\nwrap.append(cmp, toggle);\nreturn wrap;\n:::\n\n## Best Practices\n\n- Use matching dimensions or aspect ratios for `beforeSrc` and `afterSrc` so visual landmarks line up cleanly across the split line.\n- Provide descriptive `beforeAlt` and `afterAlt` text for screen readers, and concise `beforeLabel`/`afterLabel` badges when the difference isn't self-evident.\n- Use `orientation: 'vertical'` for tall mobile layouts or top-to-bottom architectural/UI reveals.\n\n:::related\n- [Image](/docs/display/image) - Responsive `<picture>` image component with presets, placeholders, and Lightbox zoom.\n- [ImageCropper](/docs/display/image-cropper) - Studio canvas cropper with corner resize, straighten, flip, and Blob export.\n- [Lightbox](/docs/display/lightbox) - Full-screen image gallery viewer with zoom and keyboard navigation.\n- [Slider](/docs/input/slider) - Standalone range slider for numeric controls.\n:::\n";
    if (true) {
      await this.setupCopyButton();
    }
      {
         const container = this.querySelector('[data-block-id="doc-block-1"]');
         if (container) {
            const code = await slice.build('CodeVisualizer', {
               value: "const compare = await slice.build('ImageCompare', {\n   beforeSrc: '/images/day.jpg',\n   afterSrc: '/images/night.jpg',\n   beforeLabel: 'Before',\n   afterLabel: 'After',\n   position: 50,\n   onPositionChange: (pos) => console.log(`Split at ${pos}%`),\n});",
               language: "javascript"
            });
            if ("Compare before and after images") {
               const label = document.createElement('div');
               label.classList.add('code-block-title');
               label.textContent = "Compare before and after images";
               container.appendChild(label);
            }
            container.appendChild(code);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-6"]');
         if (container) {
            const items = [{"title":"Image","path":"/docs/display/image","text":"Responsive <picture> image component with presets, placeholders, and Lightbox zoom."},{"title":"ImageCropper","path":"/docs/display/image-cropper","text":"Studio canvas cropper with corner resize, straighten, flip, and Blob export."},{"title":"Lightbox","path":"/docs/display/lightbox","text":"Full-screen image gallery viewer with zoom and keyboard navigation."},{"title":"Slider","path":"/docs/input/slider","text":"Standalone range slider for numeric controls."}];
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
         const container = this.querySelector('[data-block-id="doc-block-7"]');
         if (container) {
            let props = {};
            if ("{\"props\":[{\"path\":\"beforeSrc\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"afterSrc\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"beforeAlt\",\"type\":\"string\",\"required\":false,\"default\":\"Before\",\"allowedValues\":[]},{\"path\":\"afterAlt\",\"type\":\"string\",\"required\":false,\"default\":\"After\",\"allowedValues\":[]},{\"path\":\"beforeLabel\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"afterLabel\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"position\",\"type\":\"number\",\"required\":false,\"default\":\"50\",\"allowedValues\":[]},{\"path\":\"orientation\",\"type\":\"string\",\"required\":false,\"default\":\"horizontal\",\"allowedValues\":[\"horizontal\",\"vertical\"]},{\"path\":\"aspectRatio\",\"type\":\"string\",\"required\":false,\"default\":\"16 / 9\",\"allowedValues\":[]},{\"path\":\"step\",\"type\":\"number\",\"required\":false,\"default\":\"5\",\"allowedValues\":[]},{\"path\":\"disabled\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"onPositionChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}") {
               try {
                  props = JSON.parse("{\"props\":[{\"path\":\"beforeSrc\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"afterSrc\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"beforeAlt\",\"type\":\"string\",\"required\":false,\"default\":\"Before\",\"allowedValues\":[]},{\"path\":\"afterAlt\",\"type\":\"string\",\"required\":false,\"default\":\"After\",\"allowedValues\":[]},{\"path\":\"beforeLabel\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"afterLabel\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"position\",\"type\":\"number\",\"required\":false,\"default\":\"50\",\"allowedValues\":[]},{\"path\":\"orientation\",\"type\":\"string\",\"required\":false,\"default\":\"horizontal\",\"allowedValues\":[\"horizontal\",\"vertical\"]},{\"path\":\"aspectRatio\",\"type\":\"string\",\"required\":false,\"default\":\"16 / 9\",\"allowedValues\":[]},{\"path\":\"step\",\"type\":\"number\",\"required\":false,\"default\":\"5\",\"allowedValues\":[]},{\"path\":\"disabled\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"onPositionChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}");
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
      () => slice.build("ImageCompare", props),
      () => slice.build("Switch", props)
    ];
  }
}

customElements.define('slice-imagecomparedocumentation', ImageCompareDocumentation);
