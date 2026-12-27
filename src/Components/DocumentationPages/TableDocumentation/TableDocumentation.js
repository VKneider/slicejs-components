export default class TableDocumentation extends HTMLElement {
  constructor(props) {
    super();
    slice.attachTemplate(this);
    slice.controller.setComponentProps(this, props);
     this.debuggerProps = [];
     this._inlineLinks = [];
     this.scriptScenarios = [
    {
      label: "Stock you edit like a spreadsheet",
      expected: "a stock table with Product, Category (a list), Stock, Price and Active (a checkbox); click a cell and use the arrows; type to replace a value, Enter saves and goes down, Tab goes on; a price over 1,000 is refused by the pretend server and the cell turns red; the line below shows the stock value, updated after each save; New product adds a row at the top, Delete selected removes the checked rows with Undo",
      kind: "script",
      content: "const products = [\n  { id: 1, name: 'Cat6 cable 3 m', category: 'cables', stock: 120, price: 4.5, active: true },\n  { id: 2, name: 'USB-C hub', category: 'adapters', stock: 34, price: 39, active: true },\n  { id: 3, name: '24-port switch', category: 'network', stock: 6, price: 389, active: true },\n  { id: 4, name: 'HDMI cable 2 m', category: 'cables', stock: 0, price: 7.9, active: false },\n  { id: 5, name: 'Rack shelf 1U', category: 'racks', stock: 12, price: 54, active: true }\n];\nif (!slice.context.has('docsStock')) slice.context.create('docsStock', { items: products });\nconst money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });\n\nconst summary = document.createElement('p');\nsummary.style.cssText = 'margin:0;font-variant-numeric:tabular-nums;opacity:.8';\nconst paint = (items) => {\n  const value = items.reduce((sum, p) => sum + p.stock * p.price, 0);\n  summary.textContent = `${items.length} products · stock value ${money.format(value)}`;\n};\npaint(slice.context.getState('docsStock').items);\n\nconst stock = await slice.build('Table', {\n  context: 'docsStock',\n  rowKey: 'id',\n  selection: 'multiple',\n  sortable: true,\n  columns: [\n    { key: 'name', label: 'Product', edit: { required: true } },\n    { key: 'category', label: 'Category', edit: { options: [\n      { value: 'cables', label: 'Cables' }, { value: 'adapters', label: 'Adapters' },\n      { value: 'network', label: 'Network' }, { value: 'racks', label: 'Racks' }\n    ] } },\n    { key: 'stock', label: 'Stock', edit: { min: 0, step: 1 } },\n    { key: 'price', label: 'Price', edit: { min: 0, step: 0.01 } },\n    { key: 'active', label: 'Active', edit: true }\n  ],\n  // A pretend server: a short wait, and no price over 1,000.\n  commit: async ({ key, value }) => {\n    await new Promise((r) => setTimeout(r, 300));\n    if (key === 'price' && value > 1000) throw new Error('Prices over 1,000 need approval.');\n  },\n  onCellChange: () => paint(slice.context.getState('docsStock').items)\n});\n\nlet next = 100;\nconst add = await slice.build('Button', {\n  value: 'New product', icon: 'plus', variant: 'filled', size: 'sm',\n  onClick: async () => {\n    await stock.addRow({ id: next++, name: 'New product', category: 'cables', stock: 0, price: 0, active: false });\n    stock.editCell(next - 1, 'name');\n  }\n});\nconst remove = await slice.build('Button', {\n  value: 'Delete selected', icon: 'trash-bin', variant: 'outlined', size: 'sm',\n  onClick: () => {\n    const keys = stock.getSelectedRows().map((p) => p.id);\n    if (keys.length) stock.removeRow(keys, { undo: true });\n  }\n});\nslice.context.watch('docsStock', stock, (items) => paint(items), (state) => state.items);\n\nconst bar = document.createElement('div');\nbar.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap';\nbar.append(add, remove);\nconst box = document.createElement('div');\nbox.style.cssText = 'display:grid;gap:10px;width:100%';\nbox.append(bar, stock, summary);\nreturn box;",
      run: async function (component, slice, document, mount) {
const products = [
  { id: 1, name: 'Cat6 cable 3 m', category: 'cables', stock: 120, price: 4.5, active: true },
  { id: 2, name: 'USB-C hub', category: 'adapters', stock: 34, price: 39, active: true },
  { id: 3, name: '24-port switch', category: 'network', stock: 6, price: 389, active: true },
  { id: 4, name: 'HDMI cable 2 m', category: 'cables', stock: 0, price: 7.9, active: false },
  { id: 5, name: 'Rack shelf 1U', category: 'racks', stock: 12, price: 54, active: true }
];
if (!slice.context.has('docsStock')) slice.context.create('docsStock', { items: products });
const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

const summary = document.createElement('p');
summary.style.cssText = 'margin:0;font-variant-numeric:tabular-nums;opacity:.8';
const paint = (items) => {
  const value = items.reduce((sum, p) => sum + p.stock * p.price, 0);
  summary.textContent = `${items.length} products · stock value ${money.format(value)}`;
};
paint(slice.context.getState('docsStock').items);

const stock = await slice.build('Table', {
  context: 'docsStock',
  rowKey: 'id',
  selection: 'multiple',
  sortable: true,
  columns: [
    { key: 'name', label: 'Product', edit: { required: true } },
    { key: 'category', label: 'Category', edit: { options: [
      { value: 'cables', label: 'Cables' }, { value: 'adapters', label: 'Adapters' },
      { value: 'network', label: 'Network' }, { value: 'racks', label: 'Racks' }
    ] } },
    { key: 'stock', label: 'Stock', edit: { min: 0, step: 1 } },
    { key: 'price', label: 'Price', edit: { min: 0, step: 0.01 } },
    { key: 'active', label: 'Active', edit: true }
  ],
  // A pretend server: a short wait, and no price over 1,000.
  commit: async ({ key, value }) => {
    await new Promise((r) => setTimeout(r, 300));
    if (key === 'price' && value > 1000) throw new Error('Prices over 1,000 need approval.');
  },
  onCellChange: () => paint(slice.context.getState('docsStock').items)
});

let next = 100;
const add = await slice.build('Button', {
  value: 'New product', icon: 'plus', variant: 'filled', size: 'sm',
  onClick: async () => {
    await stock.addRow({ id: next++, name: 'New product', category: 'cables', stock: 0, price: 0, active: false });
    stock.editCell(next - 1, 'name');
  }
});
const remove = await slice.build('Button', {
  value: 'Delete selected', icon: 'trash-bin', variant: 'outlined', size: 'sm',
  onClick: () => {
    const keys = stock.getSelectedRows().map((p) => p.id);
    if (keys.length) stock.removeRow(keys, { undo: true });
  }
});
slice.context.watch('docsStock', stock, (items) => paint(items), (state) => state.items);

const bar = document.createElement('div');
bar.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap';
bar.append(add, remove);
const box = document.createElement('div');
box.style.cssText = 'display:grid;gap:10px;width:100%';
box.append(bar, stock, summary);
return box;
}
    },
    {
      label: "Orders from a server with load",
      expected: "orders loaded from a pretend server ten at a time, with the loading overlay each time; sorting, searching and changing the page ask the server again; the 'Fail next request' button makes the next load fail and shows Try again",
      kind: "script",
      content: "const statuses = ['Paid', 'Pending', 'Shipped', 'Refunded'];\nconst all = Array.from({ length: 64 }, (_, i) => ({\n  id: 1000 + i,\n  customer: ['Ana López', 'Lucas Molina', 'María Ruiz', 'Andrés Bello', 'Sofía Rey'][i % 5],\n  status: statuses[i % 4],\n  total: Math.round((20 + ((i * 37) % 900)) * 100) / 100\n}));\nlet failNext = false;\n\nconst orders = await slice.build('Table', {\n  rowKey: 'id',\n  searchable: true,\n  sortable: true,\n  pagination: { pageSize: 10 },\n  columns: [\n    { key: 'id', label: 'Order' },\n    { key: 'customer', label: 'Customer' },\n    { key: 'status', label: 'Status' },\n    { key: 'total', label: 'Total' }\n  ],\n  load: async ({ page, pageSize, search, sort, signal }) => {\n    await new Promise((r) => setTimeout(r, 500));\n    if (signal.aborted) return [];\n    if (failNext) { failNext = false; throw new Error('Server unavailable'); }\n    const q = search.toLowerCase();\n    let list = all.filter((o) => !q || `${o.id} ${o.customer} ${o.status}`.toLowerCase().includes(q));\n    if (sort) list = [...list].sort((a, b) => (a[sort.key] > b[sort.key] ? 1 : -1) * (sort.direction === 'asc' ? 1 : -1));\n    return { items: list.slice((page - 1) * pageSize, page * pageSize), total: list.length };\n  }\n});\nconst fail = await slice.build('Button', {\n  value: 'Fail next request', variant: 'outlined', size: 'sm',\n  onClick: () => { failNext = true; orders.reload(); }\n});\nconst box = document.createElement('div');\nbox.style.cssText = 'display:grid;gap:10px;width:100%';\nbox.append(fail, orders);\nreturn box;",
      run: async function (component, slice, document, mount) {
const statuses = ['Paid', 'Pending', 'Shipped', 'Refunded'];
const all = Array.from({ length: 64 }, (_, i) => ({
  id: 1000 + i,
  customer: ['Ana López', 'Lucas Molina', 'María Ruiz', 'Andrés Bello', 'Sofía Rey'][i % 5],
  status: statuses[i % 4],
  total: Math.round((20 + ((i * 37) % 900)) * 100) / 100
}));
let failNext = false;

const orders = await slice.build('Table', {
  rowKey: 'id',
  searchable: true,
  sortable: true,
  pagination: { pageSize: 10 },
  columns: [
    { key: 'id', label: 'Order' },
    { key: 'customer', label: 'Customer' },
    { key: 'status', label: 'Status' },
    { key: 'total', label: 'Total' }
  ],
  load: async ({ page, pageSize, search, sort, signal }) => {
    await new Promise((r) => setTimeout(r, 500));
    if (signal.aborted) return [];
    if (failNext) { failNext = false; throw new Error('Server unavailable'); }
    const q = search.toLowerCase();
    let list = all.filter((o) => !q || `${o.id} ${o.customer} ${o.status}`.toLowerCase().includes(q));
    if (sort) list = [...list].sort((a, b) => (a[sort.key] > b[sort.key] ? 1 : -1) * (sort.direction === 'asc' ? 1 : -1));
    return { items: list.slice((page - 1) * pageSize, page * pageSize), total: list.length };
  }
});
const fail = await slice.build('Button', {
  value: 'Fail next request', variant: 'outlined', size: 'sm',
  onClick: () => { failNext = true; orders.reload(); }
});
const box = document.createElement('div');
box.style.cssText = 'display:grid;gap:10px;width:100%';
box.append(fail, orders);
return box;
}
    },
    {
      label: "Table with data",
      expected: "renders table with headers and three rows",
      kind: "script",
      content: "const table = await slice.build('Table', {\n  headers: ['Feature', 'Version', 'Release'],\n  rows: [\n    ['Card component', '1.0.0', '2026-01-15'],\n    ['Route sync', '1.0.1', '2026-02-01'],\n    ['Tabs component', '1.1.0', '2026-03-10']\n  ]\n});\n\nreturn table;",
      run: async function (component, slice, document, mount) {
const table = await slice.build('Table', {
  headers: ['Feature', 'Version', 'Release'],
  rows: [
    ['Card component', '1.0.0', '2026-01-15'],
    ['Route sync', '1.0.1', '2026-02-01'],
    ['Tabs component', '1.1.0', '2026-03-10']
  ]
});

return table;
}
    },
    {
      label: "Rich cells (DOM nodes + trusted HTML)",
      expected: "cells hold real components and opt-in HTML; plain strings stay escaped",
      kind: "script",
      content: "const viewBtn = await slice.build('Button', { value: 'View' });\nconst installBtn = await slice.build('Button', { value: 'Install' });\n\nconst table = await slice.build('Table', {\n  headers: ['Package', 'Status', 'Action'],\n  rows: [\n    // { html } is an explicit opt-in for TRUSTED markup; plain strings are escaped.\n    ['slice.js',  { html: '<span style=\"color:var(--success-color)\">Published</span>' }, viewBtn],\n    ['slice-cli', { html: '<span style=\"color:var(--primary-color)\">Beta</span>' }, installBtn]\n  ]\n});\n\nreturn table;",
      run: async function (component, slice, document, mount) {
const viewBtn = await slice.build('Button', { value: 'View' });
const installBtn = await slice.build('Button', { value: 'Install' });

const table = await slice.build('Table', {
  headers: ['Package', 'Status', 'Action'],
  rows: [
    // { html } is an explicit opt-in for TRUSTED markup; plain strings are escaped.
    ['slice.js',  { html: '<span style="color:var(--success-color)">Published</span>' }, viewBtn],
    ['slice-cli', { html: '<span style="color:var(--primary-color)">Beta</span>' }, installBtn]
  ]
});

return table;
}
    },
    {
      label: "Sortable + paginated",
      expected: "sortable columns, 5 rows per page, with a pager",
      kind: "script",
      content: "const people = Array.from({ length: 23 }, (_, i) => ({\n  name: 'Person ' + String(i + 1).padStart(2, '0'),\n  age: 20 + ((i * 7) % 40)\n}));\n\nconst table = await slice.build('Table', {\n  columns: [\n    { key: 'name', label: 'Name', sortable: true },\n    { key: 'age',  label: 'Age',  sortable: true, align: 'right' }\n  ],\n  rows: people,\n  pagination: { pageSize: 5 },\n  defaultSort: { key: 'name', direction: 'asc' }\n});\n\nreturn table;",
      run: async function (component, slice, document, mount) {
const people = Array.from({ length: 23 }, (_, i) => ({
  name: 'Person ' + String(i + 1).padStart(2, '0'),
  age: 20 + ((i * 7) % 40)
}));

const table = await slice.build('Table', {
  columns: [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'age',  label: 'Age',  sortable: true, align: 'right' }
  ],
  rows: people,
  pagination: { pageSize: 5 },
  defaultSort: { key: 'name', direction: 'asc' }
});

return table;
}
    },
    {
      label: "Header variants",
      expected: "three tables; solid reproduces the legacy look",
      kind: "script",
      content: "const solid = await slice.build('Table', {\n  headers: ['Name', 'Role'],\n  rows: [['Ada', 'Engineer'], ['Linus', 'Maintainer']],\n  headerVariant: 'solid'\n});\n\nconst plain = await slice.build('Table', {\n  headers: ['Name', 'Role'],\n  rows: [['Ada', 'Engineer'], ['Linus', 'Maintainer']],\n  headerVariant: 'none'\n});\n\nconst wrapper = document.createElement('div');\nwrapper.append(solid, plain);\nreturn wrapper;",
      run: async function (component, slice, document, mount) {
const solid = await slice.build('Table', {
  headers: ['Name', 'Role'],
  rows: [['Ada', 'Engineer'], ['Linus', 'Maintainer']],
  headerVariant: 'solid'
});

const plain = await slice.build('Table', {
  headers: ['Name', 'Role'],
  rows: [['Ada', 'Engineer'], ['Linus', 'Maintainer']],
  headerVariant: 'none'
});

const wrapper = document.createElement('div');
wrapper.append(solid, plain);
return wrapper;
}
    },
    {
      label: "Numbers align themselves",
      expected: "the Score column is right-aligned with tabular digits",
      kind: "script",
      content: "const table = await slice.build('Table', {\n  columns: [\n    { key: 'name', label: 'Player' },\n    { key: 'score', label: 'Score' }\n  ],\n  rows: [\n    { name: 'Ada', score: 1280 },\n    { name: 'Linus', score: 9953 },\n    { name: 'Grace', score: 340 }\n  ]\n});\n\nreturn table;",
      run: async function (component, slice, document, mount) {
const table = await slice.build('Table', {
  columns: [
    { key: 'name', label: 'Player' },
    { key: 'score', label: 'Score' }
  ],
  rows: [
    { name: 'Ada', score: 1280 },
    { name: 'Linus', score: 9953 },
    { name: 'Grace', score: 340 }
  ]
});

return table;
}
    },
    {
      label: "Search + filters + chips + export",
      expected: "a toolbar with search, Filters and Export; the panel edits each column by type",
      kind: "script",
      content: "const rows = [\n  { id: 1, name: 'José Pérez', city: 'Maracaibo', age: 34, active: true, joined: '2024-03-10', role: 'admin' },\n  { id: 2, name: 'Ana López', city: 'Caracas', age: 28, active: false, joined: '2023-11-02', role: 'editor' },\n  { id: 3, name: 'Lucas Molina', city: 'Maracaibo', age: 41, active: true, joined: '2025-01-20', role: 'viewer' },\n  { id: 4, name: 'María Ruiz', city: 'Valencia', age: 52, active: true, joined: '2022-06-15', role: 'editor' },\n  { id: 5, name: 'Pedro Díaz', city: 'Mérida', age: 19, active: false, joined: '2024-12-31', role: 'viewer' },\n  { id: 6, name: 'Carla Soto', city: 'Caracas', age: 37, active: true, joined: '2024-07-01', role: 'admin' }\n];\n\nconst table = await slice.build('Table', {\n  columns: [\n    { key: 'name', label: 'Name', sortable: true },\n    { key: 'city', label: 'City', filter: 'select' },\n    { key: 'age', label: 'Age', sortable: true },\n    { key: 'active', label: 'Active', render: (row) => (row.active ? 'Yes' : 'No') },\n    { key: 'joined', label: 'Joined', sortable: true },\n    { key: 'role', label: 'Role' }\n  ],\n  rows,\n  rowKey: 'id',\n  searchable: true,\n  filterable: true,\n  exportable: true,\n  exportFilename: 'people',\n  selection: 'multiple',\n  filters: [{ key: 'age', type: 'number', op: 'gte', value: 30 }]\n});\n\nreturn table;",
      run: async function (component, slice, document, mount) {
const rows = [
  { id: 1, name: 'José Pérez', city: 'Maracaibo', age: 34, active: true, joined: '2024-03-10', role: 'admin' },
  { id: 2, name: 'Ana López', city: 'Caracas', age: 28, active: false, joined: '2023-11-02', role: 'editor' },
  { id: 3, name: 'Lucas Molina', city: 'Maracaibo', age: 41, active: true, joined: '2025-01-20', role: 'viewer' },
  { id: 4, name: 'María Ruiz', city: 'Valencia', age: 52, active: true, joined: '2022-06-15', role: 'editor' },
  { id: 5, name: 'Pedro Díaz', city: 'Mérida', age: 19, active: false, joined: '2024-12-31', role: 'viewer' },
  { id: 6, name: 'Carla Soto', city: 'Caracas', age: 37, active: true, joined: '2024-07-01', role: 'admin' }
];

const table = await slice.build('Table', {
  columns: [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'city', label: 'City', filter: 'select' },
    { key: 'age', label: 'Age', sortable: true },
    { key: 'active', label: 'Active', render: (row) => (row.active ? 'Yes' : 'No') },
    { key: 'joined', label: 'Joined', sortable: true },
    { key: 'role', label: 'Role' }
  ],
  rows,
  rowKey: 'id',
  searchable: true,
  filterable: true,
  exportable: true,
  exportFilename: 'people',
  selection: 'multiple',
  filters: [{ key: 'age', type: 'number', op: 'gte', value: 30 }]
});

return table;
}
    },
    {
      label: "Spanish labels and onFilterChange",
      expected: "the UI is in Spanish and the line below shows the filter state",
      kind: "script",
      content: "const state = document.createElement('pre');\n\nconst table = await slice.build('Table', {\n  columns: [\n    { key: 'producto', label: 'Producto' },\n    { key: 'precio', label: 'Precio' },\n    { key: 'stock', label: 'Stock' }\n  ],\n  rows: [\n    { producto: 'Cuaderno', precio: 4.5, stock: true },\n    { producto: 'Agenda 2027', precio: 12, stock: true },\n    { producto: 'Stickers', precio: 2, stock: false },\n    { producto: 'Libreta kraft', precio: 6, stock: true }\n  ],\n  searchable: true,\n  filterable: true,\n  labels: {\n    searchPlaceholder: 'Buscar…',\n    searchLabel: 'Buscar en la tabla',\n    filters: 'Filtros',\n    clearAll: 'Limpiar todo',\n    clearFilters: 'Limpiar filtros',\n    showing: '{shown} de {total} filas',\n    noResults: 'Ninguna fila coincide con los filtros.',\n    searchChip: 'Búsqueda',\n    removeFilter: 'Quitar filtro',\n    any: 'Cualquiera', yes: 'Sí', no: 'No', from: 'Desde', to: 'Hasta', value: 'Valor', operator: 'Condición',\n    operators: { contains: 'contiene', eq: 'igual a', gt: 'mayor que', lt: 'menor que', between: 'entre', is: 'es' }\n  },\n  onFilterChange: (value) => { state.textContent = JSON.stringify(value); }\n});\n\nconst host = document.createElement('div');\nhost.style.width = '100%';\nhost.append(table, state);\nreturn host;",
      run: async function (component, slice, document, mount) {
const state = document.createElement('pre');

const table = await slice.build('Table', {
  columns: [
    { key: 'producto', label: 'Producto' },
    { key: 'precio', label: 'Precio' },
    { key: 'stock', label: 'Stock' }
  ],
  rows: [
    { producto: 'Cuaderno', precio: 4.5, stock: true },
    { producto: 'Agenda 2027', precio: 12, stock: true },
    { producto: 'Stickers', precio: 2, stock: false },
    { producto: 'Libreta kraft', precio: 6, stock: true }
  ],
  searchable: true,
  filterable: true,
  labels: {
    searchPlaceholder: 'Buscar…',
    searchLabel: 'Buscar en la tabla',
    filters: 'Filtros',
    clearAll: 'Limpiar todo',
    clearFilters: 'Limpiar filtros',
    showing: '{shown} de {total} filas',
    noResults: 'Ninguna fila coincide con los filtros.',
    searchChip: 'Búsqueda',
    removeFilter: 'Quitar filtro',
    any: 'Cualquiera', yes: 'Sí', no: 'No', from: 'Desde', to: 'Hasta', value: 'Valor', operator: 'Condición',
    operators: { contains: 'contiene', eq: 'igual a', gt: 'mayor que', lt: 'menor que', between: 'entre', is: 'es' }
  },
  onFilterChange: (value) => { state.textContent = JSON.stringify(value); }
});

const host = document.createElement('div');
host.style.width = '100%';
host.append(table, state);
return host;
}
    },
    {
      label: "Selection and row clicks",
      expected: "checkboxes with select-all; clicking a row shows it below",
      kind: "script",
      content: "const out = document.createElement('p');\nout.textContent = 'Click a row or select some.';\n\nconst table = await slice.build('Table', {\n  columns: [{ key: 'name', label: 'Name' }, { key: 'role', label: 'Role' }],\n  rows: [\n    { id: 'u1', name: 'Ana', role: 'admin' },\n    { id: 'u2', name: 'Luis', role: 'editor' },\n    { id: 'u3', name: 'María', role: 'viewer' },\n    { id: 'u4', name: 'Pedro', role: 'editor' }\n  ],\n  rowKey: 'id',\n  selection: 'multiple',\n  selected: ['u2'],\n  onSelectionChange: (keys, rows) => { out.textContent = `Selected: ${rows.map((r) => r.name).join(', ') || 'none'}`; },\n  onRowClick: (row) => { out.textContent = `Clicked: ${row.name}`; }\n});\n\nconst host = document.createElement('div');\nhost.style.width = '100%';\nhost.append(table, out);\nreturn host;",
      run: async function (component, slice, document, mount) {
const out = document.createElement('p');
out.textContent = 'Click a row or select some.';

const table = await slice.build('Table', {
  columns: [{ key: 'name', label: 'Name' }, { key: 'role', label: 'Role' }],
  rows: [
    { id: 'u1', name: 'Ana', role: 'admin' },
    { id: 'u2', name: 'Luis', role: 'editor' },
    { id: 'u3', name: 'María', role: 'viewer' },
    { id: 'u4', name: 'Pedro', role: 'editor' }
  ],
  rowKey: 'id',
  selection: 'multiple',
  selected: ['u2'],
  onSelectionChange: (keys, rows) => { out.textContent = `Selected: ${rows.map((r) => r.name).join(', ') || 'none'}`; },
  onRowClick: (row) => { out.textContent = `Clicked: ${row.name}`; }
});

const host = document.createElement('div');
host.style.width = '100%';
host.append(table, out);
return host;
}
    },
    {
      label: "20,000 rows, virtual + sticky column",
      expected: "smooth scrolling through 20,000 rows; the Device column stays pinned",
      kind: "script",
      content: "const sites = ['North plant', 'South plant', 'Datacenter'];\nconst rows = Array.from({ length: 20000 }, (_, i) => ({\n  id: i + 1,\n  device: `PLC-${String(i + 1).padStart(5, '0')}`,\n  site: sites[i % 3],\n  temp: 20 + ((i * 13) % 60),\n  load: (i * 7) % 100,\n  online: i % 7 !== 0\n}));\n\nconst table = await slice.build('Table', {\n  columns: [\n    { key: 'device', label: 'Device', sticky: true, sortable: true, width: 130 },\n    { key: 'site', label: 'Site', width: 150, filter: 'select' },\n    { key: 'temp', label: 'Temp °C', sortable: true, width: 110 },\n    { key: 'load', label: 'Load %', sortable: true, width: 110 },\n    { key: 'online', label: 'Online', width: 100, render: (row) => (row.online ? 'Yes' : 'No') }\n  ],\n  rows,\n  rowKey: 'id',\n  virtual: true,\n  maxHeight: '420px',\n  rowHeight: 40,\n  searchable: true,\n  filterable: true,\n  selection: 'multiple'\n});\n\nreturn table;",
      run: async function (component, slice, document, mount) {
const sites = ['North plant', 'South plant', 'Datacenter'];
const rows = Array.from({ length: 20000 }, (_, i) => ({
  id: i + 1,
  device: `PLC-${String(i + 1).padStart(5, '0')}`,
  site: sites[i % 3],
  temp: 20 + ((i * 13) % 60),
  load: (i * 7) % 100,
  online: i % 7 !== 0
}));

const table = await slice.build('Table', {
  columns: [
    { key: 'device', label: 'Device', sticky: true, sortable: true, width: 130 },
    { key: 'site', label: 'Site', width: 150, filter: 'select' },
    { key: 'temp', label: 'Temp °C', sortable: true, width: 110 },
    { key: 'load', label: 'Load %', sortable: true, width: 110 },
    { key: 'online', label: 'Online', width: 100, render: (row) => (row.online ? 'Yes' : 'No') }
  ],
  rows,
  rowKey: 'id',
  virtual: true,
  maxHeight: '420px',
  rowHeight: 40,
  searchable: true,
  filterable: true,
  selection: 'multiple'
});

return table;
}
    },
    {
      label: "Mobile cards with a sort bar",
      expected: "on a phone: cards with a title line; above them, Sort by and Select all (on desktop, a normal table)",
      kind: "script",
      content: "const table = await slice.build('Table', {\n  columns: [\n    { key: 'name', label: 'Name', sortable: true },\n    { key: 'city', label: 'City' },\n    { key: 'age', label: 'Age', sortable: true },\n    { key: 'role', label: 'Role' }\n  ],\n  rows: [\n    { id: 1, name: 'José Pérez', city: 'Maracaibo', age: 34, role: 'admin' },\n    { id: 2, name: 'Ana López', city: 'Caracas', age: 28, role: 'editor' },\n    { id: 3, name: 'Lucas Molina', city: 'Valencia', age: 41, role: 'viewer' }\n  ],\n  rowKey: 'id',\n  selection: 'multiple',\n  mobileLayout: 'cards'\n});\n\nreturn table;",
      run: async function (component, slice, document, mount) {
const table = await slice.build('Table', {
  columns: [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'city', label: 'City' },
    { key: 'age', label: 'Age', sortable: true },
    { key: 'role', label: 'Role' }
  ],
  rows: [
    { id: 1, name: 'José Pérez', city: 'Maracaibo', age: 34, role: 'admin' },
    { id: 2, name: 'Ana López', city: 'Caracas', age: 28, role: 'editor' },
    { id: 3, name: 'Lucas Molina', city: 'Valencia', age: 41, role: 'viewer' }
  ],
  rowKey: 'id',
  selection: 'multiple',
  mobileLayout: 'cards'
});

return table;
}
    },
    {
      label: "View menu, totals and remembered state",
      expected: "View menu with density and columns; a Total row; reload the page and the choices are kept",
      kind: "script",
      content: "const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });\nconst table = await slice.build('Table', {\n  columns: [\n    { key: 'name', label: 'Name', sortable: true, hideable: false, aggregate: 'count', aggregateFormat: (n) => `${n} people` },\n    { key: 'city', label: 'City' },\n    { key: 'age', label: 'Age', sortable: true, aggregate: 'avg' },\n    { key: 'salary', label: 'Salary', sortable: true, aggregate: 'sum', aggregateFormat: (v) => money.format(v), render: (row) => money.format(row.salary), filterValue: 'salary' },\n    { key: 'role', label: 'Role', hidden: true }\n  ],\n  rows: [\n    { id: 1, name: 'José Pérez', city: 'Maracaibo', age: 34, salary: 1200, role: 'admin' },\n    { id: 2, name: 'Ana López', city: 'Caracas', age: 28, salary: 950, role: 'editor' },\n    { id: 3, name: 'Lucas Molina', city: 'Valencia', age: 41, salary: 1800, role: 'viewer' },\n    { id: 4, name: 'María Ruiz', city: 'Mérida', age: 52, salary: 2100, role: 'editor' }\n  ],\n  rowKey: 'id',\n  searchable: true,\n  columnToggle: true,\n  densityToggle: true,\n  stateKey: 'docs-table-view'\n});\ntable.style.width = '100%';\nreturn table;",
      run: async function (component, slice, document, mount) {
const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const table = await slice.build('Table', {
  columns: [
    { key: 'name', label: 'Name', sortable: true, hideable: false, aggregate: 'count', aggregateFormat: (n) => `${n} people` },
    { key: 'city', label: 'City' },
    { key: 'age', label: 'Age', sortable: true, aggregate: 'avg' },
    { key: 'salary', label: 'Salary', sortable: true, aggregate: 'sum', aggregateFormat: (v) => money.format(v), render: (row) => money.format(row.salary), filterValue: 'salary' },
    { key: 'role', label: 'Role', hidden: true }
  ],
  rows: [
    { id: 1, name: 'José Pérez', city: 'Maracaibo', age: 34, salary: 1200, role: 'admin' },
    { id: 2, name: 'Ana López', city: 'Caracas', age: 28, salary: 950, role: 'editor' },
    { id: 3, name: 'Lucas Molina', city: 'Valencia', age: 41, salary: 1800, role: 'viewer' },
    { id: 4, name: 'María Ruiz', city: 'Mérida', age: 52, salary: 2100, role: 'editor' }
  ],
  rowKey: 'id',
  searchable: true,
  columnToggle: true,
  densityToggle: true,
  stateKey: 'docs-table-view'
});
table.style.width = '100%';
return table;
}
    },
    {
      label: "Row detail and a custom row menu",
      expected: "click a row for the detail modal; the ⋯ menu has Edit, Copy row and a red Delete, disabled for admins",
      kind: "script",
      content: "const log = document.createElement('p');\nlog.textContent = 'Pick an action from a ⋯ menu.';\nconst table = await slice.build('Table', {\n  columns: [\n    { key: 'name', label: 'Name', sortable: true },\n    { key: 'city', label: 'City' },\n    { key: 'role', label: 'Role' },\n    { key: 'email', label: 'Email', hidden: true }\n  ],\n  rows: [\n    { id: 1, name: 'José Pérez', city: 'Maracaibo', role: 'admin', email: 'jose@example.com' },\n    { id: 2, name: 'Ana López', city: 'Caracas', role: 'editor', email: 'ana@example.com' },\n    { id: 3, name: 'Lucas Molina', city: 'Valencia', role: 'viewer', email: 'lucas@example.com' }\n  ],\n  rowKey: 'id',\n  rowDetail: 'modal',\n  rowActions: [\n    { label: 'Edit', icon: '✎', onClick: ({ row }) => { log.textContent = `Edit ${row.name}`; } },\n    'copy',\n    'separator',\n    {\n      label: 'Delete',\n      danger: true,\n      disabled: (row) => row.role === 'admin',\n      onClick: ({ row }) => { log.textContent = `Delete ${row.name}`; }\n    }\n  ]\n});\ntable.style.width = '100%';\nconst box = document.createElement('div');\nbox.style.width = '100%';\nbox.append(table, log);\nreturn box;",
      run: async function (component, slice, document, mount) {
const log = document.createElement('p');
log.textContent = 'Pick an action from a ⋯ menu.';
const table = await slice.build('Table', {
  columns: [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'city', label: 'City' },
    { key: 'role', label: 'Role' },
    { key: 'email', label: 'Email', hidden: true }
  ],
  rows: [
    { id: 1, name: 'José Pérez', city: 'Maracaibo', role: 'admin', email: 'jose@example.com' },
    { id: 2, name: 'Ana López', city: 'Caracas', role: 'editor', email: 'ana@example.com' },
    { id: 3, name: 'Lucas Molina', city: 'Valencia', role: 'viewer', email: 'lucas@example.com' }
  ],
  rowKey: 'id',
  rowDetail: 'modal',
  rowActions: [
    { label: 'Edit', icon: '✎', onClick: ({ row }) => { log.textContent = `Edit ${row.name}`; } },
    'copy',
    'separator',
    {
      label: 'Delete',
      danger: true,
      disabled: (row) => row.role === 'admin',
      onClick: ({ row }) => { log.textContent = `Delete ${row.name}`; }
    }
  ]
});
table.style.width = '100%';
const box = document.createElement('div');
box.style.width = '100%';
box.append(table, log);
return box;
}
    },
    {
      label: "Your own row menu with onRowMenu",
      expected: "the ⋯ button opens a popover drawn by the page, not by the table",
      kind: "script",
      content: "const table = await slice.build('Table', {\n  columns: [\n    { key: 'name', label: 'Name' },\n    { key: 'city', label: 'City' }\n  ],\n  rows: [\n    { id: 1, name: 'José Pérez', city: 'Maracaibo' },\n    { id: 2, name: 'Ana López', city: 'Caracas' }\n  ],\n  rowKey: 'id',\n  onRowMenu: ({ row, anchor, close }) => {\n    const pop = document.createElement('div');\n    pop.style.cssText = 'position:fixed;z-index:1000;padding:12px;border-radius:10px;background:var(--secondary-background-color);box-shadow:0 8px 24px rgb(0 0 0 / .2)';\n    const box = anchor.getBoundingClientRect();\n    pop.style.top = `${box.bottom + 4}px`;\n    pop.style.left = `${Math.max(8, box.right - 200)}px`;\n    pop.style.width = '200px';\n    const title = document.createElement('strong');\n    title.textContent = row.name;\n    const ok = document.createElement('button');\n    ok.textContent = 'Close';\n    ok.style.marginTop = '8px';\n    ok.addEventListener('click', () => close());\n    pop.append(title, document.createElement('br'), ok);\n    document.body.appendChild(pop);\n    ok.focus();\n    return () => pop.remove();\n  }\n});\ntable.style.width = '100%';\nreturn table;",
      run: async function (component, slice, document, mount) {
const table = await slice.build('Table', {
  columns: [
    { key: 'name', label: 'Name' },
    { key: 'city', label: 'City' }
  ],
  rows: [
    { id: 1, name: 'José Pérez', city: 'Maracaibo' },
    { id: 2, name: 'Ana López', city: 'Caracas' }
  ],
  rowKey: 'id',
  onRowMenu: ({ row, anchor, close }) => {
    const pop = document.createElement('div');
    pop.style.cssText = 'position:fixed;z-index:1000;padding:12px;border-radius:10px;background:var(--secondary-background-color);box-shadow:0 8px 24px rgb(0 0 0 / .2)';
    const box = anchor.getBoundingClientRect();
    pop.style.top = `${box.bottom + 4}px`;
    pop.style.left = `${Math.max(8, box.right - 200)}px`;
    pop.style.width = '200px';
    const title = document.createElement('strong');
    title.textContent = row.name;
    const ok = document.createElement('button');
    ok.textContent = 'Close';
    ok.style.marginTop = '8px';
    ok.addEventListener('click', () => close());
    pop.append(title, document.createElement('br'), ok);
    document.body.appendChild(pop);
    ok.focus();
    return () => pop.remove();
  }
});
table.style.width = '100%';
return table;
}
    },
    {
      label: "Expand rows with a custom detail",
      expected: "a chevron opens a custom panel under each row",
      kind: "script",
      content: "const table = await slice.build('Table', {\n  columns: [\n    { key: 'order', label: 'Order' },\n    { key: 'customer', label: 'Customer' },\n    { key: 'total', label: 'Total', aggregate: 'sum' }\n  ],\n  rows: [\n    { order: 'A-101', customer: 'José Pérez', total: 120, items: ['Keyboard', 'Mouse'] },\n    { order: 'A-102', customer: 'Ana López', total: 75, items: ['Headphones'] }\n  ],\n  rowKey: 'order',\n  rowDetail: 'expand',\n  renderDetail: (row) => {\n    const list = document.createElement('ul');\n    for (const item of row.items) {\n      const li = document.createElement('li');\n      li.textContent = item;\n      list.appendChild(li);\n    }\n    return list;\n  }\n});\ntable.style.width = '100%';\nreturn table;",
      run: async function (component, slice, document, mount) {
const table = await slice.build('Table', {
  columns: [
    { key: 'order', label: 'Order' },
    { key: 'customer', label: 'Customer' },
    { key: 'total', label: 'Total', aggregate: 'sum' }
  ],
  rows: [
    { order: 'A-101', customer: 'José Pérez', total: 120, items: ['Keyboard', 'Mouse'] },
    { order: 'A-102', customer: 'Ana López', total: 75, items: ['Headphones'] }
  ],
  rowKey: 'order',
  rowDetail: 'expand',
  renderDetail: (row) => {
    const list = document.createElement('ul');
    for (const item of row.items) {
      const li = document.createElement('li');
      li.textContent = item;
      list.appendChild(li);
    }
    return list;
  }
});
table.style.width = '100%';
return table;
}
    }
  ];
  }

  async init() {
    this.markdownPath = "table.md";
    this.markdownContent = "---\ntitle: Table\nroute: /docs/data/table\nnavLabel: Table\nsection: Data\ngroup: Tables\norder: 10\ndescription: Data table with sorting, pagination, search, typed filters, selection, totals, row detail, custom menus, export, remembered state and virtual scrolling; rows from a slice.context store or a server, add / change / remove with rollback and undo, and cells edited in place like a spreadsheet.\ncomponent: TableDocumentation\ngenerate: true\ntags: [table, data, display, filter, search, selection, virtual, export, totals, menu, crud, editable, grid, spreadsheet, context]\n---\n\n# Table\n\n## Overview\n`Table` renders a structured HTML table from `headers` and `rows` arrays. Responsive by default: on phones it scrolls sideways with the first column pinned, or turns into cards (`mobileLayout: 'cards'`).\n\n### When to use it\n- **Records compared across the same columns**: orders, invoices, users, stock, logs. People scan down a column, sort it and filter it.\n- **Data people work in at the keyboard**: prices, quantities, statuses edited cell by cell, like a spreadsheet.\n- **Many rows**: thousands, with virtual scrolling, or a server that pages them (`load`).\n\n### When not to use it\n- **Records with a picture, a status and actions, read one by one**: a [DataList](/docs/data/datalist) shows them better, and on a phone.\n- **One record with many properties**: a [DescriptionList](/docs/data/description-list).\n- **Layout.** A table is for data; for arranging things on a page use [Grid](/docs/layout/grid).\n\n## API and Behavior\n- `headers` (array of strings) defines the table header row (rendered as `<th scope=\"col\">`).\n- `rows` (array of arrays) defines data rows. Each cell can be:\n  - a **string / number** → rendered as text (escaped, safe by default),\n  - a **DOM node** (e.g. a built component) → appended as-is,\n  - `{ html: '<...>' }` → explicit opt-in for **trusted** raw HTML.\n- Both props are reactive: setting `rows` again re-renders every cell, so in-place edits to row objects show up. Sorting, filtering, paging and scrolling reuse the rows that did not change instead of rebuilding the body.\n- Empty arrays render no table content.\n\n## Columns, sorting and pagination\nFor richer tables, use `columns` instead of `headers` — an array of column descriptors. Rows can then\nbe **objects** keyed by `key` (positional `headers` + array rows still work as before).\n\n- `columns`: `[{ key, label, sortable, align, render }]`.\n  - `key` — property to read from each row object (or column index for array rows).\n  - `label` — header text. `align` — `'left' | 'center' | 'right'`.\n  - `sortable` — make the column clickable to sort. `render(row)` — return a string / DOM node / `{ html }` for custom cells.\n  - A column whose rendered values are **all numbers** right-aligns itself (header included) with tabular\n    figures, unless you set `align` explicitly.\n- `sortable` (boolean) — default sortability for every column when not set per-column.\n- `defaultSort` — `{ key, direction: 'asc' | 'desc' }` applied on first render.\n- `pagination` — `true` or `{ pageSize }` to page the rows (renders a `Pagination` control). Reactive:\n  it can be turned on/off or resized at runtime — the pager is shown/hidden and the page size updated,\n  never destroyed and rebuilt.\n- `emptyMessage` — text shown when there are columns but no rows.\n- `headerVariant` — `'tinted'` (default) | `'solid'` | `'none'`. The default header is a quiet tint with\n  small uppercase labels; `'solid'` reproduces the older saturated `--primary-color` fill, and `'none'`\n  drops the fill but keeps the label treatment. Any unknown value falls back to `'tinted'`.\n- `onSortChange({ key, direction } | null)` and `onPageChange(page)` — fire on each change.\n\nClicking a sortable header cycles **ascending → descending → unsorted**, and sorting returns to page 1.\nSortable headers are keyboard-operable: they are focusable (`tabindex=\"0\"`) and respond to **Enter** /\n**Space**, with `aria-sort` kept in sync.\n\n- `loading` (boolean) — shows a self-contained busy overlay (a CSS spinner, no dependency on the\n  `Loading` component) and sets `aria-busy`. Drive it yourself in remote mode: set `true` before\n  fetching a page, `false` when the new `rows` are in.\n\n## Local vs remote data (`dataSource`)\n- **`'local'`** (default): you give the table **all** the rows; it sorts and paginates them itself.\n- **`'remote'`**: `rows` is just the **current page** (already sorted/sliced upstream, e.g. by a server).\n  The table renders it as-is, tracks the page/sort state, and **emits** `onSortChange` / `onPageChange`\n  so you can fetch the next slice. Provide `totalItems` so the pager can compute the page count.\n\nIn remote mode the table never re-orders or slices your rows — supplying the next page is your job.\n\n## Rows from a store or a server\nThe same three sources as [DataList](/docs/data/datalist), with the same names:\n\n- `rows`: an array you own.\n- `context` and `contextPath`: a `slice.context` store and the path of the array in it (`'items'` by default; `''` when the state is the array). The table follows the store, and every change below is written back to it, so a counter, a chart or a DataList reading the same store sees it at once.\n- `load: async ({ page, pageSize, search, filters, sort, signal }) => ({ items, total })`: a server. The table becomes remote and asks again on every sort, page, search or filter (one request for a burst of changes, the previous one cancelled), shows its loading overlay, and on a failure says so with **Try again**. `reload()` asks again. Set `load` when building the table.\n\n## Add, change and remove rows\nWith `rowKey` set, the table has the CRUD methods DataList has, under the table's own words:\n\n- `addRow(row, { position, commit, highlight })`: the row shows at once, highlighted. With `commit`, a failure takes it out again; a returned object (the server's id, its dates) replaces it.\n- `updateRow(key, changes, { commit })`: `changes` are merged into the row (or a function from the row to them). A failed commit puts the row back as it was.\n- `removeRow(keys, { commit, undo })`: the rows leave at once. With `undo: true` a bar says \"2 rows removed · Undo\" for five seconds, and `commit` runs only when that time is over (or the bar is closed). A failed commit brings the rows back where they were.\n- `getRow(key)`, and `onError(error, { type, row })` for every failure. Failures also show on the bar, in red.\n\nThe arrays are never changed in place: every change makes a new one, the way a store expects, and rows that did not change keep their `<tr>`.\n\n## Editing cells like a spreadsheet\nA column with `edit` makes the table a grid of cells: `edit: true`, a control type, or `{ type, options, required, min, max, step, validate(value, row), parse(value) }`, the same options as [DescriptionList](/docs/data/description-list). The control follows the data: a checkbox for yes/no, a number field for numbers, a Select when there are `options` (and the cell shows the option's label), a DatePicker for `type: 'date'`.\n\n| Key | What it does |\n| --- | --- |\n| Arrows, Home, End | Move the active cell (Ctrl+Home / Ctrl+End: the first and the last). |\n| Tab, Shift+Tab | The next or the previous cell; at the edges, Tab leaves the table. |\n| Typing | Starts editing and replaces the value. |\n| Enter, F2, a double click | Edit with the value there, the caret at the end. On a cell that does not edit, Enter opens the row. |\n| Enter while editing | Save and go down. **Tab** saves and goes on; a click elsewhere saves too. |\n| Escape | Cancel the edit. |\n| Space on a checkbox | Flip it (saved at once). A choice from a list is saved the moment it is made. |\n| Delete, Backspace | Empty the cell (not a `required` one). |\n| Ctrl/⌘+C | Copy the value. |\n\nSaving: the cell shows the new value at once, busy, and `commit({ row, before, key, value, previous, column })` runs. The row changes when it resolves (a returned object replaces the row); if it throws or returns `false`, the old value is drawn back, the cell outlined in red with the message, and the bar says why. `onCellChange({ row, key, value, previous })` runs after every saved edit. From code: `editCell(rowKey, columnKey)`, `saveCellEdit()`, `cancelCellEdit()`, `focusCell(rowKey, columnKey)`, `activeCell`.\n\nThe whole grid is one tab stop: Tab enters it at the active cell, the arrows move inside.\n\n:::script label=\"Stock you edit like a spreadsheet\" expected=\"a stock table with Product, Category (a list), Stock, Price and Active (a checkbox); click a cell and use the arrows; type to replace a value, Enter saves and goes down, Tab goes on; a price over 1,000 is refused by the pretend server and the cell turns red; the line below shows the stock value, updated after each save; New product adds a row at the top, Delete selected removes the checked rows with Undo\"\nconst products = [\n  { id: 1, name: 'Cat6 cable 3 m', category: 'cables', stock: 120, price: 4.5, active: true },\n  { id: 2, name: 'USB-C hub', category: 'adapters', stock: 34, price: 39, active: true },\n  { id: 3, name: '24-port switch', category: 'network', stock: 6, price: 389, active: true },\n  { id: 4, name: 'HDMI cable 2 m', category: 'cables', stock: 0, price: 7.9, active: false },\n  { id: 5, name: 'Rack shelf 1U', category: 'racks', stock: 12, price: 54, active: true }\n];\nif (!slice.context.has('docsStock')) slice.context.create('docsStock', { items: products });\nconst money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });\n\nconst summary = document.createElement('p');\nsummary.style.cssText = 'margin:0;font-variant-numeric:tabular-nums;opacity:.8';\nconst paint = (items) => {\n  const value = items.reduce((sum, p) => sum + p.stock * p.price, 0);\n  summary.textContent = `${items.length} products · stock value ${money.format(value)}`;\n};\npaint(slice.context.getState('docsStock').items);\n\nconst stock = await slice.build('Table', {\n  context: 'docsStock',\n  rowKey: 'id',\n  selection: 'multiple',\n  sortable: true,\n  columns: [\n    { key: 'name', label: 'Product', edit: { required: true } },\n    { key: 'category', label: 'Category', edit: { options: [\n      { value: 'cables', label: 'Cables' }, { value: 'adapters', label: 'Adapters' },\n      { value: 'network', label: 'Network' }, { value: 'racks', label: 'Racks' }\n    ] } },\n    { key: 'stock', label: 'Stock', edit: { min: 0, step: 1 } },\n    { key: 'price', label: 'Price', edit: { min: 0, step: 0.01 } },\n    { key: 'active', label: 'Active', edit: true }\n  ],\n  // A pretend server: a short wait, and no price over 1,000.\n  commit: async ({ key, value }) => {\n    await new Promise((r) => setTimeout(r, 300));\n    if (key === 'price' && value > 1000) throw new Error('Prices over 1,000 need approval.');\n  },\n  onCellChange: () => paint(slice.context.getState('docsStock').items)\n});\n\nlet next = 100;\nconst add = await slice.build('Button', {\n  value: 'New product', icon: 'plus', variant: 'filled', size: 'sm',\n  onClick: async () => {\n    await stock.addRow({ id: next++, name: 'New product', category: 'cables', stock: 0, price: 0, active: false });\n    stock.editCell(next - 1, 'name');\n  }\n});\nconst remove = await slice.build('Button', {\n  value: 'Delete selected', icon: 'trash-bin', variant: 'outlined', size: 'sm',\n  onClick: () => {\n    const keys = stock.getSelectedRows().map((p) => p.id);\n    if (keys.length) stock.removeRow(keys, { undo: true });\n  }\n});\nslice.context.watch('docsStock', stock, (items) => paint(items), (state) => state.items);\n\nconst bar = document.createElement('div');\nbar.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap';\nbar.append(add, remove);\nconst box = document.createElement('div');\nbox.style.cssText = 'display:grid;gap:10px;width:100%';\nbox.append(bar, stock, summary);\nreturn box;\n:::\n\n:::script label=\"Orders from a server with load\" expected=\"orders loaded from a pretend server ten at a time, with the loading overlay each time; sorting, searching and changing the page ask the server again; the 'Fail next request' button makes the next load fail and shows Try again\"\nconst statuses = ['Paid', 'Pending', 'Shipped', 'Refunded'];\nconst all = Array.from({ length: 64 }, (_, i) => ({\n  id: 1000 + i,\n  customer: ['Ana López', 'Lucas Molina', 'María Ruiz', 'Andrés Bello', 'Sofía Rey'][i % 5],\n  status: statuses[i % 4],\n  total: Math.round((20 + ((i * 37) % 900)) * 100) / 100\n}));\nlet failNext = false;\n\nconst orders = await slice.build('Table', {\n  rowKey: 'id',\n  searchable: true,\n  sortable: true,\n  pagination: { pageSize: 10 },\n  columns: [\n    { key: 'id', label: 'Order' },\n    { key: 'customer', label: 'Customer' },\n    { key: 'status', label: 'Status' },\n    { key: 'total', label: 'Total' }\n  ],\n  load: async ({ page, pageSize, search, sort, signal }) => {\n    await new Promise((r) => setTimeout(r, 500));\n    if (signal.aborted) return [];\n    if (failNext) { failNext = false; throw new Error('Server unavailable'); }\n    const q = search.toLowerCase();\n    let list = all.filter((o) => !q || `${o.id} ${o.customer} ${o.status}`.toLowerCase().includes(q));\n    if (sort) list = [...list].sort((a, b) => (a[sort.key] > b[sort.key] ? 1 : -1) * (sort.direction === 'asc' ? 1 : -1));\n    return { items: list.slice((page - 1) * pageSize, page * pageSize), total: list.length };\n  }\n});\nconst fail = await slice.build('Button', {\n  value: 'Fail next request', variant: 'outlined', size: 'sm',\n  onClick: () => { failNext = true; orders.reload(); }\n});\nconst box = document.createElement('div');\nbox.style.cssText = 'display:grid;gap:10px;width:100%';\nbox.append(fail, orders);\nreturn box;\n:::\n\n## Live Preview\n:::component name=\"Table\"\n{\n  \"headers\": [\n    \"Name\",\n    \"Role\",\n    \"Status\"\n  ],\n  \"rows\": [\n    [\n      \"Alice\",\n      \"Engineer\",\n      \"Active\"\n    ],\n    [\n      \"Bob\",\n      \"Designer\",\n      \"Away\"\n    ],\n    [\n      \"Carol\",\n      \"Manager\",\n      \"Active\"\n    ]\n  ]\n}\n:::\n\n## Prop Scenarios\n:::script label=\"Table with data\" expected=\"renders table with headers and three rows\"\nconst table = await slice.build('Table', {\n  headers: ['Feature', 'Version', 'Release'],\n  rows: [\n    ['Card component', '1.0.0', '2026-01-15'],\n    ['Route sync', '1.0.1', '2026-02-01'],\n    ['Tabs component', '1.1.0', '2026-03-10']\n  ]\n});\n\nreturn table;\n:::\n\n:::script label=\"Rich cells (DOM nodes + trusted HTML)\" expected=\"cells hold real components and opt-in HTML; plain strings stay escaped\"\nconst viewBtn = await slice.build('Button', { value: 'View' });\nconst installBtn = await slice.build('Button', { value: 'Install' });\n\nconst table = await slice.build('Table', {\n  headers: ['Package', 'Status', 'Action'],\n  rows: [\n    // { html } is an explicit opt-in for TRUSTED markup; plain strings are escaped.\n    ['slice.js',  { html: '<span style=\"color:var(--success-color)\">Published</span>' }, viewBtn],\n    ['slice-cli', { html: '<span style=\"color:var(--primary-color)\">Beta</span>' }, installBtn]\n  ]\n});\n\nreturn table;\n:::\n\n:::script label=\"Sortable + paginated\" expected=\"sortable columns, 5 rows per page, with a pager\"\nconst people = Array.from({ length: 23 }, (_, i) => ({\n  name: 'Person ' + String(i + 1).padStart(2, '0'),\n  age: 20 + ((i * 7) % 40)\n}));\n\nconst table = await slice.build('Table', {\n  columns: [\n    { key: 'name', label: 'Name', sortable: true },\n    { key: 'age',  label: 'Age',  sortable: true, align: 'right' }\n  ],\n  rows: people,\n  pagination: { pageSize: 5 },\n  defaultSort: { key: 'name', direction: 'asc' }\n});\n\nreturn table;\n:::\n\nCells holding a built component are **owned by the table**. A re-render — sorting, paging, or new `rows`\n— destroys the components it replaces, so they never pile up in memory, and re-passing the same node\nis safe. That also means your own reference to a cell component does not survive a re-render: build a\nfresh node per render, which is what a `render(row)` callback naturally does.\n\n## Header style\nThe header is a quiet tint by default, so it does not compete with the page's primary actions.\n`headerVariant: 'solid'` restores the older saturated fill, `'none'` removes the fill entirely:\n\n:::script label=\"Header variants\" expected=\"three tables; solid reproduces the legacy look\"\nconst solid = await slice.build('Table', {\n  headers: ['Name', 'Role'],\n  rows: [['Ada', 'Engineer'], ['Linus', 'Maintainer']],\n  headerVariant: 'solid'\n});\n\nconst plain = await slice.build('Table', {\n  headers: ['Name', 'Role'],\n  rows: [['Ada', 'Engineer'], ['Linus', 'Maintainer']],\n  headerVariant: 'none'\n});\n\nconst wrapper = document.createElement('div');\nwrapper.append(solid, plain);\nreturn wrapper;\n:::\n\n## Match the column, not just the cell\nA numeric column right-aligns and uses tabular figures on its own, header included:\n\n:::script label=\"Numbers align themselves\" expected=\"the Score column is right-aligned with tabular digits\"\nconst table = await slice.build('Table', {\n  columns: [\n    { key: 'name', label: 'Player' },\n    { key: 'score', label: 'Score' }\n  ],\n  rows: [\n    { name: 'Ada', score: 1280 },\n    { name: 'Linus', score: 9953 },\n    { name: 'Grace', score: 340 }\n  ]\n});\n\nreturn table;\n:::\n\n## Search\n`searchable: true` adds a search box above the table.\n\n- It matches every column whose `searchable` is not `false`, ignoring case and accents: \"jose\" finds \"José\".\n- Several words must all match, each in any column: \"ana caracas\" finds Ana in Caracas.\n- The search reads the **data** (`row[key]`), not what `render` draws. Give a column `searchValue` (a function or a path such as `'user.name'`) to search something else.\n- Typing is debounced; **Enter** applies at once and **Escape** clears the box.\n- `search` sets the query from code. That does not fire `onFilterChange`.\n\n## Filters\n`filterable: true` adds a **Filters** button that opens a panel with one editor per column. The editor's type comes from the column's `filter`, or is inferred from the data:\n\n| Type | Operators | Editor |\n| --- | --- | --- |\n| `text` | contains, does not contain, is, is not, starts with, ends with, is empty, is not empty | text box |\n| `number` | =, ≠, >, ≥, <, ≤, between, is empty, is not empty | one or two number boxes |\n| `boolean` | yes / no / any | select |\n| `date` | on, before, after, between, is empty, is not empty | one or two date pickers |\n| `select` | is any of, is none of, is empty, is not empty | a checkbox list of the values |\n\n- Inference: all numbers → `number`, all booleans → `boolean`, all `Date`s or `YYYY-MM-DD` strings → `date`, a few repeated strings → `select`, anything else → `text`.\n- A column sets its own: `filter: 'number'`, or `filter: { type: 'select', options: [{ value, label }], label }`. `filter: false` removes its editor. Without `filterable`, only columns that declare `filter` get one.\n- `filterValue` (function or path) reads a different value than `row[key]`, e.g. a nested field.\n- Every active filter, and the search, combine with AND.\n- Active filters show as **chips** under the toolbar; × removes one and **Clear all** removes everything. The button shows how many filters are active, filtered columns get a dot in their header, and the toolbar reads \"12 of 200 rows\".\n- When nothing matches, the table says so and offers a button to clear the filters.\n- Dates are compared by local calendar day, so a `Date` at 23:30 and the string `'2024-03-10'` are the same day.\n- A half-typed filter (an empty value, a `between` with no bounds) is ignored instead of emptying the table.\n- `filters` sets them from code (`[{ key, type, op, value }]`). Methods: `setFilter(key, filter | null)`, `clearFilters()`, `getFilteredRows()`. `el.filters` returns the active ones.\n- `onFilterChange({ search, filters })` fires on every user change. With `dataSource: 'remote'` nothing is filtered locally: use it to fetch the matching page.\n- `labels` translates every string, partially: `{ filters: 'Filtros', showing: '{shown} de {total}', operators: { gt: 'mayor que' } }`.\n\n:::compare left=\"Formatted\" right=\"Raw\"\nThe column renders `money.format(row.total)`, so give the filter and the search the same value: `filterValue: (row) => row.total` and `searchValue: (row) => money.format(row.total)`.\n---\nFilters and search fall back to `row[key]`. A column whose `render` shows something else — a formatted date, a label for a code — is then filtered and searched by the raw value, not by what the reader sees.\n:::\n\n## Selection and row clicks\n- `selection: 'multiple'` adds a checkbox per row and a select-all checkbox (indeterminate when some are selected). Select-all takes every row that passes the filters, across pages (only the current page in remote mode). **Shift+click** selects a range.\n- `selection: 'single'` uses radio buttons.\n- Give `rowKey` (a key, a path or a function) so the selection survives new data. Without it, row objects are identified by reference.\n- `selected` sets the selected keys from code; `el.selected` and `getSelectedRows()` read them. `onSelectionChange(keys, rows)` fires on user changes.\n- `onRowClick(row, event)` fires on a click anywhere in the row, except on links, buttons and inputs inside it. Rows become focusable, and **Enter** activates them.\n\n## Sticky header, sticky columns and virtual scrolling\n- `maxHeight` ('420px', '60vh') bounds the table and scrolls it inside; add `stickyHeader: true` to keep the header visible.\n- `sticky: true` on the leading columns pins them while the table scrolls sideways (the selection column pins with them). Their offsets are measured, so they follow the content.\n- `virtual: true` renders only the rows in view plus a few around them, so 100,000 rows scroll smoothly. Rows get a fixed `rowHeight` (44 by default) and long text is truncated, the viewport is `maxHeight` (480px by default), the header is sticky and `pagination` is ignored. Virtual tables keep the table layout on phones instead of switching to cards.\n\n:::script label=\"Search + filters + chips + export\" expected=\"a toolbar with search, Filters and Export; the panel edits each column by type\"\nconst rows = [\n  { id: 1, name: 'José Pérez', city: 'Maracaibo', age: 34, active: true, joined: '2024-03-10', role: 'admin' },\n  { id: 2, name: 'Ana López', city: 'Caracas', age: 28, active: false, joined: '2023-11-02', role: 'editor' },\n  { id: 3, name: 'Lucas Molina', city: 'Maracaibo', age: 41, active: true, joined: '2025-01-20', role: 'viewer' },\n  { id: 4, name: 'María Ruiz', city: 'Valencia', age: 52, active: true, joined: '2022-06-15', role: 'editor' },\n  { id: 5, name: 'Pedro Díaz', city: 'Mérida', age: 19, active: false, joined: '2024-12-31', role: 'viewer' },\n  { id: 6, name: 'Carla Soto', city: 'Caracas', age: 37, active: true, joined: '2024-07-01', role: 'admin' }\n];\n\nconst table = await slice.build('Table', {\n  columns: [\n    { key: 'name', label: 'Name', sortable: true },\n    { key: 'city', label: 'City', filter: 'select' },\n    { key: 'age', label: 'Age', sortable: true },\n    { key: 'active', label: 'Active', render: (row) => (row.active ? 'Yes' : 'No') },\n    { key: 'joined', label: 'Joined', sortable: true },\n    { key: 'role', label: 'Role' }\n  ],\n  rows,\n  rowKey: 'id',\n  searchable: true,\n  filterable: true,\n  exportable: true,\n  exportFilename: 'people',\n  selection: 'multiple',\n  filters: [{ key: 'age', type: 'number', op: 'gte', value: 30 }]\n});\n\nreturn table;\n:::\n\n:::script label=\"Spanish labels and onFilterChange\" expected=\"the UI is in Spanish and the line below shows the filter state\"\nconst state = document.createElement('pre');\n\nconst table = await slice.build('Table', {\n  columns: [\n    { key: 'producto', label: 'Producto' },\n    { key: 'precio', label: 'Precio' },\n    { key: 'stock', label: 'Stock' }\n  ],\n  rows: [\n    { producto: 'Cuaderno', precio: 4.5, stock: true },\n    { producto: 'Agenda 2027', precio: 12, stock: true },\n    { producto: 'Stickers', precio: 2, stock: false },\n    { producto: 'Libreta kraft', precio: 6, stock: true }\n  ],\n  searchable: true,\n  filterable: true,\n  labels: {\n    searchPlaceholder: 'Buscar…',\n    searchLabel: 'Buscar en la tabla',\n    filters: 'Filtros',\n    clearAll: 'Limpiar todo',\n    clearFilters: 'Limpiar filtros',\n    showing: '{shown} de {total} filas',\n    noResults: 'Ninguna fila coincide con los filtros.',\n    searchChip: 'Búsqueda',\n    removeFilter: 'Quitar filtro',\n    any: 'Cualquiera', yes: 'Sí', no: 'No', from: 'Desde', to: 'Hasta', value: 'Valor', operator: 'Condición',\n    operators: { contains: 'contiene', eq: 'igual a', gt: 'mayor que', lt: 'menor que', between: 'entre', is: 'es' }\n  },\n  onFilterChange: (value) => { state.textContent = JSON.stringify(value); }\n});\n\nconst host = document.createElement('div');\nhost.style.width = '100%';\nhost.append(table, state);\nreturn host;\n:::\n\n:::script label=\"Selection and row clicks\" expected=\"checkboxes with select-all; clicking a row shows it below\"\nconst out = document.createElement('p');\nout.textContent = 'Click a row or select some.';\n\nconst table = await slice.build('Table', {\n  columns: [{ key: 'name', label: 'Name' }, { key: 'role', label: 'Role' }],\n  rows: [\n    { id: 'u1', name: 'Ana', role: 'admin' },\n    { id: 'u2', name: 'Luis', role: 'editor' },\n    { id: 'u3', name: 'María', role: 'viewer' },\n    { id: 'u4', name: 'Pedro', role: 'editor' }\n  ],\n  rowKey: 'id',\n  selection: 'multiple',\n  selected: ['u2'],\n  onSelectionChange: (keys, rows) => { out.textContent = `Selected: ${rows.map((r) => r.name).join(', ') || 'none'}`; },\n  onRowClick: (row) => { out.textContent = `Clicked: ${row.name}`; }\n});\n\nconst host = document.createElement('div');\nhost.style.width = '100%';\nhost.append(table, out);\nreturn host;\n:::\n\n:::script label=\"20,000 rows, virtual + sticky column\" expected=\"smooth scrolling through 20,000 rows; the Device column stays pinned\"\nconst sites = ['North plant', 'South plant', 'Datacenter'];\nconst rows = Array.from({ length: 20000 }, (_, i) => ({\n  id: i + 1,\n  device: `PLC-${String(i + 1).padStart(5, '0')}`,\n  site: sites[i % 3],\n  temp: 20 + ((i * 13) % 60),\n  load: (i * 7) % 100,\n  online: i % 7 !== 0\n}));\n\nconst table = await slice.build('Table', {\n  columns: [\n    { key: 'device', label: 'Device', sticky: true, sortable: true, width: 130 },\n    { key: 'site', label: 'Site', width: 150, filter: 'select' },\n    { key: 'temp', label: 'Temp °C', sortable: true, width: 110 },\n    { key: 'load', label: 'Load %', sortable: true, width: 110 },\n    { key: 'online', label: 'Online', width: 100, render: (row) => (row.online ? 'Yes' : 'No') }\n  ],\n  rows,\n  rowKey: 'id',\n  virtual: true,\n  maxHeight: '420px',\n  rowHeight: 40,\n  searchable: true,\n  filterable: true,\n  selection: 'multiple'\n});\n\nreturn table;\n:::\n\n## Export\n`exportable: true` adds an **Export** menu: **Download CSV**, **Download JSON** or **Copy to clipboard**.\n\n- It exports the rows that pass the current search and filters, in the current sort order. When rows are selected, the menu also offers **Selected rows**.\n- Values come from the row **data** (`exportValue` → `filterValue` → `row[key]`), never from what `render` draws, so a badge exports its text value and a link its URL field. Give a column `exportValue` (a function or a path) to export something else, or `exportable: false` to leave it out.\n- The CSV follows RFC 4180: quotes, commas and line breaks are quoted correctly, lines end in CRLF and the file starts with a UTF-8 BOM, so Excel shows \"José\" and not \"JosÃ©\". Dates become `YYYY-MM-DD` and arrays are joined with commas.\n- A text that starts with `=`, `+`, `-` or `@` gets an apostrophe in front, so a spreadsheet does not run it as a formula (\"CSV injection\"). Real numbers are left alone.\n- **Copy to clipboard** copies tab-separated text: pasted into Excel or Google Sheets, it lands in cells.\n- From code: `exportData({ format, scope, columns, delimiter, headers })` returns the text, `downloadData({ format, scope, filename })` saves a file and `copyToClipboard({ scope })` copies. `scope` is `'filtered'` (default), `'selected'`, `'all'` or `'page'`. Use `delimiter: ';'` for Excel set to a Spanish locale.\n- `exportFilename` names the file. `onExport({ format, scope, count })` fires after every export.\n- In remote mode only the rows the table holds can be exported; for a full export, use `onFilterChange` state to ask your server for the file.\n\n## Mobile\nBelow 640px, `mobileLayout` decides how the table adapts:\n\n- `'scroll'` (default): the real table, scrolling sideways. Cells do not wrap and the first column (with the selection column) is pinned, so a row stays identifiable. Sorting, select-all and every header affordance keep working.\n- `'cards'`: one card per row. The first column is the card's title, next to its checkbox, and every other field is a \"label … value\" line. Since the header is hidden, a bar above the cards offers **Sort by**, the direction and **Select all**.\n- Virtual tables always keep the table layout (their rows need a fixed height).\n- A table inside a flex row shrinks and scrolls instead of widening the page. If you wrap it in your own flex item, give that wrapper `min-width: 0`.\n\n:::script label=\"Mobile cards with a sort bar\" expected=\"on a phone: cards with a title line; above them, Sort by and Select all (on desktop, a normal table)\"\nconst table = await slice.build('Table', {\n  columns: [\n    { key: 'name', label: 'Name', sortable: true },\n    { key: 'city', label: 'City' },\n    { key: 'age', label: 'Age', sortable: true },\n    { key: 'role', label: 'Role' }\n  ],\n  rows: [\n    { id: 1, name: 'José Pérez', city: 'Maracaibo', age: 34, role: 'admin' },\n    { id: 2, name: 'Ana López', city: 'Caracas', age: 28, role: 'editor' },\n    { id: 3, name: 'Lucas Molina', city: 'Valencia', age: 41, role: 'viewer' }\n  ],\n  rowKey: 'id',\n  selection: 'multiple',\n  mobileLayout: 'cards'\n});\n\nreturn table;\n:::\n\n## View: columns and density\n`columnToggle: true` and `densityToggle: true` add a **View** menu to the toolbar.\n\n- **Columns**: one checkbox per column. Hiding a column takes it out of the table, the search, the cards and the default export; the detail view still shows it. The last visible column cannot be hidden, and `hideable: false` pins a column.\n- `hidden: true` on a column starts it hidden. `hiddenColumns` (array of keys) sets the whole list and wins over `hidden`. `setColumnVisible(key, visible)` does it from code. `onColumnsChange(hiddenKeys)` fires on every change.\n- **Density**: `density` is `'compact'`, `'comfortable'` (default) or `'spacious'`. It changes padding and, in virtual mode, the row height (36 / 44 / 54px). An explicit `rowHeight` still wins.\n\n## Remember the state (`stateKey`)\nGive the table a `stateKey` and it saves the search, filters, sort, hidden columns and density in `localStorage` (under `slice-table:<stateKey>`). The next time a table with that key starts, the saved state wins over the initial props.\n\n- Nothing is saved until the user changes something, and saving is debounced.\n- A corrupt or older saved state is ignored. Unknown columns are skipped.\n- `clearSavedState()` forgets it. In remote mode, a restored state fires `onFilterChange` / `onSortChange` so you can fetch the right page.\n- Use a different key per table: two tables with one key share their state.\n\n## Totals\nGive a column `aggregate` and the table gets a totals row (`<tfoot>`), with **Total** in the first column.\n\n- `aggregate`: `'sum'`, `'avg'`, `'count'`, `'min'`, `'max'`, or `fn(values, rows)` for anything else.\n- It is computed over **every row that passes the search and filters**, not just the current page.\n- Numbers are formatted with `Intl.NumberFormat`. `aggregateFormat(value, rows)` formats it your way (currency, units).\n- When the body scrolls (`maxHeight`), the totals row stays at the bottom. On mobile cards it is a card of its own.\n\n:::script label=\"View menu, totals and remembered state\" expected=\"View menu with density and columns; a Total row; reload the page and the choices are kept\"\nconst money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });\nconst table = await slice.build('Table', {\n  columns: [\n    { key: 'name', label: 'Name', sortable: true, hideable: false, aggregate: 'count', aggregateFormat: (n) => `${n} people` },\n    { key: 'city', label: 'City' },\n    { key: 'age', label: 'Age', sortable: true, aggregate: 'avg' },\n    { key: 'salary', label: 'Salary', sortable: true, aggregate: 'sum', aggregateFormat: (v) => money.format(v), render: (row) => money.format(row.salary), filterValue: 'salary' },\n    { key: 'role', label: 'Role', hidden: true }\n  ],\n  rows: [\n    { id: 1, name: 'José Pérez', city: 'Maracaibo', age: 34, salary: 1200, role: 'admin' },\n    { id: 2, name: 'Ana López', city: 'Caracas', age: 28, salary: 950, role: 'editor' },\n    { id: 3, name: 'Lucas Molina', city: 'Valencia', age: 41, salary: 1800, role: 'viewer' },\n    { id: 4, name: 'María Ruiz', city: 'Mérida', age: 52, salary: 2100, role: 'editor' }\n  ],\n  rowKey: 'id',\n  searchable: true,\n  columnToggle: true,\n  densityToggle: true,\n  stateKey: 'docs-table-view'\n});\ntable.style.width = '100%';\nreturn table;\n:::\n\n## Row detail\n`rowDetail` decides what a click (or **Enter**) on a row does:\n\n- `'modal'`: opens a `Modal` with the row. Its title is the first column (`detailTitle(row)` to change it), and focus returns to the row when it closes.\n- `'expand'`: a chevron column opens the detail right under the row, inside the table. It stays open across sorting and paging. Not available in virtual mode (rows there need one height).\n- The default content is a list of **every** column, hidden ones included, with their rendered values. `renderDetail(row)` replaces it: return a string, a DOM node, a component or a Promise of one.\n- `openDetail(rowOrKey)` opens it from code. `onRowClick` still fires on each click.\n\n## Menus you build\nThe table's menus share one item vocabulary, so a menu is just an array:\n\n- `'details'`, `'copy'`, … — a built-in action (see below).\n- `'separator'` — a divider (repeated or edge separators are dropped).\n- `{ label, icon, shortcut, onClick(ctx) }` - your action. `icon` is an `Icon` name (`'pen'`) or a node; it is built as a real `Icon` component. Add `danger: true` for destructive ones, `keepOpen: true` to leave the menu open after the click, and `checked` to show a tick.\n- `disabled` / `hidden` — `true` or a function of the row.\n- `{ type: 'label', label }` — a small section title.\n- `{ render(ctx) }` — anything: return a node (a form, a component). Keys typed inside it belong to it: arrows and Tab do not move the menu, Escape still closes it.\n\nEvery `ctx` also has `close()`, so your item can close the menu itself (after saving a form, say).\n\nThe menus are real menus: arrows, Home/End, Enter, Escape (focus goes back to the button) and a click outside all work.\n\n- **`rowActions`** adds a ⋯ button at the end of each row. `true` gives the default menu (`['details', 'copy', 'select']`), an array builds your own, and a function `row => items` gives each row its own. Built-ins: `'details'` (opens the detail), `'copy'` (copies the row as tab-separated text) and `'select'` (toggles the row's selection; needs `selection`). `onClick` receives `{ row, key, table }`.\n- **`exportMenu`** replaces the Export menu: pick from `'scope'`, `'csv'`, `'json'`, `'copy'` and add your own items. `onClick` receives `{ table, scope, rows }`, the rows the user chose to export. That is how to plug in an Excel export from your server.\n\n:::script label=\"Row detail and a custom row menu\" expected=\"click a row for the detail modal; the ⋯ menu has Edit, Copy row and a red Delete, disabled for admins\"\nconst log = document.createElement('p');\nlog.textContent = 'Pick an action from a ⋯ menu.';\nconst table = await slice.build('Table', {\n  columns: [\n    { key: 'name', label: 'Name', sortable: true },\n    { key: 'city', label: 'City' },\n    { key: 'role', label: 'Role' },\n    { key: 'email', label: 'Email', hidden: true }\n  ],\n  rows: [\n    { id: 1, name: 'José Pérez', city: 'Maracaibo', role: 'admin', email: 'jose@example.com' },\n    { id: 2, name: 'Ana López', city: 'Caracas', role: 'editor', email: 'ana@example.com' },\n    { id: 3, name: 'Lucas Molina', city: 'Valencia', role: 'viewer', email: 'lucas@example.com' }\n  ],\n  rowKey: 'id',\n  rowDetail: 'modal',\n  rowActions: [\n    { label: 'Edit', icon: '✎', onClick: ({ row }) => { log.textContent = `Edit ${row.name}`; } },\n    'copy',\n    'separator',\n    {\n      label: 'Delete',\n      danger: true,\n      disabled: (row) => row.role === 'admin',\n      onClick: ({ row }) => { log.textContent = `Delete ${row.name}`; }\n    }\n  ]\n});\ntable.style.width = '100%';\nconst box = document.createElement('div');\nbox.style.width = '100%';\nbox.append(table, log);\nreturn box;\n:::\n\n### Your own menu (`onRowMenu`)\nTo draw the menu yourself (your Dropdown, a popover, a modal), give `onRowMenu({ row, key, anchor, table, close })`. The ⋯ button then calls it instead of opening the table's menu.\n\n- `anchor` is the ⋯ button, to position your popup. Call `close()` when your menu closes: the table resets `aria-expanded` and returns focus to the button.\n- Return a cleanup function and the table runs it whenever it closes your menu for you: the ⋯ button pressed again, another row's menu opened, the row filtered or scrolled away, or the table destroyed.\n- `onRowMenu` alone is enough to show the ⋯ column; it wins over `rowActions`.\n\n:::script label=\"Your own row menu with onRowMenu\" expected=\"the ⋯ button opens a popover drawn by the page, not by the table\"\nconst table = await slice.build('Table', {\n  columns: [\n    { key: 'name', label: 'Name' },\n    { key: 'city', label: 'City' }\n  ],\n  rows: [\n    { id: 1, name: 'José Pérez', city: 'Maracaibo' },\n    { id: 2, name: 'Ana López', city: 'Caracas' }\n  ],\n  rowKey: 'id',\n  onRowMenu: ({ row, anchor, close }) => {\n    const pop = document.createElement('div');\n    pop.style.cssText = 'position:fixed;z-index:1000;padding:12px;border-radius:10px;background:var(--secondary-background-color);box-shadow:0 8px 24px rgb(0 0 0 / .2)';\n    const box = anchor.getBoundingClientRect();\n    pop.style.top = `${box.bottom + 4}px`;\n    pop.style.left = `${Math.max(8, box.right - 200)}px`;\n    pop.style.width = '200px';\n    const title = document.createElement('strong');\n    title.textContent = row.name;\n    const ok = document.createElement('button');\n    ok.textContent = 'Close';\n    ok.style.marginTop = '8px';\n    ok.addEventListener('click', () => close());\n    pop.append(title, document.createElement('br'), ok);\n    document.body.appendChild(pop);\n    ok.focus();\n    return () => pop.remove();\n  }\n});\ntable.style.width = '100%';\nreturn table;\n:::\n\n:::script label=\"Expand rows with a custom detail\" expected=\"a chevron opens a custom panel under each row\"\nconst table = await slice.build('Table', {\n  columns: [\n    { key: 'order', label: 'Order' },\n    { key: 'customer', label: 'Customer' },\n    { key: 'total', label: 'Total', aggregate: 'sum' }\n  ],\n  rows: [\n    { order: 'A-101', customer: 'José Pérez', total: 120, items: ['Keyboard', 'Mouse'] },\n    { order: 'A-102', customer: 'Ana López', total: 75, items: ['Headphones'] }\n  ],\n  rowKey: 'order',\n  rowDetail: 'expand',\n  renderDetail: (row) => {\n    const list = document.createElement('ul');\n    for (const item of row.items) {\n      const li = document.createElement('li');\n      li.textContent = item;\n      list.appendChild(li);\n    }\n    return list;\n  }\n});\ntable.style.width = '100%';\nreturn table;\n:::\n\n## Best Practices\n\nEditable tables save each cell on its own. Keep row data uniform in length, and give `rowKey` whenever\nrows have an id: selection, expanded rows and the row menu then follow the row through sorting and\nfiltering instead of its position.\n\n:::tip\nLet `commit` throw with a message people can act on (\"Prices over 1,000 need approval.\"): it shows on the cell and on the bar.\n:::\n\n## Pitfalls\n\n:::warning\nPlain string cells are escaped, so user data is safe by default. Only the explicit `{ html: '...' }` form is injected as raw HTML — never pass unsanitized user input through it.\n:::\n\n:::warning\nIn `virtual` mode every row has the same height (`rowHeight`, or the one `density` gives). Cells that need to wrap, or rich components taller than the row, belong in a paginated table instead.\n:::\n\n`stateKey` state lives in the user's browser. Change the key when you rename or remove columns, or the\nsaved state may hide a column under its old meaning.\n\n:::related\n- [DataList](/docs/data/datalist) - The same records as rows or cards, one line each.\n- [Pagination](/docs/data/pagination) - Pages and ranges outside a table.\n- [Data components](/docs/guides/data-components) - The contract a server-backed component follows.\n- [Data and loading](/docs/guides/data-and-loading) - Fetching a page without blocking the page.\n:::\n\n## Language\n\nThe built-in texts are `slice.table.*` keys with English and Spanish defaults, registered by\n`shared/text/texts.js` in the translator's lowest layer: an app dictionary always wins, and the\ncomponent keeps its English text when the translator is off.\nThe text prop `labels` still wins over the dictionary.\nKeys: `searchPlaceholder`, `searchLabel`, `filters`, `clearAll`, `clearFilters`, `showing`, `selected`, `noResults`, `removeFilter`, `searchChip`, `any`, `yes`, `no`, `from`, `to`, `value`, `operator`, `selectAll`, `selectRow`, `sortBy`, `sortNone`, `ascending`, `descending`, `export`, `exportCsv`, `exportJson`, `exportCopy`, `exportScopeFiltered`, `exportScopeSelected`, `copied`, `copyFailed`, `exported`, `view`, `columns`, `density`, `densityCompact`, `densityComfortable`, `densitySpacious`, `totals`, `actions`, `rowActions`, `details`, `showDetails`, `hideDetails`, `copyRow`, `selectRowAction`, `deselectRow`, `detailEmpty`, `undo`, `dismiss`, `removed`, `removedOne`, `saveError`, `loadError`, `retry`, `editCell`, `copiedCell`, `operators.*`.\n";
    if (true) {
      await this.setupCopyButton();
    }
      {
         const container = this.querySelector('[data-block-id="doc-block-1"]');
         if (container) {
            const lines = ["| Key | What it does |","| --- | --- |","| Arrows, Home, End | Move the active cell (Ctrl+Home / Ctrl+End: the first and the last). |","| Tab, Shift+Tab | The next or the previous cell; at the edges, Tab leaves the table. |","| Typing | Starts editing and replaces the value. |","| Enter, F2, a double click | Edit with the value there, the caret at the end. On a cell that does not edit, Enter opens the row. |","| Enter while editing | Save and go down. **Tab** saves and goes on; a click elsewhere saves too. |","| Escape | Cancel the edit. |","| Space on a checkbox | Flip it (saved at once). A choice from a list is saved the moment it is made. |","| Delete, Backspace | Empty the cell (not a `required` one). |","| Ctrl/⌘+C | Copy the value. |"];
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
         const container = this.querySelector('[data-block-id="doc-block-4"]');
         if (container) {
            let props = {};
            if ("{\n  \"headers\": [\n    \"Name\",\n    \"Role\",\n    \"Status\"\n  ],\n  \"rows\": [\n    [\n      \"Alice\",\n      \"Engineer\",\n      \"Active\"\n    ],\n    [\n      \"Bob\",\n      \"Designer\",\n      \"Away\"\n    ],\n    [\n      \"Carol\",\n      \"Manager\",\n      \"Active\"\n    ]\n  ]\n}") {
               try {
                  props = JSON.parse("{\n  \"headers\": [\n    \"Name\",\n    \"Role\",\n    \"Status\"\n  ],\n  \"rows\": [\n    [\n      \"Alice\",\n      \"Engineer\",\n      \"Active\"\n    ],\n    [\n      \"Bob\",\n      \"Designer\",\n      \"Away\"\n    ],\n    [\n      \"Carol\",\n      \"Manager\",\n      \"Active\"\n    ]\n  ]\n}");
               } catch (error) {
                  console.warn('Invalid component props JSON:', error);
               }
            }
            const component = await slice.build('Table', props);
            container.appendChild(component);
         }
       }
      {
         const container = this.querySelector('[data-block-id="doc-block-10"]');
         if (container) {
            const lines = ["| Type | Operators | Editor |","| --- | --- | --- |","| `text` | contains, does not contain, is, is not, starts with, ends with, is empty, is not empty | text box |","| `number` | =, ≠, >, ≥, <, ≤, between, is empty, is not empty | one or two number boxes |","| `boolean` | yes / no / any | select |","| `date` | on, before, after, between, is empty, is not empty | one or two date pickers |","| `select` | is any of, is none of, is empty, is not empty | a checkbox list of the values |"];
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
         const container = this.querySelector('[data-block-id="doc-block-11"]');
         if (container) {
            const buildSide = async (side) => {
               const body = document.createElement('div');
               body.className = 'doc-callout-body';
               body.innerHTML = side.html;
               const callout = await slice.build('Callout', {
                  tone: side.tone,
                  title: side.title,
                  content: Array.from(body.childNodes)
               });
               return callout || body;
            };
            const left = await buildSide({"title":"Formatted","tone":"success","html":"<p>The column renders <code>money.format(row.total)</code>, so give the filter and the search the same value: <code>filterValue: (row) =&gt; row.total</code> and <code>searchValue: (row) =&gt; money.format(row.total)</code>.</p>"});
            const right = await buildSide({"title":"Raw","tone":"danger","html":"<p>Filters and search fall back to <code>row[key]</code>. A column whose <code>render</code> shows something else — a formatted date, a label for a code — is then filtered and searched by the raw value, not by what the reader sees.</p>"});
            const grid = await slice.build('Grid', {
               columns: 2,
               gap: '14px',
               items: [left, right]
            });
            if (grid) container.appendChild(grid);
            else {
               container.appendChild(left);
               container.appendChild(right);
            }
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-21"]');
         if (container) {
            const body = document.createElement('div');
            body.className = 'doc-callout-body';
            body.innerHTML = "<p>Let <code>commit</code> throw with a message people can act on (\"Prices over 1,000 need approval.\"): it shows on the cell and on the bar.</p>";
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
         const container = this.querySelector('[data-block-id="doc-block-22"]');
         if (container) {
            const body = document.createElement('div');
            body.className = 'doc-callout-body';
            body.innerHTML = "<p>Plain string cells are escaped, so user data is safe by default. Only the explicit <code>{ html: '...' }</code> form is injected as raw HTML — never pass unsanitized user input through it.</p>";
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
         const container = this.querySelector('[data-block-id="doc-block-23"]');
         if (container) {
            const body = document.createElement('div');
            body.className = 'doc-callout-body';
            body.innerHTML = "<p>In <code>virtual</code> mode every row has the same height (<code>rowHeight</code>, or the one <code>density</code> gives). Cells that need to wrap, or rich components taller than the row, belong in a paginated table instead.</p>";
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
         const container = this.querySelector('[data-block-id="doc-block-24"]');
         if (container) {
            const items = [{"title":"DataList","path":"/docs/data/datalist","text":"The same records as rows or cards, one line each."},{"title":"Pagination","path":"/docs/data/pagination","text":"Pages and ranges outside a table."},{"title":"Data components","path":"/docs/guides/data-components","text":"The contract a server-backed component follows."},{"title":"Data and loading","path":"/docs/guides/data-and-loading","text":"Fetching a page without blocking the page."}];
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
         const container = this.querySelector('[data-block-id="doc-block-25"]');
         if (container) {
            let props = {};
            if ("{\"props\":[{\"path\":\"headers\",\"type\":\"array\",\"required\":false,\"default\":\"[]\",\"allowedValues\":[]},{\"path\":\"rows\",\"type\":\"array\",\"required\":false,\"default\":\"[]\",\"allowedValues\":[]},{\"path\":\"columns\",\"type\":\"array\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"sortable\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"defaultSort\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"pagination\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"dataSource\",\"type\":\"string\",\"required\":false,\"default\":\"local\",\"allowedValues\":[]},{\"path\":\"totalItems\",\"type\":\"number\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"emptyMessage\",\"type\":\"string\",\"required\":false,\"default\":\"No data\",\"allowedValues\":[]},{\"path\":\"headerVariant\",\"type\":\"string\",\"required\":false,\"default\":\"tinted\",\"allowedValues\":[\"tinted\",\"solid\",\"none\"]},{\"path\":\"loading\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"searchable\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"searchPlaceholder\",\"type\":\"string\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"search\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"filterable\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"filters\",\"type\":\"array\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onFilterChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"labels\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"rowKey\",\"type\":\"string\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"selection\",\"type\":\"string\",\"required\":false,\"default\":\"none\",\"allowedValues\":[\"none\",\"single\",\"multiple\"]},{\"path\":\"selected\",\"type\":\"array\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onSelectionChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onRowClick\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"stickyHeader\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"maxHeight\",\"type\":\"string\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"virtual\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"rowHeight\",\"type\":\"number\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"mobileLayout\",\"type\":\"string\",\"required\":false,\"default\":\"scroll\",\"allowedValues\":[\"scroll\",\"cards\"]},{\"path\":\"columnToggle\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"densityToggle\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"hiddenColumns\",\"type\":\"array\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onColumnsChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"density\",\"type\":\"string\",\"required\":false,\"default\":\"comfortable\",\"allowedValues\":[\"compact\",\"comfortable\",\"spacious\"]},{\"path\":\"stateKey\",\"type\":\"string\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"rowDetail\",\"type\":\"string\",\"required\":false,\"default\":\"none\",\"allowedValues\":[\"none\",\"modal\",\"expand\"]},{\"path\":\"renderDetail\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"detailTitle\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"rowActions\",\"type\":\"array\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onRowMenu\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"exportable\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"exportFilename\",\"type\":\"string\",\"required\":false,\"default\":\"table\",\"allowedValues\":[]},{\"path\":\"exportMenu\",\"type\":\"array\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onExport\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"context\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"contextPath\",\"type\":\"string\",\"required\":false,\"default\":\"items\",\"allowedValues\":[]},{\"path\":\"load\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"commit\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onCellChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onError\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onSortChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onPageChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}") {
               try {
                  props = JSON.parse("{\"props\":[{\"path\":\"headers\",\"type\":\"array\",\"required\":false,\"default\":\"[]\",\"allowedValues\":[]},{\"path\":\"rows\",\"type\":\"array\",\"required\":false,\"default\":\"[]\",\"allowedValues\":[]},{\"path\":\"columns\",\"type\":\"array\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"sortable\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"defaultSort\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"pagination\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"dataSource\",\"type\":\"string\",\"required\":false,\"default\":\"local\",\"allowedValues\":[]},{\"path\":\"totalItems\",\"type\":\"number\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"emptyMessage\",\"type\":\"string\",\"required\":false,\"default\":\"No data\",\"allowedValues\":[]},{\"path\":\"headerVariant\",\"type\":\"string\",\"required\":false,\"default\":\"tinted\",\"allowedValues\":[\"tinted\",\"solid\",\"none\"]},{\"path\":\"loading\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"searchable\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"searchPlaceholder\",\"type\":\"string\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"search\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"filterable\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"filters\",\"type\":\"array\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onFilterChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"labels\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"rowKey\",\"type\":\"string\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"selection\",\"type\":\"string\",\"required\":false,\"default\":\"none\",\"allowedValues\":[\"none\",\"single\",\"multiple\"]},{\"path\":\"selected\",\"type\":\"array\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onSelectionChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onRowClick\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"stickyHeader\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"maxHeight\",\"type\":\"string\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"virtual\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"rowHeight\",\"type\":\"number\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"mobileLayout\",\"type\":\"string\",\"required\":false,\"default\":\"scroll\",\"allowedValues\":[\"scroll\",\"cards\"]},{\"path\":\"columnToggle\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"densityToggle\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"hiddenColumns\",\"type\":\"array\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onColumnsChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"density\",\"type\":\"string\",\"required\":false,\"default\":\"comfortable\",\"allowedValues\":[\"compact\",\"comfortable\",\"spacious\"]},{\"path\":\"stateKey\",\"type\":\"string\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"rowDetail\",\"type\":\"string\",\"required\":false,\"default\":\"none\",\"allowedValues\":[\"none\",\"modal\",\"expand\"]},{\"path\":\"renderDetail\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"detailTitle\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"rowActions\",\"type\":\"array\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onRowMenu\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"exportable\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"exportFilename\",\"type\":\"string\",\"required\":false,\"default\":\"table\",\"allowedValues\":[]},{\"path\":\"exportMenu\",\"type\":\"array\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onExport\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"context\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"contextPath\",\"type\":\"string\",\"required\":false,\"default\":\"items\",\"allowedValues\":[]},{\"path\":\"load\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"commit\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onCellChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onError\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onSortChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onPageChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}");
               } catch (error) {
                  console.warn('Invalid component props JSON:', error);
               }
            }
            const component = await slice.build('PropsTable', props);
            container.appendChild(component);
         }
       }
      {
         const links = [{"text":"DataList","path":"/docs/data/datalist"},{"text":"DescriptionList","path":"/docs/data/description-list"},{"text":"Grid","path":"/docs/layout/grid"},{"text":"DataList","path":"/docs/data/datalist"},{"text":"DescriptionList","path":"/docs/data/description-list"}];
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
      () => slice.build("Table", props)
    ];
  }
}

customElements.define('slice-tabledocumentation', TableDocumentation);
