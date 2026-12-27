export default class IconDocumentation extends HTMLElement {
  constructor(props) {
    super();
    slice.attachTemplate(this);
    slice.controller.setComponentProps(this, props);
     this.debuggerProps = [];
     this._inlineLinks = [];
     this.scriptScenarios = [
    {
      label: "Semantic colour",
      expected: "the same icon tinted by meaning",
      kind: "script",
      content: "const meanings = [\n  ['Primary', 'var(--primary-color)'],\n  ['Secondary', 'var(--secondary-color)'],\n  ['Success', 'var(--success-color)'],\n  ['Warning', 'var(--warning-color)'],\n  ['Danger', 'var(--danger-color)'],\n  ['Muted', 'var(--font-secondary-color)'],\n];\n\nconst host = document.createElement('div');\nhost.style.cssText = 'display:flex;gap:1.5rem;align-items:center;flex-wrap:wrap;padding:1rem;';\n\nfor (const [label, color] of meanings) {\n  const box = document.createElement('div');\n  box.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:6px;';\n  box.appendChild(await slice.build('Icon', { name: 'bell', size: 'large', color }));\n  const tag = document.createElement('span');\n  tag.textContent = label;\n  tag.style.cssText = 'font-size:.65em;color:var(--font-secondary-color);';\n  box.appendChild(tag);\n  host.appendChild(box);\n}\nreturn host;",
      run: async function (component, slice, document, mount) {
const meanings = [
  ['Primary', 'var(--primary-color)'],
  ['Secondary', 'var(--secondary-color)'],
  ['Success', 'var(--success-color)'],
  ['Warning', 'var(--warning-color)'],
  ['Danger', 'var(--danger-color)'],
  ['Muted', 'var(--font-secondary-color)'],
];

const host = document.createElement('div');
host.style.cssText = 'display:flex;gap:1.5rem;align-items:center;flex-wrap:wrap;padding:1rem;';

for (const [label, color] of meanings) {
  const box = document.createElement('div');
  box.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:6px;';
  box.appendChild(await slice.build('Icon', { name: 'bell', size: 'large', color }));
  const tag = document.createElement('span');
  tag.textContent = label;
  tag.style.cssText = 'font-size:.65em;color:var(--font-secondary-color);';
  box.appendChild(tag);
  host.appendChild(box);
}
return host;
}
    },
    {
      label: "Colour and size in context",
      expected: "the same glyph at two sizes, plus a brand mark",
      kind: "script",
      content: "const row = document.createElement('div');\nrow.style.cssText = 'display:flex;gap:2rem;align-items:center;padding:1rem;justify-content:center;';\n\nrow.appendChild(await slice.build('Icon', { name: 'star', size: 'large', color: 'var(--warning-color)' }));\nrow.appendChild(await slice.build('Icon', { name: 'star', size: 'medium', color: 'var(--font-secondary-color)' }));\nrow.appendChild(await slice.build('Icon', { name: 'github', size: 'large', color: 'var(--primary-color)' }));\nreturn row;",
      run: async function (component, slice, document, mount) {
const row = document.createElement('div');
row.style.cssText = 'display:flex;gap:2rem;align-items:center;padding:1rem;justify-content:center;';

row.appendChild(await slice.build('Icon', { name: 'star', size: 'large', color: 'var(--warning-color)' }));
row.appendChild(await slice.build('Icon', { name: 'star', size: 'medium', color: 'var(--font-secondary-color)' }));
row.appendChild(await slice.build('Icon', { name: 'github', size: 'large', color: 'var(--primary-color)' }));
return row;
}
    },
    {
      label: "Size Variants",
      expected: "renders icons at small, medium and large sizes",
      kind: "script",
      content: "const sizes = ['small','medium','large'];\nconst icons = await Promise.all(sizes.map(s => slice.build('Icon', { name: 'cog', size: s, color: 'var(--primary-color)' })));\n\nconst host = document.createElement('div');\nhost.style.cssText = 'display:flex;gap:1.5rem;align-items:flex-end;padding:1rem;justify-content:center;';\n\nsizes.forEach((s, i) => {\n  const box = document.createElement('div');\n  box.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:8px;';\n  box.appendChild(icons[i]);\n  const label = document.createElement('span'); label.textContent = s; label.style.cssText = 'font-size:.65em;color:var(--font-secondary-color);';\n  box.appendChild(label);\n  host.appendChild(box);\n});\nreturn host;",
      run: async function (component, slice, document, mount) {
const sizes = ['small','medium','large'];
const icons = await Promise.all(sizes.map(s => slice.build('Icon', { name: 'cog', size: s, color: 'var(--primary-color)' })));

const host = document.createElement('div');
host.style.cssText = 'display:flex;gap:1.5rem;align-items:flex-end;padding:1rem;justify-content:center;';

sizes.forEach((s, i) => {
  const box = document.createElement('div');
  box.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:8px;';
  box.appendChild(icons[i]);
  const label = document.createElement('span'); label.textContent = s; label.style.cssText = 'font-size:.65em;color:var(--font-secondary-color);';
  box.appendChild(label);
  host.appendChild(box);
});
return host;
}
    },
    {
      label: "Custom Color",
      expected: "renders icon with custom hex color",
      kind: "script",
      content: "const icon = await slice.build('Icon', { name: 'heart', size: 'large', color: '#ef4444' });\n\nconst host = document.createElement('div');\nhost.style.cssText = 'display:flex;align-items:center;padding:1rem;justify-content:center;';\nconst box = document.createElement('div');\nbox.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:8px;padding:1rem 2rem;border-radius:8px;background:color-mix(in srgb,var(--primary-background-color) 95%,#ef4444);border:1px solid color-mix(in srgb,#ef4444 20%,transparent);';\nbox.appendChild(icon);\nconst label = document.createElement('span'); label.textContent = '#ef4444'; label.style.cssText = 'font-size:.65em;color:var(--font-secondary-color);font-family:monospace;';\nbox.appendChild(label);\nhost.appendChild(box);\nreturn host;",
      run: async function (component, slice, document, mount) {
const icon = await slice.build('Icon', { name: 'heart', size: 'large', color: '#ef4444' });

const host = document.createElement('div');
host.style.cssText = 'display:flex;align-items:center;padding:1rem;justify-content:center;';
const box = document.createElement('div');
box.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:8px;padding:1rem 2rem;border-radius:8px;background:color-mix(in srgb,var(--primary-background-color) 95%,#ef4444);border:1px solid color-mix(in srgb,#ef4444 20%,transparent);';
box.appendChild(icon);
const label = document.createElement('span'); label.textContent = '#ef4444'; label.style.cssText = 'font-size:.65em;color:var(--font-secondary-color);font-family:monospace;';
box.appendChild(label);
host.appendChild(box);
return host;
}
    },
    {
      label: "Brand & Social Icons",
      expected: "20 brand icons in a responsive grid",
      kind: "script",
      content: "const brands = ['apple','discord','dribbble','dropbox','facebook','github','google','linkedin','stackoverflow','twitter','X','youtube','css','html','javascript','npm','react','vue','tailwind','flowbite'];\nconst container = document.createElement('div');\ncontainer.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:10px;padding:4px;';\n\nfor (const name of brands) {\n  const icon = await slice.build('Icon', { name, size:'24px', color:'var(--font-primary-color)' });\n  const cell = document.createElement('div');\n  cell.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 4px;border-radius:8px;background:color-mix(in srgb,var(--primary-background-color) 96%,var(--primary-color));border:1px solid color-mix(in srgb,var(--primary-color)10%,transparent);';\n  cell.appendChild(icon);\n  const label = document.createElement('span'); label.textContent = name; label.style.cssText = 'font-size:.5em;color:var(--font-secondary-color);text-align:center;overflow:hidden;text-overflow:ellipsis;max-width:100%;white-space:nowrap;';\n  cell.appendChild(label);\n  container.appendChild(cell);\n}\nreturn container;",
      run: async function (component, slice, document, mount) {
const brands = ['apple','discord','dribbble','dropbox','facebook','github','google','linkedin','stackoverflow','twitter','X','youtube','css','html','javascript','npm','react','vue','tailwind','flowbite'];
const container = document.createElement('div');
container.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:10px;padding:4px;';

for (const name of brands) {
  const icon = await slice.build('Icon', { name, size:'24px', color:'var(--font-primary-color)' });
  const cell = document.createElement('div');
  cell.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 4px;border-radius:8px;background:color-mix(in srgb,var(--primary-background-color) 96%,var(--primary-color));border:1px solid color-mix(in srgb,var(--primary-color)10%,transparent);';
  cell.appendChild(icon);
  const label = document.createElement('span'); label.textContent = name; label.style.cssText = 'font-size:.5em;color:var(--font-secondary-color);text-align:center;overflow:hidden;text-overflow:ellipsis;max-width:100%;white-space:nowrap;';
  cell.appendChild(label);
  container.appendChild(cell);
}
return container;
}
    },
    {
      label: "UI & Navigation Icons",
      expected: "common navigation and interface icons in a grid",
      kind: "script",
      content: "const uis = ['search','home','bars','grid','list','close','plus','minus','filter','upload','download','zoom-in','zoom-out','shuffle','sort','refresh','undo','redo','pen','edit','trash-bin','bookmark','flag','star','heart','clock','cog','map-pin','lock','lock-open','bell','eye','palette'];\nconst container = document.createElement('div');\ncontainer.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(56px,1fr));gap:8px;padding:4px;';\n\nfor (const name of uis) {\n  const icon = await slice.build('Icon', { name, size:'20px', color:'var(--font-primary-color)' });\n  const cell = document.createElement('div');\n  cell.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 4px;border-radius:6px;background:color-mix(in srgb,var(--primary-background-color) 95%,var(--secondary-color));border:1px solid color-mix(in srgb,var(--secondary-color)10%,transparent);';\n  cell.appendChild(icon);\n  const label = document.createElement('span'); label.textContent = name; label.style.cssText = 'font-size:.45em;color:var(--font-secondary-color);text-align:center;overflow:hidden;text-overflow:ellipsis;max-width:100%;white-space:nowrap;';\n  cell.appendChild(label);\n  container.appendChild(cell);\n}\nreturn container;",
      run: async function (component, slice, document, mount) {
const uis = ['search','home','bars','grid','list','close','plus','minus','filter','upload','download','zoom-in','zoom-out','shuffle','sort','refresh','undo','redo','pen','edit','trash-bin','bookmark','flag','star','heart','clock','cog','map-pin','lock','lock-open','bell','eye','palette'];
const container = document.createElement('div');
container.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(56px,1fr));gap:8px;padding:4px;';

for (const name of uis) {
  const icon = await slice.build('Icon', { name, size:'20px', color:'var(--font-primary-color)' });
  const cell = document.createElement('div');
  cell.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 4px;border-radius:6px;background:color-mix(in srgb,var(--primary-background-color) 95%,var(--secondary-color));border:1px solid color-mix(in srgb,var(--secondary-color)10%,transparent);';
  cell.appendChild(icon);
  const label = document.createElement('span'); label.textContent = name; label.style.cssText = 'font-size:.45em;color:var(--font-secondary-color);text-align:center;overflow:hidden;text-overflow:ellipsis;max-width:100%;white-space:nowrap;';
  cell.appendChild(label);
  container.appendChild(cell);
}
return container;
}
    },
    {
      label: "Media, Files & Dev Icons",
      expected: "media playback, file management and development icons",
      kind: "script",
      content: "const items = ['play','pause','circle-pause','forward-step','backward-step','camera-photo','video-camera','microphone','headphones','volume-down','volume-up','clapperboard-play','file','file-code','file-pdf','file-image','file-zip','folder','folder-open','cloud-arrow-up','database','terminal','code','code-branch','code-fork','code-merge','bug','atom'];\nconst container = document.createElement('div');\ncontainer.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(56px,1fr));gap:8px;padding:4px;';\n\nfor (const name of items) {\n  const icon = await slice.build('Icon', { name, size:'20px', color:'var(--font-primary-color)' });\n  const cell = document.createElement('div');\n  cell.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 4px;border-radius:6px;background:color-mix(in srgb,var(--primary-background-color) 95%,var(--tertiary-background-color));border:1px solid color-mix(in srgb,var(--primary-color)8%,transparent);';\n  cell.appendChild(icon);\n  const label = document.createElement('span'); label.textContent = name; label.style.cssText = 'font-size:.45em;color:var(--font-secondary-color);text-align:center;overflow:hidden;text-overflow:ellipsis;max-width:100%;white-space:nowrap;';\n  cell.appendChild(label);\n  container.appendChild(cell);\n}\nreturn container;",
      run: async function (component, slice, document, mount) {
const items = ['play','pause','circle-pause','forward-step','backward-step','camera-photo','video-camera','microphone','headphones','volume-down','volume-up','clapperboard-play','file','file-code','file-pdf','file-image','file-zip','folder','folder-open','cloud-arrow-up','database','terminal','code','code-branch','code-fork','code-merge','bug','atom'];
const container = document.createElement('div');
container.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(56px,1fr));gap:8px;padding:4px;';

for (const name of items) {
  const icon = await slice.build('Icon', { name, size:'20px', color:'var(--font-primary-color)' });
  const cell = document.createElement('div');
  cell.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 4px;border-radius:6px;background:color-mix(in srgb,var(--primary-background-color) 95%,var(--tertiary-background-color));border:1px solid color-mix(in srgb,var(--primary-color)8%,transparent);';
  cell.appendChild(icon);
  const label = document.createElement('span'); label.textContent = name; label.style.cssText = 'font-size:.45em;color:var(--font-secondary-color);text-align:center;overflow:hidden;text-overflow:ellipsis;max-width:100%;white-space:nowrap;';
  cell.appendChild(label);
  container.appendChild(cell);
}
return container;
}
    },
    {
      label: "Expressions & Objects",
      expected: "faces, commerce, weather and miscellaneous icons",
      kind: "script",
      content: "const misc = ['face-grin','face-laugh','face-explode','face-grin-stars','fire','lightbulb','rocket','gift-box','truck','cart','credit-card','cash','receipt','store','tag','ticket','wallet','moon','sun','globe','paper-plane','envelope','message-dots','phone','building','landmark','briefcase','scale-balanced','brain','wand-magic-sparkles'];\nconst container = document.createElement('div');\ncontainer.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(56px,1fr));gap:8px;padding:4px;';\n\nfor (const name of misc) {\n  const icon = await slice.build('Icon', { name, size:'20px', color:'var(--font-primary-color)' });\n  const cell = document.createElement('div');\n  cell.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 4px;border-radius:6px;background:color-mix(in srgb,var(--primary-background-color) 96%,var(--warning-color));border:1px solid color-mix(in srgb,var(--warning-color)10%,transparent);';\n  cell.appendChild(icon);\n  const label = document.createElement('span'); label.textContent = name; label.style.cssText = 'font-size:.45em;color:var(--font-secondary-color);text-align:center;overflow:hidden;text-overflow:ellipsis;max-width:100%;white-space:nowrap;';\n  cell.appendChild(label);\n  container.appendChild(cell);\n}\nreturn container;",
      run: async function (component, slice, document, mount) {
const misc = ['face-grin','face-laugh','face-explode','face-grin-stars','fire','lightbulb','rocket','gift-box','truck','cart','credit-card','cash','receipt','store','tag','ticket','wallet','moon','sun','globe','paper-plane','envelope','message-dots','phone','building','landmark','briefcase','scale-balanced','brain','wand-magic-sparkles'];
const container = document.createElement('div');
container.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(56px,1fr));gap:8px;padding:4px;';

for (const name of misc) {
  const icon = await slice.build('Icon', { name, size:'20px', color:'var(--font-primary-color)' });
  const cell = document.createElement('div');
  cell.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 4px;border-radius:6px;background:color-mix(in srgb,var(--primary-background-color) 96%,var(--warning-color));border:1px solid color-mix(in srgb,var(--warning-color)10%,transparent);';
  cell.appendChild(icon);
  const label = document.createElement('span'); label.textContent = name; label.style.cssText = 'font-size:.45em;color:var(--font-secondary-color);text-align:center;overflow:hidden;text-overflow:ellipsis;max-width:100%;white-space:nowrap;';
  cell.appendChild(label);
  container.appendChild(cell);
}
return container;
}
    },
    {
      label: "Every icon, searchable",
      expected: "291 cells; type to filter, or narrow by source",
      kind: "script",
      content: "const NAMES = [\"address-book\",\"adjustments-horizontal\",\"adjustments-vertical\",\"align-center\",\"angle-down\",\"angle-left\",\"angle-right\",\"angle-up\",\"annotation\",\"apple\",\"archive\",\"archive-arrow-down\",\"arrow-down\",\"arrow-down-to-bracket\",\"arrow-left\",\"arrow-left-to-bracket\",\"arrow-right\",\"arrow-right-alt\",\"arrow-right-to-bracket\",\"arrow-sort-letters\",\"arrow-up\",\"arrow-up-down\",\"arrow-up-from-bracket\",\"arrow-up-right-down-left\",\"arrow-up-right-from-square\",\"arrows-repeat\",\"arrows-repeat-count\",\"atom\",\"backward-step\",\"badge-check\",\"bars\",\"bars-from-left\",\"bell\",\"bell-active\",\"bell-active-alt\",\"bell-ring\",\"blender-phone\",\"book\",\"book-open\",\"bookmark\",\"brain\",\"briefcase\",\"bug\",\"building\",\"bullhorn\",\"calendar-edit\",\"calendar-month\",\"calendar-plus\",\"calendar-week\",\"camera-photo\",\"caption\",\"caret-down\",\"caret-left\",\"caret-right\",\"caret-sort\",\"caret-up\",\"cart\",\"cart-plus\",\"cart-plus-alt\",\"cash\",\"chart\",\"chart-line-down\",\"chart-line-up\",\"chart-mixed\",\"chart-mixed-dollar\",\"chart-pie\",\"check\",\"check-circle\",\"check-plus-circle\",\"chevron-double-down\",\"chevron-double-left\",\"chevron-double-right\",\"chevron-double-up\",\"chevron-down\",\"chevron-left\",\"chevron-right\",\"chevron-sort\",\"chevron-up\",\"circle-pause\",\"circle-plus\",\"clapperboard-play\",\"clipboard\",\"clipboard-check\",\"clipboard-list\",\"clock\",\"close\",\"close-circle\",\"cloud-arrow-up\",\"code\",\"code-branch\",\"code-fork\",\"code-merge\",\"code-pull-request\",\"cog\",\"column\",\"command\",\"compress\",\"computer-speaker\",\"credit-card\",\"css\",\"database\",\"desktop-pc\",\"discord\",\"dna\",\"dollar\",\"dots-horizontal\",\"dots-vertical\",\"download\",\"draw-square\",\"dribbble\",\"dropbox\",\"edit\",\"envelope\",\"envelope-open\",\"euro\",\"exclamation-circle\",\"expand\",\"eye\",\"eye-slash\",\"face-explode\",\"face-grin\",\"face-grin-stars\",\"face-laugh\",\"facebook\",\"file\",\"file-chart-bar\",\"file-check\",\"file-circle-plus\",\"file-clone\",\"file-code\",\"file-copy\",\"file-copy-alt\",\"file-csv\",\"file-export\",\"file-image\",\"file-import\",\"file-invoice\",\"file-lines\",\"file-music\",\"file-paste\",\"file-pdf\",\"file-pen\",\"file-ppt\",\"file-search\",\"file-shield\",\"file-video\",\"file-word\",\"file-zip\",\"filter\",\"fingerprint\",\"fire\",\"flag\",\"flowbite\",\"folder\",\"folder-arrow-right\",\"folder-duplicate\",\"folder-open\",\"folder-plus\",\"forward\",\"forward-step\",\"gift-box\",\"github\",\"globe\",\"google\",\"grid\",\"grid-plus\",\"headphones\",\"heart\",\"home\",\"hourglass\",\"html\",\"image\",\"inbox\",\"inbox-full\",\"indent\",\"info-circle\",\"javascript\",\"keyboard\",\"label\",\"landmark\",\"layers\",\"letter-bold\",\"letter-italic\",\"letter-underline\",\"life-saver\",\"lightbulb\",\"link\",\"linkedin\",\"list\",\"list-music\",\"lock\",\"lock-open\",\"lock-time\",\"mail-box\",\"map-pin\",\"map-pin-alt\",\"message-caption\",\"message-dots\",\"messages\",\"microphone\",\"minimize\",\"minus\",\"mobile-phone\",\"moon\",\"newspaper\",\"npm\",\"ordered-list\",\"outdent\",\"palette\",\"paper-clip\",\"paper-plane\",\"paragraph\",\"pause\",\"pen\",\"pen-nib\",\"phone\",\"play\",\"plus\",\"printer\",\"profile-card\",\"question-circle\",\"quote\",\"react\",\"receipt\",\"rectangle-list\",\"redo\",\"refresh\",\"reply\",\"reply-all\",\"restore-window\",\"rocket\",\"ruler-combined\",\"sale-percent\",\"scale-balanced\",\"search\",\"share-all\",\"share-nodes\",\"shield\",\"shield-check\",\"shopping-bag\",\"shuffle\",\"singleSlice\",\"sliceJs\",\"sliceLogo\",\"slicePizza\",\"sort\",\"sort-horizontal\",\"stackoverflow\",\"star\",\"star-half\",\"star-half-stroke\",\"store\",\"sun\",\"swatchbook\",\"table-column\",\"table-row\",\"tablet\",\"tag\",\"tailwind\",\"terminal\",\"text-size\",\"text-slash\",\"thumbs-down\",\"thumbs-up\",\"ticket\",\"trash-bin\",\"truck\",\"twitter\",\"undo\",\"upload\",\"user\",\"user-add\",\"user-circle\",\"user-edit\",\"user-headset\",\"user-remove\",\"user-settings\",\"users\",\"users-group\",\"video-camera\",\"volume-down\",\"volume-up\",\"vue\",\"wallet\",\"wand-magic-sparkles\",\"window\",\"window-restore\",\"X\",\"youtube\",\"zoom-in\",\"zoom-out\"];\nconst SOURCE = {\"address-book\":\"contact\",\"adjustments-horizontal\":\"sliders-horizontal\",\"adjustments-vertical\":\"sliders-vertical\",\"align-center\":\"align-center-horizontal\",\"angle-down\":\"chevron-down\",\"angle-left\":\"chevron-left\",\"angle-right\":\"chevron-right\",\"angle-up\":\"chevron-up\",\"annotation\":\"message-square-text\",\"archive-arrow-down\":\"archive-restore\",\"arrow-down-to-bracket\":\"corner-down-right\",\"arrow-left-to-bracket\":\"corner-left-down\",\"arrow-right-alt\":\"move-right\",\"arrow-right-to-bracket\":\"corner-right-down\",\"arrow-sort-letters\":\"arrow-down-a-z\",\"arrow-up-from-bracket\":\"corner-left-up\",\"arrow-up-right-down-left\":\"shuffle\",\"arrow-up-right-from-square\":\"corner-up-right\",\"arrows-repeat\":\"refresh-cw\",\"arrows-repeat-count\":\"repeat-1\",\"backward-step\":\"skip-back\",\"bars\":\"menu\",\"bars-from-left\":\"panel-left\",\"bell-active\":\"bell-ring\",\"bell-active-alt\":\"bell\",\"blender-phone\":\"phone-call\",\"bullhorn\":\"megaphone\",\"calendar-edit\":\"calendar-cog\",\"calendar-month\":\"calendar\",\"calendar-week\":\"calendar-days\",\"camera-photo\":\"camera\",\"caption\":\"captions\",\"caret-down\":\"chevron-down\",\"caret-left\":\"chevron-left\",\"caret-right\":\"chevron-right\",\"caret-sort\":\"chevrons-up-down\",\"caret-up\":\"chevron-up\",\"cart\":\"shopping-cart\",\"cart-plus\":\"shopping-cart\",\"cart-plus-alt\":\"shopping-bag\",\"cash\":\"banknote\",\"chart\":\"chart-column\",\"chart-line-down\":\"trending-down\",\"chart-line-up\":\"trending-up\",\"chart-mixed\":\"chart-no-axes-column\",\"chart-mixed-dollar\":\"badge-dollar-sign\",\"check-circle\":\"circle-check\",\"check-plus-circle\":\"circle-check-big\",\"chevron-double-down\":\"chevrons-down\",\"chevron-double-left\":\"chevrons-left\",\"chevron-double-right\":\"chevrons-right\",\"chevron-double-up\":\"chevrons-up\",\"chevron-sort\":\"chevrons-up-down\",\"clapperboard-play\":\"clapperboard\",\"close\":\"x\",\"close-circle\":\"circle-x\",\"cloud-arrow-up\":\"cloud-upload\",\"code-branch\":\"git-branch\",\"code-fork\":\"git-fork\",\"code-merge\":\"git-merge\",\"code-pull-request\":\"git-pull-request\",\"column\":\"columns-3\",\"compress\":\"shrink\",\"computer-speaker\":\"volume-2\",\"css\":\"legacy mark\",\"desktop-pc\":\"monitor\",\"discord\":\"legacy mark\",\"dollar\":\"dollar-sign\",\"dots-horizontal\":\"ellipsis\",\"dots-vertical\":\"ellipsis-vertical\",\"draw-square\":\"square\",\"dribbble\":\"legacy mark\",\"dropbox\":\"legacy mark\",\"edit\":\"pencil\",\"envelope\":\"mail\",\"envelope-open\":\"mail-open\",\"exclamation-circle\":\"circle-alert\",\"eye-slash\":\"eye-off\",\"face-explode\":\"face-grinning\",\"face-grin\":\"face-grinning\",\"face-grin-stars\":\"face-slightly-smiling\",\"face-laugh\":\"face-slightly-smiling-plus\",\"facebook\":\"legacy mark\",\"file-chart-bar\":\"file-chart-column\",\"file-circle-plus\":\"file-plus\",\"file-clone\":\"copy\",\"file-copy\":\"copy\",\"file-copy-alt\":\"copy-check\",\"file-csv\":\"file-spreadsheet\",\"file-export\":\"file-output\",\"file-import\":\"file-input\",\"file-invoice\":\"receipt\",\"file-lines\":\"file-text\",\"file-paste\":\"clipboard\",\"file-pdf\":\"file-text\",\"file-ppt\":\"file-chart-column\",\"file-shield\":\"shield\",\"file-video\":\"video\",\"file-word\":\"file-type\",\"file-zip\":\"file-archive\",\"filter\":\"list-filter\",\"fingerprint\":\"scan-face\",\"fire\":\"flame\",\"flowbite\":\"legacy mark\",\"folder-arrow-right\":\"folder-symlink\",\"folder-duplicate\":\"folder-plus\",\"forward-step\":\"skip-forward\",\"gift-box\":\"gift\",\"github\":\"legacy mark\",\"google\":\"legacy mark\",\"grid\":\"layout-grid\",\"grid-plus\":\"panel-top\",\"home\":\"house\",\"html\":\"legacy mark\",\"inbox-full\":\"inbox\",\"indent\":\"list-indent-increase\",\"info-circle\":\"info\",\"javascript\":\"legacy mark\",\"label\":\"tag\",\"letter-bold\":\"bold\",\"letter-italic\":\"italic\",\"letter-underline\":\"underline\",\"life-saver\":\"life-buoy\",\"linkedin\":\"legacy mark\",\"lock-time\":\"lock-keyhole\",\"mail-box\":\"mailbox\",\"map-pin-alt\":\"map-pin\",\"message-caption\":\"message-square-text\",\"message-dots\":\"message-circle-more\",\"messages\":\"messages-square\",\"microphone\":\"mic\",\"mobile-phone\":\"smartphone\",\"npm\":\"legacy mark\",\"ordered-list\":\"list-ordered\",\"outdent\":\"list-indent-decrease\",\"paper-clip\":\"paperclip\",\"paper-plane\":\"send\",\"paragraph\":\"pilcrow\",\"pen-nib\":\"pen-tool\",\"profile-card\":\"id-card\",\"question-circle\":\"circle-question-mark\",\"react\":\"legacy mark\",\"rectangle-list\":\"list\",\"refresh\":\"refresh-cw\",\"restore-window\":\"rotate-ccw\",\"ruler-combined\":\"ruler\",\"sale-percent\":\"badge-percent\",\"scale-balanced\":\"scale\",\"share-all\":\"share-2\",\"share-nodes\":\"share-2\",\"singleSlice\":\"legacy mark\",\"sliceJs\":\"legacy mark\",\"sliceLogo\":\"legacy mark\",\"slicePizza\":\"legacy mark\",\"sort\":\"arrow-up-down\",\"sort-horizontal\":\"arrow-down-up\",\"stackoverflow\":\"legacy mark\",\"star-half-stroke\":\"star-half\",\"swatchbook\":\"palette\",\"table-column\":\"table-2\",\"table-row\":\"rows-3\",\"tailwind\":\"legacy mark\",\"text-size\":\"type\",\"text-slash\":\"strikethrough\",\"trash-bin\":\"trash\",\"twitter\":\"legacy mark\",\"user-add\":\"user-plus\",\"user-circle\":\"circle-user\",\"user-edit\":\"user-round-pen\",\"user-headset\":\"headphones\",\"user-remove\":\"user-minus\",\"user-settings\":\"user-cog\",\"users-group\":\"users\",\"video-camera\":\"video\",\"volume-down\":\"volume-1\",\"volume-up\":\"volume-2\",\"vue\":\"legacy mark\",\"wand-magic-sparkles\":\"wand-sparkles\",\"window\":\"app-window\",\"window-restore\":\"copy\",\"X\":\"legacy mark\",\"youtube\":\"legacy mark\"};\n\n// Joins CSS chunks WITH a separator, and the chunks carry no trailing \";\".\n// This is not fussy formatting: a naive chunks.join(\"\") glues two\n// declarations into one invalid rule and the browser drops it silently, which\n// is how this grid first shipped collapsed to a single column.\nconst css = (...chunks) => chunks.filter(Boolean).join(';');\n\nconst host = document.createElement('div');\nhost.style.cssText = 'display:flex;flex-direction:column;gap:12px';\n\nconst count = document.createElement('p');\ncount.style.cssText = 'margin:0;font-size:.8em;color:var(--font-secondary-color)';\n\nconst bar = document.createElement('div');\nbar.style.cssText = 'display:flex;gap:10px;align-items:center;flex-wrap:wrap';\n\nconst search = document.createElement('input');\nsearch.type = 'search';\nsearch.placeholder = 'Filter 291 icons...';\nsearch.setAttribute('aria-label', 'Filter icons by name');\nsearch.style.cssText = css(\n   'flex:1 1 220px;min-width:0;padding:8px 10px',\n   'font:inherit;font-size:.85em',\n   'border:1px solid var(--slice-border,var(--medium-color))',\n   'border-radius:6px',\n   'background:var(--primary-background-color);color:var(--font-primary-color)'\n);\n\nconst FILTERS = [\n   ['all', 'All'],\n   ['lucide', 'Lucide'],\n   ['alias', 'Renamed'],\n   ['legacy mark', 'Marks'],\n];\nconst filters = document.createElement('div');\nfilters.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap';\nlet activeFilter = 'all';\n\nconst grid = document.createElement('div');\ngrid.style.cssText = css(\n   // The row maths that the broken version lost.\n   'display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr))',\n   'gap:8px;padding:4px',\n   'max-height:520px;overflow:auto'\n);\n\nconst paintChip = (chip, on) => {\n   chip.style.background = on ? 'var(--primary-color)' : 'var(--primary-background-color)';\n   chip.style.color = on ? 'var(--primary-color-contrast,#fff)' : 'var(--font-primary-color)';\n};\n\n// async: it awaits slice.build for the glyph.\nconst cellOf = async (name) => {\n   const source = SOURCE[name] || null;\n\n   const cell = document.createElement('button');\n   cell.type = 'button';\n   cell.dataset.name = name;\n   cell.title = source ? name + ' -> ' + source + ' (click to copy)' : name + ' (click to copy)';\n   cell.style.cssText = css(\n      'display:flex;flex-direction:column;align-items:center;gap:6px',\n      'padding:12px 6px;border-radius:8px',\n      'font:inherit;cursor:pointer',\n      'border:1px solid transparent',\n      'background:color-mix(in srgb,var(--primary-background-color) 96%,var(--primary-color))',\n      'color:var(--font-primary-color)'\n   );\n\n   cell.addEventListener('mouseenter', () => {\n      cell.style.borderColor = 'color-mix(in srgb,var(--primary-color) 45%,transparent)';\n   });\n   cell.addEventListener('mouseleave', () => {\n      cell.style.borderColor = 'transparent';\n   });\n   cell.addEventListener('click', async () => {\n      try {\n         await navigator.clipboard.writeText(name);\n         count.textContent = 'Copied \"' + name + '\"';\n      } catch {\n         // Clipboard is permission-gated; the name is right there on screen.\n         count.textContent = name;\n      }\n   });\n\n   const glyph = document.createElement('span');\n   glyph.style.cssText = 'display:flex;align-items:center;justify-content:center;height:26px';\n   glyph.appendChild(await slice.build('Icon', { name, size: '22px' }));\n   cell.appendChild(glyph);\n\n   const tag = document.createElement('span');\n   tag.textContent = name;\n   tag.style.cssText = css(\n      'font-size:.5em;line-height:1.2;text-align:center;max-width:100%',\n      'overflow:hidden;text-overflow:ellipsis;white-space:nowrap',\n      'color:' + (source === 'legacy mark' ? 'var(--primary-color)' : 'var(--font-secondary-color)'),\n      source === 'legacy mark' ? 'font-weight:600' : null\n   );\n   cell.appendChild(tag);\n\n   return cell;\n};\n\nconst matches = () => {\n   const q = search.value.trim().toLowerCase();\n   return NAMES.filter((name) => {\n      const source = SOURCE[name] || null;\n      const bySource =\n         activeFilter === 'all' ||\n         (activeFilter === 'lucide' && source === null) ||\n         (activeFilter === 'alias' && source !== null && source !== 'legacy mark') ||\n         (activeFilter === 'legacy mark' && source === 'legacy mark');\n      if (!bySource) return false;\n      if (!q) return true;\n      // Match the public name AND the Lucide name behind it, so either\n      // spelling finds the icon.\n      return name.toLowerCase().includes(q) || (source || '').toLowerCase().includes(q);\n   });\n};\n\nconst render = async () => {\n   const list = matches();\n   grid.replaceChildren();\n   // Awaited in order so the grid fills top-to-bottom as each glyph resolves.\n   for (const name of list) grid.appendChild(await cellOf(name));\n   count.textContent =\n      list.length === NAMES.length\n         ? NAMES.length + ' icons'\n         : list.length + ' of ' + NAMES.length + ' icons';\n};\n\nfor (const [key, label] of FILTERS) {\n   const chip = document.createElement('button');\n   chip.type = 'button';\n   chip.textContent = label;\n   chip.dataset.filter = key;\n   chip.setAttribute('aria-pressed', String(key === activeFilter));\n   chip.style.cssText = css(\n      'padding:6px 12px;border-radius:999px',\n      'font:inherit;font-size:.75em;cursor:pointer',\n      'border:1px solid var(--slice-border,var(--medium-color))'\n   );\n   paintChip(chip, key === activeFilter);\n   chip.addEventListener('click', () => {\n      activeFilter = key;\n      for (const other of filters.children) {\n         const on = other.dataset.filter === key;\n         other.setAttribute('aria-pressed', String(on));\n         paintChip(other, on);\n      }\n      render();\n   });\n   filters.appendChild(chip);\n}\n\nbar.appendChild(search);\nbar.appendChild(filters);\n\nhost.appendChild(count);\nhost.appendChild(bar);\nhost.appendChild(grid);\n\nlet timer = null;\nsearch.addEventListener('input', () => {\n   clearTimeout(timer);\n   timer = setTimeout(render, 120);\n});\n\nawait render();\nreturn host;",
      run: async function (component, slice, document, mount) {
const NAMES = ["address-book","adjustments-horizontal","adjustments-vertical","align-center","angle-down","angle-left","angle-right","angle-up","annotation","apple","archive","archive-arrow-down","arrow-down","arrow-down-to-bracket","arrow-left","arrow-left-to-bracket","arrow-right","arrow-right-alt","arrow-right-to-bracket","arrow-sort-letters","arrow-up","arrow-up-down","arrow-up-from-bracket","arrow-up-right-down-left","arrow-up-right-from-square","arrows-repeat","arrows-repeat-count","atom","backward-step","badge-check","bars","bars-from-left","bell","bell-active","bell-active-alt","bell-ring","blender-phone","book","book-open","bookmark","brain","briefcase","bug","building","bullhorn","calendar-edit","calendar-month","calendar-plus","calendar-week","camera-photo","caption","caret-down","caret-left","caret-right","caret-sort","caret-up","cart","cart-plus","cart-plus-alt","cash","chart","chart-line-down","chart-line-up","chart-mixed","chart-mixed-dollar","chart-pie","check","check-circle","check-plus-circle","chevron-double-down","chevron-double-left","chevron-double-right","chevron-double-up","chevron-down","chevron-left","chevron-right","chevron-sort","chevron-up","circle-pause","circle-plus","clapperboard-play","clipboard","clipboard-check","clipboard-list","clock","close","close-circle","cloud-arrow-up","code","code-branch","code-fork","code-merge","code-pull-request","cog","column","command","compress","computer-speaker","credit-card","css","database","desktop-pc","discord","dna","dollar","dots-horizontal","dots-vertical","download","draw-square","dribbble","dropbox","edit","envelope","envelope-open","euro","exclamation-circle","expand","eye","eye-slash","face-explode","face-grin","face-grin-stars","face-laugh","facebook","file","file-chart-bar","file-check","file-circle-plus","file-clone","file-code","file-copy","file-copy-alt","file-csv","file-export","file-image","file-import","file-invoice","file-lines","file-music","file-paste","file-pdf","file-pen","file-ppt","file-search","file-shield","file-video","file-word","file-zip","filter","fingerprint","fire","flag","flowbite","folder","folder-arrow-right","folder-duplicate","folder-open","folder-plus","forward","forward-step","gift-box","github","globe","google","grid","grid-plus","headphones","heart","home","hourglass","html","image","inbox","inbox-full","indent","info-circle","javascript","keyboard","label","landmark","layers","letter-bold","letter-italic","letter-underline","life-saver","lightbulb","link","linkedin","list","list-music","lock","lock-open","lock-time","mail-box","map-pin","map-pin-alt","message-caption","message-dots","messages","microphone","minimize","minus","mobile-phone","moon","newspaper","npm","ordered-list","outdent","palette","paper-clip","paper-plane","paragraph","pause","pen","pen-nib","phone","play","plus","printer","profile-card","question-circle","quote","react","receipt","rectangle-list","redo","refresh","reply","reply-all","restore-window","rocket","ruler-combined","sale-percent","scale-balanced","search","share-all","share-nodes","shield","shield-check","shopping-bag","shuffle","singleSlice","sliceJs","sliceLogo","slicePizza","sort","sort-horizontal","stackoverflow","star","star-half","star-half-stroke","store","sun","swatchbook","table-column","table-row","tablet","tag","tailwind","terminal","text-size","text-slash","thumbs-down","thumbs-up","ticket","trash-bin","truck","twitter","undo","upload","user","user-add","user-circle","user-edit","user-headset","user-remove","user-settings","users","users-group","video-camera","volume-down","volume-up","vue","wallet","wand-magic-sparkles","window","window-restore","X","youtube","zoom-in","zoom-out"];
const SOURCE = {"address-book":"contact","adjustments-horizontal":"sliders-horizontal","adjustments-vertical":"sliders-vertical","align-center":"align-center-horizontal","angle-down":"chevron-down","angle-left":"chevron-left","angle-right":"chevron-right","angle-up":"chevron-up","annotation":"message-square-text","archive-arrow-down":"archive-restore","arrow-down-to-bracket":"corner-down-right","arrow-left-to-bracket":"corner-left-down","arrow-right-alt":"move-right","arrow-right-to-bracket":"corner-right-down","arrow-sort-letters":"arrow-down-a-z","arrow-up-from-bracket":"corner-left-up","arrow-up-right-down-left":"shuffle","arrow-up-right-from-square":"corner-up-right","arrows-repeat":"refresh-cw","arrows-repeat-count":"repeat-1","backward-step":"skip-back","bars":"menu","bars-from-left":"panel-left","bell-active":"bell-ring","bell-active-alt":"bell","blender-phone":"phone-call","bullhorn":"megaphone","calendar-edit":"calendar-cog","calendar-month":"calendar","calendar-week":"calendar-days","camera-photo":"camera","caption":"captions","caret-down":"chevron-down","caret-left":"chevron-left","caret-right":"chevron-right","caret-sort":"chevrons-up-down","caret-up":"chevron-up","cart":"shopping-cart","cart-plus":"shopping-cart","cart-plus-alt":"shopping-bag","cash":"banknote","chart":"chart-column","chart-line-down":"trending-down","chart-line-up":"trending-up","chart-mixed":"chart-no-axes-column","chart-mixed-dollar":"badge-dollar-sign","check-circle":"circle-check","check-plus-circle":"circle-check-big","chevron-double-down":"chevrons-down","chevron-double-left":"chevrons-left","chevron-double-right":"chevrons-right","chevron-double-up":"chevrons-up","chevron-sort":"chevrons-up-down","clapperboard-play":"clapperboard","close":"x","close-circle":"circle-x","cloud-arrow-up":"cloud-upload","code-branch":"git-branch","code-fork":"git-fork","code-merge":"git-merge","code-pull-request":"git-pull-request","column":"columns-3","compress":"shrink","computer-speaker":"volume-2","css":"legacy mark","desktop-pc":"monitor","discord":"legacy mark","dollar":"dollar-sign","dots-horizontal":"ellipsis","dots-vertical":"ellipsis-vertical","draw-square":"square","dribbble":"legacy mark","dropbox":"legacy mark","edit":"pencil","envelope":"mail","envelope-open":"mail-open","exclamation-circle":"circle-alert","eye-slash":"eye-off","face-explode":"face-grinning","face-grin":"face-grinning","face-grin-stars":"face-slightly-smiling","face-laugh":"face-slightly-smiling-plus","facebook":"legacy mark","file-chart-bar":"file-chart-column","file-circle-plus":"file-plus","file-clone":"copy","file-copy":"copy","file-copy-alt":"copy-check","file-csv":"file-spreadsheet","file-export":"file-output","file-import":"file-input","file-invoice":"receipt","file-lines":"file-text","file-paste":"clipboard","file-pdf":"file-text","file-ppt":"file-chart-column","file-shield":"shield","file-video":"video","file-word":"file-type","file-zip":"file-archive","filter":"list-filter","fingerprint":"scan-face","fire":"flame","flowbite":"legacy mark","folder-arrow-right":"folder-symlink","folder-duplicate":"folder-plus","forward-step":"skip-forward","gift-box":"gift","github":"legacy mark","google":"legacy mark","grid":"layout-grid","grid-plus":"panel-top","home":"house","html":"legacy mark","inbox-full":"inbox","indent":"list-indent-increase","info-circle":"info","javascript":"legacy mark","label":"tag","letter-bold":"bold","letter-italic":"italic","letter-underline":"underline","life-saver":"life-buoy","linkedin":"legacy mark","lock-time":"lock-keyhole","mail-box":"mailbox","map-pin-alt":"map-pin","message-caption":"message-square-text","message-dots":"message-circle-more","messages":"messages-square","microphone":"mic","mobile-phone":"smartphone","npm":"legacy mark","ordered-list":"list-ordered","outdent":"list-indent-decrease","paper-clip":"paperclip","paper-plane":"send","paragraph":"pilcrow","pen-nib":"pen-tool","profile-card":"id-card","question-circle":"circle-question-mark","react":"legacy mark","rectangle-list":"list","refresh":"refresh-cw","restore-window":"rotate-ccw","ruler-combined":"ruler","sale-percent":"badge-percent","scale-balanced":"scale","share-all":"share-2","share-nodes":"share-2","singleSlice":"legacy mark","sliceJs":"legacy mark","sliceLogo":"legacy mark","slicePizza":"legacy mark","sort":"arrow-up-down","sort-horizontal":"arrow-down-up","stackoverflow":"legacy mark","star-half-stroke":"star-half","swatchbook":"palette","table-column":"table-2","table-row":"rows-3","tailwind":"legacy mark","text-size":"type","text-slash":"strikethrough","trash-bin":"trash","twitter":"legacy mark","user-add":"user-plus","user-circle":"circle-user","user-edit":"user-round-pen","user-headset":"headphones","user-remove":"user-minus","user-settings":"user-cog","users-group":"users","video-camera":"video","volume-down":"volume-1","volume-up":"volume-2","vue":"legacy mark","wand-magic-sparkles":"wand-sparkles","window":"app-window","window-restore":"copy","X":"legacy mark","youtube":"legacy mark"};

// Joins CSS chunks WITH a separator, and the chunks carry no trailing ";".
// This is not fussy formatting: a naive chunks.join("") glues two
// declarations into one invalid rule and the browser drops it silently, which
// is how this grid first shipped collapsed to a single column.
const css = (...chunks) => chunks.filter(Boolean).join(';');

const host = document.createElement('div');
host.style.cssText = 'display:flex;flex-direction:column;gap:12px';

const count = document.createElement('p');
count.style.cssText = 'margin:0;font-size:.8em;color:var(--font-secondary-color)';

const bar = document.createElement('div');
bar.style.cssText = 'display:flex;gap:10px;align-items:center;flex-wrap:wrap';

const search = document.createElement('input');
search.type = 'search';
search.placeholder = 'Filter 291 icons...';
search.setAttribute('aria-label', 'Filter icons by name');
search.style.cssText = css(
   'flex:1 1 220px;min-width:0;padding:8px 10px',
   'font:inherit;font-size:.85em',
   'border:1px solid var(--slice-border,var(--medium-color))',
   'border-radius:6px',
   'background:var(--primary-background-color);color:var(--font-primary-color)'
);

const FILTERS = [
   ['all', 'All'],
   ['lucide', 'Lucide'],
   ['alias', 'Renamed'],
   ['legacy mark', 'Marks'],
];
const filters = document.createElement('div');
filters.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap';
let activeFilter = 'all';

const grid = document.createElement('div');
grid.style.cssText = css(
   // The row maths that the broken version lost.
   'display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr))',
   'gap:8px;padding:4px',
   'max-height:520px;overflow:auto'
);

const paintChip = (chip, on) => {
   chip.style.background = on ? 'var(--primary-color)' : 'var(--primary-background-color)';
   chip.style.color = on ? 'var(--primary-color-contrast,#fff)' : 'var(--font-primary-color)';
};

// async: it awaits slice.build for the glyph.
const cellOf = async (name) => {
   const source = SOURCE[name] || null;

   const cell = document.createElement('button');
   cell.type = 'button';
   cell.dataset.name = name;
   cell.title = source ? name + ' -> ' + source + ' (click to copy)' : name + ' (click to copy)';
   cell.style.cssText = css(
      'display:flex;flex-direction:column;align-items:center;gap:6px',
      'padding:12px 6px;border-radius:8px',
      'font:inherit;cursor:pointer',
      'border:1px solid transparent',
      'background:color-mix(in srgb,var(--primary-background-color) 96%,var(--primary-color))',
      'color:var(--font-primary-color)'
   );

   cell.addEventListener('mouseenter', () => {
      cell.style.borderColor = 'color-mix(in srgb,var(--primary-color) 45%,transparent)';
   });
   cell.addEventListener('mouseleave', () => {
      cell.style.borderColor = 'transparent';
   });
   cell.addEventListener('click', async () => {
      try {
         await navigator.clipboard.writeText(name);
         count.textContent = 'Copied "' + name + '"';
      } catch {
         // Clipboard is permission-gated; the name is right there on screen.
         count.textContent = name;
      }
   });

   const glyph = document.createElement('span');
   glyph.style.cssText = 'display:flex;align-items:center;justify-content:center;height:26px';
   glyph.appendChild(await slice.build('Icon', { name, size: '22px' }));
   cell.appendChild(glyph);

   const tag = document.createElement('span');
   tag.textContent = name;
   tag.style.cssText = css(
      'font-size:.5em;line-height:1.2;text-align:center;max-width:100%',
      'overflow:hidden;text-overflow:ellipsis;white-space:nowrap',
      'color:' + (source === 'legacy mark' ? 'var(--primary-color)' : 'var(--font-secondary-color)'),
      source === 'legacy mark' ? 'font-weight:600' : null
   );
   cell.appendChild(tag);

   return cell;
};

const matches = () => {
   const q = search.value.trim().toLowerCase();
   return NAMES.filter((name) => {
      const source = SOURCE[name] || null;
      const bySource =
         activeFilter === 'all' ||
         (activeFilter === 'lucide' && source === null) ||
         (activeFilter === 'alias' && source !== null && source !== 'legacy mark') ||
         (activeFilter === 'legacy mark' && source === 'legacy mark');
      if (!bySource) return false;
      if (!q) return true;
      // Match the public name AND the Lucide name behind it, so either
      // spelling finds the icon.
      return name.toLowerCase().includes(q) || (source || '').toLowerCase().includes(q);
   });
};

const render = async () => {
   const list = matches();
   grid.replaceChildren();
   // Awaited in order so the grid fills top-to-bottom as each glyph resolves.
   for (const name of list) grid.appendChild(await cellOf(name));
   count.textContent =
      list.length === NAMES.length
         ? NAMES.length + ' icons'
         : list.length + ' of ' + NAMES.length + ' icons';
};

for (const [key, label] of FILTERS) {
   const chip = document.createElement('button');
   chip.type = 'button';
   chip.textContent = label;
   chip.dataset.filter = key;
   chip.setAttribute('aria-pressed', String(key === activeFilter));
   chip.style.cssText = css(
      'padding:6px 12px;border-radius:999px',
      'font:inherit;font-size:.75em;cursor:pointer',
      'border:1px solid var(--slice-border,var(--medium-color))'
   );
   paintChip(chip, key === activeFilter);
   chip.addEventListener('click', () => {
      activeFilter = key;
      for (const other of filters.children) {
         const on = other.dataset.filter === key;
         other.setAttribute('aria-pressed', String(on));
         paintChip(other, on);
      }
      render();
   });
   filters.appendChild(chip);
}

bar.appendChild(search);
bar.appendChild(filters);

host.appendChild(count);
host.appendChild(bar);
host.appendChild(grid);

let timer = null;
search.addEventListener('input', () => {
   clearTimeout(timer);
   timer = setTimeout(render, 120);
});

await render();
return host;
}
    }
  ];
  }

  async init() {
    this.markdownPath = "icon.md";
    this.markdownContent = "---\ntitle: Icon\nroute: /docs/display/icon\nnavLabel: Icon\nsection: Display\ngroup: Basic\norder: 20\ndescription: Complete icon reference with all 291 symbols, usage patterns, and style variants.\ncomponent: IconDocumentation\ngenerate: true\ntags: [icon, display, reference]\n---\n\n# Icon\n\n## Overview\n`Icon` renders an inline **SVG** glyph: no icon font, no webfont download, no global stylesheet. Use the `name` prop with the exact names listed below.\n\n:::warning Breaking change (Lucide migration)\nIcon used to render a glyph from the **slc** icon font, where every symbol came in a `filled` and an `outlined` variant. It now renders **Lucide**, which is stroke-only.\n\n- **All 291 names still work.** Names Lucide spells differently (`trash-bin`, `angle-down`, `check-circle`, ...) are aliased to their Lucide equivalent; the brand, language and Slice marks Lucide does not ship keep their original artwork. Run `node scripts/icon-map-audit.mjs` to see the full mapping, or read `ALIASES` in `icons.generated.js`.\n- **`iconStyle` is a deprecated no-op.** It is still accepted (and warns once) so existing callers keep working, but it no longer selects anything: drop it.\n- **The `slc-*` glyph classes are gone.** If your CSS targeted `slice-icon .slc-filrocket`, delete that rule and style the host or the `<svg>` instead. The old stylesheet styled `[class^=\"slc-\"]` at global scope, so those rules were leaking anyway.\n- **`color` now defaults to `currentColor`**, so an icon inherits its surroundings and follows the theme. Pass an explicit color to override.\n- **Size and color land on the host**, so `getComputedStyle(icon).fontSize` is meaningful and the glyph scales with the surrounding text.\n- **A few names now draw the same glyph** (`angle-down` and `caret-down` are both the chevron) because Lucide merged the old duplicates.\n:::\n\n## API\n\n- `name` (string, default `\"youtube\"`) — Icon symbol name (see full list below). An unknown name warns and renders nothing.\n- `size` (string, default `\"small\"`) — `\"small\"` (16px), `\"medium\"` (20px), `\"large\"` (24px), or any CSS size.\n- `color` (string, default `\"currentColor\"`) — Any CSS color value.\n- `label` (string, default `\"\"`) — Accessible name. Omitted, the icon is `aria-hidden` (right next to a visible label); set it for an icon that stands alone.\n- `iconStyle` (string, `\"filled\"` / `\"outlined\"`) — **deprecated, ignored.** Kept so existing callers do not break.\n\nSetting any prop re-renders immediately; you no longer need a separate `update()` call.\n\n## Live Preview\n:::component name=\"Icon\"\n{\n  \"name\": \"rocket\",\n  \"size\": \"large\",\n  \"color\": \"var(--primary-color)\"\n}\n:::\n\n## Semantic colour\n\nColour an icon by what it *means*, not by what it looks like, so the same glyph keeps its meaning across themes:\n\n| Meaning | Token |\n| --- | --- |\n| Primary action / current state | `var(--primary-color)` |\n| Secondary / neutral | `var(--secondary-color)` |\n| Success, confirmation | `var(--success-color)` |\n| Warning, attention | `var(--warning-color)` |\n| Danger, destructive | `var(--danger-color)` |\n| Muted / supporting | `var(--font-secondary-color)` |\n\n## Demos\n\n:::script label=\"Semantic colour\" expected=\"the same icon tinted by meaning\"\nconst meanings = [\n  ['Primary', 'var(--primary-color)'],\n  ['Secondary', 'var(--secondary-color)'],\n  ['Success', 'var(--success-color)'],\n  ['Warning', 'var(--warning-color)'],\n  ['Danger', 'var(--danger-color)'],\n  ['Muted', 'var(--font-secondary-color)'],\n];\n\nconst host = document.createElement('div');\nhost.style.cssText = 'display:flex;gap:1.5rem;align-items:center;flex-wrap:wrap;padding:1rem;';\n\nfor (const [label, color] of meanings) {\n  const box = document.createElement('div');\n  box.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:6px;';\n  box.appendChild(await slice.build('Icon', { name: 'bell', size: 'large', color }));\n  const tag = document.createElement('span');\n  tag.textContent = label;\n  tag.style.cssText = 'font-size:.65em;color:var(--font-secondary-color);';\n  box.appendChild(tag);\n  host.appendChild(box);\n}\nreturn host;\n:::\n\n:::script label=\"Colour and size in context\" expected=\"the same glyph at two sizes, plus a brand mark\"\nconst row = document.createElement('div');\nrow.style.cssText = 'display:flex;gap:2rem;align-items:center;padding:1rem;justify-content:center;';\n\nrow.appendChild(await slice.build('Icon', { name: 'star', size: 'large', color: 'var(--warning-color)' }));\nrow.appendChild(await slice.build('Icon', { name: 'star', size: 'medium', color: 'var(--font-secondary-color)' }));\nrow.appendChild(await slice.build('Icon', { name: 'github', size: 'large', color: 'var(--primary-color)' }));\nreturn row;\n:::\n\n:::script label=\"Size Variants\" expected=\"renders icons at small, medium and large sizes\"\nconst sizes = ['small','medium','large'];\nconst icons = await Promise.all(sizes.map(s => slice.build('Icon', { name: 'cog', size: s, color: 'var(--primary-color)' })));\n\nconst host = document.createElement('div');\nhost.style.cssText = 'display:flex;gap:1.5rem;align-items:flex-end;padding:1rem;justify-content:center;';\n\nsizes.forEach((s, i) => {\n  const box = document.createElement('div');\n  box.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:8px;';\n  box.appendChild(icons[i]);\n  const label = document.createElement('span'); label.textContent = s; label.style.cssText = 'font-size:.65em;color:var(--font-secondary-color);';\n  box.appendChild(label);\n  host.appendChild(box);\n});\nreturn host;\n:::\n\n:::script label=\"Custom Color\" expected=\"renders icon with custom hex color\"\nconst icon = await slice.build('Icon', { name: 'heart', size: 'large', color: '#ef4444' });\n\nconst host = document.createElement('div');\nhost.style.cssText = 'display:flex;align-items:center;padding:1rem;justify-content:center;';\nconst box = document.createElement('div');\nbox.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:8px;padding:1rem 2rem;border-radius:8px;background:color-mix(in srgb,var(--primary-background-color) 95%,#ef4444);border:1px solid color-mix(in srgb,#ef4444 20%,transparent);';\nbox.appendChild(icon);\nconst label = document.createElement('span'); label.textContent = '#ef4444'; label.style.cssText = 'font-size:.65em;color:var(--font-secondary-color);font-family:monospace;';\nbox.appendChild(label);\nhost.appendChild(box);\nreturn host;\n:::\n\n## Icon Galleries\n\nBrowse icons by category.\n\n:::script label=\"Brand & Social Icons\" expected=\"20 brand icons in a responsive grid\"\nconst brands = ['apple','discord','dribbble','dropbox','facebook','github','google','linkedin','stackoverflow','twitter','X','youtube','css','html','javascript','npm','react','vue','tailwind','flowbite'];\nconst container = document.createElement('div');\ncontainer.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:10px;padding:4px;';\n\nfor (const name of brands) {\n  const icon = await slice.build('Icon', { name, size:'24px', color:'var(--font-primary-color)' });\n  const cell = document.createElement('div');\n  cell.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 4px;border-radius:8px;background:color-mix(in srgb,var(--primary-background-color) 96%,var(--primary-color));border:1px solid color-mix(in srgb,var(--primary-color)10%,transparent);';\n  cell.appendChild(icon);\n  const label = document.createElement('span'); label.textContent = name; label.style.cssText = 'font-size:.5em;color:var(--font-secondary-color);text-align:center;overflow:hidden;text-overflow:ellipsis;max-width:100%;white-space:nowrap;';\n  cell.appendChild(label);\n  container.appendChild(cell);\n}\nreturn container;\n:::\n\n:::script label=\"UI & Navigation Icons\" expected=\"common navigation and interface icons in a grid\"\nconst uis = ['search','home','bars','grid','list','close','plus','minus','filter','upload','download','zoom-in','zoom-out','shuffle','sort','refresh','undo','redo','pen','edit','trash-bin','bookmark','flag','star','heart','clock','cog','map-pin','lock','lock-open','bell','eye','palette'];\nconst container = document.createElement('div');\ncontainer.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(56px,1fr));gap:8px;padding:4px;';\n\nfor (const name of uis) {\n  const icon = await slice.build('Icon', { name, size:'20px', color:'var(--font-primary-color)' });\n  const cell = document.createElement('div');\n  cell.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 4px;border-radius:6px;background:color-mix(in srgb,var(--primary-background-color) 95%,var(--secondary-color));border:1px solid color-mix(in srgb,var(--secondary-color)10%,transparent);';\n  cell.appendChild(icon);\n  const label = document.createElement('span'); label.textContent = name; label.style.cssText = 'font-size:.45em;color:var(--font-secondary-color);text-align:center;overflow:hidden;text-overflow:ellipsis;max-width:100%;white-space:nowrap;';\n  cell.appendChild(label);\n  container.appendChild(cell);\n}\nreturn container;\n:::\n\n:::script label=\"Media, Files & Dev Icons\" expected=\"media playback, file management and development icons\"\nconst items = ['play','pause','circle-pause','forward-step','backward-step','camera-photo','video-camera','microphone','headphones','volume-down','volume-up','clapperboard-play','file','file-code','file-pdf','file-image','file-zip','folder','folder-open','cloud-arrow-up','database','terminal','code','code-branch','code-fork','code-merge','bug','atom'];\nconst container = document.createElement('div');\ncontainer.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(56px,1fr));gap:8px;padding:4px;';\n\nfor (const name of items) {\n  const icon = await slice.build('Icon', { name, size:'20px', color:'var(--font-primary-color)' });\n  const cell = document.createElement('div');\n  cell.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 4px;border-radius:6px;background:color-mix(in srgb,var(--primary-background-color) 95%,var(--tertiary-background-color));border:1px solid color-mix(in srgb,var(--primary-color)8%,transparent);';\n  cell.appendChild(icon);\n  const label = document.createElement('span'); label.textContent = name; label.style.cssText = 'font-size:.45em;color:var(--font-secondary-color);text-align:center;overflow:hidden;text-overflow:ellipsis;max-width:100%;white-space:nowrap;';\n  cell.appendChild(label);\n  container.appendChild(cell);\n}\nreturn container;\n:::\n\n:::script label=\"Expressions & Objects\" expected=\"faces, commerce, weather and miscellaneous icons\"\nconst misc = ['face-grin','face-laugh','face-explode','face-grin-stars','fire','lightbulb','rocket','gift-box','truck','cart','credit-card','cash','receipt','store','tag','ticket','wallet','moon','sun','globe','paper-plane','envelope','message-dots','phone','building','landmark','briefcase','scale-balanced','brain','wand-magic-sparkles'];\nconst container = document.createElement('div');\ncontainer.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(56px,1fr));gap:8px;padding:4px;';\n\nfor (const name of misc) {\n  const icon = await slice.build('Icon', { name, size:'20px', color:'var(--font-primary-color)' });\n  const cell = document.createElement('div');\n  cell.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 4px;border-radius:6px;background:color-mix(in srgb,var(--primary-background-color) 96%,var(--warning-color));border:1px solid color-mix(in srgb,var(--warning-color)10%,transparent);';\n  cell.appendChild(icon);\n  const label = document.createElement('span'); label.textContent = name; label.style.cssText = 'font-size:.45em;color:var(--font-secondary-color);text-align:center;overflow:hidden;text-overflow:ellipsis;max-width:100%;white-space:nowrap;';\n  cell.appendChild(label);\n  container.appendChild(cell);\n}\nreturn container;\n:::\n\n## Icon Reference\n\n<!-- icon-table:start -->\n\n`Icon` exposes **291 names**. Every one is listed below, searchable, with its glyph\n   drawn next to it. Click a cell to copy its name.\n\n   Hovering a cell names its **source**: which Lucide icon backs the name. Most need no\n   explanation, which is why it is a tooltip rather than a column. A name that says\n   `legacy mark` is a brand, language or Slice mark Lucide does not ship, so it keeps its\n   original artwork - and its original, non-24x24 viewBox.\n\n   Generated from `icons.generated.js` by `scripts/generate-icon-table.mjs`. Edit the generator,\n   not this block.\n\n:::script label=\"Every icon, searchable\" expected=\"291 cells; type to filter, or narrow by source\"\nconst NAMES = [\"address-book\",\"adjustments-horizontal\",\"adjustments-vertical\",\"align-center\",\"angle-down\",\"angle-left\",\"angle-right\",\"angle-up\",\"annotation\",\"apple\",\"archive\",\"archive-arrow-down\",\"arrow-down\",\"arrow-down-to-bracket\",\"arrow-left\",\"arrow-left-to-bracket\",\"arrow-right\",\"arrow-right-alt\",\"arrow-right-to-bracket\",\"arrow-sort-letters\",\"arrow-up\",\"arrow-up-down\",\"arrow-up-from-bracket\",\"arrow-up-right-down-left\",\"arrow-up-right-from-square\",\"arrows-repeat\",\"arrows-repeat-count\",\"atom\",\"backward-step\",\"badge-check\",\"bars\",\"bars-from-left\",\"bell\",\"bell-active\",\"bell-active-alt\",\"bell-ring\",\"blender-phone\",\"book\",\"book-open\",\"bookmark\",\"brain\",\"briefcase\",\"bug\",\"building\",\"bullhorn\",\"calendar-edit\",\"calendar-month\",\"calendar-plus\",\"calendar-week\",\"camera-photo\",\"caption\",\"caret-down\",\"caret-left\",\"caret-right\",\"caret-sort\",\"caret-up\",\"cart\",\"cart-plus\",\"cart-plus-alt\",\"cash\",\"chart\",\"chart-line-down\",\"chart-line-up\",\"chart-mixed\",\"chart-mixed-dollar\",\"chart-pie\",\"check\",\"check-circle\",\"check-plus-circle\",\"chevron-double-down\",\"chevron-double-left\",\"chevron-double-right\",\"chevron-double-up\",\"chevron-down\",\"chevron-left\",\"chevron-right\",\"chevron-sort\",\"chevron-up\",\"circle-pause\",\"circle-plus\",\"clapperboard-play\",\"clipboard\",\"clipboard-check\",\"clipboard-list\",\"clock\",\"close\",\"close-circle\",\"cloud-arrow-up\",\"code\",\"code-branch\",\"code-fork\",\"code-merge\",\"code-pull-request\",\"cog\",\"column\",\"command\",\"compress\",\"computer-speaker\",\"credit-card\",\"css\",\"database\",\"desktop-pc\",\"discord\",\"dna\",\"dollar\",\"dots-horizontal\",\"dots-vertical\",\"download\",\"draw-square\",\"dribbble\",\"dropbox\",\"edit\",\"envelope\",\"envelope-open\",\"euro\",\"exclamation-circle\",\"expand\",\"eye\",\"eye-slash\",\"face-explode\",\"face-grin\",\"face-grin-stars\",\"face-laugh\",\"facebook\",\"file\",\"file-chart-bar\",\"file-check\",\"file-circle-plus\",\"file-clone\",\"file-code\",\"file-copy\",\"file-copy-alt\",\"file-csv\",\"file-export\",\"file-image\",\"file-import\",\"file-invoice\",\"file-lines\",\"file-music\",\"file-paste\",\"file-pdf\",\"file-pen\",\"file-ppt\",\"file-search\",\"file-shield\",\"file-video\",\"file-word\",\"file-zip\",\"filter\",\"fingerprint\",\"fire\",\"flag\",\"flowbite\",\"folder\",\"folder-arrow-right\",\"folder-duplicate\",\"folder-open\",\"folder-plus\",\"forward\",\"forward-step\",\"gift-box\",\"github\",\"globe\",\"google\",\"grid\",\"grid-plus\",\"headphones\",\"heart\",\"home\",\"hourglass\",\"html\",\"image\",\"inbox\",\"inbox-full\",\"indent\",\"info-circle\",\"javascript\",\"keyboard\",\"label\",\"landmark\",\"layers\",\"letter-bold\",\"letter-italic\",\"letter-underline\",\"life-saver\",\"lightbulb\",\"link\",\"linkedin\",\"list\",\"list-music\",\"lock\",\"lock-open\",\"lock-time\",\"mail-box\",\"map-pin\",\"map-pin-alt\",\"message-caption\",\"message-dots\",\"messages\",\"microphone\",\"minimize\",\"minus\",\"mobile-phone\",\"moon\",\"newspaper\",\"npm\",\"ordered-list\",\"outdent\",\"palette\",\"paper-clip\",\"paper-plane\",\"paragraph\",\"pause\",\"pen\",\"pen-nib\",\"phone\",\"play\",\"plus\",\"printer\",\"profile-card\",\"question-circle\",\"quote\",\"react\",\"receipt\",\"rectangle-list\",\"redo\",\"refresh\",\"reply\",\"reply-all\",\"restore-window\",\"rocket\",\"ruler-combined\",\"sale-percent\",\"scale-balanced\",\"search\",\"share-all\",\"share-nodes\",\"shield\",\"shield-check\",\"shopping-bag\",\"shuffle\",\"singleSlice\",\"sliceJs\",\"sliceLogo\",\"slicePizza\",\"sort\",\"sort-horizontal\",\"stackoverflow\",\"star\",\"star-half\",\"star-half-stroke\",\"store\",\"sun\",\"swatchbook\",\"table-column\",\"table-row\",\"tablet\",\"tag\",\"tailwind\",\"terminal\",\"text-size\",\"text-slash\",\"thumbs-down\",\"thumbs-up\",\"ticket\",\"trash-bin\",\"truck\",\"twitter\",\"undo\",\"upload\",\"user\",\"user-add\",\"user-circle\",\"user-edit\",\"user-headset\",\"user-remove\",\"user-settings\",\"users\",\"users-group\",\"video-camera\",\"volume-down\",\"volume-up\",\"vue\",\"wallet\",\"wand-magic-sparkles\",\"window\",\"window-restore\",\"X\",\"youtube\",\"zoom-in\",\"zoom-out\"];\nconst SOURCE = {\"address-book\":\"contact\",\"adjustments-horizontal\":\"sliders-horizontal\",\"adjustments-vertical\":\"sliders-vertical\",\"align-center\":\"align-center-horizontal\",\"angle-down\":\"chevron-down\",\"angle-left\":\"chevron-left\",\"angle-right\":\"chevron-right\",\"angle-up\":\"chevron-up\",\"annotation\":\"message-square-text\",\"archive-arrow-down\":\"archive-restore\",\"arrow-down-to-bracket\":\"corner-down-right\",\"arrow-left-to-bracket\":\"corner-left-down\",\"arrow-right-alt\":\"move-right\",\"arrow-right-to-bracket\":\"corner-right-down\",\"arrow-sort-letters\":\"arrow-down-a-z\",\"arrow-up-from-bracket\":\"corner-left-up\",\"arrow-up-right-down-left\":\"shuffle\",\"arrow-up-right-from-square\":\"corner-up-right\",\"arrows-repeat\":\"refresh-cw\",\"arrows-repeat-count\":\"repeat-1\",\"backward-step\":\"skip-back\",\"bars\":\"menu\",\"bars-from-left\":\"panel-left\",\"bell-active\":\"bell-ring\",\"bell-active-alt\":\"bell\",\"blender-phone\":\"phone-call\",\"bullhorn\":\"megaphone\",\"calendar-edit\":\"calendar-cog\",\"calendar-month\":\"calendar\",\"calendar-week\":\"calendar-days\",\"camera-photo\":\"camera\",\"caption\":\"captions\",\"caret-down\":\"chevron-down\",\"caret-left\":\"chevron-left\",\"caret-right\":\"chevron-right\",\"caret-sort\":\"chevrons-up-down\",\"caret-up\":\"chevron-up\",\"cart\":\"shopping-cart\",\"cart-plus\":\"shopping-cart\",\"cart-plus-alt\":\"shopping-bag\",\"cash\":\"banknote\",\"chart\":\"chart-column\",\"chart-line-down\":\"trending-down\",\"chart-line-up\":\"trending-up\",\"chart-mixed\":\"chart-no-axes-column\",\"chart-mixed-dollar\":\"badge-dollar-sign\",\"check-circle\":\"circle-check\",\"check-plus-circle\":\"circle-check-big\",\"chevron-double-down\":\"chevrons-down\",\"chevron-double-left\":\"chevrons-left\",\"chevron-double-right\":\"chevrons-right\",\"chevron-double-up\":\"chevrons-up\",\"chevron-sort\":\"chevrons-up-down\",\"clapperboard-play\":\"clapperboard\",\"close\":\"x\",\"close-circle\":\"circle-x\",\"cloud-arrow-up\":\"cloud-upload\",\"code-branch\":\"git-branch\",\"code-fork\":\"git-fork\",\"code-merge\":\"git-merge\",\"code-pull-request\":\"git-pull-request\",\"column\":\"columns-3\",\"compress\":\"shrink\",\"computer-speaker\":\"volume-2\",\"css\":\"legacy mark\",\"desktop-pc\":\"monitor\",\"discord\":\"legacy mark\",\"dollar\":\"dollar-sign\",\"dots-horizontal\":\"ellipsis\",\"dots-vertical\":\"ellipsis-vertical\",\"draw-square\":\"square\",\"dribbble\":\"legacy mark\",\"dropbox\":\"legacy mark\",\"edit\":\"pencil\",\"envelope\":\"mail\",\"envelope-open\":\"mail-open\",\"exclamation-circle\":\"circle-alert\",\"eye-slash\":\"eye-off\",\"face-explode\":\"face-grinning\",\"face-grin\":\"face-grinning\",\"face-grin-stars\":\"face-slightly-smiling\",\"face-laugh\":\"face-slightly-smiling-plus\",\"facebook\":\"legacy mark\",\"file-chart-bar\":\"file-chart-column\",\"file-circle-plus\":\"file-plus\",\"file-clone\":\"copy\",\"file-copy\":\"copy\",\"file-copy-alt\":\"copy-check\",\"file-csv\":\"file-spreadsheet\",\"file-export\":\"file-output\",\"file-import\":\"file-input\",\"file-invoice\":\"receipt\",\"file-lines\":\"file-text\",\"file-paste\":\"clipboard\",\"file-pdf\":\"file-text\",\"file-ppt\":\"file-chart-column\",\"file-shield\":\"shield\",\"file-video\":\"video\",\"file-word\":\"file-type\",\"file-zip\":\"file-archive\",\"filter\":\"list-filter\",\"fingerprint\":\"scan-face\",\"fire\":\"flame\",\"flowbite\":\"legacy mark\",\"folder-arrow-right\":\"folder-symlink\",\"folder-duplicate\":\"folder-plus\",\"forward-step\":\"skip-forward\",\"gift-box\":\"gift\",\"github\":\"legacy mark\",\"google\":\"legacy mark\",\"grid\":\"layout-grid\",\"grid-plus\":\"panel-top\",\"home\":\"house\",\"html\":\"legacy mark\",\"inbox-full\":\"inbox\",\"indent\":\"list-indent-increase\",\"info-circle\":\"info\",\"javascript\":\"legacy mark\",\"label\":\"tag\",\"letter-bold\":\"bold\",\"letter-italic\":\"italic\",\"letter-underline\":\"underline\",\"life-saver\":\"life-buoy\",\"linkedin\":\"legacy mark\",\"lock-time\":\"lock-keyhole\",\"mail-box\":\"mailbox\",\"map-pin-alt\":\"map-pin\",\"message-caption\":\"message-square-text\",\"message-dots\":\"message-circle-more\",\"messages\":\"messages-square\",\"microphone\":\"mic\",\"mobile-phone\":\"smartphone\",\"npm\":\"legacy mark\",\"ordered-list\":\"list-ordered\",\"outdent\":\"list-indent-decrease\",\"paper-clip\":\"paperclip\",\"paper-plane\":\"send\",\"paragraph\":\"pilcrow\",\"pen-nib\":\"pen-tool\",\"profile-card\":\"id-card\",\"question-circle\":\"circle-question-mark\",\"react\":\"legacy mark\",\"rectangle-list\":\"list\",\"refresh\":\"refresh-cw\",\"restore-window\":\"rotate-ccw\",\"ruler-combined\":\"ruler\",\"sale-percent\":\"badge-percent\",\"scale-balanced\":\"scale\",\"share-all\":\"share-2\",\"share-nodes\":\"share-2\",\"singleSlice\":\"legacy mark\",\"sliceJs\":\"legacy mark\",\"sliceLogo\":\"legacy mark\",\"slicePizza\":\"legacy mark\",\"sort\":\"arrow-up-down\",\"sort-horizontal\":\"arrow-down-up\",\"stackoverflow\":\"legacy mark\",\"star-half-stroke\":\"star-half\",\"swatchbook\":\"palette\",\"table-column\":\"table-2\",\"table-row\":\"rows-3\",\"tailwind\":\"legacy mark\",\"text-size\":\"type\",\"text-slash\":\"strikethrough\",\"trash-bin\":\"trash\",\"twitter\":\"legacy mark\",\"user-add\":\"user-plus\",\"user-circle\":\"circle-user\",\"user-edit\":\"user-round-pen\",\"user-headset\":\"headphones\",\"user-remove\":\"user-minus\",\"user-settings\":\"user-cog\",\"users-group\":\"users\",\"video-camera\":\"video\",\"volume-down\":\"volume-1\",\"volume-up\":\"volume-2\",\"vue\":\"legacy mark\",\"wand-magic-sparkles\":\"wand-sparkles\",\"window\":\"app-window\",\"window-restore\":\"copy\",\"X\":\"legacy mark\",\"youtube\":\"legacy mark\"};\n\n// Joins CSS chunks WITH a separator, and the chunks carry no trailing \";\".\n// This is not fussy formatting: a naive chunks.join(\"\") glues two\n// declarations into one invalid rule and the browser drops it silently, which\n// is how this grid first shipped collapsed to a single column.\nconst css = (...chunks) => chunks.filter(Boolean).join(';');\n\nconst host = document.createElement('div');\nhost.style.cssText = 'display:flex;flex-direction:column;gap:12px';\n\nconst count = document.createElement('p');\ncount.style.cssText = 'margin:0;font-size:.8em;color:var(--font-secondary-color)';\n\nconst bar = document.createElement('div');\nbar.style.cssText = 'display:flex;gap:10px;align-items:center;flex-wrap:wrap';\n\nconst search = document.createElement('input');\nsearch.type = 'search';\nsearch.placeholder = 'Filter 291 icons...';\nsearch.setAttribute('aria-label', 'Filter icons by name');\nsearch.style.cssText = css(\n   'flex:1 1 220px;min-width:0;padding:8px 10px',\n   'font:inherit;font-size:.85em',\n   'border:1px solid var(--slice-border,var(--medium-color))',\n   'border-radius:6px',\n   'background:var(--primary-background-color);color:var(--font-primary-color)'\n);\n\nconst FILTERS = [\n   ['all', 'All'],\n   ['lucide', 'Lucide'],\n   ['alias', 'Renamed'],\n   ['legacy mark', 'Marks'],\n];\nconst filters = document.createElement('div');\nfilters.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap';\nlet activeFilter = 'all';\n\nconst grid = document.createElement('div');\ngrid.style.cssText = css(\n   // The row maths that the broken version lost.\n   'display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr))',\n   'gap:8px;padding:4px',\n   'max-height:520px;overflow:auto'\n);\n\nconst paintChip = (chip, on) => {\n   chip.style.background = on ? 'var(--primary-color)' : 'var(--primary-background-color)';\n   chip.style.color = on ? 'var(--primary-color-contrast,#fff)' : 'var(--font-primary-color)';\n};\n\n// async: it awaits slice.build for the glyph.\nconst cellOf = async (name) => {\n   const source = SOURCE[name] || null;\n\n   const cell = document.createElement('button');\n   cell.type = 'button';\n   cell.dataset.name = name;\n   cell.title = source ? name + ' -> ' + source + ' (click to copy)' : name + ' (click to copy)';\n   cell.style.cssText = css(\n      'display:flex;flex-direction:column;align-items:center;gap:6px',\n      'padding:12px 6px;border-radius:8px',\n      'font:inherit;cursor:pointer',\n      'border:1px solid transparent',\n      'background:color-mix(in srgb,var(--primary-background-color) 96%,var(--primary-color))',\n      'color:var(--font-primary-color)'\n   );\n\n   cell.addEventListener('mouseenter', () => {\n      cell.style.borderColor = 'color-mix(in srgb,var(--primary-color) 45%,transparent)';\n   });\n   cell.addEventListener('mouseleave', () => {\n      cell.style.borderColor = 'transparent';\n   });\n   cell.addEventListener('click', async () => {\n      try {\n         await navigator.clipboard.writeText(name);\n         count.textContent = 'Copied \"' + name + '\"';\n      } catch {\n         // Clipboard is permission-gated; the name is right there on screen.\n         count.textContent = name;\n      }\n   });\n\n   const glyph = document.createElement('span');\n   glyph.style.cssText = 'display:flex;align-items:center;justify-content:center;height:26px';\n   glyph.appendChild(await slice.build('Icon', { name, size: '22px' }));\n   cell.appendChild(glyph);\n\n   const tag = document.createElement('span');\n   tag.textContent = name;\n   tag.style.cssText = css(\n      'font-size:.5em;line-height:1.2;text-align:center;max-width:100%',\n      'overflow:hidden;text-overflow:ellipsis;white-space:nowrap',\n      'color:' + (source === 'legacy mark' ? 'var(--primary-color)' : 'var(--font-secondary-color)'),\n      source === 'legacy mark' ? 'font-weight:600' : null\n   );\n   cell.appendChild(tag);\n\n   return cell;\n};\n\nconst matches = () => {\n   const q = search.value.trim().toLowerCase();\n   return NAMES.filter((name) => {\n      const source = SOURCE[name] || null;\n      const bySource =\n         activeFilter === 'all' ||\n         (activeFilter === 'lucide' && source === null) ||\n         (activeFilter === 'alias' && source !== null && source !== 'legacy mark') ||\n         (activeFilter === 'legacy mark' && source === 'legacy mark');\n      if (!bySource) return false;\n      if (!q) return true;\n      // Match the public name AND the Lucide name behind it, so either\n      // spelling finds the icon.\n      return name.toLowerCase().includes(q) || (source || '').toLowerCase().includes(q);\n   });\n};\n\nconst render = async () => {\n   const list = matches();\n   grid.replaceChildren();\n   // Awaited in order so the grid fills top-to-bottom as each glyph resolves.\n   for (const name of list) grid.appendChild(await cellOf(name));\n   count.textContent =\n      list.length === NAMES.length\n         ? NAMES.length + ' icons'\n         : list.length + ' of ' + NAMES.length + ' icons';\n};\n\nfor (const [key, label] of FILTERS) {\n   const chip = document.createElement('button');\n   chip.type = 'button';\n   chip.textContent = label;\n   chip.dataset.filter = key;\n   chip.setAttribute('aria-pressed', String(key === activeFilter));\n   chip.style.cssText = css(\n      'padding:6px 12px;border-radius:999px',\n      'font:inherit;font-size:.75em;cursor:pointer',\n      'border:1px solid var(--slice-border,var(--medium-color))'\n   );\n   paintChip(chip, key === activeFilter);\n   chip.addEventListener('click', () => {\n      activeFilter = key;\n      for (const other of filters.children) {\n         const on = other.dataset.filter === key;\n         other.setAttribute('aria-pressed', String(on));\n         paintChip(other, on);\n      }\n      render();\n   });\n   filters.appendChild(chip);\n}\n\nbar.appendChild(search);\nbar.appendChild(filters);\n\nhost.appendChild(count);\nhost.appendChild(bar);\nhost.appendChild(grid);\n\nlet timer = null;\nsearch.addEventListener('input', () => {\n   clearTimeout(timer);\n   timer = setTimeout(render, 120);\n});\n\nawait render();\nreturn host;\n:::\n\n:::related\n- [Button](/docs/input/button) - An icon-only button, with its label.\n- [Badge](/docs/display/badge) - An icon inside a status.\n- [Tooltip](/docs/display/tooltip) - What the icon means.\n:::\n";
    if (true) {
      await this.setupCopyButton();
    }
      {
         const container = this.querySelector('[data-block-id="doc-block-1"]');
         if (container) {
            const body = document.createElement('div');
            body.className = 'doc-callout-body';
            body.innerHTML = "<p>Icon used to render a glyph from the <strong>slc</strong> icon font, where every symbol came in a <code>filled</code> and an <code>outlined</code> variant. It now renders <strong>Lucide</strong>, which is stroke-only.</p><ul><li><strong>All 291 names still work.</strong> Names Lucide spells differently (<code>trash-bin</code>, <code>angle-down</code>, <code>check-circle</code>, ...) are aliased to their Lucide equivalent; the brand, language and Slice marks Lucide does not ship keep their original artwork. Run <code>node scripts/icon-map-audit.mjs</code> to see the full mapping, or read <code>ALIASES</code> in <code>icons.generated.js</code>.</li><li><strong><code>iconStyle</code> is a deprecated no-op.</strong> It is still accepted (and warns once) so existing callers keep working, but it no longer selects anything: drop it.</li><li><strong>The <code>slc-*</code> glyph classes are gone.</strong> If your CSS targeted <code>slice-icon .slc-filrocket</code>, delete that rule and style the host or the <code>&lt;svg&gt;</code> instead. The old stylesheet styled <code>[class^=\"slc-\"]</code> at global scope, so those rules were leaking anyway.</li><li><strong><code>color</code> now defaults to <code>currentColor</code></strong>, so an icon inherits its surroundings and follows the theme. Pass an explicit color to override.</li><li><strong>Size and color land on the host</strong>, so <code>getComputedStyle(icon).fontSize</code> is meaningful and the glyph scales with the surrounding text.</li><li><strong>A few names now draw the same glyph</strong> (<code>angle-down</code> and <code>caret-down</code> are both the chevron) because Lucide merged the old duplicates.</li></ul>";
            const callout = await slice.build('Callout', {
               tone: "warning",
               variant: "soft",
               title: "Warning",
               content: Array.from(body.childNodes)
            });
            container.appendChild(callout || body);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-2"]');
         if (container) {
            let props = {};
            if ("{\n  \"name\": \"rocket\",\n  \"size\": \"large\",\n  \"color\": \"var(--primary-color)\"\n}") {
               try {
                  props = JSON.parse("{\n  \"name\": \"rocket\",\n  \"size\": \"large\",\n  \"color\": \"var(--primary-color)\"\n}");
               } catch (error) {
                  console.warn('Invalid component props JSON:', error);
               }
            }
            const component = await slice.build('Icon', props);
            container.appendChild(component);
         }
       }
      {
         const container = this.querySelector('[data-block-id="doc-block-3"]');
         if (container) {
            const lines = ["| Meaning | Token |","| --- | --- |","| Primary action / current state | `var(--primary-color)` |","| Secondary / neutral | `var(--secondary-color)` |","| Success, confirmation | `var(--success-color)` |","| Warning, attention | `var(--warning-color)` |","| Danger, destructive | `var(--danger-color)` |","| Muted / supporting | `var(--font-secondary-color)` |"];
            const clean = (line) => {
               let value = line.trim();
               if (value.startsWith('|')) {
                  value = value.slice(1);
               }
               if (value.endsWith('|')) {
                  value = value.slice(0, -1);
               }
               // An escaped pipe (|) is a character inside the cell - a union
               // type, a value in prose - not a column break. Splitting on it
               // dropped every column after it (the description, usually).
               // (No regex here: this code lives in a template string, so every
               // backslash would have to be doubled, and a missed one shipped a
               // broken regex that killed the whole page.)
               const ESCAPED_PIPE = String.fromCharCode(92) + '|';
               const MARK = String.fromCharCode(1);
               return value
                  .split(ESCAPED_PIPE)
                  .join(MARK)
                  .split('|')
                  .map((cell) => cell.split(MARK).join('|').trim());
            };

            const formatCell = (text) => {
               let output = text
                  .replace(/&/g, '&amp;')
                  .replace(/</g, '&lt;')
                  .replace(/>/g, '&gt;');

               const applyBold = (input) => {
                  let result = '';
                  let index = 0;
                  while (index < input.length) {
                     const start = input.indexOf('**', index);
                     if (start === -1) {
                        result += input.slice(index);
                        break;
                     }
                     const end = input.indexOf('**', start + 2);
                     if (end === -1) {
                        result += input.slice(index);
                        break;
                     }
                     result += input.slice(index, start) + '<strong>' + input.slice(start + 2, end) + '</strong>';
                     index = end + 2;
                  }
                  return result;
               };

               const applyInlineCode = (input) => {
                  const parts = input.split(String.fromCharCode(96));
                  if (parts.length === 1) return input;
                  return parts
                     .map((part, idx) => (idx % 2 === 1 ? '<code>' + part + '</code>' : part))
                     .join('');
               };

               output = applyBold(output);
               output = applyInlineCode(output);
               // Internal links arrived as tokens; turn them into the same
               // placeholders the page replaces with Link components.
               output = output.replace(/SLICE_INLINE_LINK_(\d+)_TOKEN/g, '<span data-inline-link="$1"></span>');
               // External/unsafe links left in the cell become plain anchors.
               output = output.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (match, label, href) => {
                  if (!/^(?:https?:\/\/|\/\/|\/|#|mailto:|tel:)/i.test(href)) return label;
                  const external = /^(?:https?:\/\/|\/\/)/i.test(href);
                  const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : '';
                  return '<a href="' + href.replace(/"/g, '&quot;') + '"' + attrs + '>' + label + '</a>';
               });
               return output;
            };

            const headers = lines.length > 0 ? clean(lines[0]) : [];
            // Cells carry trusted inline markup (code/bold) from the parser, so
            // they use Table's explicit { html } opt-in (Table escapes plain strings).
            const rows = lines.slice(2).map((line) => clean(line).map((cell) => ({ html: formatCell(cell) })));
            const table = await slice.build('Table', { headers, rows });
            container.appendChild(table);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-13"]');
         if (container) {
            const items = [{"title":"Button","path":"/docs/input/button","text":"An icon-only button, with its label."},{"title":"Badge","path":"/docs/display/badge","text":"An icon inside a status."},{"title":"Tooltip","path":"/docs/display/tooltip","text":"What the icon means."}];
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
         const container = this.querySelector('[data-block-id="doc-block-14"]');
         if (container) {
            let props = {};
            if ("{\"props\":[{\"path\":\"name\",\"type\":\"string\",\"required\":false,\"default\":\"youtube\",\"allowedValues\":[]},{\"path\":\"size\",\"type\":\"string\",\"required\":false,\"default\":\"small\",\"allowedValues\":[]},{\"path\":\"color\",\"type\":\"string\",\"required\":false,\"default\":\"currentColor\",\"allowedValues\":[]},{\"path\":\"label\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"iconStyle\",\"type\":\"string\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}") {
               try {
                  props = JSON.parse("{\"props\":[{\"path\":\"name\",\"type\":\"string\",\"required\":false,\"default\":\"youtube\",\"allowedValues\":[]},{\"path\":\"size\",\"type\":\"string\",\"required\":false,\"default\":\"small\",\"allowedValues\":[]},{\"path\":\"color\",\"type\":\"string\",\"required\":false,\"default\":\"currentColor\",\"allowedValues\":[]},{\"path\":\"label\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"iconStyle\",\"type\":\"string\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}");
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
      () => slice.build("Icon", props)
    ];
  }
}

customElements.define('slice-icondocumentation', IconDocumentation);
