export default class ModalDocumentation extends HTMLElement {
  constructor(props) {
    super();
    slice.attachTemplate(this);
    slice.controller.setComponentProps(this, props);
     this.debuggerProps = [];
     this._inlineLinks = [];
     this.scriptScenarios = [
    {
      label: "Projects: delete with a typed confirmation",
      expected: "the ⋯ menu of a row opens a danger modal; Delete stays disabled until you type the project name; the row disappears and a toast confirms",
      kind: "script",
      content: "const toasts = await slice.build('ToastProvider', { singleton: true });\nlet projects = [\n  { id: 1, name: 'website-redesign', owner: 'Ana López', files: 24, updated: '2 hours ago' },\n  { id: 2, name: 'mobile-app', owner: 'José Pérez', files: 112, updated: 'yesterday' },\n  { id: 3, name: 'q4-report', owner: 'Lucas Molina', files: 8, updated: '3 days ago' },\n  { id: 4, name: 'brand-assets', owner: 'Ana López', files: 57, updated: 'last week' }\n];\n\nconst confirmDelete = async (row) => {\n  const hint = document.createElement('p');\n  hint.style.margin = '0 0 10px';\n  const name = document.createElement('strong');\n  name.textContent = row.name;\n  hint.append('Type ', name, ' to confirm.');\n  const input = await slice.build('Input', { placeholder: row.name });\n\n  const modal = await slice.build('Modal', {\n    title: `Delete ${row.name}?`,\n    description: `Its ${row.files} files and the whole history go with it. This cannot be undone.`,\n    tone: 'danger',\n    size: 'sm',\n    content: [hint, input],\n    initialFocus: 'input',\n    destroyOnClose: true,\n    actions: [\n      { value: 'Cancel', variant: 'ghost' },\n      { value: 'Delete project', variant: 'danger', close: 'delete', disabled: true }\n    ]\n  });\n  // The destructive button only wakes up once the name is typed exactly.\n  const matches = () => input.value.trim() === row.name;\n  input.onChange = () => {\n    const btn = modal.footerElement.querySelector('.slice-modal__action:last-child');\n    if (btn) btn.disabled = !matches();\n  };\n  input.addEventListener('keydown', (event) => {\n    if (event.key === 'Enter' && matches()) modal.close('delete');\n  });\n\n  document.body.appendChild(modal);\n  const { returnValue } = await modal.show();\n  if (returnValue !== 'delete') return;\n  projects = projects.filter((p) => p.id !== row.id);\n  table.rows = projects;\n  toasts.show(`${row.name} was deleted`, { type: 'success' });\n};\n\nconst table = await slice.build('Table', {\n  columns: [\n    { key: 'name', label: 'Project', sortable: true },\n    { key: 'owner', label: 'Owner' },\n    { key: 'files', label: 'Files', sortable: true },\n    { key: 'updated', label: 'Updated' }\n  ],\n  rows: projects,\n  rowKey: 'id',\n  rowActions: [\n    { label: 'Delete', danger: true, onClick: ({ row }) => confirmDelete(row) }\n  ]\n});\ntable.style.width = '100%';\nreturn table;",
      run: async function (component, slice, document, mount) {
const toasts = await slice.build('ToastProvider', { singleton: true });
let projects = [
  { id: 1, name: 'website-redesign', owner: 'Ana López', files: 24, updated: '2 hours ago' },
  { id: 2, name: 'mobile-app', owner: 'José Pérez', files: 112, updated: 'yesterday' },
  { id: 3, name: 'q4-report', owner: 'Lucas Molina', files: 8, updated: '3 days ago' },
  { id: 4, name: 'brand-assets', owner: 'Ana López', files: 57, updated: 'last week' }
];

const confirmDelete = async (row) => {
  const hint = document.createElement('p');
  hint.style.margin = '0 0 10px';
  const name = document.createElement('strong');
  name.textContent = row.name;
  hint.append('Type ', name, ' to confirm.');
  const input = await slice.build('Input', { placeholder: row.name });

  const modal = await slice.build('Modal', {
    title: `Delete ${row.name}?`,
    description: `Its ${row.files} files and the whole history go with it. This cannot be undone.`,
    tone: 'danger',
    size: 'sm',
    content: [hint, input],
    initialFocus: 'input',
    destroyOnClose: true,
    actions: [
      { value: 'Cancel', variant: 'ghost' },
      { value: 'Delete project', variant: 'danger', close: 'delete', disabled: true }
    ]
  });
  // The destructive button only wakes up once the name is typed exactly.
  const matches = () => input.value.trim() === row.name;
  input.onChange = () => {
    const btn = modal.footerElement.querySelector('.slice-modal__action:last-child');
    if (btn) btn.disabled = !matches();
  };
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && matches()) modal.close('delete');
  });

  document.body.appendChild(modal);
  const { returnValue } = await modal.show();
  if (returnValue !== 'delete') return;
  projects = projects.filter((p) => p.id !== row.id);
  table.rows = projects;
  toasts.show(`${row.name} was deleted`, { type: 'success' });
};

const table = await slice.build('Table', {
  columns: [
    { key: 'name', label: 'Project', sortable: true },
    { key: 'owner', label: 'Owner' },
    { key: 'files', label: 'Files', sortable: true },
    { key: 'updated', label: 'Updated' }
  ],
  rows: projects,
  rowKey: 'id',
  rowActions: [
    { label: 'Delete', danger: true, onClick: ({ row }) => confirmDelete(row) }
  ]
});
table.style.width = '100%';
return table;
}
    },
    {
      label: "Contacts: edit in a Form, with an unsaved-changes guard",
      expected: "clicking a card opens a Form; closing with changes asks first in a second, stacked modal; Save updates the card",
      kind: "script",
      content: "const toasts = await slice.build('ToastProvider', { singleton: true });\nconst contacts = [\n  { name: 'Ana López', email: 'ana@example.com', role: 'Owner', notify: true },\n  { name: 'José Pérez', email: 'jose@example.com', role: 'Editor', notify: false },\n  { name: 'Lucas Molina', email: 'lucas@example.com', role: 'Viewer', notify: true }\n];\n\n// A second modal on top of the first: both share the scroll lock and the\n// focus goes back to the form when it closes.\nconst askDiscard = async () => {\n  const ask = await slice.build('Modal', {\n    title: 'Discard your changes?',\n    description: 'What you typed in this form will be lost.',\n    tone: 'warning',\n    size: 'sm',\n    destroyOnClose: true,\n    actions: [\n      { value: 'Keep editing', variant: 'ghost', autofocus: true },\n      { value: 'Discard', variant: 'danger', close: 'discard' }\n    ]\n  });\n  document.body.appendChild(ask);\n  return (await ask.show()).returnValue === 'discard';\n};\n\nconst edit = async (contact, card) => {\n  let modal;\n  const form = await slice.build('Form', {\n    variant: 'plain',\n    columns: 2,\n    submitText: 'Save changes',\n    schema: [\n      { kind: 'field', name: 'name', label: 'Name', component: 'Input', required: true, value: contact.name },\n      { kind: 'field', name: 'email', label: 'Email', component: 'Input', required: true, value: contact.email,\n        validate: (v) => (/\\S+@\\S+\\.\\S+/.test(v) ? null : 'Enter a valid email') },\n      { kind: 'field', name: 'role', label: 'Role', component: 'RadioGroup', full: true, value: contact.role,\n        props: { options: ['Owner', 'Editor', 'Viewer'], orientation: 'horizontal' } },\n      { kind: 'field', name: 'notify', label: 'Email them when someone comments', component: 'Switch',\n        valueProp: 'checked', full: true, value: contact.notify }\n    ],\n    onSubmit: (values) => {\n      Object.assign(contact, values);\n      card.title = contact.name;\n      card.text = `${contact.role} · ${contact.email}`;\n      modal.close('saved');   // close() skips the guard: nothing is lost\n      toasts.show(`Saved ${contact.name}`, { type: 'success' });\n    }\n  });\n  const initial = JSON.stringify(form.getValues());\n\n  modal = await slice.build('Modal', {\n    title: `Edit ${contact.name}`,\n    description: 'Changes are visible to the whole team.',\n    size: 'lg',\n    mobileLayout: 'sheet',\n    content: form,\n    destroyOnClose: true,   // also destroys the Form inside\n    onBeforeClose: async () => JSON.stringify(form.getValues()) === initial || askDiscard()\n  });\n  document.body.appendChild(modal);\n  modal.open = true;\n};\n\nconst grid = document.createElement('div');\ngrid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px;width:100%';\nfor (const contact of contacts) {\n  const card = await slice.build('Card', {\n    title: contact.name,\n    text: `${contact.role} · ${contact.email}`,\n    variant: 'outlined',\n    interactive: true\n  });\n  card.onClick = () => edit(contact, card);\n  grid.appendChild(card);\n}\nreturn grid;",
      run: async function (component, slice, document, mount) {
const toasts = await slice.build('ToastProvider', { singleton: true });
const contacts = [
  { name: 'Ana López', email: 'ana@example.com', role: 'Owner', notify: true },
  { name: 'José Pérez', email: 'jose@example.com', role: 'Editor', notify: false },
  { name: 'Lucas Molina', email: 'lucas@example.com', role: 'Viewer', notify: true }
];

// A second modal on top of the first: both share the scroll lock and the
// focus goes back to the form when it closes.
const askDiscard = async () => {
  const ask = await slice.build('Modal', {
    title: 'Discard your changes?',
    description: 'What you typed in this form will be lost.',
    tone: 'warning',
    size: 'sm',
    destroyOnClose: true,
    actions: [
      { value: 'Keep editing', variant: 'ghost', autofocus: true },
      { value: 'Discard', variant: 'danger', close: 'discard' }
    ]
  });
  document.body.appendChild(ask);
  return (await ask.show()).returnValue === 'discard';
};

const edit = async (contact, card) => {
  let modal;
  const form = await slice.build('Form', {
    variant: 'plain',
    columns: 2,
    submitText: 'Save changes',
    schema: [
      { kind: 'field', name: 'name', label: 'Name', component: 'Input', required: true, value: contact.name },
      { kind: 'field', name: 'email', label: 'Email', component: 'Input', required: true, value: contact.email,
        validate: (v) => (/\S+@\S+\.\S+/.test(v) ? null : 'Enter a valid email') },
      { kind: 'field', name: 'role', label: 'Role', component: 'RadioGroup', full: true, value: contact.role,
        props: { options: ['Owner', 'Editor', 'Viewer'], orientation: 'horizontal' } },
      { kind: 'field', name: 'notify', label: 'Email them when someone comments', component: 'Switch',
        valueProp: 'checked', full: true, value: contact.notify }
    ],
    onSubmit: (values) => {
      Object.assign(contact, values);
      card.title = contact.name;
      card.text = `${contact.role} · ${contact.email}`;
      modal.close('saved');   // close() skips the guard: nothing is lost
      toasts.show(`Saved ${contact.name}`, { type: 'success' });
    }
  });
  const initial = JSON.stringify(form.getValues());

  modal = await slice.build('Modal', {
    title: `Edit ${contact.name}`,
    description: 'Changes are visible to the whole team.',
    size: 'lg',
    mobileLayout: 'sheet',
    content: form,
    destroyOnClose: true,   // also destroys the Form inside
    onBeforeClose: async () => JSON.stringify(form.getValues()) === initial || askDiscard()
  });
  document.body.appendChild(modal);
  modal.open = true;
};

const grid = document.createElement('div');
grid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px;width:100%';
for (const contact of contacts) {
  const card = await slice.build('Card', {
    title: contact.name,
    text: `${contact.role} · ${contact.email}`,
    variant: 'outlined',
    interactive: true
  });
  card.onClick = () => edit(contact, card);
  grid.appendChild(card);
}
return grid;
}
    },
    {
      label: "Orders: a filters drawer",
      expected: "Filters opens a drawer (a sheet on phones) with a RadioGroup, a Select and a Switch; Apply filters the table and shows removable chips",
      kind: "script",
      content: "const names = ['Ana López', 'José Pérez', 'Lucas Molina', 'María Ruiz', 'Carlos Díaz', 'Elena Mora'];\nconst cities = ['Maracaibo', 'Caracas', 'Valencia', 'Mérida'];\nconst statuses = ['Pending', 'Shipped', 'Delivered'];\nconst orders = Array.from({ length: 30 }, (_, i) => ({\n  id: 1001 + i,\n  customer: names[i % names.length],\n  city: cities[(i * 3) % cities.length],\n  status: statuses[i % statuses.length],\n  express: i % 4 === 0,\n  total: ((i * 37) % 180) + 20\n}));\nconst filters = { status: 'All', cities: [], express: false };\n\nconst table = await slice.build('Table', {\n  columns: [\n    { key: 'id', label: 'Order', render: (row) => `#${row.id}` },\n    { key: 'customer', label: 'Customer', sortable: true },\n    { key: 'city', label: 'City' },\n    { key: 'status', label: 'Status' },\n    { key: 'total', label: 'Total', align: 'right', sortable: true, render: (row) => `$${row.total}` }\n  ],\n  rows: orders,\n  rowKey: 'id',\n  pageSize: 8\n});\ntable.style.width = '100%';\n\nconst chips = document.createElement('div');\nchips.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;align-items:center;min-height:32px';\n\nconst apply = async () => {\n  table.rows = orders.filter((o) =>\n    (filters.status === 'All' || o.status === filters.status) &&\n    (filters.cities.length === 0 || filters.cities.includes(o.city)) &&\n    (!filters.express || o.express));\n  slice.controller.destroyByContainer(chips);\n  chips.replaceChildren();\n  const add = async (label, clear) => {\n    chips.appendChild(await slice.build('Chip', {\n      label, size: 'sm', variant: 'accent', removable: true,\n      onRemove: () => { clear(); apply(); }\n    }));\n  };\n  if (filters.status !== 'All') await add(filters.status, () => { filters.status = 'All'; });\n  for (const city of filters.cities) await add(city, () => { filters.cities = filters.cities.filter((c) => c !== city); });\n  if (filters.express) await add('Express only', () => { filters.express = false; });\n};\n\nconst openFilters = async () => {\n  const status = await slice.build('RadioGroup', {\n    label: 'Status', options: ['All', ...statuses], value: filters.status\n  });\n  const city = await slice.build('Select', {\n    label: 'City', options: cities, multiple: true, selected: filters.cities\n  });\n  const express = await slice.build('Switch', {\n    label: 'Express shipping only', checked: filters.express, labelPlacement: 'left'\n  });\n  const body = document.createElement('div');\n  body.style.cssText = 'display:flex;flex-direction:column;gap:20px';\n  body.append(status, city, express);\n\n  const modal = await slice.build('Modal', {\n    title: 'Filters',\n    description: `${orders.length} orders`,\n    layout: 'drawer',\n    size: 'sm',\n    mobileLayout: 'sheet',\n    content: body,\n    destroyOnClose: true,\n    actionsAlign: 'stretch',\n    actions: [\n      { value: 'Reset', variant: 'outlined', onClick: () => { status.value = 'All'; city.selected = []; express.checked = false; } },\n      {\n        value: 'Apply', close: true,\n        onClick: () => {\n          filters.status = status.value;\n          filters.cities = [...(city.selected || [])];\n          filters.express = express.checked;\n          apply();\n        }\n      }\n    ]\n  });\n  document.body.appendChild(modal);\n  modal.open = true;\n};\n\nconst button = await slice.build('Button', { value: 'Filters', icon: 'filter', variant: 'outlined', onClick: openFilters });\nconst bar = document.createElement('div');\nbar.style.cssText = 'display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-bottom:12px';\nbar.append(button, chips);\nconst wrap = document.createElement('div');\nwrap.style.width = '100%';\nwrap.append(bar, table);\nreturn wrap;",
      run: async function (component, slice, document, mount) {
const names = ['Ana López', 'José Pérez', 'Lucas Molina', 'María Ruiz', 'Carlos Díaz', 'Elena Mora'];
const cities = ['Maracaibo', 'Caracas', 'Valencia', 'Mérida'];
const statuses = ['Pending', 'Shipped', 'Delivered'];
const orders = Array.from({ length: 30 }, (_, i) => ({
  id: 1001 + i,
  customer: names[i % names.length],
  city: cities[(i * 3) % cities.length],
  status: statuses[i % statuses.length],
  express: i % 4 === 0,
  total: ((i * 37) % 180) + 20
}));
const filters = { status: 'All', cities: [], express: false };

const table = await slice.build('Table', {
  columns: [
    { key: 'id', label: 'Order', render: (row) => `#${row.id}` },
    { key: 'customer', label: 'Customer', sortable: true },
    { key: 'city', label: 'City' },
    { key: 'status', label: 'Status' },
    { key: 'total', label: 'Total', align: 'right', sortable: true, render: (row) => `$${row.total}` }
  ],
  rows: orders,
  rowKey: 'id',
  pageSize: 8
});
table.style.width = '100%';

const chips = document.createElement('div');
chips.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;align-items:center;min-height:32px';

const apply = async () => {
  table.rows = orders.filter((o) =>
    (filters.status === 'All' || o.status === filters.status) &&
    (filters.cities.length === 0 || filters.cities.includes(o.city)) &&
    (!filters.express || o.express));
  slice.controller.destroyByContainer(chips);
  chips.replaceChildren();
  const add = async (label, clear) => {
    chips.appendChild(await slice.build('Chip', {
      label, size: 'sm', variant: 'accent', removable: true,
      onRemove: () => { clear(); apply(); }
    }));
  };
  if (filters.status !== 'All') await add(filters.status, () => { filters.status = 'All'; });
  for (const city of filters.cities) await add(city, () => { filters.cities = filters.cities.filter((c) => c !== city); });
  if (filters.express) await add('Express only', () => { filters.express = false; });
};

const openFilters = async () => {
  const status = await slice.build('RadioGroup', {
    label: 'Status', options: ['All', ...statuses], value: filters.status
  });
  const city = await slice.build('Select', {
    label: 'City', options: cities, multiple: true, selected: filters.cities
  });
  const express = await slice.build('Switch', {
    label: 'Express shipping only', checked: filters.express, labelPlacement: 'left'
  });
  const body = document.createElement('div');
  body.style.cssText = 'display:flex;flex-direction:column;gap:20px';
  body.append(status, city, express);

  const modal = await slice.build('Modal', {
    title: 'Filters',
    description: `${orders.length} orders`,
    layout: 'drawer',
    size: 'sm',
    mobileLayout: 'sheet',
    content: body,
    destroyOnClose: true,
    actionsAlign: 'stretch',
    actions: [
      { value: 'Reset', variant: 'outlined', onClick: () => { status.value = 'All'; city.selected = []; express.checked = false; } },
      {
        value: 'Apply', close: true,
        onClick: () => {
          filters.status = status.value;
          filters.cities = [...(city.selected || [])];
          filters.express = express.checked;
          apply();
        }
      }
    ]
  });
  document.body.appendChild(modal);
  modal.open = true;
};

const button = await slice.build('Button', { value: 'Filters', icon: 'filter', variant: 'outlined', onClick: openFilters });
const bar = document.createElement('div');
bar.style.cssText = 'display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-bottom:12px';
bar.append(button, chips);
const wrap = document.createElement('div');
wrap.style.width = '100%';
wrap.append(bar, table);
return wrap;
}
    },
    {
      label: "Upload files with progress",
      expected: "pick or drop files; Upload sends them with progress per file, and the modal cannot be dismissed until it finishes",
      kind: "script",
      content: "const toasts = await slice.build('ToastProvider', { singleton: true });\nconst summary = document.createElement('p');\nsummary.textContent = 'No files uploaded yet.';\n\n// A pretend server: reports progress, takes longer for bigger files.\nconst send = async (file, { signal, onProgress }) => {\n  for (let p = 0.2; p <= 1; p += 0.2) {\n    if (signal.aborted) throw new Error('aborted');\n    await new Promise((r) => setTimeout(r, 80 + Math.min(200, file.size / 5000)));\n    onProgress(p);\n  }\n  return { name: file.name };\n};\n\nconst openUpload = async () => {\n  let modal;\n  const uploadButton = () => modal.footerElement.querySelector('.slice-modal__action:last-child');\n\n  // The list, the progress bars and cancel come with FileUpload.\n  const zone = await slice.build('FileUpload', {\n    multiple: true,\n    maxFiles: 10,\n    maxSize: '20 MB',\n    upload: send,\n    autoUpload: false,\n    onChange: (files) => { uploadButton().disabled = files.length === 0; }\n  });\n\n  modal = await slice.build('Modal', {\n    title: 'Upload files',\n    icon: 'upload',\n    content: zone,\n    mobileLayout: 'sheet',\n    destroyOnClose: true,\n    actions: [\n      { value: 'Cancel', variant: 'ghost' },\n      {\n        value: 'Upload',\n        disabled: true,\n        close: 'done',\n        onClick: async () => {\n          // While uploading nothing may close it: no ✕, no Escape, no backdrop.\n          modal.dismissable = false;\n          modal.footerElement.querySelectorAll('slice-button').forEach((b) => { b.disabled = true; });\n          const items = await zone.uploadAll();\n          modal.dismissable = true;\n          if (items.some((i) => i.status === 'error')) {\n            modal.footerElement.querySelectorAll('slice-button').forEach((b) => { b.disabled = false; });\n            return false;   // stay open, so the failed ones can be retried\n          }\n        }\n      }\n    ]\n  });\n  document.body.appendChild(modal);\n  const { returnValue } = await modal.show();\n  if (returnValue === 'done') {\n    summary.textContent = `Uploaded ${zone.results.length} file${zone.results.length === 1 ? '' : 's'}.`;\n    toasts.show(summary.textContent, { type: 'success' });\n  }\n};\n\nconst btn = await slice.build('Button', { value: 'Upload files', icon: 'upload', onClick: openUpload });\nconst box = document.createElement('div');\nbox.append(btn, summary);\nreturn box;",
      run: async function (component, slice, document, mount) {
const toasts = await slice.build('ToastProvider', { singleton: true });
const summary = document.createElement('p');
summary.textContent = 'No files uploaded yet.';

// A pretend server: reports progress, takes longer for bigger files.
const send = async (file, { signal, onProgress }) => {
  for (let p = 0.2; p <= 1; p += 0.2) {
    if (signal.aborted) throw new Error('aborted');
    await new Promise((r) => setTimeout(r, 80 + Math.min(200, file.size / 5000)));
    onProgress(p);
  }
  return { name: file.name };
};

const openUpload = async () => {
  let modal;
  const uploadButton = () => modal.footerElement.querySelector('.slice-modal__action:last-child');

  // The list, the progress bars and cancel come with FileUpload.
  const zone = await slice.build('FileUpload', {
    multiple: true,
    maxFiles: 10,
    maxSize: '20 MB',
    upload: send,
    autoUpload: false,
    onChange: (files) => { uploadButton().disabled = files.length === 0; }
  });

  modal = await slice.build('Modal', {
    title: 'Upload files',
    icon: 'upload',
    content: zone,
    mobileLayout: 'sheet',
    destroyOnClose: true,
    actions: [
      { value: 'Cancel', variant: 'ghost' },
      {
        value: 'Upload',
        disabled: true,
        close: 'done',
        onClick: async () => {
          // While uploading nothing may close it: no ✕, no Escape, no backdrop.
          modal.dismissable = false;
          modal.footerElement.querySelectorAll('slice-button').forEach((b) => { b.disabled = true; });
          const items = await zone.uploadAll();
          modal.dismissable = true;
          if (items.some((i) => i.status === 'error')) {
            modal.footerElement.querySelectorAll('slice-button').forEach((b) => { b.disabled = false; });
            return false;   // stay open, so the failed ones can be retried
          }
        }
      }
    ]
  });
  document.body.appendChild(modal);
  const { returnValue } = await modal.show();
  if (returnValue === 'done') {
    summary.textContent = `Uploaded ${zone.results.length} file${zone.results.length === 1 ? '' : 's'}.`;
    toasts.show(summary.textContent, { type: 'success' });
  }
};

const btn = await slice.build('Button', { value: 'Upload files', icon: 'upload', onClick: openUpload });
const box = document.createElement('div');
box.append(btn, summary);
return box;
}
    },
    {
      label: "Account settings with Tabs",
      expected: "a large modal with Profile, Notifications and Danger zone tabs (fullscreen on phones); Delete account opens a second modal on top",
      kind: "script",
      content: "const toasts = await slice.build('ToastProvider', { singleton: true });\n\nconst open = async () => {\n  const profile = await slice.build('Form', {\n    variant: 'plain',\n    columns: 2,\n    submitText: 'Save profile',\n    schema: [\n      { kind: 'field', name: 'first', label: 'First name', component: 'Input', value: 'Ana' },\n      { kind: 'field', name: 'last', label: 'Last name', component: 'Input', value: 'López' },\n      { kind: 'field', name: 'bio', label: 'Bio', component: 'Textarea', full: true, value: 'Designer at Northwind.', props: { rows: 3 } }\n    ],\n    onSubmit: () => toasts.show('Profile saved', { type: 'success' })\n  });\n\n  const notifications = document.createElement('div');\n  notifications.style.cssText = 'display:flex;flex-direction:column;gap:12px;padding-top:4px';\n  for (const [label, checked] of [['Comments on my work', true], ['Mentions', true], ['Weekly digest', false], ['Product news', false]]) {\n    notifications.appendChild(await slice.build('Switch', {\n      label, checked, labelPlacement: 'left',\n      onChange: (on) => toasts.show(`${label}: ${on ? 'on' : 'off'}`, { type: 'info' })\n    }));\n  }\n\n  const danger = document.createElement('div');\n  danger.style.cssText = 'display:flex;flex-direction:column;gap:12px;align-items:flex-start;padding-top:4px';\n  const warning = document.createElement('p');\n  warning.style.margin = '0';\n  warning.textContent = 'Deleting your account removes your projects, comments and files for good.';\n  const deleteBtn = await slice.build('Button', {\n    value: 'Delete account',\n    variant: 'danger',\n    onClick: async () => {\n      const confirm = await slice.build('Modal', {\n        title: 'Delete your account?',\n        description: 'You will be signed out everywhere.',\n        tone: 'danger',\n        size: 'sm',\n        destroyOnClose: true,\n        actions: [{ value: 'Keep my account', variant: 'ghost', autofocus: true }, { value: 'Delete', variant: 'danger', close: 'delete' }]\n      });\n      document.body.appendChild(confirm);\n      const { returnValue } = await confirm.show();\n      if (returnValue === 'delete') {\n        settings.close();\n        toasts.show('Account scheduled for deletion', { type: 'warning' });\n      }\n    }\n  });\n  danger.append(warning, deleteBtn);\n\n  const tabs = await slice.build('Tabs', {\n    items: [\n      { id: 'profile', label: 'Profile', panel: profile },\n      { id: 'notifications', label: 'Notifications', panel: notifications },\n      { id: 'danger', label: 'Danger zone', panel: danger }\n    ],\n    activeTab: 'profile'\n  });\n\n  const settings = await slice.build('Modal', {\n    title: 'Settings',\n    icon: 'cog',\n    size: 'lg',\n    mobileLayout: 'fullscreen',\n    content: tabs,\n    destroyOnClose: true,\n    actions: [{ value: 'Done' }]\n  });\n  document.body.appendChild(settings);\n  settings.open = true;\n};\n\nreturn await slice.build('Button', { value: 'Open settings', icon: 'cog', variant: 'outlined', onClick: open });",
      run: async function (component, slice, document, mount) {
const toasts = await slice.build('ToastProvider', { singleton: true });

const open = async () => {
  const profile = await slice.build('Form', {
    variant: 'plain',
    columns: 2,
    submitText: 'Save profile',
    schema: [
      { kind: 'field', name: 'first', label: 'First name', component: 'Input', value: 'Ana' },
      { kind: 'field', name: 'last', label: 'Last name', component: 'Input', value: 'López' },
      { kind: 'field', name: 'bio', label: 'Bio', component: 'Textarea', full: true, value: 'Designer at Northwind.', props: { rows: 3 } }
    ],
    onSubmit: () => toasts.show('Profile saved', { type: 'success' })
  });

  const notifications = document.createElement('div');
  notifications.style.cssText = 'display:flex;flex-direction:column;gap:12px;padding-top:4px';
  for (const [label, checked] of [['Comments on my work', true], ['Mentions', true], ['Weekly digest', false], ['Product news', false]]) {
    notifications.appendChild(await slice.build('Switch', {
      label, checked, labelPlacement: 'left',
      onChange: (on) => toasts.show(`${label}: ${on ? 'on' : 'off'}`, { type: 'info' })
    }));
  }

  const danger = document.createElement('div');
  danger.style.cssText = 'display:flex;flex-direction:column;gap:12px;align-items:flex-start;padding-top:4px';
  const warning = document.createElement('p');
  warning.style.margin = '0';
  warning.textContent = 'Deleting your account removes your projects, comments and files for good.';
  const deleteBtn = await slice.build('Button', {
    value: 'Delete account',
    variant: 'danger',
    onClick: async () => {
      const confirm = await slice.build('Modal', {
        title: 'Delete your account?',
        description: 'You will be signed out everywhere.',
        tone: 'danger',
        size: 'sm',
        destroyOnClose: true,
        actions: [{ value: 'Keep my account', variant: 'ghost', autofocus: true }, { value: 'Delete', variant: 'danger', close: 'delete' }]
      });
      document.body.appendChild(confirm);
      const { returnValue } = await confirm.show();
      if (returnValue === 'delete') {
        settings.close();
        toasts.show('Account scheduled for deletion', { type: 'warning' });
      }
    }
  });
  danger.append(warning, deleteBtn);

  const tabs = await slice.build('Tabs', {
    items: [
      { id: 'profile', label: 'Profile', panel: profile },
      { id: 'notifications', label: 'Notifications', panel: notifications },
      { id: 'danger', label: 'Danger zone', panel: danger }
    ],
    activeTab: 'profile'
  });

  const settings = await slice.build('Modal', {
    title: 'Settings',
    icon: 'cog',
    size: 'lg',
    mobileLayout: 'fullscreen',
    content: tabs,
    destroyOnClose: true,
    actions: [{ value: 'Done' }]
  });
  document.body.appendChild(settings);
  settings.open = true;
};

return await slice.build('Button', { value: 'Open settings', icon: 'cog', variant: 'outlined', onClick: open });
}
    },
    {
      label: "Command palette",
      expected: "a search box near the top; type to filter, ↑ ↓ to move, Enter or a click to run",
      kind: "script",
      content: "const toasts = await slice.build('ToastProvider', { singleton: true });\nconst commands = [\n  { label: 'New project', icon: 'plus' },\n  { label: 'Invite people', icon: 'user-add' },\n  { label: 'Search files', icon: 'search' },\n  { label: 'Notifications', icon: 'bell' },\n  { label: 'Open settings', icon: 'cog' },\n  { label: 'Upload files', icon: 'upload' },\n  { label: 'Go home', icon: 'home' }\n];\n\nconst open = async () => {\n  const input = document.createElement('input');\n  input.placeholder = 'Type a command…';\n  input.setAttribute('aria-label', 'Command');\n  input.style.cssText = 'width:100%;box-sizing:border-box;font:inherit;font-size:1rem;padding:12px 14px;border:1px solid color-mix(in srgb,currentColor 18%,transparent);border-radius:10px;background:transparent;color:inherit;outline-color:var(--primary-color)';\n  const list = document.createElement('ul');\n  list.setAttribute('role', 'listbox');\n  list.style.cssText = 'list-style:none;margin:10px 0 0;padding:0;display:flex;flex-direction:column;gap:2px';\n\n  // Build every row (and its Icon) once; filtering only hides rows.\n  const rows = [];\n  for (const command of commands) {\n    const li = document.createElement('li');\n    li.setAttribute('role', 'option');\n    li.style.cssText = 'display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:8px;cursor:pointer';\n    li.appendChild(await slice.build('Icon', { name: command.icon, size: 'small' }));\n    li.append(command.label);\n    li.addEventListener('click', () => run(command));\n    li.addEventListener('pointermove', () => { active = visible().indexOf(li); paint(); });\n    list.appendChild(li);\n    rows.push({ li, command });\n  }\n  let active = 0;\n  const visible = () => rows.filter((r) => r.li.style.display !== 'none').map((r) => r.li);\n  const paint = () => rows.forEach(({ li }) => { li.style.background = ''; li.removeAttribute('aria-selected'); }) || visible().forEach((li, i) => {\n    li.style.background = i === active ? 'color-mix(in srgb, var(--primary-color) 14%, transparent)' : '';\n    li.setAttribute('aria-selected', String(i === active));\n  });\n  input.addEventListener('input', () => {\n    const q = input.value.toLowerCase();\n    for (const r of rows) r.li.style.display = r.command.label.toLowerCase().includes(q) ? 'flex' : 'none';\n    active = 0;\n    paint();\n  });\n  input.addEventListener('keydown', (event) => {\n    const shown = visible();\n    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {\n      event.preventDefault();\n      active = (active + (event.key === 'ArrowDown' ? 1 : -1) + shown.length) % Math.max(1, shown.length);\n      paint();\n    } else if (event.key === 'Enter' && shown[active]) {\n      run(rows.find((r) => r.li === shown[active]).command);\n    }\n  });\n  paint();\n\n  const modal = await slice.build('Modal', {\n    ariaLabel: 'Command palette',\n    layout: 'top',\n    accent: false,\n    content: [input, list],\n    initialFocus: 'input',\n    destroyOnClose: true   // destroys the Icons too\n  });\n  const run = (command) => {\n    modal.close(command.label);\n    toasts.show(`Ran “${command.label}”`, { type: 'info' });\n  };\n  document.body.appendChild(modal);\n  modal.open = true;\n};\n\nreturn await slice.build('Button', { value: 'Search commands', icon: 'search', variant: 'soft', onClick: open });",
      run: async function (component, slice, document, mount) {
const toasts = await slice.build('ToastProvider', { singleton: true });
const commands = [
  { label: 'New project', icon: 'plus' },
  { label: 'Invite people', icon: 'user-add' },
  { label: 'Search files', icon: 'search' },
  { label: 'Notifications', icon: 'bell' },
  { label: 'Open settings', icon: 'cog' },
  { label: 'Upload files', icon: 'upload' },
  { label: 'Go home', icon: 'home' }
];

const open = async () => {
  const input = document.createElement('input');
  input.placeholder = 'Type a command…';
  input.setAttribute('aria-label', 'Command');
  input.style.cssText = 'width:100%;box-sizing:border-box;font:inherit;font-size:1rem;padding:12px 14px;border:1px solid color-mix(in srgb,currentColor 18%,transparent);border-radius:10px;background:transparent;color:inherit;outline-color:var(--primary-color)';
  const list = document.createElement('ul');
  list.setAttribute('role', 'listbox');
  list.style.cssText = 'list-style:none;margin:10px 0 0;padding:0;display:flex;flex-direction:column;gap:2px';

  // Build every row (and its Icon) once; filtering only hides rows.
  const rows = [];
  for (const command of commands) {
    const li = document.createElement('li');
    li.setAttribute('role', 'option');
    li.style.cssText = 'display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:8px;cursor:pointer';
    li.appendChild(await slice.build('Icon', { name: command.icon, size: 'small' }));
    li.append(command.label);
    li.addEventListener('click', () => run(command));
    li.addEventListener('pointermove', () => { active = visible().indexOf(li); paint(); });
    list.appendChild(li);
    rows.push({ li, command });
  }
  let active = 0;
  const visible = () => rows.filter((r) => r.li.style.display !== 'none').map((r) => r.li);
  const paint = () => rows.forEach(({ li }) => { li.style.background = ''; li.removeAttribute('aria-selected'); }) || visible().forEach((li, i) => {
    li.style.background = i === active ? 'color-mix(in srgb, var(--primary-color) 14%, transparent)' : '';
    li.setAttribute('aria-selected', String(i === active));
  });
  input.addEventListener('input', () => {
    const q = input.value.toLowerCase();
    for (const r of rows) r.li.style.display = r.command.label.toLowerCase().includes(q) ? 'flex' : 'none';
    active = 0;
    paint();
  });
  input.addEventListener('keydown', (event) => {
    const shown = visible();
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      active = (active + (event.key === 'ArrowDown' ? 1 : -1) + shown.length) % Math.max(1, shown.length);
      paint();
    } else if (event.key === 'Enter' && shown[active]) {
      run(rows.find((r) => r.li === shown[active]).command);
    }
  });
  paint();

  const modal = await slice.build('Modal', {
    ariaLabel: 'Command palette',
    layout: 'top',
    accent: false,
    content: [input, list],
    initialFocus: 'input',
    destroyOnClose: true   // destroys the Icons too
  });
  const run = (command) => {
    modal.close(command.label);
    toasts.show(`Ran “${command.label}”`, { type: 'info' });
  };
  document.body.appendChild(modal);
  modal.open = true;
};

return await slice.build('Button', { value: 'Search commands', icon: 'search', variant: 'soft', onClick: open });
}
    },
    {
      label: "Live log viewer",
      expected: "a draggable, resizable window streaming log lines; Follow keeps the newest line in view; closing it stops the stream",
      kind: "script",
      content: "const open = async () => {\n  const pre = document.createElement('pre');\n  pre.style.cssText = 'margin:0;font-size:12.5px;line-height:1.55;white-space:pre-wrap';\n  const follow = await slice.build('Switch', { label: 'Follow', checked: true, labelPlacement: 'left' });\n  let count = 0;\n  const levels = ['INFO ', 'INFO ', 'INFO ', 'WARN ', 'DEBUG'];\n  const timer = setInterval(() => {\n    count += 1;\n    const time = new Date().toLocaleTimeString();\n    pre.append(`[${time}] ${levels[count % levels.length]} request ${1000 + count} served in ${(count * 13) % 240}ms\\n`);\n    if (follow.checked) modal.bodyElement.scrollTop = modal.bodyElement.scrollHeight;\n  }, 400);\n\n  const modal = await slice.build('Modal', {\n    title: 'api-gateway · logs',\n    description: 'Streaming from production',\n    size: 'lg',\n    draggable: true,\n    resizable: true,\n    content: pre,\n    destroyOnClose: true,\n    // A modal that starts something stops it when it closes.\n    onClose: () => clearInterval(timer),\n    actionsAlign: 'between',\n    actions: [\n      follow,\n      { value: 'Clear', variant: 'outlined', onClick: () => { pre.textContent = ''; } }\n    ]\n  });\n  document.body.appendChild(modal);\n  modal.open = true;\n};\n\nreturn await slice.build('Button', { value: 'View logs', icon: 'file-lines', onClick: open });",
      run: async function (component, slice, document, mount) {
const open = async () => {
  const pre = document.createElement('pre');
  pre.style.cssText = 'margin:0;font-size:12.5px;line-height:1.55;white-space:pre-wrap';
  const follow = await slice.build('Switch', { label: 'Follow', checked: true, labelPlacement: 'left' });
  let count = 0;
  const levels = ['INFO ', 'INFO ', 'INFO ', 'WARN ', 'DEBUG'];
  const timer = setInterval(() => {
    count += 1;
    const time = new Date().toLocaleTimeString();
    pre.append(`[${time}] ${levels[count % levels.length]} request ${1000 + count} served in ${(count * 13) % 240}ms\n`);
    if (follow.checked) modal.bodyElement.scrollTop = modal.bodyElement.scrollHeight;
  }, 400);

  const modal = await slice.build('Modal', {
    title: 'api-gateway · logs',
    description: 'Streaming from production',
    size: 'lg',
    draggable: true,
    resizable: true,
    content: pre,
    destroyOnClose: true,
    // A modal that starts something stops it when it closes.
    onClose: () => clearInterval(timer),
    actionsAlign: 'between',
    actions: [
      follow,
      { value: 'Clear', variant: 'outlined', onClick: () => { pre.textContent = ''; } }
    ]
  });
  document.body.appendChild(modal);
  modal.open = true;
};

return await slice.build('Button', { value: 'View logs', icon: 'file-lines', onClick: open });
}
    }
  ];
  }

  async init() {
    this.markdownPath = "modal.md";
    this.markdownContent = "---\ntitle: Modal\nroute: /docs/feedback/modal\nnavLabel: Modal\nsection: Feedback\ngroup: Overlay\norder: 10\ndescription: Native dialog with sizes, tones, centred, top, drawer, sheet and fullscreen layouts, actions, a close guard, a promise for the answer and enter/exit animations.\ncomponent: ModalDocumentation\ngenerate: true\ntags: [modal, dialog, drawer, sheet, overlay, feedback]\n---\n\n# Modal\n\n## Overview\n`Modal` is a dialog built on the native `<dialog>` element. The browser handles the hard parts: the dialog sits above everything (no `z-index` to fight, and no ancestor with `overflow: hidden` can clip it), the page behind becomes inert, and focus stays inside. On top of that, `Modal` gives you:\n- five layouts: centred, near the top, a drawer from any side, a bottom sheet and fullscreen;\n- sizes and tones;\n- content and buttons straight from props;\n- one close path you can guard (\"you have unsaved changes\");\n- a promise for the answer;\n- animations both in and out.\n\n## Core Behavior\n- `open` shows or hides it. `show()` opens it and returns a promise that resolves with `{ returnValue, reason }` when it closes.\n- `title` and `description` fill the header. They also name and describe the dialog for screen readers (`aria-labelledby` and `aria-describedby`). A modal with no title should get an `ariaLabel`.\n- `icon` is any `Icon` name, shown in a tinted circle before the title.\n- `content` fills the body. It takes text (shown as a paragraph, never parsed as HTML), a node, or a list mixing both. Setting it again replaces only what it put there before. `appendBody(node)` and `appendFooter(node)` still work and leave that alone.\n- `actions` are the footer buttons. See [Actions](#actions).\n- Focus:\n  - When the modal opens, focus goes to the element marked `autofocus` if there is one. Otherwise it goes to the dialog itself, so it does not land on the ✕.\n  - `initialFocus` chooses the element instead: a CSS selector, `'first'` for the first field or button, or `'dialog'`.\n  - When the modal closes, focus returns to whatever had it before. `returnFocus: false` turns that off.\n- The page behind stops scrolling while the modal is open. Stacked modals share the lock, so it is released only when the last one closes. `scrollLock: false` leaves the page scrollable.\n- An empty footer is hidden. A header with no title, description or icon shrinks to a ✕ in the corner. With `dismissable: false` as well, the header disappears.\n\n## Looks\n- `size`: `'sm'` (400px), `'md'` (520px, default), `'lg'` (720px), `'xl'` (960px) or `'full'` (the whole screen minus a 16px margin). On a drawer the sizes are 320, 400, 560 and 720px. `width` and `maxWidth` override the size with any CSS length.\n- `tone`:\n  - `'neutral'` (default) uses the primary colour.\n  - `'info'`, `'success'`, `'warning'` and `'danger'` tint the top bar and the icon circle.\n  - A tone also brings its own icon. `icon: 'none'` turns it off.\n- `accent: false` removes the coloured bar on top.\n- `customColor: { background, text, accent }` sets the colours by hand.\n\n## Layouts\n- `layout`:\n  - `'center'` (default): a box in the middle of the screen.\n  - `'top'`: a box near the top, for search and command palettes.\n  - `'drawer'`: a panel the height (or width) of the screen, from the edge set by `side` (`'right'` by default, or `'left'`, `'top'` or `'bottom'`).\n  - `'sheet'`: rises from the bottom edge, with a grab handle. Drag the handle or the header down to close it. On a sheet the action buttons stretch across the full width, which suits thumbs. Pass `snapPoints` (for example `[0.4, 0.85]` or `['40%', '85%']`) and `initialSnap` for multi-detent bottom sheets; drag between detents or call `snapTo(index)` (`onSnapChange` reports `{ index, value, height }`). On mobile browsers, the sheet automatically offsets its bottom padding via `visualViewport` when the virtual keyboard opens.\n  - `'fullscreen'`: the whole viewport, for editors and long flows.\n- `mobileLayout: 'sheet'` or `'fullscreen'` switches to that layout at `breakpoint` (600px) and below, and back when the window grows. `effectiveLayout` tells you which one is showing.\n- Each layout enters and leaves from its own direction: a drawer slides in from its side, a sheet from below. With reduced motion turned on, the modal simply appears and disappears.\n\n## Actions\n`actions` is a list of buttons for the footer. Each one is a `Button` config plus a few extras:\n- `value` is the text. `variant`, `icon` and `size` are passed to `Button`.\n- `onClick({ modal, action })` runs when it is clicked. Return `false` to stop the modal from closing.\n- `close` decides what happens after the click:\n  - With no `onClick`, a button closes the modal by default, and its `value` becomes the return value. That is all a \"Cancel\" or \"OK\" needs.\n  - With an `onClick`, a button leaves the modal open unless you say `close: true`.\n  - `close: 'saved'` closes it with that return value.\n- `autofocus: true` focuses the button when the modal opens. Use it on the safe choice.\n- `disabled` and `hidden` do what they say. A node in the list is placed as it is.\n- `actionsAlign` arranges the buttons: `'end'` (default), `'start'`, `'between'` or `'stretch'`.\n\n## Closing\nEvery way of closing has a reason, and `onClose({ returnValue, reason })` reports it:\n- `'escape'`: the Escape key, or the back gesture on Android.\n- `'backdrop'`: a click outside the dialog.\n- `'close-button'`: the ✕.\n- `'action'`: an action button.\n- `'swipe'`: a sheet dragged down, or a drawer dragged toward the edge it came from.\n- `'form'`: a `<form method=\"dialog\">` inside was submitted. The return value is the value of the button that submitted it.\n- `'api'`: your code called `close()`.\n\nHow to control it:\n- `onBeforeClose({ reason, returnValue })` runs before anything a person does closes the modal. Return `false`, or a promise that resolves to `false`, and the modal stays open.\n- `close(returnValue)` closes it straight away, without asking `onBeforeClose`, because a call from your code is a decision already made. `requestClose(reason, returnValue)` goes through the guard and resolves with whether the modal closed.\n- `dismissable: false` removes the ✕ and ignores Escape and backdrop clicks. `closeOnEscape` and `closeOnBackdrop` turn off one of them alone.\n- **Swipe to close** (`swipeToClose`, on by default): a sheet is dragged down by its handle or header; a drawer is pushed back toward its edge — a right drawer to the right, a left one to the left, from anywhere with a finger (vertical moves still scroll its content) and from the header with a mouse; top and bottom drawers from the header. It follows the finger, closes past a third of its size or with a quick flick, and snaps back otherwise; `onBeforeClose` can still refuse it. Turn it off for a drawer whose content scrolls sideways (a wide table), and with `dismissable: false` it never closes.\n- A backdrop click that is not allowed to close the modal gives it a small shake, so the click does not seem lost.\n- An Escape that something inside the modal already used does not close it. For example, pressing Escape in an open `Select` or `DropDown` closes only the menu.\n- `destroyOnClose: true` destroys and removes the modal once it has closed and finished animating out. Use it for modals you build for a single question.\n\n## Live Preview\n:::component name=\"Modal\"\n{\n  \"title\": \"Invite people\",\n  \"description\": \"They will get an email with a link.\",\n  \"content\": \"Everyone you invite can view and comment on this workspace.\",\n  \"actions\": [{ \"value\": \"Cancel\", \"variant\": \"ghost\" }, { \"value\": \"Send invites\" }]\n}\n:::\n\n## Examples\nEach example is a small piece of a real app, built with other components from the library, so you can see the modal doing its job rather than its props one by one.\n\n:::script label=\"Projects: delete with a typed confirmation\" expected=\"the ⋯ menu of a row opens a danger modal; Delete stays disabled until you type the project name; the row disappears and a toast confirms\"\nconst toasts = await slice.build('ToastProvider', { singleton: true });\nlet projects = [\n  { id: 1, name: 'website-redesign', owner: 'Ana López', files: 24, updated: '2 hours ago' },\n  { id: 2, name: 'mobile-app', owner: 'José Pérez', files: 112, updated: 'yesterday' },\n  { id: 3, name: 'q4-report', owner: 'Lucas Molina', files: 8, updated: '3 days ago' },\n  { id: 4, name: 'brand-assets', owner: 'Ana López', files: 57, updated: 'last week' }\n];\n\nconst confirmDelete = async (row) => {\n  const hint = document.createElement('p');\n  hint.style.margin = '0 0 10px';\n  const name = document.createElement('strong');\n  name.textContent = row.name;\n  hint.append('Type ', name, ' to confirm.');\n  const input = await slice.build('Input', { placeholder: row.name });\n\n  const modal = await slice.build('Modal', {\n    title: `Delete ${row.name}?`,\n    description: `Its ${row.files} files and the whole history go with it. This cannot be undone.`,\n    tone: 'danger',\n    size: 'sm',\n    content: [hint, input],\n    initialFocus: 'input',\n    destroyOnClose: true,\n    actions: [\n      { value: 'Cancel', variant: 'ghost' },\n      { value: 'Delete project', variant: 'danger', close: 'delete', disabled: true }\n    ]\n  });\n  // The destructive button only wakes up once the name is typed exactly.\n  const matches = () => input.value.trim() === row.name;\n  input.onChange = () => {\n    const btn = modal.footerElement.querySelector('.slice-modal__action:last-child');\n    if (btn) btn.disabled = !matches();\n  };\n  input.addEventListener('keydown', (event) => {\n    if (event.key === 'Enter' && matches()) modal.close('delete');\n  });\n\n  document.body.appendChild(modal);\n  const { returnValue } = await modal.show();\n  if (returnValue !== 'delete') return;\n  projects = projects.filter((p) => p.id !== row.id);\n  table.rows = projects;\n  toasts.show(`${row.name} was deleted`, { type: 'success' });\n};\n\nconst table = await slice.build('Table', {\n  columns: [\n    { key: 'name', label: 'Project', sortable: true },\n    { key: 'owner', label: 'Owner' },\n    { key: 'files', label: 'Files', sortable: true },\n    { key: 'updated', label: 'Updated' }\n  ],\n  rows: projects,\n  rowKey: 'id',\n  rowActions: [\n    { label: 'Delete', danger: true, onClick: ({ row }) => confirmDelete(row) }\n  ]\n});\ntable.style.width = '100%';\nreturn table;\n:::\n\n:::script label=\"Contacts: edit in a Form, with an unsaved-changes guard\" expected=\"clicking a card opens a Form; closing with changes asks first in a second, stacked modal; Save updates the card\"\nconst toasts = await slice.build('ToastProvider', { singleton: true });\nconst contacts = [\n  { name: 'Ana López', email: 'ana@example.com', role: 'Owner', notify: true },\n  { name: 'José Pérez', email: 'jose@example.com', role: 'Editor', notify: false },\n  { name: 'Lucas Molina', email: 'lucas@example.com', role: 'Viewer', notify: true }\n];\n\n// A second modal on top of the first: both share the scroll lock and the\n// focus goes back to the form when it closes.\nconst askDiscard = async () => {\n  const ask = await slice.build('Modal', {\n    title: 'Discard your changes?',\n    description: 'What you typed in this form will be lost.',\n    tone: 'warning',\n    size: 'sm',\n    destroyOnClose: true,\n    actions: [\n      { value: 'Keep editing', variant: 'ghost', autofocus: true },\n      { value: 'Discard', variant: 'danger', close: 'discard' }\n    ]\n  });\n  document.body.appendChild(ask);\n  return (await ask.show()).returnValue === 'discard';\n};\n\nconst edit = async (contact, card) => {\n  let modal;\n  const form = await slice.build('Form', {\n    variant: 'plain',\n    columns: 2,\n    submitText: 'Save changes',\n    schema: [\n      { kind: 'field', name: 'name', label: 'Name', component: 'Input', required: true, value: contact.name },\n      { kind: 'field', name: 'email', label: 'Email', component: 'Input', required: true, value: contact.email,\n        validate: (v) => (/\\S+@\\S+\\.\\S+/.test(v) ? null : 'Enter a valid email') },\n      { kind: 'field', name: 'role', label: 'Role', component: 'RadioGroup', full: true, value: contact.role,\n        props: { options: ['Owner', 'Editor', 'Viewer'], orientation: 'horizontal' } },\n      { kind: 'field', name: 'notify', label: 'Email them when someone comments', component: 'Switch',\n        valueProp: 'checked', full: true, value: contact.notify }\n    ],\n    onSubmit: (values) => {\n      Object.assign(contact, values);\n      card.title = contact.name;\n      card.text = `${contact.role} · ${contact.email}`;\n      modal.close('saved');   // close() skips the guard: nothing is lost\n      toasts.show(`Saved ${contact.name}`, { type: 'success' });\n    }\n  });\n  const initial = JSON.stringify(form.getValues());\n\n  modal = await slice.build('Modal', {\n    title: `Edit ${contact.name}`,\n    description: 'Changes are visible to the whole team.',\n    size: 'lg',\n    mobileLayout: 'sheet',\n    content: form,\n    destroyOnClose: true,   // also destroys the Form inside\n    onBeforeClose: async () => JSON.stringify(form.getValues()) === initial || askDiscard()\n  });\n  document.body.appendChild(modal);\n  modal.open = true;\n};\n\nconst grid = document.createElement('div');\ngrid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px;width:100%';\nfor (const contact of contacts) {\n  const card = await slice.build('Card', {\n    title: contact.name,\n    text: `${contact.role} · ${contact.email}`,\n    variant: 'outlined',\n    interactive: true\n  });\n  card.onClick = () => edit(contact, card);\n  grid.appendChild(card);\n}\nreturn grid;\n:::\n\n:::script label=\"Orders: a filters drawer\" expected=\"Filters opens a drawer (a sheet on phones) with a RadioGroup, a Select and a Switch; Apply filters the table and shows removable chips\"\nconst names = ['Ana López', 'José Pérez', 'Lucas Molina', 'María Ruiz', 'Carlos Díaz', 'Elena Mora'];\nconst cities = ['Maracaibo', 'Caracas', 'Valencia', 'Mérida'];\nconst statuses = ['Pending', 'Shipped', 'Delivered'];\nconst orders = Array.from({ length: 30 }, (_, i) => ({\n  id: 1001 + i,\n  customer: names[i % names.length],\n  city: cities[(i * 3) % cities.length],\n  status: statuses[i % statuses.length],\n  express: i % 4 === 0,\n  total: ((i * 37) % 180) + 20\n}));\nconst filters = { status: 'All', cities: [], express: false };\n\nconst table = await slice.build('Table', {\n  columns: [\n    { key: 'id', label: 'Order', render: (row) => `#${row.id}` },\n    { key: 'customer', label: 'Customer', sortable: true },\n    { key: 'city', label: 'City' },\n    { key: 'status', label: 'Status' },\n    { key: 'total', label: 'Total', align: 'right', sortable: true, render: (row) => `$${row.total}` }\n  ],\n  rows: orders,\n  rowKey: 'id',\n  pageSize: 8\n});\ntable.style.width = '100%';\n\nconst chips = document.createElement('div');\nchips.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;align-items:center;min-height:32px';\n\nconst apply = async () => {\n  table.rows = orders.filter((o) =>\n    (filters.status === 'All' || o.status === filters.status) &&\n    (filters.cities.length === 0 || filters.cities.includes(o.city)) &&\n    (!filters.express || o.express));\n  slice.controller.destroyByContainer(chips);\n  chips.replaceChildren();\n  const add = async (label, clear) => {\n    chips.appendChild(await slice.build('Chip', {\n      label, size: 'sm', variant: 'accent', removable: true,\n      onRemove: () => { clear(); apply(); }\n    }));\n  };\n  if (filters.status !== 'All') await add(filters.status, () => { filters.status = 'All'; });\n  for (const city of filters.cities) await add(city, () => { filters.cities = filters.cities.filter((c) => c !== city); });\n  if (filters.express) await add('Express only', () => { filters.express = false; });\n};\n\nconst openFilters = async () => {\n  const status = await slice.build('RadioGroup', {\n    label: 'Status', options: ['All', ...statuses], value: filters.status\n  });\n  const city = await slice.build('Select', {\n    label: 'City', options: cities, multiple: true, selected: filters.cities\n  });\n  const express = await slice.build('Switch', {\n    label: 'Express shipping only', checked: filters.express, labelPlacement: 'left'\n  });\n  const body = document.createElement('div');\n  body.style.cssText = 'display:flex;flex-direction:column;gap:20px';\n  body.append(status, city, express);\n\n  const modal = await slice.build('Modal', {\n    title: 'Filters',\n    description: `${orders.length} orders`,\n    layout: 'drawer',\n    size: 'sm',\n    mobileLayout: 'sheet',\n    content: body,\n    destroyOnClose: true,\n    actionsAlign: 'stretch',\n    actions: [\n      { value: 'Reset', variant: 'outlined', onClick: () => { status.value = 'All'; city.selected = []; express.checked = false; } },\n      {\n        value: 'Apply', close: true,\n        onClick: () => {\n          filters.status = status.value;\n          filters.cities = [...(city.selected || [])];\n          filters.express = express.checked;\n          apply();\n        }\n      }\n    ]\n  });\n  document.body.appendChild(modal);\n  modal.open = true;\n};\n\nconst button = await slice.build('Button', { value: 'Filters', icon: 'filter', variant: 'outlined', onClick: openFilters });\nconst bar = document.createElement('div');\nbar.style.cssText = 'display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-bottom:12px';\nbar.append(button, chips);\nconst wrap = document.createElement('div');\nwrap.style.width = '100%';\nwrap.append(bar, table);\nreturn wrap;\n:::\n\n:::script label=\"Upload files with progress\" expected=\"pick or drop files; Upload sends them with progress per file, and the modal cannot be dismissed until it finishes\"\nconst toasts = await slice.build('ToastProvider', { singleton: true });\nconst summary = document.createElement('p');\nsummary.textContent = 'No files uploaded yet.';\n\n// A pretend server: reports progress, takes longer for bigger files.\nconst send = async (file, { signal, onProgress }) => {\n  for (let p = 0.2; p <= 1; p += 0.2) {\n    if (signal.aborted) throw new Error('aborted');\n    await new Promise((r) => setTimeout(r, 80 + Math.min(200, file.size / 5000)));\n    onProgress(p);\n  }\n  return { name: file.name };\n};\n\nconst openUpload = async () => {\n  let modal;\n  const uploadButton = () => modal.footerElement.querySelector('.slice-modal__action:last-child');\n\n  // The list, the progress bars and cancel come with FileUpload.\n  const zone = await slice.build('FileUpload', {\n    multiple: true,\n    maxFiles: 10,\n    maxSize: '20 MB',\n    upload: send,\n    autoUpload: false,\n    onChange: (files) => { uploadButton().disabled = files.length === 0; }\n  });\n\n  modal = await slice.build('Modal', {\n    title: 'Upload files',\n    icon: 'upload',\n    content: zone,\n    mobileLayout: 'sheet',\n    destroyOnClose: true,\n    actions: [\n      { value: 'Cancel', variant: 'ghost' },\n      {\n        value: 'Upload',\n        disabled: true,\n        close: 'done',\n        onClick: async () => {\n          // While uploading nothing may close it: no ✕, no Escape, no backdrop.\n          modal.dismissable = false;\n          modal.footerElement.querySelectorAll('slice-button').forEach((b) => { b.disabled = true; });\n          const items = await zone.uploadAll();\n          modal.dismissable = true;\n          if (items.some((i) => i.status === 'error')) {\n            modal.footerElement.querySelectorAll('slice-button').forEach((b) => { b.disabled = false; });\n            return false;   // stay open, so the failed ones can be retried\n          }\n        }\n      }\n    ]\n  });\n  document.body.appendChild(modal);\n  const { returnValue } = await modal.show();\n  if (returnValue === 'done') {\n    summary.textContent = `Uploaded ${zone.results.length} file${zone.results.length === 1 ? '' : 's'}.`;\n    toasts.show(summary.textContent, { type: 'success' });\n  }\n};\n\nconst btn = await slice.build('Button', { value: 'Upload files', icon: 'upload', onClick: openUpload });\nconst box = document.createElement('div');\nbox.append(btn, summary);\nreturn box;\n:::\n\n:::script label=\"Account settings with Tabs\" expected=\"a large modal with Profile, Notifications and Danger zone tabs (fullscreen on phones); Delete account opens a second modal on top\"\nconst toasts = await slice.build('ToastProvider', { singleton: true });\n\nconst open = async () => {\n  const profile = await slice.build('Form', {\n    variant: 'plain',\n    columns: 2,\n    submitText: 'Save profile',\n    schema: [\n      { kind: 'field', name: 'first', label: 'First name', component: 'Input', value: 'Ana' },\n      { kind: 'field', name: 'last', label: 'Last name', component: 'Input', value: 'López' },\n      { kind: 'field', name: 'bio', label: 'Bio', component: 'Textarea', full: true, value: 'Designer at Northwind.', props: { rows: 3 } }\n    ],\n    onSubmit: () => toasts.show('Profile saved', { type: 'success' })\n  });\n\n  const notifications = document.createElement('div');\n  notifications.style.cssText = 'display:flex;flex-direction:column;gap:12px;padding-top:4px';\n  for (const [label, checked] of [['Comments on my work', true], ['Mentions', true], ['Weekly digest', false], ['Product news', false]]) {\n    notifications.appendChild(await slice.build('Switch', {\n      label, checked, labelPlacement: 'left',\n      onChange: (on) => toasts.show(`${label}: ${on ? 'on' : 'off'}`, { type: 'info' })\n    }));\n  }\n\n  const danger = document.createElement('div');\n  danger.style.cssText = 'display:flex;flex-direction:column;gap:12px;align-items:flex-start;padding-top:4px';\n  const warning = document.createElement('p');\n  warning.style.margin = '0';\n  warning.textContent = 'Deleting your account removes your projects, comments and files for good.';\n  const deleteBtn = await slice.build('Button', {\n    value: 'Delete account',\n    variant: 'danger',\n    onClick: async () => {\n      const confirm = await slice.build('Modal', {\n        title: 'Delete your account?',\n        description: 'You will be signed out everywhere.',\n        tone: 'danger',\n        size: 'sm',\n        destroyOnClose: true,\n        actions: [{ value: 'Keep my account', variant: 'ghost', autofocus: true }, { value: 'Delete', variant: 'danger', close: 'delete' }]\n      });\n      document.body.appendChild(confirm);\n      const { returnValue } = await confirm.show();\n      if (returnValue === 'delete') {\n        settings.close();\n        toasts.show('Account scheduled for deletion', { type: 'warning' });\n      }\n    }\n  });\n  danger.append(warning, deleteBtn);\n\n  const tabs = await slice.build('Tabs', {\n    items: [\n      { id: 'profile', label: 'Profile', panel: profile },\n      { id: 'notifications', label: 'Notifications', panel: notifications },\n      { id: 'danger', label: 'Danger zone', panel: danger }\n    ],\n    activeTab: 'profile'\n  });\n\n  const settings = await slice.build('Modal', {\n    title: 'Settings',\n    icon: 'cog',\n    size: 'lg',\n    mobileLayout: 'fullscreen',\n    content: tabs,\n    destroyOnClose: true,\n    actions: [{ value: 'Done' }]\n  });\n  document.body.appendChild(settings);\n  settings.open = true;\n};\n\nreturn await slice.build('Button', { value: 'Open settings', icon: 'cog', variant: 'outlined', onClick: open });\n:::\n\n:::script label=\"Command palette\" expected=\"a search box near the top; type to filter, ↑ ↓ to move, Enter or a click to run\"\nconst toasts = await slice.build('ToastProvider', { singleton: true });\nconst commands = [\n  { label: 'New project', icon: 'plus' },\n  { label: 'Invite people', icon: 'user-add' },\n  { label: 'Search files', icon: 'search' },\n  { label: 'Notifications', icon: 'bell' },\n  { label: 'Open settings', icon: 'cog' },\n  { label: 'Upload files', icon: 'upload' },\n  { label: 'Go home', icon: 'home' }\n];\n\nconst open = async () => {\n  const input = document.createElement('input');\n  input.placeholder = 'Type a command…';\n  input.setAttribute('aria-label', 'Command');\n  input.style.cssText = 'width:100%;box-sizing:border-box;font:inherit;font-size:1rem;padding:12px 14px;border:1px solid color-mix(in srgb,currentColor 18%,transparent);border-radius:10px;background:transparent;color:inherit;outline-color:var(--primary-color)';\n  const list = document.createElement('ul');\n  list.setAttribute('role', 'listbox');\n  list.style.cssText = 'list-style:none;margin:10px 0 0;padding:0;display:flex;flex-direction:column;gap:2px';\n\n  // Build every row (and its Icon) once; filtering only hides rows.\n  const rows = [];\n  for (const command of commands) {\n    const li = document.createElement('li');\n    li.setAttribute('role', 'option');\n    li.style.cssText = 'display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:8px;cursor:pointer';\n    li.appendChild(await slice.build('Icon', { name: command.icon, size: 'small' }));\n    li.append(command.label);\n    li.addEventListener('click', () => run(command));\n    li.addEventListener('pointermove', () => { active = visible().indexOf(li); paint(); });\n    list.appendChild(li);\n    rows.push({ li, command });\n  }\n  let active = 0;\n  const visible = () => rows.filter((r) => r.li.style.display !== 'none').map((r) => r.li);\n  const paint = () => rows.forEach(({ li }) => { li.style.background = ''; li.removeAttribute('aria-selected'); }) || visible().forEach((li, i) => {\n    li.style.background = i === active ? 'color-mix(in srgb, var(--primary-color) 14%, transparent)' : '';\n    li.setAttribute('aria-selected', String(i === active));\n  });\n  input.addEventListener('input', () => {\n    const q = input.value.toLowerCase();\n    for (const r of rows) r.li.style.display = r.command.label.toLowerCase().includes(q) ? 'flex' : 'none';\n    active = 0;\n    paint();\n  });\n  input.addEventListener('keydown', (event) => {\n    const shown = visible();\n    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {\n      event.preventDefault();\n      active = (active + (event.key === 'ArrowDown' ? 1 : -1) + shown.length) % Math.max(1, shown.length);\n      paint();\n    } else if (event.key === 'Enter' && shown[active]) {\n      run(rows.find((r) => r.li === shown[active]).command);\n    }\n  });\n  paint();\n\n  const modal = await slice.build('Modal', {\n    ariaLabel: 'Command palette',\n    layout: 'top',\n    accent: false,\n    content: [input, list],\n    initialFocus: 'input',\n    destroyOnClose: true   // destroys the Icons too\n  });\n  const run = (command) => {\n    modal.close(command.label);\n    toasts.show(`Ran “${command.label}”`, { type: 'info' });\n  };\n  document.body.appendChild(modal);\n  modal.open = true;\n};\n\nreturn await slice.build('Button', { value: 'Search commands', icon: 'search', variant: 'soft', onClick: open });\n:::\n\n:::script label=\"Live log viewer\" expected=\"a draggable, resizable window streaming log lines; Follow keeps the newest line in view; closing it stops the stream\"\nconst open = async () => {\n  const pre = document.createElement('pre');\n  pre.style.cssText = 'margin:0;font-size:12.5px;line-height:1.55;white-space:pre-wrap';\n  const follow = await slice.build('Switch', { label: 'Follow', checked: true, labelPlacement: 'left' });\n  let count = 0;\n  const levels = ['INFO ', 'INFO ', 'INFO ', 'WARN ', 'DEBUG'];\n  const timer = setInterval(() => {\n    count += 1;\n    const time = new Date().toLocaleTimeString();\n    pre.append(`[${time}] ${levels[count % levels.length]} request ${1000 + count} served in ${(count * 13) % 240}ms\\n`);\n    if (follow.checked) modal.bodyElement.scrollTop = modal.bodyElement.scrollHeight;\n  }, 400);\n\n  const modal = await slice.build('Modal', {\n    title: 'api-gateway · logs',\n    description: 'Streaming from production',\n    size: 'lg',\n    draggable: true,\n    resizable: true,\n    content: pre,\n    destroyOnClose: true,\n    // A modal that starts something stops it when it closes.\n    onClose: () => clearInterval(timer),\n    actionsAlign: 'between',\n    actions: [\n      follow,\n      { value: 'Clear', variant: 'outlined', onClick: () => { pre.textContent = ''; } }\n    ]\n  });\n  document.body.appendChild(modal);\n  modal.open = true;\n};\n\nreturn await slice.build('Button', { value: 'View logs', icon: 'file-lines', onClick: open });\n:::\n\n## Scrolling\nThe dialog is at most `min(85vh, 640px)` tall. Past that, only the body scrolls: the header and footer stay in view, and a scroll that reaches the end of the body does not carry on into the page on touch screens. To change the cap:\n\n```css\nslice-modal { --modal-max-height: min(90vh, 900px); }\n```\n\n## Best Practices\n\nA plain \"are you sure?\" belongs in [ConfirmActionModal](/docs/display/confirm-action-modal): it is this modal with the question, the two buttons and the promise already wired up. Reach for `Modal` when the content is your own.\n\n:::tip\nPut `autofocus` on the safe action of a destructive dialog (\"Cancel\"), not on \"Delete\". A stray Enter should never destroy anything.\n:::\n\nUse `mobileLayout: 'sheet'` for modals people open on phones: a sheet sits where the thumb is, and it can be closed with a swipe.\n\n## Pitfalls\n\n:::warning\nA `Modal` built with `slice.build` is not destroyed when it closes. Pass `destroyOnClose: true` for a one-off modal, or build one once and reuse it. Building a new one on every click without either leaks a component each time.\n:::\n\n:::warning\n`close()` skips `onBeforeClose` on purpose. If your code closes the modal on someone's behalf and the guard should still run, call `requestClose()`.\n:::\n\n`resizable: true` removes the width and height caps while the modal is open, so it can grow past them. Drag and resize only apply to the `center` and `top` layouts; on a drawer, sheet or fullscreen they are off.\n\n## Language\n\nThe built-in texts are `slice.modal.*` keys with English and Spanish defaults, registered by\n`shared/text/texts.js` in the translator's lowest layer: an app dictionary always wins, and the\ncomponent keeps its English text when the translator is off.\n`closeLabel` and `texts` still win over the dictionary.\nKeys: `close`.\n\n:::related\n- [Confirm action modal](/docs/display/confirm-action-modal) - The question, already wired.\n- [Toast](/docs/feedback/toast) - A message that does not block.\n- [Unsaved changes guard](/docs/services/unsaved-changes-guard) - Asking before the work is lost.\n- [Shortcut service](/docs/services/shortcut-service) - Keys inside a dialog.\n:::\n";
    if (true) {
      await this.setupCopyButton();
    }
      {
         const container = this.querySelector('[data-block-id="doc-block-1"]');
         if (container) {
            let props = {};
            if ("{\n  \"title\": \"Invite people\",\n  \"description\": \"They will get an email with a link.\",\n  \"content\": \"Everyone you invite can view and comment on this workspace.\",\n  \"actions\": [{ \"value\": \"Cancel\", \"variant\": \"ghost\" }, { \"value\": \"Send invites\" }]\n}") {
               try {
                  props = JSON.parse("{\n  \"title\": \"Invite people\",\n  \"description\": \"They will get an email with a link.\",\n  \"content\": \"Everyone you invite can view and comment on this workspace.\",\n  \"actions\": [{ \"value\": \"Cancel\", \"variant\": \"ghost\" }, { \"value\": \"Send invites\" }]\n}");
               } catch (error) {
                  console.warn('Invalid component props JSON:', error);
               }
            }
            const component = await slice.build('Modal', props);
            container.appendChild(component);
         }
       }
      {
         const container = this.querySelector('[data-block-id="doc-block-9"]');
         if (container) {
            const code = await slice.build('CodeVisualizer', {
               value: "slice-modal { --modal-max-height: min(90vh, 900px); }",
               language: "css"
            });
            if (null) {
               const label = document.createElement('div');
               label.classList.add('code-block-title');
               label.textContent = null;
               container.appendChild(label);
            }
            container.appendChild(code);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-10"]');
         if (container) {
            const body = document.createElement('div');
            body.className = 'doc-callout-body';
            body.innerHTML = "<p>Put <code>autofocus</code> on the safe action of a destructive dialog (\"Cancel\"), not on \"Delete\". A stray Enter should never destroy anything.</p>";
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
         const container = this.querySelector('[data-block-id="doc-block-11"]');
         if (container) {
            const body = document.createElement('div');
            body.className = 'doc-callout-body';
            body.innerHTML = "<p>A <code>Modal</code> built with <code>slice.build</code> is not destroyed when it closes. Pass <code>destroyOnClose: true</code> for a one-off modal, or build one once and reuse it. Building a new one on every click without either leaks a component each time.</p>";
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
         const container = this.querySelector('[data-block-id="doc-block-12"]');
         if (container) {
            const body = document.createElement('div');
            body.className = 'doc-callout-body';
            body.innerHTML = "<p><code>close()</code> skips <code>onBeforeClose</code> on purpose. If your code closes the modal on someone's behalf and the guard should still run, call <code>requestClose()</code>.</p>";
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
         const container = this.querySelector('[data-block-id="doc-block-13"]');
         if (container) {
            const items = [{"title":"Confirm action modal","path":"/docs/display/confirm-action-modal","text":"The question, already wired."},{"title":"Toast","path":"/docs/feedback/toast","text":"A message that does not block."},{"title":"Unsaved changes guard","path":"/docs/services/unsaved-changes-guard","text":"Asking before the work is lost."},{"title":"Shortcut service","path":"/docs/services/shortcut-service","text":"Keys inside a dialog."}];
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
            if ("{\"props\":[{\"path\":\"open\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"title\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"description\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"icon\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"tone\",\"type\":\"string\",\"required\":false,\"default\":\"neutral\",\"allowedValues\":[\"neutral\",\"info\",\"success\",\"warning\",\"danger\"]},{\"path\":\"size\",\"type\":\"string\",\"required\":false,\"default\":\"md\",\"allowedValues\":[\"sm\",\"md\",\"lg\",\"xl\",\"full\"]},{\"path\":\"layout\",\"type\":\"string\",\"required\":false,\"default\":\"center\",\"allowedValues\":[\"center\",\"top\",\"drawer\",\"sheet\",\"fullscreen\"]},{\"path\":\"side\",\"type\":\"string\",\"required\":false,\"default\":\"right\",\"allowedValues\":[\"right\",\"left\",\"top\",\"bottom\"]},{\"path\":\"mobileLayout\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[\"\",\"sheet\",\"fullscreen\"]},{\"path\":\"breakpoint\",\"type\":\"number\",\"required\":false,\"default\":\"600\",\"allowedValues\":[]},{\"path\":\"accent\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"content\",\"type\":\"any\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"actions\",\"type\":\"array\",\"required\":false,\"default\":\"[]\",\"allowedValues\":[]},{\"path\":\"actionsAlign\",\"type\":\"string\",\"required\":false,\"default\":\"end\",\"allowedValues\":[\"end\",\"start\",\"between\",\"stretch\"]},{\"path\":\"dismissable\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"swipeToClose\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"closeOnBackdrop\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"closeOnEscape\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"closeLabel\",\"type\":\"string\",\"required\":false,\"default\":\"Close\",\"allowedValues\":[]},{\"path\":\"ariaLabel\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"texts\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"initialFocus\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"returnFocus\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"scrollLock\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"destroyOnClose\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"width\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"maxWidth\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"draggable\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"resizable\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"customColor\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"snapPoints\",\"type\":\"array\",\"required\":false,\"default\":\"[]\",\"allowedValues\":[]},{\"path\":\"initialSnap\",\"type\":\"number\",\"required\":false,\"default\":\"0\",\"allowedValues\":[]},{\"path\":\"onSnapChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onOpen\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onBeforeClose\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onClose\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}") {
               try {
                  props = JSON.parse("{\"props\":[{\"path\":\"open\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"title\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"description\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"icon\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"tone\",\"type\":\"string\",\"required\":false,\"default\":\"neutral\",\"allowedValues\":[\"neutral\",\"info\",\"success\",\"warning\",\"danger\"]},{\"path\":\"size\",\"type\":\"string\",\"required\":false,\"default\":\"md\",\"allowedValues\":[\"sm\",\"md\",\"lg\",\"xl\",\"full\"]},{\"path\":\"layout\",\"type\":\"string\",\"required\":false,\"default\":\"center\",\"allowedValues\":[\"center\",\"top\",\"drawer\",\"sheet\",\"fullscreen\"]},{\"path\":\"side\",\"type\":\"string\",\"required\":false,\"default\":\"right\",\"allowedValues\":[\"right\",\"left\",\"top\",\"bottom\"]},{\"path\":\"mobileLayout\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[\"\",\"sheet\",\"fullscreen\"]},{\"path\":\"breakpoint\",\"type\":\"number\",\"required\":false,\"default\":\"600\",\"allowedValues\":[]},{\"path\":\"accent\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"content\",\"type\":\"any\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"actions\",\"type\":\"array\",\"required\":false,\"default\":\"[]\",\"allowedValues\":[]},{\"path\":\"actionsAlign\",\"type\":\"string\",\"required\":false,\"default\":\"end\",\"allowedValues\":[\"end\",\"start\",\"between\",\"stretch\"]},{\"path\":\"dismissable\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"swipeToClose\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"closeOnBackdrop\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"closeOnEscape\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"closeLabel\",\"type\":\"string\",\"required\":false,\"default\":\"Close\",\"allowedValues\":[]},{\"path\":\"ariaLabel\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"texts\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"initialFocus\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"returnFocus\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"scrollLock\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"destroyOnClose\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"width\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"maxWidth\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"draggable\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"resizable\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"customColor\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"snapPoints\",\"type\":\"array\",\"required\":false,\"default\":\"[]\",\"allowedValues\":[]},{\"path\":\"initialSnap\",\"type\":\"number\",\"required\":false,\"default\":\"0\",\"allowedValues\":[]},{\"path\":\"onSnapChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onOpen\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onBeforeClose\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onClose\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}");
               } catch (error) {
                  console.warn('Invalid component props JSON:', error);
               }
            }
            const component = await slice.build('PropsTable', props);
            container.appendChild(component);
         }
       }
      {
         const links = [{"text":"ConfirmActionModal","path":"/docs/display/confirm-action-modal"}];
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
      () => slice.build("Card", props),
      () => slice.build("Chip", props),
      () => slice.build("FileUpload", props),
      () => slice.build("Form", props),
      () => slice.build("Icon", props),
      () => slice.build("Input", props),
      () => slice.build("Modal", props),
      () => slice.build("RadioGroup", props),
      () => slice.build("Select", props),
      () => slice.build("Switch", props),
      () => slice.build("Table", props),
      () => slice.build("Tabs", props),
      () => slice.build("ToastProvider", props)
    ];
  }
}

customElements.define('slice-modaldocumentation', ModalDocumentation);
