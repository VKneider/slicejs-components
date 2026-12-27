export default class DatePickerDocumentation extends HTMLElement {
  constructor(props) {
    super();
    slice.attachTemplate(this);
    slice.controller.setComponentProps(this, props);
     this.debuggerProps = [];
     this._inlineLinks = [];
     this.scriptScenarios = [
    {
      label: "Book a stay",
      expected: "a two-month range calendar where booked nights are crossed out; the summary counts nights and the price; Book opens a Modal to confirm and a toast confirms the booking",
      kind: "script",
      content: "const toasts = await slice.build('ToastProvider', { singleton: true });\n// Local calendar days as ISO text ('en-CA' writes YYYY-MM-DD).\nconst plus = (days) => { const d = new Date(); d.setDate(d.getDate() + days); return d.toLocaleDateString('en-CA'); };\nconst next = (day) => { const d = new Date(day + 'T00:00'); d.setDate(d.getDate() + 1); return d.toLocaleDateString('en-CA'); };\nconst nightsBetween = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 86400000);\nconst PRICE = 128;\n\n// Nights someone else already booked.\nconst booked = new Set([plus(6), plus(7), plus(8), plus(15), plus(22), plus(23)]);\n\nconst stay = await slice.build('DatePicker', {\n  label: 'Check-in – check-out',\n  mode: 'range',\n  months: 2,\n  min: 'today',\n  max: plus(180),\n  disabledDates: (day) => booked.has(day),\n  presets: [\n    { label: 'This weekend', value: ({ today }) => {\n      const toFri = (5 - new Date(today + 'T00:00').getDay() + 7) % 7;\n      return { start: plus(toFri), end: plus(toFri + 2) };\n    } },\n    { label: 'One week', value: () => ({ start: plus(1), end: plus(8) }) }\n  ],\n  help: 'Crossed-out nights are already booked',\n  onChange: (value) => render(value)\n});\n\nconst summary = document.createElement('div');\nsummary.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px;border:1px solid var(--slice-border-raised);border-radius:12px';\nconst text = document.createElement('div');\nconst book = await slice.build('Button', { value: 'Book', icon: 'calendar-month', disabled: true, onClick: () => confirm() });\nsummary.append(text, book);\n\nfunction render({ start, end }) {\n  const nights = start && end ? nightsBetween(start, end) : 0;\n  const clash = nights && [...booked].some((d) => d >= start && d < end);\n  text.innerHTML = nights\n    ? `<strong>${nights} night${nights > 1 ? 's' : ''}</strong> · $${nights * PRICE}${clash ? ' <span style=\"color:var(--slice-danger)\">— includes a booked night</span>' : ''}`\n    : '<span style=\"opacity:.7\">Pick your check-in and check-out</span>';\n  book.disabled = !nights || clash;\n}\nrender(stay.value);\n\nasync function confirm() {\n  const { start, end } = stay.value;\n  const fmt = (d) => new Date(d + 'T00:00').toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' });\n  const modal = await slice.build('Modal', {\n    title: 'Confirm your stay',\n    icon: 'calendar-month',\n    destroyOnClose: true,\n    content: `${fmt(start)} → ${fmt(end)} · ${nightsBetween(start, end)} nights · $${nightsBetween(start, end) * PRICE}`,\n    actions: [{ value: 'Cancel', variant: 'ghost' }, { value: 'Book' }]\n  });\n  document.body.appendChild(modal);\n  const { returnValue } = await modal.show();\n  if (returnValue !== 'Book') return;\n  for (let d = start; d < end; d = next(d)) booked.add(d);\n  stay.value = { start: '', end: '' };\n  render(stay.value);\n  toasts.show('Booked — see you soon', { type: 'success' });\n}\n\nconst box = document.createElement('div');\nbox.style.cssText = 'display:grid;gap:14px;width:100%;max-width:460px';\nbox.append(stay, summary);\nreturn box;",
      run: async function (component, slice, document, mount) {
const toasts = await slice.build('ToastProvider', { singleton: true });
// Local calendar days as ISO text ('en-CA' writes YYYY-MM-DD).
const plus = (days) => { const d = new Date(); d.setDate(d.getDate() + days); return d.toLocaleDateString('en-CA'); };
const next = (day) => { const d = new Date(day + 'T00:00'); d.setDate(d.getDate() + 1); return d.toLocaleDateString('en-CA'); };
const nightsBetween = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 86400000);
const PRICE = 128;

// Nights someone else already booked.
const booked = new Set([plus(6), plus(7), plus(8), plus(15), plus(22), plus(23)]);

const stay = await slice.build('DatePicker', {
  label: 'Check-in – check-out',
  mode: 'range',
  months: 2,
  min: 'today',
  max: plus(180),
  disabledDates: (day) => booked.has(day),
  presets: [
    { label: 'This weekend', value: ({ today }) => {
      const toFri = (5 - new Date(today + 'T00:00').getDay() + 7) % 7;
      return { start: plus(toFri), end: plus(toFri + 2) };
    } },
    { label: 'One week', value: () => ({ start: plus(1), end: plus(8) }) }
  ],
  help: 'Crossed-out nights are already booked',
  onChange: (value) => render(value)
});

const summary = document.createElement('div');
summary.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px;border:1px solid var(--slice-border-raised);border-radius:12px';
const text = document.createElement('div');
const book = await slice.build('Button', { value: 'Book', icon: 'calendar-month', disabled: true, onClick: () => confirm() });
summary.append(text, book);

function render({ start, end }) {
  const nights = start && end ? nightsBetween(start, end) : 0;
  const clash = nights && [...booked].some((d) => d >= start && d < end);
  text.innerHTML = nights
    ? `<strong>${nights} night${nights > 1 ? 's' : ''}</strong> · $${nights * PRICE}${clash ? ' <span style="color:var(--slice-danger)">— includes a booked night</span>' : ''}`
    : '<span style="opacity:.7">Pick your check-in and check-out</span>';
  book.disabled = !nights || clash;
}
render(stay.value);

async function confirm() {
  const { start, end } = stay.value;
  const fmt = (d) => new Date(d + 'T00:00').toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' });
  const modal = await slice.build('Modal', {
    title: 'Confirm your stay',
    icon: 'calendar-month',
    destroyOnClose: true,
    content: `${fmt(start)} → ${fmt(end)} · ${nightsBetween(start, end)} nights · $${nightsBetween(start, end) * PRICE}`,
    actions: [{ value: 'Cancel', variant: 'ghost' }, { value: 'Book' }]
  });
  document.body.appendChild(modal);
  const { returnValue } = await modal.show();
  if (returnValue !== 'Book') return;
  for (let d = start; d < end; d = next(d)) booked.add(d);
  stay.value = { start: '', end: '' };
  render(stay.value);
  toasts.show('Booked — see you soon', { type: 'success' });
}

const box = document.createElement('div');
box.style.cssText = 'display:grid;gap:14px;width:100%;max-width:460px';
box.append(stay, summary);
return box;
}
    },
    {
      label: "An invoice",
      expected: "a two-column Form; changing the issue date or the terms moves the due date; a due date before the issue date is refused on submit; Create invoice confirms with a toast",
      kind: "script",
      content: "const toasts = await slice.build('ToastProvider', { singleton: true });\n// Local calendar days as ISO text ('en-CA' writes YYYY-MM-DD).\nconst addDays = (day, n) => { const d = new Date(day + 'T00:00'); d.setDate(d.getDate() + n); return d.toLocaleDateString('en-CA'); };\nconst today = new Date().toLocaleDateString('en-CA');\nconst TERMS = { 'On receipt': 0, 'Net 15': 15, 'Net 30': 30, 'Net 60': 60 };\n\nconst form = await slice.build('Form', {\n  columns: 2,\n  submitText: 'Create invoice',\n  schema: [\n    { kind: 'field', name: 'client', label: 'Client', component: 'Input', required: true, full: true },\n    { kind: 'field', name: 'issued', label: 'Issue date', component: 'DatePicker', required: true, value: today,\n      props: { onChange: () => syncDue() } },\n    { kind: 'field', name: 'terms', label: 'Payment terms', component: 'Select', value: 'Net 30',\n      props: { options: Object.keys(TERMS), onChange: () => syncDue() } },\n    { kind: 'field', name: 'due', label: 'Due date', component: 'DatePicker', required: true, value: addDays(today, 30),\n      props: { help: 'Follows the terms; you can change it' } },\n    { kind: 'field', name: 'amount', label: 'Amount', component: 'Input', required: true, props: { type: 'number', prefix: '$', min: 1 } }\n  ],\n  onSubmit: (values) => {\n    if (values.due < values.issued) {   // ISO text compares as dates\n      form.setError('due', 'The due date is before the issue date');\n      return;\n    }\n    toasts.show(`Invoice for ${values.client}: $${values.amount}, due ${values.due}`, { type: 'success' });\n  }\n});\n\n// The due date follows the issue date and the terms.\nfunction syncDue() {\n  const { issued, terms } = form.getValues();\n  if (issued) form.setValue('due', addDays(issued, TERMS[terms] ?? 30));\n}\n\nreturn form;",
      run: async function (component, slice, document, mount) {
const toasts = await slice.build('ToastProvider', { singleton: true });
// Local calendar days as ISO text ('en-CA' writes YYYY-MM-DD).
const addDays = (day, n) => { const d = new Date(day + 'T00:00'); d.setDate(d.getDate() + n); return d.toLocaleDateString('en-CA'); };
const today = new Date().toLocaleDateString('en-CA');
const TERMS = { 'On receipt': 0, 'Net 15': 15, 'Net 30': 30, 'Net 60': 60 };

const form = await slice.build('Form', {
  columns: 2,
  submitText: 'Create invoice',
  schema: [
    { kind: 'field', name: 'client', label: 'Client', component: 'Input', required: true, full: true },
    { kind: 'field', name: 'issued', label: 'Issue date', component: 'DatePicker', required: true, value: today,
      props: { onChange: () => syncDue() } },
    { kind: 'field', name: 'terms', label: 'Payment terms', component: 'Select', value: 'Net 30',
      props: { options: Object.keys(TERMS), onChange: () => syncDue() } },
    { kind: 'field', name: 'due', label: 'Due date', component: 'DatePicker', required: true, value: addDays(today, 30),
      props: { help: 'Follows the terms; you can change it' } },
    { kind: 'field', name: 'amount', label: 'Amount', component: 'Input', required: true, props: { type: 'number', prefix: '$', min: 1 } }
  ],
  onSubmit: (values) => {
    if (values.due < values.issued) {   // ISO text compares as dates
      form.setError('due', 'The due date is before the issue date');
      return;
    }
    toasts.show(`Invoice for ${values.client}: $${values.amount}, due ${values.due}`, { type: 'success' });
  }
});

// The due date follows the issue date and the terms.
function syncDue() {
  const { issued, terms } = form.getValues();
  if (issued) form.setValue('due', addDays(issued, TERMS[terms] ?? 30));
}

return form;
}
    },
    {
      label: "Orders in a period",
      expected: "a range with presets (Today, Last 7 days, This month…) filters the Table; the badge counts the orders and the total updates",
      kind: "script",
      content: "const day = (offset) => { const d = new Date(); d.setDate(d.getDate() + offset); return d.toLocaleDateString('en-CA'); };\nconst customers = ['Ana Pérez', 'Luis Gómez', 'María Rojas', 'José Díaz', 'Carla Ruiz', 'Pedro León'];\nconst orders = Array.from({ length: 40 }, (_, i) => ({\n  id: 1040 - i,\n  date: day(-Math.floor(i * 1.6)),\n  customer: customers[i % customers.length],\n  total: 20 + ((i * 37) % 180)\n}));\n\nconst table = await slice.build('Table', {\n  columns: [\n    { key: 'id', label: 'Order', render: (row) => `#${row.id}` },\n    { key: 'date', label: 'Date', sortable: true, render: (row) => new Date(row.date + 'T00:00').toLocaleDateString() },\n    { key: 'customer', label: 'Customer' },\n    { key: 'total', label: 'Total', render: (row) => `$${row.total}` }\n  ],\n  rows: orders,\n  rowKey: 'id'\n});\ntable.style.width = '100%';\n\nconst count = await slice.build('Badge', { tone: 'accent', value: orders.length });\nconst total = document.createElement('strong');\n\nconst period = await slice.build('DatePicker', {\n  label: 'Period',\n  mode: 'range',\n  months: 2,\n  max: 'today',\n  size: 'sm',\n  presets: [\n    { label: 'Today', value: ({ today }) => ({ start: today, end: today }) },\n    { label: 'Last 7 days', value: () => ({ start: day(-6), end: day(0) }) },\n    { label: 'Last 30 days', value: () => ({ start: day(-29), end: day(0) }) },\n    { label: 'This month', value: ({ today }) => ({ start: today.slice(0, 8) + '01', end: today }) }\n  ],\n  onChange: () => filter()\n});\nperiod.style.width = '300px';\n\nfunction filter() {\n  const { start, end } = period.value;\n  const rows = start && end ? orders.filter((o) => o.date >= start && o.date <= end) : orders;\n  table.rows = rows;\n  count.value = rows.length;\n  total.textContent = `$${rows.reduce((sum, o) => sum + o.total, 0)}`;\n}\nfilter();\n\nconst bar = document.createElement('div');\nbar.style.cssText = 'display:flex;align-items:center;gap:14px;flex-wrap:wrap';\nconst label = document.createElement('span');\nlabel.textContent = 'Orders';\nbar.append(period, label, count, total);\n\nconst box = document.createElement('div');\nbox.style.cssText = 'display:grid;gap:14px;width:100%';\nbox.append(bar, table);\nreturn box;",
      run: async function (component, slice, document, mount) {
const day = (offset) => { const d = new Date(); d.setDate(d.getDate() + offset); return d.toLocaleDateString('en-CA'); };
const customers = ['Ana Pérez', 'Luis Gómez', 'María Rojas', 'José Díaz', 'Carla Ruiz', 'Pedro León'];
const orders = Array.from({ length: 40 }, (_, i) => ({
  id: 1040 - i,
  date: day(-Math.floor(i * 1.6)),
  customer: customers[i % customers.length],
  total: 20 + ((i * 37) % 180)
}));

const table = await slice.build('Table', {
  columns: [
    { key: 'id', label: 'Order', render: (row) => `#${row.id}` },
    { key: 'date', label: 'Date', sortable: true, render: (row) => new Date(row.date + 'T00:00').toLocaleDateString() },
    { key: 'customer', label: 'Customer' },
    { key: 'total', label: 'Total', render: (row) => `$${row.total}` }
  ],
  rows: orders,
  rowKey: 'id'
});
table.style.width = '100%';

const count = await slice.build('Badge', { tone: 'accent', value: orders.length });
const total = document.createElement('strong');

const period = await slice.build('DatePicker', {
  label: 'Period',
  mode: 'range',
  months: 2,
  max: 'today',
  size: 'sm',
  presets: [
    { label: 'Today', value: ({ today }) => ({ start: today, end: today }) },
    { label: 'Last 7 days', value: () => ({ start: day(-6), end: day(0) }) },
    { label: 'Last 30 days', value: () => ({ start: day(-29), end: day(0) }) },
    { label: 'This month', value: ({ today }) => ({ start: today.slice(0, 8) + '01', end: today }) }
  ],
  onChange: () => filter()
});
period.style.width = '300px';

function filter() {
  const { start, end } = period.value;
  const rows = start && end ? orders.filter((o) => o.date >= start && o.date <= end) : orders;
  table.rows = rows;
  count.value = rows.length;
  total.textContent = `$${rows.reduce((sum, o) => sum + o.total, 0)}`;
}
filter();

const bar = document.createElement('div');
bar.style.cssText = 'display:flex;align-items:center;gap:14px;flex-wrap:wrap';
const label = document.createElement('span');
label.textContent = 'Orders';
bar.append(period, label, count, total);

const box = document.createElement('div');
box.style.cssText = 'display:grid;gap:14px;width:100%';
box.append(bar, table);
return box;
}
    },
    {
      label: "Pick an appointment (in Spanish)",
      expected: "an inline calendar in Spanish that starts on Monday; weekends and holidays are disabled; picking a day lists its free times, and a time confirms the appointment",
      kind: "script",
      content: "const toasts = await slice.build('ToastProvider', { singleton: true });\nconst holidays = ['12-24', '12-25', '12-31', '01-01'];   // every year\nconst taken = { 9: true, 11: true, 15: true };            // hours already booked, for the demo\n\nconst calendar = await slice.build('DatePicker', {\n  inline: true,\n  locale: 'es-VE',\n  weekStartsOn: 1,   // Venezuela starts the week on Sunday; this calendar starts it on Monday\n  min: 'today',\n  disableWeekends: true,\n  disabledDates: (day) => holidays.includes(day.slice(5)),\n  texts: {\n    today: 'Hoy', clear: 'Borrar', calendar: 'Elegir fecha', previousMonth: 'Mes anterior', nextMonth: 'Mes siguiente',\n    previousYear: 'Año anterior', nextYear: 'Año siguiente', previousYears: 'Años anteriores', nextYears: 'Años siguientes',\n    chooseMonth: '{month}, elegir mes', chooseYear: '{year}, elegir año'\n  },\n  showToday: false,\n  onChange: (day) => showTimes(day)\n});\n\nconst side = document.createElement('div');\nside.style.cssText = 'display:grid;align-content:start;gap:10px;min-width:200px';\nconst heading = document.createElement('strong');\nconst times = document.createElement('div');\ntimes.style.cssText = 'display:grid;grid-template-columns:repeat(2,1fr);gap:8px';\nside.append(heading, times);\n\nasync function showTimes(day) {\n  // The old buttons are Slice components: destroy them before building new ones.\n  slice.controller.destroyByContainer(times);\n  times.replaceChildren();\n  if (!day) { heading.textContent = 'Elige un día'; return; }\n  heading.textContent = new Date(day + 'T00:00').toLocaleDateString('es-VE', { weekday: 'long', day: 'numeric', month: 'long' });\n  for (const hour of [8, 9, 10, 11, 14, 15, 16]) {\n    const label = `${hour}:00`;\n    times.appendChild(await slice.build('Button', {\n      value: label,\n      variant: 'outlined',\n      size: 'sm',\n      disabled: !!taken[hour],\n      onClick: () => toasts.show(`Cita confirmada: ${heading.textContent}, ${label}`, { type: 'success' })\n    }));\n  }\n}\nshowTimes('');\n\nconst box = document.createElement('div');\nbox.style.cssText = 'display:flex;flex-wrap:wrap;gap:24px;align-items:flex-start';\nbox.append(calendar, side);\nreturn box;",
      run: async function (component, slice, document, mount) {
const toasts = await slice.build('ToastProvider', { singleton: true });
const holidays = ['12-24', '12-25', '12-31', '01-01'];   // every year
const taken = { 9: true, 11: true, 15: true };            // hours already booked, for the demo

const calendar = await slice.build('DatePicker', {
  inline: true,
  locale: 'es-VE',
  weekStartsOn: 1,   // Venezuela starts the week on Sunday; this calendar starts it on Monday
  min: 'today',
  disableWeekends: true,
  disabledDates: (day) => holidays.includes(day.slice(5)),
  texts: {
    today: 'Hoy', clear: 'Borrar', calendar: 'Elegir fecha', previousMonth: 'Mes anterior', nextMonth: 'Mes siguiente',
    previousYear: 'Año anterior', nextYear: 'Año siguiente', previousYears: 'Años anteriores', nextYears: 'Años siguientes',
    chooseMonth: '{month}, elegir mes', chooseYear: '{year}, elegir año'
  },
  showToday: false,
  onChange: (day) => showTimes(day)
});

const side = document.createElement('div');
side.style.cssText = 'display:grid;align-content:start;gap:10px;min-width:200px';
const heading = document.createElement('strong');
const times = document.createElement('div');
times.style.cssText = 'display:grid;grid-template-columns:repeat(2,1fr);gap:8px';
side.append(heading, times);

async function showTimes(day) {
  // The old buttons are Slice components: destroy them before building new ones.
  slice.controller.destroyByContainer(times);
  times.replaceChildren();
  if (!day) { heading.textContent = 'Elige un día'; return; }
  heading.textContent = new Date(day + 'T00:00').toLocaleDateString('es-VE', { weekday: 'long', day: 'numeric', month: 'long' });
  for (const hour of [8, 9, 10, 11, 14, 15, 16]) {
    const label = `${hour}:00`;
    times.appendChild(await slice.build('Button', {
      value: label,
      variant: 'outlined',
      size: 'sm',
      disabled: !!taken[hour],
      onClick: () => toasts.show(`Cita confirmada: ${heading.textContent}, ${label}`, { type: 'success' })
    }));
  }
}
showTimes('');

const box = document.createElement('div');
box.style.cssText = 'display:flex;flex-wrap:wrap;gap:24px;align-items:flex-start';
box.append(calendar, side);
return box;
}
    },
    {
      label: "Looks at a glance",
      expected: "the three variants, the three sizes, the label above, a readonly and a disabled field, and a custom format",
      kind: "script",
      content: "const box = document.createElement('div');\nbox.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:18px;width:100%';\nconst today = new Date();\nfor (const variant of ['outlined', 'filled', 'ghost']) {\n  box.appendChild(await slice.build('DatePicker', { label: `${variant}`, variant, value: today }));\n}\nfor (const size of ['sm', 'md', 'lg']) {\n  box.appendChild(await slice.build('DatePicker', { label: `size ${size}`, size }));\n}\nbox.appendChild(await slice.build('DatePicker', { label: 'Label above', labelPlacement: 'above', help: 'With help under it' }));\nbox.appendChild(await slice.build('DatePicker', { label: 'Readonly', readonly: true, value: today }));\nbox.appendChild(await slice.build('DatePicker', { label: 'Disabled', disabled: true }));\nbox.appendChild(await slice.build('DatePicker', { label: 'Full format', value: today, format: { dateStyle: 'full' } }));\nreturn box;",
      run: async function (component, slice, document, mount) {
const box = document.createElement('div');
box.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:18px;width:100%';
const today = new Date();
for (const variant of ['outlined', 'filled', 'ghost']) {
  box.appendChild(await slice.build('DatePicker', { label: `${variant}`, variant, value: today }));
}
for (const size of ['sm', 'md', 'lg']) {
  box.appendChild(await slice.build('DatePicker', { label: `size ${size}`, size }));
}
box.appendChild(await slice.build('DatePicker', { label: 'Label above', labelPlacement: 'above', help: 'With help under it' }));
box.appendChild(await slice.build('DatePicker', { label: 'Readonly', readonly: true, value: today }));
box.appendChild(await slice.build('DatePicker', { label: 'Disabled', disabled: true }));
box.appendChild(await slice.build('DatePicker', { label: 'Full format', value: today, format: { dateStyle: 'full' } }));
return box;
}
    }
  ];
  }

  async init() {
    this.markdownPath = "datepicker.md";
    this.markdownContent = "---\ntitle: DatePicker\nroute: /docs/input/datepicker\nnavLabel: DatePicker\nsection: Input Components\ngroup: Basic\norder: 16\ndescription: Date field with a calendar. People can type the date or pick it. Supports ranges over two months, min / max and disabled days, presets, an inline calendar, the full keyboard pattern and the same field styling and validation as Input.\ncomponent: DatePickerDocumentation\ngenerate: true\ntags: [datepicker, date, calendar, range, forms]\n---\n\n# DatePicker\n\n## Overview\n`DatePicker` is a date field with a calendar. People can do either of two things:\n- **type the date** in the order their locale writes it (`21/10/2026` in `es-VE`, `10/21/2026` in `en-US`) or as ISO (`2026-10-21`);\n- **pick it** from a calendar that opens under the field.\n\nIt is the same field as [Input](/docs/input/input): the same label (floating or above), variants, sizes, help, errors and ✕ to clear, and the same rule for errors. An empty field is never flagged on its own; `required` waits for `validate()` or the Form's submit.\n\nThe value is **ISO text** (`'2026-10-21'`), never a `Date`. A picked day is a day on a calendar, not an instant in time, and turning it into one is how pickers end up showing the day before. When you do need a `Date`, `valueAsDate` gives you one at local midnight.\n\n## Core Behavior\n- `value`: `'2026-10-21'`, a `Date`, or `''` for none. In range mode (`mode: 'range'`), it is `{ start, end }`. Reading `value` always gives ISO text back.\n- `onChange(value, { valueAsDate })` and the `date-change` event (`detail: { value, valueAsDate }`) report every change, including ✕ (which reports `''`).\n- `name` puts a hidden input in the field, so a plain `<form>` posts it. Its value is the ISO date, or `start/end` for a range (the ISO 8601 interval).\n- `onOpenChange(open)` tells you when the calendar opens and closes.\n\n### Typing\n- Focusing the field turns the readable text (`Oct 21, 2026`) into the typed form (`10/21/2026`), and the placeholder shows the order (`mm/dd/yyyy`).\n- Any separator works (`/`, `-`, `.`, a space), and a two-digit year means this century. In a range, type the two dates with a dash between them.\n- **Enter** or leaving the field sets what was typed. Text that is not a date says \"Enter a valid date\" and keeps the previous value.\n\n### The calendar\n- The ▾ button, a click on the field or **↓** opens it, with the focus on the selected day (or today).\n- The title opens a month view, and the month view's title opens a year view, to jump far without paging.\n- The week starts where the locale starts it (Sunday in `en-US`, Monday in most of Europe and Latin America). `weekStartsOn` (0 is Sunday) overrides it.\n- `showToday` (default `true`) adds a **Today** button, and `clearable` a **Clear** one.\n- On a phone, the calendar opens as a sheet at the bottom of the screen.\n\n### Keyboard\nThe calendar follows the WAI-ARIA date grid pattern:\n- **← →** move a day, and **↑ ↓** move a week.\n- **PageUp / PageDown** move a month, or a year with **Shift**.\n- **Home / End** go to the start and end of the week.\n- **Enter** or **Space** picks the day, and the focus goes back to the field.\n- **Escape** closes the calendar without picking.\n\n### Days that cannot be picked\n- `min` and `max` are ISO dates, or `'today'`. Days outside them are greyed out, and the arrows stop paging past them.\n- `disabledDates` is a list of ISO dates, or a function `(iso, date) => boolean` for rules (\"every 25th\", \"days the shop is closed\").\n- `disableWeekends` disables Saturdays and Sundays.\n- A disabled day stays in the grid, so the arrow keys can move over it, but it cannot be picked. A typed date that falls on one gets a message that says why: \"Pick a date on or after Oct 10, 2026\" or \"That date is not available\".\n\n## Ranges\n- `mode: 'range'` picks a start and an end. The first click sets the start. The second sets the end, and the two are swapped if the end comes first.\n- While the end is being picked, the calendar previews the range under the pointer and shows how many days it covers.\n- `months: 2` shows two months side by side, which makes a range across a month boundary one look instead of paging.\n- A range with a start but no end does not validate (\"Pick an end date\").\n\n## Presets\n`presets` puts quick picks beside the calendar: `[{ label, value }]`.\n- `value` is an ISO date (or `'today'`), a `{ start, end }` range, or a function `({ today }) => value`, which is worked out each time the calendar opens.\n- The preset that matches the current value is highlighted.\n\n## Inline\n`inline: true` shows the calendar on the page with no field, which suits a booking page or a dashboard. It stays open, and `onChange` fires on every pick.\n\n## Looks\n- `variant`: `'outlined'` (default), `'filled'` or `'ghost'`.\n- `size`: `'sm'`, `'md'` (default) or `'lg'`.\n- `labelPlacement`: `'floating'` (default) or `'above'`.\n- `format` is the `Intl.DateTimeFormat` options used for the readable text, for example `{ dateStyle: 'full' }` or `{ day: 'numeric', month: 'long' }`.\n\n## Language\n- `locale` sets the language and the date order. By default it is the page's `lang`, then the browser's.\n- `messages` replaces the error texts: `required`, `invalid`, `min`, `max`, `disabled`, `incomplete` and `order`.\n- `texts` replaces every word the calendar shows or reads out: `today`, `clear`, `chooseDate`, `clearDate`, `calendar`, `previousMonth`, `nextMonth`, `previousYear`, `nextYear`, `previousYears`, `nextYears`, `chooseMonth` (`{month}`), `chooseYear` (`{year}`), `pickStart`, `pickEnd`, `days` (`{n}`) and `quickPicks`.\n\n## Inside a Form\nIn a [Form](/docs/input/form) schema, use `component: 'DatePicker'`. The Form puts the label above and shows the error under the field. It also sets `required` and checks the field on submit, as it does for Input. `getValues()` returns the ISO date, or `{ start, end }` for a range.\n\n## Live Preview\n:::component name=\"DatePicker\"\n{\n  \"label\": \"Due date\",\n  \"help\": \"Type it or pick it\",\n  \"clearable\": true\n}\n:::\n\n## Examples\n:::script label=\"Book a stay\" expected=\"a two-month range calendar where booked nights are crossed out; the summary counts nights and the price; Book opens a Modal to confirm and a toast confirms the booking\"\nconst toasts = await slice.build('ToastProvider', { singleton: true });\n// Local calendar days as ISO text ('en-CA' writes YYYY-MM-DD).\nconst plus = (days) => { const d = new Date(); d.setDate(d.getDate() + days); return d.toLocaleDateString('en-CA'); };\nconst next = (day) => { const d = new Date(day + 'T00:00'); d.setDate(d.getDate() + 1); return d.toLocaleDateString('en-CA'); };\nconst nightsBetween = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 86400000);\nconst PRICE = 128;\n\n// Nights someone else already booked.\nconst booked = new Set([plus(6), plus(7), plus(8), plus(15), plus(22), plus(23)]);\n\nconst stay = await slice.build('DatePicker', {\n  label: 'Check-in – check-out',\n  mode: 'range',\n  months: 2,\n  min: 'today',\n  max: plus(180),\n  disabledDates: (day) => booked.has(day),\n  presets: [\n    { label: 'This weekend', value: ({ today }) => {\n      const toFri = (5 - new Date(today + 'T00:00').getDay() + 7) % 7;\n      return { start: plus(toFri), end: plus(toFri + 2) };\n    } },\n    { label: 'One week', value: () => ({ start: plus(1), end: plus(8) }) }\n  ],\n  help: 'Crossed-out nights are already booked',\n  onChange: (value) => render(value)\n});\n\nconst summary = document.createElement('div');\nsummary.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px;border:1px solid var(--slice-border-raised);border-radius:12px';\nconst text = document.createElement('div');\nconst book = await slice.build('Button', { value: 'Book', icon: 'calendar-month', disabled: true, onClick: () => confirm() });\nsummary.append(text, book);\n\nfunction render({ start, end }) {\n  const nights = start && end ? nightsBetween(start, end) : 0;\n  const clash = nights && [...booked].some((d) => d >= start && d < end);\n  text.innerHTML = nights\n    ? `<strong>${nights} night${nights > 1 ? 's' : ''}</strong> · $${nights * PRICE}${clash ? ' <span style=\"color:var(--slice-danger)\">— includes a booked night</span>' : ''}`\n    : '<span style=\"opacity:.7\">Pick your check-in and check-out</span>';\n  book.disabled = !nights || clash;\n}\nrender(stay.value);\n\nasync function confirm() {\n  const { start, end } = stay.value;\n  const fmt = (d) => new Date(d + 'T00:00').toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' });\n  const modal = await slice.build('Modal', {\n    title: 'Confirm your stay',\n    icon: 'calendar-month',\n    destroyOnClose: true,\n    content: `${fmt(start)} → ${fmt(end)} · ${nightsBetween(start, end)} nights · $${nightsBetween(start, end) * PRICE}`,\n    actions: [{ value: 'Cancel', variant: 'ghost' }, { value: 'Book' }]\n  });\n  document.body.appendChild(modal);\n  const { returnValue } = await modal.show();\n  if (returnValue !== 'Book') return;\n  for (let d = start; d < end; d = next(d)) booked.add(d);\n  stay.value = { start: '', end: '' };\n  render(stay.value);\n  toasts.show('Booked — see you soon', { type: 'success' });\n}\n\nconst box = document.createElement('div');\nbox.style.cssText = 'display:grid;gap:14px;width:100%;max-width:460px';\nbox.append(stay, summary);\nreturn box;\n:::\n\n:::script label=\"An invoice\" expected=\"a two-column Form; changing the issue date or the terms moves the due date; a due date before the issue date is refused on submit; Create invoice confirms with a toast\"\nconst toasts = await slice.build('ToastProvider', { singleton: true });\n// Local calendar days as ISO text ('en-CA' writes YYYY-MM-DD).\nconst addDays = (day, n) => { const d = new Date(day + 'T00:00'); d.setDate(d.getDate() + n); return d.toLocaleDateString('en-CA'); };\nconst today = new Date().toLocaleDateString('en-CA');\nconst TERMS = { 'On receipt': 0, 'Net 15': 15, 'Net 30': 30, 'Net 60': 60 };\n\nconst form = await slice.build('Form', {\n  columns: 2,\n  submitText: 'Create invoice',\n  schema: [\n    { kind: 'field', name: 'client', label: 'Client', component: 'Input', required: true, full: true },\n    { kind: 'field', name: 'issued', label: 'Issue date', component: 'DatePicker', required: true, value: today,\n      props: { onChange: () => syncDue() } },\n    { kind: 'field', name: 'terms', label: 'Payment terms', component: 'Select', value: 'Net 30',\n      props: { options: Object.keys(TERMS), onChange: () => syncDue() } },\n    { kind: 'field', name: 'due', label: 'Due date', component: 'DatePicker', required: true, value: addDays(today, 30),\n      props: { help: 'Follows the terms; you can change it' } },\n    { kind: 'field', name: 'amount', label: 'Amount', component: 'Input', required: true, props: { type: 'number', prefix: '$', min: 1 } }\n  ],\n  onSubmit: (values) => {\n    if (values.due < values.issued) {   // ISO text compares as dates\n      form.setError('due', 'The due date is before the issue date');\n      return;\n    }\n    toasts.show(`Invoice for ${values.client}: $${values.amount}, due ${values.due}`, { type: 'success' });\n  }\n});\n\n// The due date follows the issue date and the terms.\nfunction syncDue() {\n  const { issued, terms } = form.getValues();\n  if (issued) form.setValue('due', addDays(issued, TERMS[terms] ?? 30));\n}\n\nreturn form;\n:::\n\n:::script label=\"Orders in a period\" expected=\"a range with presets (Today, Last 7 days, This month…) filters the Table; the badge counts the orders and the total updates\"\nconst day = (offset) => { const d = new Date(); d.setDate(d.getDate() + offset); return d.toLocaleDateString('en-CA'); };\nconst customers = ['Ana Pérez', 'Luis Gómez', 'María Rojas', 'José Díaz', 'Carla Ruiz', 'Pedro León'];\nconst orders = Array.from({ length: 40 }, (_, i) => ({\n  id: 1040 - i,\n  date: day(-Math.floor(i * 1.6)),\n  customer: customers[i % customers.length],\n  total: 20 + ((i * 37) % 180)\n}));\n\nconst table = await slice.build('Table', {\n  columns: [\n    { key: 'id', label: 'Order', render: (row) => `#${row.id}` },\n    { key: 'date', label: 'Date', sortable: true, render: (row) => new Date(row.date + 'T00:00').toLocaleDateString() },\n    { key: 'customer', label: 'Customer' },\n    { key: 'total', label: 'Total', render: (row) => `$${row.total}` }\n  ],\n  rows: orders,\n  rowKey: 'id'\n});\ntable.style.width = '100%';\n\nconst count = await slice.build('Badge', { tone: 'accent', value: orders.length });\nconst total = document.createElement('strong');\n\nconst period = await slice.build('DatePicker', {\n  label: 'Period',\n  mode: 'range',\n  months: 2,\n  max: 'today',\n  size: 'sm',\n  presets: [\n    { label: 'Today', value: ({ today }) => ({ start: today, end: today }) },\n    { label: 'Last 7 days', value: () => ({ start: day(-6), end: day(0) }) },\n    { label: 'Last 30 days', value: () => ({ start: day(-29), end: day(0) }) },\n    { label: 'This month', value: ({ today }) => ({ start: today.slice(0, 8) + '01', end: today }) }\n  ],\n  onChange: () => filter()\n});\nperiod.style.width = '300px';\n\nfunction filter() {\n  const { start, end } = period.value;\n  const rows = start && end ? orders.filter((o) => o.date >= start && o.date <= end) : orders;\n  table.rows = rows;\n  count.value = rows.length;\n  total.textContent = `$${rows.reduce((sum, o) => sum + o.total, 0)}`;\n}\nfilter();\n\nconst bar = document.createElement('div');\nbar.style.cssText = 'display:flex;align-items:center;gap:14px;flex-wrap:wrap';\nconst label = document.createElement('span');\nlabel.textContent = 'Orders';\nbar.append(period, label, count, total);\n\nconst box = document.createElement('div');\nbox.style.cssText = 'display:grid;gap:14px;width:100%';\nbox.append(bar, table);\nreturn box;\n:::\n\n:::script label=\"Pick an appointment (in Spanish)\" expected=\"an inline calendar in Spanish that starts on Monday; weekends and holidays are disabled; picking a day lists its free times, and a time confirms the appointment\"\nconst toasts = await slice.build('ToastProvider', { singleton: true });\nconst holidays = ['12-24', '12-25', '12-31', '01-01'];   // every year\nconst taken = { 9: true, 11: true, 15: true };            // hours already booked, for the demo\n\nconst calendar = await slice.build('DatePicker', {\n  inline: true,\n  locale: 'es-VE',\n  weekStartsOn: 1,   // Venezuela starts the week on Sunday; this calendar starts it on Monday\n  min: 'today',\n  disableWeekends: true,\n  disabledDates: (day) => holidays.includes(day.slice(5)),\n  texts: {\n    today: 'Hoy', clear: 'Borrar', calendar: 'Elegir fecha', previousMonth: 'Mes anterior', nextMonth: 'Mes siguiente',\n    previousYear: 'Año anterior', nextYear: 'Año siguiente', previousYears: 'Años anteriores', nextYears: 'Años siguientes',\n    chooseMonth: '{month}, elegir mes', chooseYear: '{year}, elegir año'\n  },\n  showToday: false,\n  onChange: (day) => showTimes(day)\n});\n\nconst side = document.createElement('div');\nside.style.cssText = 'display:grid;align-content:start;gap:10px;min-width:200px';\nconst heading = document.createElement('strong');\nconst times = document.createElement('div');\ntimes.style.cssText = 'display:grid;grid-template-columns:repeat(2,1fr);gap:8px';\nside.append(heading, times);\n\nasync function showTimes(day) {\n  // The old buttons are Slice components: destroy them before building new ones.\n  slice.controller.destroyByContainer(times);\n  times.replaceChildren();\n  if (!day) { heading.textContent = 'Elige un día'; return; }\n  heading.textContent = new Date(day + 'T00:00').toLocaleDateString('es-VE', { weekday: 'long', day: 'numeric', month: 'long' });\n  for (const hour of [8, 9, 10, 11, 14, 15, 16]) {\n    const label = `${hour}:00`;\n    times.appendChild(await slice.build('Button', {\n      value: label,\n      variant: 'outlined',\n      size: 'sm',\n      disabled: !!taken[hour],\n      onClick: () => toasts.show(`Cita confirmada: ${heading.textContent}, ${label}`, { type: 'success' })\n    }));\n  }\n}\nshowTimes('');\n\nconst box = document.createElement('div');\nbox.style.cssText = 'display:flex;flex-wrap:wrap;gap:24px;align-items:flex-start';\nbox.append(calendar, side);\nreturn box;\n:::\n\n:::script label=\"Looks at a glance\" expected=\"the three variants, the three sizes, the label above, a readonly and a disabled field, and a custom format\"\nconst box = document.createElement('div');\nbox.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:18px;width:100%';\nconst today = new Date();\nfor (const variant of ['outlined', 'filled', 'ghost']) {\n  box.appendChild(await slice.build('DatePicker', { label: `${variant}`, variant, value: today }));\n}\nfor (const size of ['sm', 'md', 'lg']) {\n  box.appendChild(await slice.build('DatePicker', { label: `size ${size}`, size }));\n}\nbox.appendChild(await slice.build('DatePicker', { label: 'Label above', labelPlacement: 'above', help: 'With help under it' }));\nbox.appendChild(await slice.build('DatePicker', { label: 'Readonly', readonly: true, value: today }));\nbox.appendChild(await slice.build('DatePicker', { label: 'Disabled', disabled: true }));\nbox.appendChild(await slice.build('DatePicker', { label: 'Full format', value: today, format: { dateStyle: 'full' } }));\nreturn box;\n:::\n\n## Best Practices\n\n:::tip\nUse `months: 2` for ranges, and give report filters presets (\"Last 7 days\", \"This month\"): most stays, trips and report periods cross a month boundary, and a function preset stays right tomorrow.\n:::\n\nFor a birth date or another date far in the past, people type faster than they page. Leave the field typeable, set the placeholder order with `locale`, and let the year view handle the rest.\n\n:::compare left=\"ISO text\" right=\"Date object\"\n`'2026-10-21'` sorts, compares and stores as it is, and means the same day in every time zone.\n---\n`new Date('2026-10-21')` is read as UTC midnight — still the 20th in the Americas. Only arithmetic needs a `Date`: `new Date(day + 'T00:00')` is local midnight.\n:::\n\n## Pitfalls\n\n:::warning\n`disabledDates` as a function runs for every day drawn, which is 42 times per month shown. Keep it to a lookup (a `Set`, a comparison) and fetch what it needs beforehand, not inside it.\n:::\n\n:::warning\nDisabling days does not validate what the server receives. A date can still be typed, sent from code or posted by hand. Check `min`, `max` and availability on the server too.\n:::\n\n:::related\n- [Form](/docs/input/form) - A date as one field of many.\n- [Select](/docs/input/select) - A fixed list of options instead of a calendar.\n- [Data components](/docs/guides/data-components) - Dates from a server, formatted and filtered.\n:::\n";
    if (true) {
      await this.setupCopyButton();
    }
      {
         const container = this.querySelector('[data-block-id="doc-block-1"]');
         if (container) {
            let props = {};
            if ("{\n  \"label\": \"Due date\",\n  \"help\": \"Type it or pick it\",\n  \"clearable\": true\n}") {
               try {
                  props = JSON.parse("{\n  \"label\": \"Due date\",\n  \"help\": \"Type it or pick it\",\n  \"clearable\": true\n}");
               } catch (error) {
                  console.warn('Invalid component props JSON:', error);
               }
            }
            const component = await slice.build('DatePicker', props);
            container.appendChild(component);
         }
       }
      {
         const container = this.querySelector('[data-block-id="doc-block-7"]');
         if (container) {
            const body = document.createElement('div');
            body.className = 'doc-callout-body';
            body.innerHTML = "<p>Use <code>months: 2</code> for ranges, and give report filters presets (\"Last 7 days\", \"This month\"): most stays, trips and report periods cross a month boundary, and a function preset stays right tomorrow.</p>";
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
            const left = await buildSide({"title":"ISO text","tone":"success","html":"<p><code>'2026-10-21'</code> sorts, compares and stores as it is, and means the same day in every time zone.</p>"});
            const right = await buildSide({"title":"Date object","tone":"danger","html":"<p><code>new Date('2026-10-21')</code> is read as UTC midnight — still the 20th in the Americas. Only arithmetic needs a <code>Date</code>: <code>new Date(day + 'T00:00')</code> is local midnight.</p>"});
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
         const container = this.querySelector('[data-block-id="doc-block-9"]');
         if (container) {
            const body = document.createElement('div');
            body.className = 'doc-callout-body';
            body.innerHTML = "<p><code>disabledDates</code> as a function runs for every day drawn, which is 42 times per month shown. Keep it to a lookup (a <code>Set</code>, a comparison) and fetch what it needs beforehand, not inside it.</p>";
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
            const body = document.createElement('div');
            body.className = 'doc-callout-body';
            body.innerHTML = "<p>Disabling days does not validate what the server receives. A date can still be typed, sent from code or posted by hand. Check <code>min</code>, <code>max</code> and availability on the server too.</p>";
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
         const container = this.querySelector('[data-block-id="doc-block-11"]');
         if (container) {
            const items = [{"title":"Form","path":"/docs/input/form","text":"A date as one field of many."},{"title":"Select","path":"/docs/input/select","text":"A fixed list of options instead of a calendar."},{"title":"Data components","path":"/docs/guides/data-components","text":"Dates from a server, formatted and filtered."}];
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
         const container = this.querySelector('[data-block-id="doc-block-12"]');
         if (container) {
            let props = {};
            if ("{\"props\":[{\"path\":\"value\",\"type\":\"any\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"mode\",\"type\":\"string\",\"required\":false,\"default\":\"single\",\"allowedValues\":[\"single\",\"range\"]},{\"path\":\"label\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"labelPlacement\",\"type\":\"string\",\"required\":false,\"default\":\"floating\",\"allowedValues\":[\"floating\",\"above\"]},{\"path\":\"placeholder\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"help\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"error\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"invalid\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"required\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"disabled\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"readonly\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"clearable\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"size\",\"type\":\"string\",\"required\":false,\"default\":\"md\",\"allowedValues\":[\"sm\",\"md\",\"lg\"]},{\"path\":\"variant\",\"type\":\"string\",\"required\":false,\"default\":\"outlined\",\"allowedValues\":[\"outlined\",\"filled\",\"ghost\"]},{\"path\":\"min\",\"type\":\"any\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"max\",\"type\":\"any\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"disabledDates\",\"type\":\"any\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"disableWeekends\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"locale\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"weekStartsOn\",\"type\":\"number\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"format\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"months\",\"type\":\"number\",\"required\":false,\"default\":\"1\",\"allowedValues\":[]},{\"path\":\"presets\",\"type\":\"array\",\"required\":false,\"default\":\"[]\",\"allowedValues\":[]},{\"path\":\"inline\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"closeOnSelect\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"showToday\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"name\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"ariaLabel\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"messages\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"texts\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"validateOn\",\"type\":\"string\",\"required\":false,\"default\":\"blur\",\"allowedValues\":[\"blur\",\"manual\"]},{\"path\":\"onChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onOpenChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}") {
               try {
                  props = JSON.parse("{\"props\":[{\"path\":\"value\",\"type\":\"any\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"mode\",\"type\":\"string\",\"required\":false,\"default\":\"single\",\"allowedValues\":[\"single\",\"range\"]},{\"path\":\"label\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"labelPlacement\",\"type\":\"string\",\"required\":false,\"default\":\"floating\",\"allowedValues\":[\"floating\",\"above\"]},{\"path\":\"placeholder\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"help\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"error\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"invalid\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"required\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"disabled\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"readonly\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"clearable\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"size\",\"type\":\"string\",\"required\":false,\"default\":\"md\",\"allowedValues\":[\"sm\",\"md\",\"lg\"]},{\"path\":\"variant\",\"type\":\"string\",\"required\":false,\"default\":\"outlined\",\"allowedValues\":[\"outlined\",\"filled\",\"ghost\"]},{\"path\":\"min\",\"type\":\"any\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"max\",\"type\":\"any\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"disabledDates\",\"type\":\"any\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"disableWeekends\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"locale\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"weekStartsOn\",\"type\":\"number\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"format\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"months\",\"type\":\"number\",\"required\":false,\"default\":\"1\",\"allowedValues\":[]},{\"path\":\"presets\",\"type\":\"array\",\"required\":false,\"default\":\"[]\",\"allowedValues\":[]},{\"path\":\"inline\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"closeOnSelect\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"showToday\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"name\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"ariaLabel\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"messages\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"texts\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"validateOn\",\"type\":\"string\",\"required\":false,\"default\":\"blur\",\"allowedValues\":[\"blur\",\"manual\"]},{\"path\":\"onChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onOpenChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}");
               } catch (error) {
                  console.warn('Invalid component props JSON:', error);
               }
            }
            const component = await slice.build('PropsTable', props);
            container.appendChild(component);
         }
       }
      {
         const links = [{"text":"Input","path":"/docs/input/input"},{"text":"Form","path":"/docs/input/form"}];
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
      () => slice.build("DatePicker", props),
      () => slice.build("Form", props),
      () => slice.build("Modal", props),
      () => slice.build("Table", props),
      () => slice.build("ToastProvider", props)
    ];
  }
}

customElements.define('slice-datepickerdocumentation', DatePickerDocumentation);
