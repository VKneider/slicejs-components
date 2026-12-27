export default class CardDocumentation extends HTMLElement {
  constructor(props) {
    super();
    slice.attachTemplate(this);
    slice.controller.setComponentProps(this, props);
     this.debuggerProps = [];
     this._inlineLinks = [];
     this.scriptScenarios = [
    {
      label: "Projects",
      expected: "a grid of project cards with a progress bar; clicking a card opens its details in a Modal; Archive asks first, then removes the card and a toast confirms",
      kind: "script",
      content: "const toasts = await slice.build('ToastProvider', { singleton: true });\nconst projects = [\n  { id: 'web', name: 'Website redesign', team: 'Marketing', due: 'Nov 14', done: 68, status: 'On track', icon: 'rocket' },\n  { id: 'app', name: 'Mobile app 2.0', team: 'Product', due: 'Dec 2', done: 35, status: 'At risk', icon: 'mobile-phone' },\n  { id: 'api', name: 'Public API', team: 'Platform', due: 'Oct 30', done: 92, status: 'On track', icon: 'code' },\n  { id: 'hr', name: 'Onboarding guide', team: 'People', due: 'Jan 10', done: 10, status: 'Blocked', icon: 'users' }\n];\nconst tone = { 'On track': 'success', 'At risk': 'warning', 'Blocked': 'danger' };\n\nconst grid = document.createElement('div');\ngrid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:16px;width:100%';\n\nconst progress = (done) => {\n  const box = document.createElement('div');\n  box.style.cssText = 'display:grid;gap:6px;font-size:.8rem;opacity:.85';\n  box.innerHTML = `<div style=\"display:flex;justify-content:space-between\"><span>Progress</span><strong>${done}%</strong></div>\n    <div style=\"height:6px;border-radius:3px;background:color-mix(in srgb,currentColor 14%,transparent)\">\n      <div style=\"height:100%;width:${done}%;border-radius:3px;background:var(--primary-color)\"></div></div>`;\n  return box;\n};\n\nasync function openDetails(project) {\n  const modal = await slice.build('Modal', {\n    title: project.name,\n    description: `${project.team} · due ${project.due}`,\n    icon: project.icon,\n    destroyOnClose: true,\n    content: [progress(project.done), `Status: ${project.status}.`],\n    actions: [{ value: 'Close', variant: 'ghost' }]\n  });\n  document.body.appendChild(modal);\n  await modal.show();\n}\n\nasync function cardFor(project) {\n  const card = await slice.build('Card', {\n    title: project.name,\n    subtitle: `${project.team} · due ${project.due}`,\n    headerIcon: project.icon,\n    badge: { label: project.status, tone: tone[project.status] },\n    content: progress(project.done),\n    onClick: () => openDetails(project),\n    actions: [{\n      value: 'Archive', variant: 'ghost', icon: 'archive',\n      onClick: async ({ card }) => {\n        const ask = await slice.build('Modal', {\n          title: `Archive “${project.name}”?`,\n          tone: 'warning',\n          size: 'sm',\n          destroyOnClose: true,\n          content: 'It leaves the board. You can restore it from the archive later.',\n          actions: [{ value: 'Cancel', variant: 'ghost' }, { value: 'Archive' }]\n        });\n        document.body.appendChild(ask);\n        if ((await ask.show()).returnValue !== 'Archive') return;\n        // Destroying the card destroys what it built: icons, badge, buttons.\n        slice.controller.destroyComponent(card);\n        card.remove();\n        toasts.show(`Archived “${project.name}”`, { type: 'success' });\n      }\n    }]\n  });\n  return card;\n}\n\nfor (const project of projects) grid.appendChild(await cardFor(project));\nreturn grid;",
      run: async function (component, slice, document, mount) {
const toasts = await slice.build('ToastProvider', { singleton: true });
const projects = [
  { id: 'web', name: 'Website redesign', team: 'Marketing', due: 'Nov 14', done: 68, status: 'On track', icon: 'rocket' },
  { id: 'app', name: 'Mobile app 2.0', team: 'Product', due: 'Dec 2', done: 35, status: 'At risk', icon: 'mobile-phone' },
  { id: 'api', name: 'Public API', team: 'Platform', due: 'Oct 30', done: 92, status: 'On track', icon: 'code' },
  { id: 'hr', name: 'Onboarding guide', team: 'People', due: 'Jan 10', done: 10, status: 'Blocked', icon: 'users' }
];
const tone = { 'On track': 'success', 'At risk': 'warning', 'Blocked': 'danger' };

const grid = document.createElement('div');
grid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:16px;width:100%';

const progress = (done) => {
  const box = document.createElement('div');
  box.style.cssText = 'display:grid;gap:6px;font-size:.8rem;opacity:.85';
  box.innerHTML = `<div style="display:flex;justify-content:space-between"><span>Progress</span><strong>${done}%</strong></div>
    <div style="height:6px;border-radius:3px;background:color-mix(in srgb,currentColor 14%,transparent)">
      <div style="height:100%;width:${done}%;border-radius:3px;background:var(--primary-color)"></div></div>`;
  return box;
};

async function openDetails(project) {
  const modal = await slice.build('Modal', {
    title: project.name,
    description: `${project.team} · due ${project.due}`,
    icon: project.icon,
    destroyOnClose: true,
    content: [progress(project.done), `Status: ${project.status}.`],
    actions: [{ value: 'Close', variant: 'ghost' }]
  });
  document.body.appendChild(modal);
  await modal.show();
}

async function cardFor(project) {
  const card = await slice.build('Card', {
    title: project.name,
    subtitle: `${project.team} · due ${project.due}`,
    headerIcon: project.icon,
    badge: { label: project.status, tone: tone[project.status] },
    content: progress(project.done),
    onClick: () => openDetails(project),
    actions: [{
      value: 'Archive', variant: 'ghost', icon: 'archive',
      onClick: async ({ card }) => {
        const ask = await slice.build('Modal', {
          title: `Archive “${project.name}”?`,
          tone: 'warning',
          size: 'sm',
          destroyOnClose: true,
          content: 'It leaves the board. You can restore it from the archive later.',
          actions: [{ value: 'Cancel', variant: 'ghost' }, { value: 'Archive' }]
        });
        document.body.appendChild(ask);
        if ((await ask.show()).returnValue !== 'Archive') return;
        // Destroying the card destroys what it built: icons, badge, buttons.
        slice.controller.destroyComponent(card);
        card.remove();
        toasts.show(`Archived “${project.name}”`, { type: 'success' });
      }
    }]
  });
  return card;
}

for (const project of projects) grid.appendChild(await cardFor(project));
return grid;
}
    },
    {
      label: "Pick a plan",
      expected: "three selectable plan cards where only one can be chosen; the chosen plan shows a check; Continue is enabled once a plan is picked and confirms with a toast",
      kind: "script",
      content: "const toasts = await slice.build('ToastProvider', { singleton: true });\nconst plans = [\n  { id: 'free', name: 'Free', price: '$0', features: ['1 project', 'Community support'] },\n  { id: 'pro', name: 'Pro', price: '$12 / month', features: ['Unlimited projects', 'Email support', 'Custom domain'], badge: 'Popular' },\n  { id: 'team', name: 'Team', price: '$29 / month', features: ['Everything in Pro', 'Shared workspaces', 'SSO'] }\n];\nlet chosen = null;\n\nconst list = (items) => {\n  const ul = document.createElement('ul');\n  ul.style.cssText = 'margin:0;padding-left:18px;line-height:1.8;font-size:.9rem';\n  for (const item of items) {\n    const li = document.createElement('li');\n    li.textContent = item;\n    ul.appendChild(li);\n  }\n  return ul;\n};\n\nconst row = document.createElement('div');\nrow.setAttribute('role', 'group');\nrow.setAttribute('aria-label', 'Plans');\nrow.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;width:100%';\n\nconst cards = [];\nfor (const plan of plans) {\n  const card = await slice.build('Card', {\n    title: plan.name,\n    subtitle: plan.price,\n    badge: plan.badge || null,\n    content: list(plan.features),\n    selectable: true,\n    // Only one plan at a time: picking one clears the others.\n    onSelect: (selected) => {\n      chosen = selected ? plan : null;\n      if (selected) for (const other of cards) if (other !== card) other.selected = false;\n      next.disabled = !chosen;\n    }\n  });\n  cards.push(card);\n  row.appendChild(card);\n}\n\nconst next = await slice.build('Button', {\n  value: 'Continue',\n  disabled: true,\n  onClick: () => toasts.show(`${chosen.name} plan selected`, { type: 'success' })\n});\n\nconst box = document.createElement('div');\nbox.style.cssText = 'display:grid;gap:16px;justify-items:end;width:100%';\nbox.append(row, next);\nreturn box;",
      run: async function (component, slice, document, mount) {
const toasts = await slice.build('ToastProvider', { singleton: true });
const plans = [
  { id: 'free', name: 'Free', price: '$0', features: ['1 project', 'Community support'] },
  { id: 'pro', name: 'Pro', price: '$12 / month', features: ['Unlimited projects', 'Email support', 'Custom domain'], badge: 'Popular' },
  { id: 'team', name: 'Team', price: '$29 / month', features: ['Everything in Pro', 'Shared workspaces', 'SSO'] }
];
let chosen = null;

const list = (items) => {
  const ul = document.createElement('ul');
  ul.style.cssText = 'margin:0;padding-left:18px;line-height:1.8;font-size:.9rem';
  for (const item of items) {
    const li = document.createElement('li');
    li.textContent = item;
    ul.appendChild(li);
  }
  return ul;
};

const row = document.createElement('div');
row.setAttribute('role', 'group');
row.setAttribute('aria-label', 'Plans');
row.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;width:100%';

const cards = [];
for (const plan of plans) {
  const card = await slice.build('Card', {
    title: plan.name,
    subtitle: plan.price,
    badge: plan.badge || null,
    content: list(plan.features),
    selectable: true,
    // Only one plan at a time: picking one clears the others.
    onSelect: (selected) => {
      chosen = selected ? plan : null;
      if (selected) for (const other of cards) if (other !== card) other.selected = false;
      next.disabled = !chosen;
    }
  });
  cards.push(card);
  row.appendChild(card);
}

const next = await slice.build('Button', {
  value: 'Continue',
  disabled: true,
  onClick: () => toasts.show(`${chosen.name} plan selected`, { type: 'success' })
});

const box = document.createElement('div');
box.style.cssText = 'display:grid;gap:16px;justify-items:end;width:100%';
box.append(row, next);
return box;
}
    },
    {
      label: "Stays: grid or list",
      expected: "listing cards with images; a segmented switch turns the grid into a horizontal list; the heart saves a stay and the badge counts saved stays",
      kind: "script",
      content: "const scene = (from, to, hill) => 'data:image/svg+xml,' + encodeURIComponent(\n  `<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 180\"><defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"${from}\"/><stop offset=\"1\" stop-color=\"${to}\"/></linearGradient></defs><rect width=\"320\" height=\"180\" fill=\"url(#g)\"/><circle cx=\"250\" cy=\"50\" r=\"22\" fill=\"#fff8\" /><path d=\"M0 180 L0 ${hill} Q80 ${hill - 50} 160 ${hill} T320 ${hill - 10} L320 180Z\" fill=\"#0003\"/><path d=\"M0 180 L0 ${hill + 30} Q120 ${hill - 10} 220 ${hill + 25} T320 ${hill + 20} L320 180Z\" fill=\"#0004\"/></svg>`);\n\nconst stays = [\n  { name: 'Mountain cabin', place: 'Mérida, Venezuela', price: '$84 / night', text: 'Wood stove, a view of the valley and a trail from the door.', image: scene('#7dd3fc', '#a78bfa', 120) },\n  { name: 'Beach house', place: 'Los Roques', price: '$140 / night', text: 'Steps from the sand, with a hammock and kayaks.', image: scene('#fde68a', '#38bdf8', 140) },\n  { name: 'City loft', place: 'Caracas', price: '$62 / night', text: 'Bright, quiet, and ten minutes from the metro.', image: scene('#fca5a5', '#6366f1', 110) }\n];\nconst saved = new Set();\n\nconst counter = await slice.build('Badge', { tone: 'accent', value: 0 });\nconst container = document.createElement('div');\n\nconst cards = [];\nfor (const stay of stays) {\n  const card = await slice.build('Card', {\n    title: stay.name,\n    subtitle: `${stay.place} · ${stay.price}`,\n    text: stay.text,\n    image: stay.image,\n    imageAlt: `Photo of the ${stay.name.toLowerCase()}`,\n    href: '#stays',\n    actions: [heartFor(stay)]\n  });\n  cards.push(card);\n  container.appendChild(card);\n}\n\nfunction heartFor(stay) {\n  return {\n    value: 'Save', variant: 'ghost', icon: 'heart',\n    onClick: ({ card }) => {\n      const on = !saved.has(stay.name);\n      on ? saved.add(stay.name) : saved.delete(stay.name);\n      counter.value = saved.size;\n      card.actions = [{ ...heartFor(stay), value: on ? 'Saved' : 'Save', variant: on ? 'soft' : 'ghost' }];\n    }\n  };\n}\n\nfunction show(view) {\n  const list = view === 'list';\n  container.style.cssText = list\n    ? 'display:grid;gap:12px'\n    : 'display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:16px';\n  for (const card of cards) card.layout = list ? 'horizontal' : 'vertical';\n}\nshow('grid');\n\nconst switcher = await slice.build('Tabs', {\n  variant: 'segmented', size: 'sm', ariaLabel: 'View',\n  items: [{ id: 'grid', label: 'Grid', icon: 'grid' }, { id: 'list', label: 'List', icon: 'list' }],\n  onChange: (id) => show(id)\n});\n\nconst bar = document.createElement('div');\nbar.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap';\nconst label = document.createElement('span');\nlabel.style.cssText = 'display:flex;align-items:center;gap:8px';\nlabel.append('Saved', counter);\nbar.append(switcher, label);\n\nconst box = document.createElement('div');\nbox.style.cssText = 'display:grid;gap:16px;width:100%';\nbox.append(bar, container);\nreturn box;",
      run: async function (component, slice, document, mount) {
const scene = (from, to, hill) => 'data:image/svg+xml,' + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="320" height="180" fill="url(#g)"/><circle cx="250" cy="50" r="22" fill="#fff8" /><path d="M0 180 L0 ${hill} Q80 ${hill - 50} 160 ${hill} T320 ${hill - 10} L320 180Z" fill="#0003"/><path d="M0 180 L0 ${hill + 30} Q120 ${hill - 10} 220 ${hill + 25} T320 ${hill + 20} L320 180Z" fill="#0004"/></svg>`);

const stays = [
  { name: 'Mountain cabin', place: 'Mérida, Venezuela', price: '$84 / night', text: 'Wood stove, a view of the valley and a trail from the door.', image: scene('#7dd3fc', '#a78bfa', 120) },
  { name: 'Beach house', place: 'Los Roques', price: '$140 / night', text: 'Steps from the sand, with a hammock and kayaks.', image: scene('#fde68a', '#38bdf8', 140) },
  { name: 'City loft', place: 'Caracas', price: '$62 / night', text: 'Bright, quiet, and ten minutes from the metro.', image: scene('#fca5a5', '#6366f1', 110) }
];
const saved = new Set();

const counter = await slice.build('Badge', { tone: 'accent', value: 0 });
const container = document.createElement('div');

const cards = [];
for (const stay of stays) {
  const card = await slice.build('Card', {
    title: stay.name,
    subtitle: `${stay.place} · ${stay.price}`,
    text: stay.text,
    image: stay.image,
    imageAlt: `Photo of the ${stay.name.toLowerCase()}`,
    href: '#stays',
    actions: [heartFor(stay)]
  });
  cards.push(card);
  container.appendChild(card);
}

function heartFor(stay) {
  return {
    value: 'Save', variant: 'ghost', icon: 'heart',
    onClick: ({ card }) => {
      const on = !saved.has(stay.name);
      on ? saved.add(stay.name) : saved.delete(stay.name);
      counter.value = saved.size;
      card.actions = [{ ...heartFor(stay), value: on ? 'Saved' : 'Save', variant: on ? 'soft' : 'ghost' }];
    }
  };
}

function show(view) {
  const list = view === 'list';
  container.style.cssText = list
    ? 'display:grid;gap:12px'
    : 'display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:16px';
  for (const card of cards) card.layout = list ? 'horizontal' : 'vertical';
}
show('grid');

const switcher = await slice.build('Tabs', {
  variant: 'segmented', size: 'sm', ariaLabel: 'View',
  items: [{ id: 'grid', label: 'Grid', icon: 'grid' }, { id: 'list', label: 'List', icon: 'list' }],
  onChange: (id) => show(id)
});

const bar = document.createElement('div');
bar.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap';
const label = document.createElement('span');
label.style.cssText = 'display:flex;align-items:center;gap:8px';
label.append('Saved', counter);
bar.append(switcher, label);

const box = document.createElement('div');
box.style.cssText = 'display:grid;gap:16px;width:100%';
box.append(bar, container);
return box;
}
    },
    {
      label: "A dashboard that loads",
      expected: "four metric cards show a skeleton, then fill in with the value and a coloured change; Refresh loads them again",
      kind: "script",
      content: "const metrics = [\n  { name: 'Revenue', icon: 'chart-mixed-dollar', unit: '$' },\n  { name: 'Active users', icon: 'users' },\n  { name: 'Error rate', icon: 'bug', unit: '%', lowerIsBetter: true },\n  { name: 'Response time', icon: 'clock', unit: 'ms', lowerIsBetter: true }\n];\n\nconst grid = document.createElement('div');\ngrid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px;width:100%';\n\nconst cards = [];\nfor (const metric of metrics) {\n  const card = await slice.build('Card', { title: metric.name, headerIcon: metric.icon, size: 'sm', loading: true });\n  cards.push(card);\n  grid.appendChild(card);\n}\n\nconst value = (text) => {\n  const el = document.createElement('div');\n  el.style.cssText = 'font-size:1.6rem;font-weight:700;letter-spacing:-.01em';\n  el.textContent = text;\n  return el;\n};\n\nasync function load() {\n  for (const card of cards) card.loading = true;\n  // A pretend request per card: they arrive one by one, and the grid never jumps.\n  await Promise.all(cards.map(async (card, i) => {\n    await new Promise((r) => setTimeout(r, 500 + i * 350));\n    const metric = metrics[i];\n    const raw = Math.round(Math.random() * 900 + 100);\n    const change = Math.round((Math.random() * 30 - 15) * 10) / 10;\n    const good = metric.lowerIsBetter ? change < 0 : change > 0;\n    const shown = metric.unit === '$' ? `$${raw}k` : metric.unit === '%' ? `${(raw / 400).toFixed(2)}%` : metric.unit ? `${raw} ${metric.unit}` : raw.toLocaleString();\n    card.content = value(shown);\n    card.badge = { label: `${change > 0 ? '+' : ''}${change}%`, tone: good ? 'success' : 'danger' };\n    card.subtitle = 'vs. last week';\n    card.loading = false;\n  }));\n}\nload();\n\nconst refresh = await slice.build('Button', { value: 'Refresh', icon: 'refresh', variant: 'outlined', size: 'sm', onClick: () => load() });\nconst box = document.createElement('div');\nbox.style.cssText = 'display:grid;gap:12px;justify-items:start;width:100%';\nbox.append(refresh, grid);\nreturn box;",
      run: async function (component, slice, document, mount) {
const metrics = [
  { name: 'Revenue', icon: 'chart-mixed-dollar', unit: '$' },
  { name: 'Active users', icon: 'users' },
  { name: 'Error rate', icon: 'bug', unit: '%', lowerIsBetter: true },
  { name: 'Response time', icon: 'clock', unit: 'ms', lowerIsBetter: true }
];

const grid = document.createElement('div');
grid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px;width:100%';

const cards = [];
for (const metric of metrics) {
  const card = await slice.build('Card', { title: metric.name, headerIcon: metric.icon, size: 'sm', loading: true });
  cards.push(card);
  grid.appendChild(card);
}

const value = (text) => {
  const el = document.createElement('div');
  el.style.cssText = 'font-size:1.6rem;font-weight:700;letter-spacing:-.01em';
  el.textContent = text;
  return el;
};

async function load() {
  for (const card of cards) card.loading = true;
  // A pretend request per card: they arrive one by one, and the grid never jumps.
  await Promise.all(cards.map(async (card, i) => {
    await new Promise((r) => setTimeout(r, 500 + i * 350));
    const metric = metrics[i];
    const raw = Math.round(Math.random() * 900 + 100);
    const change = Math.round((Math.random() * 30 - 15) * 10) / 10;
    const good = metric.lowerIsBetter ? change < 0 : change > 0;
    const shown = metric.unit === '$' ? `$${raw}k` : metric.unit === '%' ? `${(raw / 400).toFixed(2)}%` : metric.unit ? `${raw} ${metric.unit}` : raw.toLocaleString();
    card.content = value(shown);
    card.badge = { label: `${change > 0 ? '+' : ''}${change}%`, tone: good ? 'success' : 'danger' };
    card.subtitle = 'vs. last week';
    card.loading = false;
  }));
}
load();

const refresh = await slice.build('Button', { value: 'Refresh', icon: 'refresh', variant: 'outlined', size: 'sm', onClick: () => load() });
const box = document.createElement('div');
box.style.cssText = 'display:grid;gap:12px;justify-items:start;width:100%';
box.append(refresh, grid);
return box;
}
    },
    {
      label: "Looks at a glance",
      expected: "the four variants, the three sizes, a card with an icon banner, a disabled card and one with a custom colour",
      kind: "script",
      content: "const box = document.createElement('div');\nbox.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px;width:100%';\nfor (const variant of ['outlined', 'elevated', 'filled', 'ghost']) {\n  box.appendChild(await slice.build('Card', { title: variant, text: `variant: '${variant}'`, variant, headerIcon: 'star' }));\n}\nfor (const size of ['sm', 'md', 'lg']) {\n  box.appendChild(await slice.build('Card', { title: `Size ${size}`, text: 'Padding, title and icon scale together.', size, headerIcon: 'bell', badge: 3 }));\n}\nbox.appendChild(await slice.build('Card', { title: 'Icon banner', text: 'A large mark above the content.', icon: 'cloud-arrow-up', badge: 'New' }));\nbox.appendChild(await slice.build('Card', { title: 'Disabled', text: 'Nothing here can be clicked.', disabled: true, onClick: () => {}, actions: [{ value: 'Retry' }] }));\nbox.appendChild(await slice.build('Card', { title: 'Custom colour', text: 'customColor retints one card.', customColor: { background: '#0f172a', text: '#f8fafc', accent: '#38bdf8' }, headerIcon: 'moon' }));\nreturn box;",
      run: async function (component, slice, document, mount) {
const box = document.createElement('div');
box.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px;width:100%';
for (const variant of ['outlined', 'elevated', 'filled', 'ghost']) {
  box.appendChild(await slice.build('Card', { title: variant, text: `variant: '${variant}'`, variant, headerIcon: 'star' }));
}
for (const size of ['sm', 'md', 'lg']) {
  box.appendChild(await slice.build('Card', { title: `Size ${size}`, text: 'Padding, title and icon scale together.', size, headerIcon: 'bell', badge: 3 }));
}
box.appendChild(await slice.build('Card', { title: 'Icon banner', text: 'A large mark above the content.', icon: 'cloud-arrow-up', badge: 'New' }));
box.appendChild(await slice.build('Card', { title: 'Disabled', text: 'Nothing here can be clicked.', disabled: true, onClick: () => {}, actions: [{ value: 'Retry' }] }));
box.appendChild(await slice.build('Card', { title: 'Custom colour', text: 'customColor retints one card.', customColor: { background: '#0f172a', text: '#f8fafc', accent: '#38bdf8' }, headerIcon: 'moon' }));
return box;
}
    }
  ];
  }

  async init() {
    this.markdownPath = "card.md";
    this.markdownContent = "---\ntitle: Card\nroute: /docs/layout/card\nnavLabel: Card\nsection: Layout\ngroup: Containers\norder: 20\ndescription: One thing, summed up. A product, a person, a file, a project or a metric, shown among others like it, that can lead to its detail. Image or icon, title, badge, content, actions, selectable and loading states.\ncomponent: CardDocumentation\ngenerate: true\ntags: [card, layout, grid, list, tile]\n---\n\n# Card\n\n## Overview\nA `Card` sums up **one thing**: a product, a person, a file, a project, a metric. Cards usually come in groups of the same kind, in a grid or a list, so people can scan and compare them. When the thing has more to it than fits, the card leads there: a link, a Modal, a page.\n\n### When to use it\n- A collection of items of the same kind: projects, listings, team members, reports.\n- A summary that leads to the full record: a click on the card opens it.\n- A choice between a few rich options: plans, delivery methods, templates (`selectable`).\n- A dashboard tile: one metric with its context.\n\n### When not to use it\n- **A section of a page** (a settings group, a form) is not one thing among others like it. Use a plain container or a [Form](/docs/input/form) with sections.\n- **Content that folds open** belongs in [Details](/docs/layout/details).\n- **A message** that comes and goes is a [Toast](/docs/feedback/toast).\n- **Rows people sort and filter** are a [Table](/docs/data/table). Cards are for scanning, tables for comparing values.\n- **One card alone**, with nothing like it next to it, is usually a section in disguise.\n\n## Anatomy\nEvery part is optional, and nothing is drawn unless you ask for it:\n- **Media** at the top: `image`, or `icon` as a large mark. When an image fails to load, the icon takes its place, or there is no media.\n- **Header**:\n  - `headerIcon`, a small mark in a chip beside the title;\n  - `title` and `subtitle`;\n  - `badge` in the corner.\n- **Body**: `text`, then `content`, which takes any nodes or components: a chart, a list, a progress bar, a Table.\n- **Footer**: `actions`, always visible, so they work on phones and from the keyboard.\n\n## Core Behavior\n\n### Leading somewhere\n- `href` turns the title into a link. `target: '_blank'` opens it in a new tab and adds `rel=\"noopener noreferrer\"`.\n- `onClick({ card, event })` turns the title into a button.\n- Either way, the title's click area is stretched over the whole card, so a click anywhere opens it.\n- For screen readers and the keyboard, the card is **one control** (its title) and each action is its own control. There are no buttons inside a button, and Tab goes title → actions.\n- A card with neither `href` nor `onClick` is not a control at all: it is not focusable and does not lift on hover.\n- With no `title`, give the card an `ariaLabel` so the link or button still has a name.\n\n### Actions\n- `actions` is a list of [Button](/docs/input/button) configs: `{ value, variant, icon, onClick, disabled }`. You can also pass nodes you built yourself.\n- `onClick({ card, action })` runs the action. Clicking an action never opens the card.\n- `actionsAlign` arranges the buttons: `'start'` (default), `'end'`, `'between'` or `'stretch'`.\n- Buttons default to `variant: 'outlined'` and a size that follows the card's.\n\n### Choosing\n- `selectable: true` makes the card a toggle (`aria-pressed`). A click selects it or clears it.\n- `onSelect(selected, { card })` and the `card-select` event report the change. `selected` sets it from code.\n- To allow only one selected card (a plan, a shipping method), clear the others in `onSelect`. See the plan example below.\n\n### States\n- `disabled` greys the card out and switches off its link or button and its actions.\n- `loading` shows a skeleton in place of the content and sets `aria-busy`. Use it for a card whose data is on the way, so the grid does not jump when it arrives.\n\n### Badge\n`badge` is a [Badge](/docs/display/badge):\n- a text (`'New'`);\n- a number (`12`, over 99 shows \"99+\");\n- or any [Badge](/docs/display/badge) props (`{ label: 'Blocked', tone: 'danger' }`, `{ value: 3, tone: 'danger', variant: 'filled' }`).\n\nIt shows in the header's corner, with or without media.\n\n### Memory\nThe card owns what it builds (icons, badge, buttons) and what you hand it in `content`. Replacing `content` or `actions` destroys the components that are gone, and destroying the card destroys all of them. Nodes you pass again keep their state.\n\n## Looks\n- `variant`:\n  - `'outlined'` (default): a border;\n  - `'elevated'`: a shadow, no border;\n  - `'filled'`: a tinted surface;\n  - `'ghost'`: neither, for cards inside a surface that already has one.\n\n  `'default'` and `'minimal'`, the old names, still work as `'outlined'` and `'ghost'`.\n- `size`: `'sm'`, `'md'` (default) or `'lg'` sets the padding, the title size and the icon size.\n- `layout: 'horizontal'` puts the media beside the content, which suits lists. On narrow screens it stacks again.\n- `mediaRatio` is the image's aspect ratio (`'16 / 9'` by default).\n- `headingLevel` (default 3) sets the title's heading level, to fit the page's outline.\n- `customColor: { accent, background, text, border }` retints one card. The CSS variables `--slice-card-accent`, `--slice-card-bg`, `--slice-card-text`, `--slice-card-border` and `--slice-card-radius` do the same from a stylesheet.\n\n### Icons\n`icon` and `headerIcon` take a name, or `{ name, size, color }`. The Slice marks (`sliceJs`, `slicePizza`, `sliceLogo`, `singleSlice`) carry their own viewBox, so they fill the chip instead of overflowing it.\n\n## Live Preview\n:::component name=\"Card\"\n{\n  \"title\": \"Website redesign\",\n  \"subtitle\": \"Marketing · due Nov 14\",\n  \"text\": \"New landing page, pricing and the docs home.\",\n  \"headerIcon\": \"rocket\",\n  \"badge\": \"In progress\"\n}\n:::\n\n## Examples\n:::script label=\"Projects\" expected=\"a grid of project cards with a progress bar; clicking a card opens its details in a Modal; Archive asks first, then removes the card and a toast confirms\"\nconst toasts = await slice.build('ToastProvider', { singleton: true });\nconst projects = [\n  { id: 'web', name: 'Website redesign', team: 'Marketing', due: 'Nov 14', done: 68, status: 'On track', icon: 'rocket' },\n  { id: 'app', name: 'Mobile app 2.0', team: 'Product', due: 'Dec 2', done: 35, status: 'At risk', icon: 'mobile-phone' },\n  { id: 'api', name: 'Public API', team: 'Platform', due: 'Oct 30', done: 92, status: 'On track', icon: 'code' },\n  { id: 'hr', name: 'Onboarding guide', team: 'People', due: 'Jan 10', done: 10, status: 'Blocked', icon: 'users' }\n];\nconst tone = { 'On track': 'success', 'At risk': 'warning', 'Blocked': 'danger' };\n\nconst grid = document.createElement('div');\ngrid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:16px;width:100%';\n\nconst progress = (done) => {\n  const box = document.createElement('div');\n  box.style.cssText = 'display:grid;gap:6px;font-size:.8rem;opacity:.85';\n  box.innerHTML = `<div style=\"display:flex;justify-content:space-between\"><span>Progress</span><strong>${done}%</strong></div>\n    <div style=\"height:6px;border-radius:3px;background:color-mix(in srgb,currentColor 14%,transparent)\">\n      <div style=\"height:100%;width:${done}%;border-radius:3px;background:var(--primary-color)\"></div></div>`;\n  return box;\n};\n\nasync function openDetails(project) {\n  const modal = await slice.build('Modal', {\n    title: project.name,\n    description: `${project.team} · due ${project.due}`,\n    icon: project.icon,\n    destroyOnClose: true,\n    content: [progress(project.done), `Status: ${project.status}.`],\n    actions: [{ value: 'Close', variant: 'ghost' }]\n  });\n  document.body.appendChild(modal);\n  await modal.show();\n}\n\nasync function cardFor(project) {\n  const card = await slice.build('Card', {\n    title: project.name,\n    subtitle: `${project.team} · due ${project.due}`,\n    headerIcon: project.icon,\n    badge: { label: project.status, tone: tone[project.status] },\n    content: progress(project.done),\n    onClick: () => openDetails(project),\n    actions: [{\n      value: 'Archive', variant: 'ghost', icon: 'archive',\n      onClick: async ({ card }) => {\n        const ask = await slice.build('Modal', {\n          title: `Archive “${project.name}”?`,\n          tone: 'warning',\n          size: 'sm',\n          destroyOnClose: true,\n          content: 'It leaves the board. You can restore it from the archive later.',\n          actions: [{ value: 'Cancel', variant: 'ghost' }, { value: 'Archive' }]\n        });\n        document.body.appendChild(ask);\n        if ((await ask.show()).returnValue !== 'Archive') return;\n        // Destroying the card destroys what it built: icons, badge, buttons.\n        slice.controller.destroyComponent(card);\n        card.remove();\n        toasts.show(`Archived “${project.name}”`, { type: 'success' });\n      }\n    }]\n  });\n  return card;\n}\n\nfor (const project of projects) grid.appendChild(await cardFor(project));\nreturn grid;\n:::\n\n:::script label=\"Pick a plan\" expected=\"three selectable plan cards where only one can be chosen; the chosen plan shows a check; Continue is enabled once a plan is picked and confirms with a toast\"\nconst toasts = await slice.build('ToastProvider', { singleton: true });\nconst plans = [\n  { id: 'free', name: 'Free', price: '$0', features: ['1 project', 'Community support'] },\n  { id: 'pro', name: 'Pro', price: '$12 / month', features: ['Unlimited projects', 'Email support', 'Custom domain'], badge: 'Popular' },\n  { id: 'team', name: 'Team', price: '$29 / month', features: ['Everything in Pro', 'Shared workspaces', 'SSO'] }\n];\nlet chosen = null;\n\nconst list = (items) => {\n  const ul = document.createElement('ul');\n  ul.style.cssText = 'margin:0;padding-left:18px;line-height:1.8;font-size:.9rem';\n  for (const item of items) {\n    const li = document.createElement('li');\n    li.textContent = item;\n    ul.appendChild(li);\n  }\n  return ul;\n};\n\nconst row = document.createElement('div');\nrow.setAttribute('role', 'group');\nrow.setAttribute('aria-label', 'Plans');\nrow.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;width:100%';\n\nconst cards = [];\nfor (const plan of plans) {\n  const card = await slice.build('Card', {\n    title: plan.name,\n    subtitle: plan.price,\n    badge: plan.badge || null,\n    content: list(plan.features),\n    selectable: true,\n    // Only one plan at a time: picking one clears the others.\n    onSelect: (selected) => {\n      chosen = selected ? plan : null;\n      if (selected) for (const other of cards) if (other !== card) other.selected = false;\n      next.disabled = !chosen;\n    }\n  });\n  cards.push(card);\n  row.appendChild(card);\n}\n\nconst next = await slice.build('Button', {\n  value: 'Continue',\n  disabled: true,\n  onClick: () => toasts.show(`${chosen.name} plan selected`, { type: 'success' })\n});\n\nconst box = document.createElement('div');\nbox.style.cssText = 'display:grid;gap:16px;justify-items:end;width:100%';\nbox.append(row, next);\nreturn box;\n:::\n\n:::script label=\"Stays: grid or list\" expected=\"listing cards with images; a segmented switch turns the grid into a horizontal list; the heart saves a stay and the badge counts saved stays\"\nconst scene = (from, to, hill) => 'data:image/svg+xml,' + encodeURIComponent(\n  `<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 180\"><defs><linearGradient id=\"g\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"${from}\"/><stop offset=\"1\" stop-color=\"${to}\"/></linearGradient></defs><rect width=\"320\" height=\"180\" fill=\"url(#g)\"/><circle cx=\"250\" cy=\"50\" r=\"22\" fill=\"#fff8\" /><path d=\"M0 180 L0 ${hill} Q80 ${hill - 50} 160 ${hill} T320 ${hill - 10} L320 180Z\" fill=\"#0003\"/><path d=\"M0 180 L0 ${hill + 30} Q120 ${hill - 10} 220 ${hill + 25} T320 ${hill + 20} L320 180Z\" fill=\"#0004\"/></svg>`);\n\nconst stays = [\n  { name: 'Mountain cabin', place: 'Mérida, Venezuela', price: '$84 / night', text: 'Wood stove, a view of the valley and a trail from the door.', image: scene('#7dd3fc', '#a78bfa', 120) },\n  { name: 'Beach house', place: 'Los Roques', price: '$140 / night', text: 'Steps from the sand, with a hammock and kayaks.', image: scene('#fde68a', '#38bdf8', 140) },\n  { name: 'City loft', place: 'Caracas', price: '$62 / night', text: 'Bright, quiet, and ten minutes from the metro.', image: scene('#fca5a5', '#6366f1', 110) }\n];\nconst saved = new Set();\n\nconst counter = await slice.build('Badge', { tone: 'accent', value: 0 });\nconst container = document.createElement('div');\n\nconst cards = [];\nfor (const stay of stays) {\n  const card = await slice.build('Card', {\n    title: stay.name,\n    subtitle: `${stay.place} · ${stay.price}`,\n    text: stay.text,\n    image: stay.image,\n    imageAlt: `Photo of the ${stay.name.toLowerCase()}`,\n    href: '#stays',\n    actions: [heartFor(stay)]\n  });\n  cards.push(card);\n  container.appendChild(card);\n}\n\nfunction heartFor(stay) {\n  return {\n    value: 'Save', variant: 'ghost', icon: 'heart',\n    onClick: ({ card }) => {\n      const on = !saved.has(stay.name);\n      on ? saved.add(stay.name) : saved.delete(stay.name);\n      counter.value = saved.size;\n      card.actions = [{ ...heartFor(stay), value: on ? 'Saved' : 'Save', variant: on ? 'soft' : 'ghost' }];\n    }\n  };\n}\n\nfunction show(view) {\n  const list = view === 'list';\n  container.style.cssText = list\n    ? 'display:grid;gap:12px'\n    : 'display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:16px';\n  for (const card of cards) card.layout = list ? 'horizontal' : 'vertical';\n}\nshow('grid');\n\nconst switcher = await slice.build('Tabs', {\n  variant: 'segmented', size: 'sm', ariaLabel: 'View',\n  items: [{ id: 'grid', label: 'Grid', icon: 'grid' }, { id: 'list', label: 'List', icon: 'list' }],\n  onChange: (id) => show(id)\n});\n\nconst bar = document.createElement('div');\nbar.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap';\nconst label = document.createElement('span');\nlabel.style.cssText = 'display:flex;align-items:center;gap:8px';\nlabel.append('Saved', counter);\nbar.append(switcher, label);\n\nconst box = document.createElement('div');\nbox.style.cssText = 'display:grid;gap:16px;width:100%';\nbox.append(bar, container);\nreturn box;\n:::\n\n:::script label=\"A dashboard that loads\" expected=\"four metric cards show a skeleton, then fill in with the value and a coloured change; Refresh loads them again\"\nconst metrics = [\n  { name: 'Revenue', icon: 'chart-mixed-dollar', unit: '$' },\n  { name: 'Active users', icon: 'users' },\n  { name: 'Error rate', icon: 'bug', unit: '%', lowerIsBetter: true },\n  { name: 'Response time', icon: 'clock', unit: 'ms', lowerIsBetter: true }\n];\n\nconst grid = document.createElement('div');\ngrid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px;width:100%';\n\nconst cards = [];\nfor (const metric of metrics) {\n  const card = await slice.build('Card', { title: metric.name, headerIcon: metric.icon, size: 'sm', loading: true });\n  cards.push(card);\n  grid.appendChild(card);\n}\n\nconst value = (text) => {\n  const el = document.createElement('div');\n  el.style.cssText = 'font-size:1.6rem;font-weight:700;letter-spacing:-.01em';\n  el.textContent = text;\n  return el;\n};\n\nasync function load() {\n  for (const card of cards) card.loading = true;\n  // A pretend request per card: they arrive one by one, and the grid never jumps.\n  await Promise.all(cards.map(async (card, i) => {\n    await new Promise((r) => setTimeout(r, 500 + i * 350));\n    const metric = metrics[i];\n    const raw = Math.round(Math.random() * 900 + 100);\n    const change = Math.round((Math.random() * 30 - 15) * 10) / 10;\n    const good = metric.lowerIsBetter ? change < 0 : change > 0;\n    const shown = metric.unit === '$' ? `$${raw}k` : metric.unit === '%' ? `${(raw / 400).toFixed(2)}%` : metric.unit ? `${raw} ${metric.unit}` : raw.toLocaleString();\n    card.content = value(shown);\n    card.badge = { label: `${change > 0 ? '+' : ''}${change}%`, tone: good ? 'success' : 'danger' };\n    card.subtitle = 'vs. last week';\n    card.loading = false;\n  }));\n}\nload();\n\nconst refresh = await slice.build('Button', { value: 'Refresh', icon: 'refresh', variant: 'outlined', size: 'sm', onClick: () => load() });\nconst box = document.createElement('div');\nbox.style.cssText = 'display:grid;gap:12px;justify-items:start;width:100%';\nbox.append(refresh, grid);\nreturn box;\n:::\n\n:::script label=\"Looks at a glance\" expected=\"the four variants, the three sizes, a card with an icon banner, a disabled card and one with a custom colour\"\nconst box = document.createElement('div');\nbox.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px;width:100%';\nfor (const variant of ['outlined', 'elevated', 'filled', 'ghost']) {\n  box.appendChild(await slice.build('Card', { title: variant, text: `variant: '${variant}'`, variant, headerIcon: 'star' }));\n}\nfor (const size of ['sm', 'md', 'lg']) {\n  box.appendChild(await slice.build('Card', { title: `Size ${size}`, text: 'Padding, title and icon scale together.', size, headerIcon: 'bell', badge: 3 }));\n}\nbox.appendChild(await slice.build('Card', { title: 'Icon banner', text: 'A large mark above the content.', icon: 'cloud-arrow-up', badge: 'New' }));\nbox.appendChild(await slice.build('Card', { title: 'Disabled', text: 'Nothing here can be clicked.', disabled: true, onClick: () => {}, actions: [{ value: 'Retry' }] }));\nbox.appendChild(await slice.build('Card', { title: 'Custom colour', text: 'customColor retints one card.', customColor: { background: '#0f172a', text: '#f8fafc', accent: '#38bdf8' }, headerIcon: 'moon' }));\nreturn box;\n:::\n\n## Best Practices\n\n:::tip\nKeep the cards in a group the same shape: the same parts, in the same order, with text of similar length. People compare cards by looking at the same spot on each one.\n:::\n\n:::tip\nPut the action people take most often on the card itself (`onClick` or `href`) and the rest in `actions`. A card with five buttons is a form in disguise.\n:::\n\nUse `loading` while the data is on the way instead of building the cards afterwards: the grid keeps its shape, and nothing jumps under the pointer.\n\n## Pitfalls\n\n:::warning\nDo not put links or buttons in `text`. Put controls in `content` or `actions`: they sit above the card's click area, so they keep working on their own.\n:::\n\nGive images an `imageAlt` that says what is in the picture, or leave it empty when the picture only decorates. Repeating the title in it makes screen readers say the name twice.\n\n`details`, `open` and the fold-out chevron are gone. A card that has to unfold something holds a [Details](/docs/layout/details) in `content`.\n\n:::related\n- [Details](/docs/layout/details) - The folding content a card no longer has.\n- [Grid](/docs/layout/grid) - Cards in columns.\n- [Data list](/docs/data/datalist) - The same records as rows.\n- [Feature list](/docs/display/feature-list) - Short cards, one line each.\n:::\n";
    if (true) {
      await this.setupCopyButton();
    }
      {
         const container = this.querySelector('[data-block-id="doc-block-1"]');
         if (container) {
            let props = {};
            if ("{\n  \"title\": \"Website redesign\",\n  \"subtitle\": \"Marketing · due Nov 14\",\n  \"text\": \"New landing page, pricing and the docs home.\",\n  \"headerIcon\": \"rocket\",\n  \"badge\": \"In progress\"\n}") {
               try {
                  props = JSON.parse("{\n  \"title\": \"Website redesign\",\n  \"subtitle\": \"Marketing · due Nov 14\",\n  \"text\": \"New landing page, pricing and the docs home.\",\n  \"headerIcon\": \"rocket\",\n  \"badge\": \"In progress\"\n}");
               } catch (error) {
                  console.warn('Invalid component props JSON:', error);
               }
            }
            const component = await slice.build('Card', props);
            container.appendChild(component);
         }
       }
      {
         const container = this.querySelector('[data-block-id="doc-block-7"]');
         if (container) {
            const body = document.createElement('div');
            body.className = 'doc-callout-body';
            body.innerHTML = "<p>Keep the cards in a group the same shape: the same parts, in the same order, with text of similar length. People compare cards by looking at the same spot on each one.</p>";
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
            const body = document.createElement('div');
            body.className = 'doc-callout-body';
            body.innerHTML = "<p>Put the action people take most often on the card itself (<code>onClick</code> or <code>href</code>) and the rest in <code>actions</code>. A card with five buttons is a form in disguise.</p>";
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
         const container = this.querySelector('[data-block-id="doc-block-9"]');
         if (container) {
            const body = document.createElement('div');
            body.className = 'doc-callout-body';
            body.innerHTML = "<p>Do not put links or buttons in <code>text</code>. Put controls in <code>content</code> or <code>actions</code>: they sit above the card's click area, so they keep working on their own.</p>";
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
         const container = this.querySelector('[data-block-id="doc-block-10"]');
         if (container) {
            const items = [{"title":"Details","path":"/docs/layout/details","text":"The folding content a card no longer has."},{"title":"Grid","path":"/docs/layout/grid","text":"Cards in columns."},{"title":"Data list","path":"/docs/data/datalist","text":"The same records as rows."},{"title":"Feature list","path":"/docs/display/feature-list","text":"Short cards, one line each."}];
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
         const container = this.querySelector('[data-block-id="doc-block-11"]');
         if (container) {
            let props = {};
            if ("{\"props\":[{\"path\":\"title\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"subtitle\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"text\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"content\",\"type\":\"any\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"icon\",\"type\":\"string | object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"headerIcon\",\"type\":\"string | object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"image\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"imageAlt\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"mediaRatio\",\"type\":\"string\",\"required\":false,\"default\":\"16 / 9\",\"allowedValues\":[]},{\"path\":\"badge\",\"type\":\"any\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"actions\",\"type\":\"array\",\"required\":false,\"default\":\"[]\",\"allowedValues\":[]},{\"path\":\"actionsAlign\",\"type\":\"string\",\"required\":false,\"default\":\"start\",\"allowedValues\":[\"start\",\"end\",\"between\",\"stretch\"]},{\"path\":\"href\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"target\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"onClick\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"selectable\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"selected\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"onSelect\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"disabled\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"loading\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"variant\",\"type\":\"string\",\"required\":false,\"default\":\"outlined\",\"allowedValues\":[\"outlined\",\"elevated\",\"filled\",\"ghost\",\"default\",\"minimal\"]},{\"path\":\"size\",\"type\":\"string\",\"required\":false,\"default\":\"md\",\"allowedValues\":[\"sm\",\"md\",\"lg\"]},{\"path\":\"layout\",\"type\":\"string\",\"required\":false,\"default\":\"vertical\",\"allowedValues\":[\"vertical\",\"horizontal\"]},{\"path\":\"interactive\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"headingLevel\",\"type\":\"number\",\"required\":false,\"default\":\"3\",\"allowedValues\":[]},{\"path\":\"ariaLabel\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"customColor\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"details\",\"type\":\"any\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"open\",\"type\":\"boolean\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"isOpen\",\"type\":\"boolean\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}") {
               try {
                  props = JSON.parse("{\"props\":[{\"path\":\"title\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"subtitle\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"text\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"content\",\"type\":\"any\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"icon\",\"type\":\"string | object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"headerIcon\",\"type\":\"string | object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"image\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"imageAlt\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"mediaRatio\",\"type\":\"string\",\"required\":false,\"default\":\"16 / 9\",\"allowedValues\":[]},{\"path\":\"badge\",\"type\":\"any\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"actions\",\"type\":\"array\",\"required\":false,\"default\":\"[]\",\"allowedValues\":[]},{\"path\":\"actionsAlign\",\"type\":\"string\",\"required\":false,\"default\":\"start\",\"allowedValues\":[\"start\",\"end\",\"between\",\"stretch\"]},{\"path\":\"href\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"target\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"onClick\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"selectable\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"selected\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"onSelect\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"disabled\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"loading\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"variant\",\"type\":\"string\",\"required\":false,\"default\":\"outlined\",\"allowedValues\":[\"outlined\",\"elevated\",\"filled\",\"ghost\",\"default\",\"minimal\"]},{\"path\":\"size\",\"type\":\"string\",\"required\":false,\"default\":\"md\",\"allowedValues\":[\"sm\",\"md\",\"lg\"]},{\"path\":\"layout\",\"type\":\"string\",\"required\":false,\"default\":\"vertical\",\"allowedValues\":[\"vertical\",\"horizontal\"]},{\"path\":\"interactive\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"headingLevel\",\"type\":\"number\",\"required\":false,\"default\":\"3\",\"allowedValues\":[]},{\"path\":\"ariaLabel\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"customColor\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"details\",\"type\":\"any\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"open\",\"type\":\"boolean\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"isOpen\",\"type\":\"boolean\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}");
               } catch (error) {
                  console.warn('Invalid component props JSON:', error);
               }
            }
            const component = await slice.build('PropsTable', props);
            container.appendChild(component);
         }
       }
      {
         const links = [{"text":"Form","path":"/docs/input/form"},{"text":"Details","path":"/docs/layout/details"},{"text":"Toast","path":"/docs/feedback/toast"},{"text":"Table","path":"/docs/data/table"},{"text":"Button","path":"/docs/input/button"},{"text":"Badge","path":"/docs/display/badge"},{"text":"Badge","path":"/docs/display/badge"},{"text":"Details","path":"/docs/layout/details"}];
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
      () => slice.build("Badge", props),
      () => slice.build("Button", props),
      () => slice.build("Card", props),
      () => slice.build("Modal", props),
      () => slice.build("Tabs", props),
      () => slice.build("ToastProvider", props)
    ];
  }
}

customElements.define('slice-carddocumentation', CardDocumentation);
