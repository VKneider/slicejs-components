export default class MegaMenuDocumentation extends HTMLElement {
  constructor(props) {
    super();
    slice.attachTemplate(this);
    slice.controller.setComponentProps(this, props);
     this.debuggerProps = [];
     this._inlineLinks = [];
     this.scriptScenarios = [
    {
      label: "Store category strip",
      expected: "Six departments in one wide disclosure, with a delivery note and an offers link",
      kind: "script",
      content: "const stage = document.createElement('div');\nstage.style.cssText = 'width:100%;padding:20px 0;';\nconst status = document.createElement('p');\nstatus.textContent = 'Browse a department to see its selection.';\nconst menu = await slice.build('MegaMenu', {\n  label: 'All categories', columns: 6,\n  items: [\n    { text: 'Technology', icon: { name: 'desktop-pc' }, items: [{ text: 'Power and batteries', path: '/catalog/power' }, { text: 'Electronics', path: '/catalog/electronics' }, { text: 'Laptops', path: '/catalog/laptops' }] },\n    { text: 'Accessories', icon: { name: 'clock' }, items: [{ text: 'Mobile accessories', path: '/catalog/mobile' }, { text: 'Headphones', path: '/catalog/headphones' }, { text: 'Watches', path: '/catalog/watches' }] },\n    { text: 'Food and drinks', icon: { name: 'shopping-bag' }, items: [{ text: 'Pantry', path: '/catalog/pantry' }, { text: 'Drinks', path: '/catalog/drinks' }, { text: 'Pet supplies', path: '/catalog/pets' }] },\n    { text: 'Home and kitchen', icon: { name: 'home' }, items: [{ text: 'Furniture', path: '/catalog/furniture' }, { text: 'Kitchen', path: '/catalog/kitchen' }, { text: 'Decor', path: '/catalog/decor' }] },\n    { text: 'Sports', icon: { name: 'star' }, items: [{ text: 'Sports accessories', path: '/catalog/sports' }, { text: 'Outdoor', path: '/catalog/outdoor' }] },\n    { text: 'Personal care', icon: { name: 'heart' }, items: [{ text: 'Beauty', path: '/catalog/beauty' }, { text: 'Daily care', path: '/catalog/care' }] },\n  ],\n  footer: { description: 'Store pickup · home delivery based on your location', text: 'View offers →', path: '/offers' },\n  onSelect: (item, { event }) => { event.preventDefault(); status.textContent = `Selection: ${item.text}`; },\n});\n// Demo only: record the selection without leaving the documentation.\nmenu.addEventListener('click', (event) => { if (event.target.closest('a')) event.preventDefault(); }, true);\nstage.append(menu, status);\nreturn stage;",
      run: async function (component, slice, document, mount) {
const stage = document.createElement('div');
stage.style.cssText = 'width:100%;padding:20px 0;';
const status = document.createElement('p');
status.textContent = 'Browse a department to see its selection.';
const menu = await slice.build('MegaMenu', {
  label: 'All categories', columns: 6,
  items: [
    { text: 'Technology', icon: { name: 'desktop-pc' }, items: [{ text: 'Power and batteries', path: '/catalog/power' }, { text: 'Electronics', path: '/catalog/electronics' }, { text: 'Laptops', path: '/catalog/laptops' }] },
    { text: 'Accessories', icon: { name: 'clock' }, items: [{ text: 'Mobile accessories', path: '/catalog/mobile' }, { text: 'Headphones', path: '/catalog/headphones' }, { text: 'Watches', path: '/catalog/watches' }] },
    { text: 'Food and drinks', icon: { name: 'shopping-bag' }, items: [{ text: 'Pantry', path: '/catalog/pantry' }, { text: 'Drinks', path: '/catalog/drinks' }, { text: 'Pet supplies', path: '/catalog/pets' }] },
    { text: 'Home and kitchen', icon: { name: 'home' }, items: [{ text: 'Furniture', path: '/catalog/furniture' }, { text: 'Kitchen', path: '/catalog/kitchen' }, { text: 'Decor', path: '/catalog/decor' }] },
    { text: 'Sports', icon: { name: 'star' }, items: [{ text: 'Sports accessories', path: '/catalog/sports' }, { text: 'Outdoor', path: '/catalog/outdoor' }] },
    { text: 'Personal care', icon: { name: 'heart' }, items: [{ text: 'Beauty', path: '/catalog/beauty' }, { text: 'Daily care', path: '/catalog/care' }] },
  ],
  footer: { description: 'Store pickup · home delivery based on your location', text: 'View offers →', path: '/offers' },
  onSelect: (item, { event }) => { event.preventDefault(); status.textContent = `Selection: ${item.text}`; },
});
// Demo only: record the selection without leaving the documentation.
menu.addEventListener('click', (event) => { if (event.target.closest('a')) event.preventDefault(); }, true);
stage.append(menu, status);
return stage;
}
    },
    {
      label: "Product header with grouped navigation",
      expected: "Navbar composes a Solutions MegaMenu and a sign-in Button; both remain available in its mobile drawer",
      kind: "script",
      content: "const solutions = await slice.build('MegaMenu', {\n  label: 'Solutions', width: '720px', columns: 3,\n  items: [\n    { text: 'Build', icon: { name: 'code' }, items: [{ text: 'Web applications', href: 'https://slicejs.com' }, { text: 'Component library', href: 'https://components.slicejs.com' }] },\n    { text: 'Learn', icon: { name: 'book' }, items: [{ text: 'Getting started', path: '/docs/navigation/navbar' }, { text: 'Navigation patterns', path: '/docs/navigation/dropdown' }] },\n    { text: 'Connect', icon: { name: 'users' }, items: [{ text: 'Source code', href: 'https://github.com/VKneider/slicejs-components', target: '_blank' }] },\n  ],\n});\nconst nav = await slice.build('Navbar', {\n  variant: 'surface', brand: { text: 'Northwind', path: '/' },\n  items: [{ text: 'Overview', path: '/' }],\n  actions: [solutions, { value: 'Sign in', variant: 'outlined' }],\n});\nreturn nav;",
      run: async function (component, slice, document, mount) {
const solutions = await slice.build('MegaMenu', {
  label: 'Solutions', width: '720px', columns: 3,
  items: [
    { text: 'Build', icon: { name: 'code' }, items: [{ text: 'Web applications', href: 'https://slicejs.com' }, { text: 'Component library', href: 'https://components.slicejs.com' }] },
    { text: 'Learn', icon: { name: 'book' }, items: [{ text: 'Getting started', path: '/docs/navigation/navbar' }, { text: 'Navigation patterns', path: '/docs/navigation/dropdown' }] },
    { text: 'Connect', icon: { name: 'users' }, items: [{ text: 'Source code', href: 'https://github.com/VKneider/slicejs-components', target: '_blank' }] },
  ],
});
const nav = await slice.build('Navbar', {
  variant: 'surface', brand: { text: 'Northwind', path: '/' },
  items: [{ text: 'Overview', path: '/' }],
  actions: [solutions, { value: 'Sign in', variant: 'outlined' }],
});
return nav;
}
    },
    {
      label: "Choose a workspace without navigating",
      expected: "Choose a workspace; an existing Button changes which groups are available",
      kind: "script",
      content: "const stage = document.createElement('div');\nstage.style.cssText = 'display:flex;align-items:start;gap:12px;flex-wrap:wrap';\nconst output = document.createElement('p');\noutput.textContent = 'Choose a workspace';\nconst menu = await slice.build('MegaMenu', {\n  label: 'Workspaces', width: '520px', columns: 2, variant: 'outlined',\n  items: [{ id: 'personal', text: 'Personal', items: [{ text: 'My projects', onClick: () => { output.textContent = 'Personal workspace selected'; } }] }],\n});\nconst add = await slice.build('Button', {\n  value: 'Show team workspace', variant: 'soft',\n  onClick: () => { menu.items = [...menu.items, { id: 'team', text: 'Team', items: [{ text: 'Design team', onClick: () => { output.textContent = 'Team workspace selected'; } }] }]; },\n});\nstage.append(menu, add, output);\nreturn stage;",
      run: async function (component, slice, document, mount) {
const stage = document.createElement('div');
stage.style.cssText = 'display:flex;align-items:start;gap:12px;flex-wrap:wrap';
const output = document.createElement('p');
output.textContent = 'Choose a workspace';
const menu = await slice.build('MegaMenu', {
  label: 'Workspaces', width: '520px', columns: 2, variant: 'outlined',
  items: [{ id: 'personal', text: 'Personal', items: [{ text: 'My projects', onClick: () => { output.textContent = 'Personal workspace selected'; } }] }],
});
const add = await slice.build('Button', {
  value: 'Show team workspace', variant: 'soft',
  onClick: () => { menu.items = [...menu.items, { id: 'team', text: 'Team', items: [{ text: 'Design team', onClick: () => { output.textContent = 'Team workspace selected'; } }] }]; },
});
stage.append(menu, add, output);
return stage;
}
    },
    {
      label: "Categories with image headers",
      expected: "Three image-led groups, descriptions and link badges",
      kind: "script",
      content: "const menu = await slice.build('MegaMenu', {\n  label: 'Explore departments', variant: 'soft', columns: 3, width: '960px',\n  items: [\n    { id: 'tech', text: 'Technology', image: '/images/mega-menu/technology.svg', imageAlt: 'Laptop illustration', description: 'For work and play', items: [\n      { text: 'Laptops', path: '/catalog/laptops', description: 'Find your everyday computer', badge: 'New' },\n      { text: 'Accessories', path: '/catalog/accessories' },\n    ] },\n    { id: 'home', text: 'Home', image: '/images/mega-menu/home.svg', imageAlt: 'House illustration', items: [\n      { text: 'Furniture', path: '/catalog/furniture' }, { text: 'Kitchen', path: '/catalog/kitchen' },\n    ] },\n    { id: 'outdoors', text: 'Outdoors', image: '/images/mega-menu/outdoors.svg', imageAlt: 'Mountain illustration', items: [\n      { text: 'Camping', path: '/catalog/camping' }, { text: 'Sports', path: '/catalog/sports' },\n    ] },\n  ],\n});\nreturn menu;",
      run: async function (component, slice, document, mount) {
const menu = await slice.build('MegaMenu', {
  label: 'Explore departments', variant: 'soft', columns: 3, width: '960px',
  items: [
    { id: 'tech', text: 'Technology', image: '/images/mega-menu/technology.svg', imageAlt: 'Laptop illustration', description: 'For work and play', items: [
      { text: 'Laptops', path: '/catalog/laptops', description: 'Find your everyday computer', badge: 'New' },
      { text: 'Accessories', path: '/catalog/accessories' },
    ] },
    { id: 'home', text: 'Home', image: '/images/mega-menu/home.svg', imageAlt: 'House illustration', items: [
      { text: 'Furniture', path: '/catalog/furniture' }, { text: 'Kitchen', path: '/catalog/kitchen' },
    ] },
    { id: 'outdoors', text: 'Outdoors', image: '/images/mega-menu/outdoors.svg', imageAlt: 'Mountain illustration', items: [
      { text: 'Camping', path: '/catalog/camping' }, { text: 'Sports', path: '/catalog/sports' },
    ] },
  ],
});
return menu;
}
    },
    {
      label: "Featured layout reuses Card",
      expected: "Navigation groups on the left and a real Card with its own image and action on the right",
      kind: "script",
      content: "const campaign = await slice.build('Card', {\n  title: 'A place for your next idea', text: 'Discover the new creative collection.',\n  image: '/images/mega-menu/technology.svg', imageAlt: 'Laptop illustration',\n  actions: [{ value: 'Explore collection', onClick: () => {} }],\n});\nconst menu = await slice.build('MegaMenu', {\n  label: 'Discover', layout: 'featured', featured: campaign, width: '960px', columns: 2,\n  items: [\n    { text: 'Products', items: [{ text: 'New arrivals', path: '/products/new', badge: 'New' }, { text: 'Best sellers', path: '/products/popular', description: 'The favourites of our community' }] },\n    { text: 'Resources', items: [{ text: 'Buying guides', path: '/guides' }, { text: 'Support', path: '/support' }] },\n  ],\n  footer: { description: 'New collections every season', text: 'View everything →', path: '/products' },\n});\nreturn menu;",
      run: async function (component, slice, document, mount) {
const campaign = await slice.build('Card', {
  title: 'A place for your next idea', text: 'Discover the new creative collection.',
  image: '/images/mega-menu/technology.svg', imageAlt: 'Laptop illustration',
  actions: [{ value: 'Explore collection', onClick: () => {} }],
});
const menu = await slice.build('MegaMenu', {
  label: 'Discover', layout: 'featured', featured: campaign, width: '960px', columns: 2,
  items: [
    { text: 'Products', items: [{ text: 'New arrivals', path: '/products/new', badge: 'New' }, { text: 'Best sellers', path: '/products/popular', description: 'The favourites of our community' }] },
    { text: 'Resources', items: [{ text: 'Buying guides', path: '/guides' }, { text: 'Support', path: '/support' }] },
  ],
  footer: { description: 'New collections every season', text: 'View everything →', path: '/products' },
});
return menu;
}
    },
    {
      label: "Always-visible sidebar categories with nested navigation",
      expected: "The inline panel is visible without a trigger click; category and nested navigation changes keep the same panel height",
      kind: "script",
      content: "return await slice.build('MegaMenu', {\n  label: 'Browse catalogue', mode: 'inline', layout: 'sidebar', width: '100%', activeGroup: 'tech',\n  items: [\n    { id: 'tech', text: 'Technology', description: 'Choose a category to explore', image: '/images/mega-menu/technology.svg', imageAlt: '', items: [\n      { id: 'computers', text: 'Computers', description: 'Explore by format', items: [\n        { id: 'laptops', text: 'Laptops', items: [{ text: 'Ultrabooks', path: '/catalog/ultrabooks' }, { text: 'Gaming laptops', path: '/catalog/gaming' }] },\n        { text: 'Desktops', path: '/catalog/desktops' },\n      ] },\n      { text: 'Phones', path: '/catalog/phones', badge: 'Popular' },\n    ] },\n    { id: 'home', text: 'Home', image: '/images/mega-menu/home.svg', imageAlt: '', items: [{ text: 'Furniture', path: '/catalog/furniture' }, { text: 'Kitchen', path: '/catalog/kitchen' }] },\n    { id: 'outdoors', text: 'Outdoors', image: '/images/mega-menu/outdoors.svg', imageAlt: '', items: [{ text: 'Camping', path: '/catalog/camping' }] },\n  ],\n});",
      run: async function (component, slice, document, mount) {
return await slice.build('MegaMenu', {
  label: 'Browse catalogue', mode: 'inline', layout: 'sidebar', width: '100%', activeGroup: 'tech',
  items: [
    { id: 'tech', text: 'Technology', description: 'Choose a category to explore', image: '/images/mega-menu/technology.svg', imageAlt: '', items: [
      { id: 'computers', text: 'Computers', description: 'Explore by format', items: [
        { id: 'laptops', text: 'Laptops', items: [{ text: 'Ultrabooks', path: '/catalog/ultrabooks' }, { text: 'Gaming laptops', path: '/catalog/gaming' }] },
        { text: 'Desktops', path: '/catalog/desktops' },
      ] },
      { text: 'Phones', path: '/catalog/phones', badge: 'Popular' },
    ] },
    { id: 'home', text: 'Home', image: '/images/mega-menu/home.svg', imageAlt: '', items: [{ text: 'Furniture', path: '/catalog/furniture' }, { text: 'Kitchen', path: '/catalog/kitchen' }] },
    { id: 'outdoors', text: 'Outdoors', image: '/images/mega-menu/outdoors.svg', imageAlt: '', items: [{ text: 'Camping', path: '/catalog/camping' }] },
  ],
});
}
    }
  ];
  }

  async init() {
    this.markdownPath = "mega-menu.md";
    this.markdownContent = "---\ntitle: MegaMenu\nroute: /docs/navigation/mega-menu\nnavLabel: MegaMenu\nsection: Navigation\ngroup: Core\norder: 35\ndescription: A responsive grouped-navigation panel with disclosure or always-visible inline mode, nested pages, stable sidebar layouts, native anchors and keyboard support.\ncomponent: MegaMenuDocumentation\ngenerate: true\ntags: [navigation, mega-menu, categories, navbar, disclosure]\n---\n\n# MegaMenu\n\n## Overview\n`MegaMenu` renders a wide panel of navigation groups: a catalogue's departments, a product site's solutions or a documentation directory. Its default `disclosure` mode includes the native trigger button itself, so no extra button is required. Use `inline` mode when the panel should already be visible. Each group has a title, an optional Icon and a list of links; a footer can carry a note and a destination or action.\n\n## When to use it\n:::compare left=\"MegaMenu\" right=\"Related components\"\nSeveral groups of destinations should be visible together, arranged in columns. The same disclosure can live in a Navbar action area or a separate category strip.\n---\nUse Navbar for the overall header, DropDown for commands or nested submenus, and SideMenu for persistent side navigation. MegaMenu is a navigation disclosure, not a form value or a modal dialog.\n:::\n\n## API and behavior\n- `mode` controls the presentation: `disclosure` (default) renders the MegaMenu's own native trigger button and opens the panel on activation; `inline` renders the navigation panel directly with no trigger or close button. Inline mode is useful for a category strip or an always-available documentation directory.\n- `layout` arranges the panel: `columns` (default), `featured` (groups with a separate content area) or `sidebar` (category selectors beside the active group). `variant` and `size` style only the disclosure trigger.\n- `featured` accepts a Node or an already-built Slice component, such as Card. It is moved into the menu, preserved when the layout changes and destroyed when replaced or when the menu is destroyed. Build it with `await slice.build(...)`; do not pass HTML strings. A composite is owned as a unit: assigning its own descendant as its replacement is ignored, preserving that subtree.\n- Groups can include `image` (URL), `imageAlt` and `description`. An image keeps its aspect ratio while loading; on error it is hidden and the category label remains. Treat decorative images as `imageAlt: \"\"`.\n- Link entries may include `description`, a plain-text `badge`, and recursively nested `items`. Selecting a branch advances inside the same panel, with Back and a breadcrumb. Actions take precedence over nested items; leaf selections use the original navigation/callback contract. Empty branches show an explicit empty state.\n- `activeGroup` selects a sidebar group by `id` (or text). Empty/missing values select the first available group. `selectGroup(key)` switches it; `onGroupChange(group)` reports user selections.\n- `items` contains groups: `{ id, text, icon: { name }, items: [...] }`. Links use `{ id, text, path }` for an app route, or `{ text, href, target }` for another URL. `hidden` omits a group or entry; `disabled` disables an entry. Empty data leaves the disclosure available with no groups.\n- An entry with `onClick(item, { group, event })` is a button action and takes precedence over its destination. `callback` is also accepted. An entry without a destination may be handled by `onSelect`; otherwise it is disabled.\n- `onSelect(item, { group, event })` observes activation; footer actions pass `group: null`. `closeOnSelect` defaults to true. `onOpen()` and `onClose()` run once per visible transition, never during destruction.\n- `footer` is `{ description, text, path }` (or `href`, `target`, `onClick`). Set it to `null` to remove it. All content is text, never interpreted as HTML.\n- At 700px and below, featured content moves below the groups and sidebar selectors become a horizontal scrollable row. Nested pages fit inside the same viewport-bounded panel on both desktop and mobile.\n- `columns: 0` fits as many columns as space allows (up to six). A number from 1–6 sets the maximum. Columns wrap on smaller screens; at 520px and below groups stack in one column with touch-sized links.\n- `width` is a CSS width, capped at the viewport. `align` is `start`, `center` or `end`, with start/end following the writing direction. The panel flips above the trigger when space below is insufficient, and scrolls inside the available height.\n- `variant` styles the trigger: `ghost`, `outlined`, `soft`. `size` is `sm` or `md`. Theme tokens provide colours; `customColor: { background, text, accent }` overrides one instance and `null` clears the override. These props still configure the panel palette, while the trigger appearance is relevant only in `disclosure` mode.\n- All props have setters. Groups and links with stable `id` are reused during an `items` update, preserving focus. IDs must be unique within their level; omit them to use title/destination as the identity.\n- `open`, `openMenu()`, `closeMenu(restoreFocus = false)` and `toggleMenu()` control a disclosure. `open: true` takes effect when it is mounted. They do not hide an inline panel. `disabled` closes and disables a disclosure trigger; it does not turn an always-visible inline panel into hidden navigation.\n- Sidebar panels reserve a stable body height with `--slice-mega-menu-body-height`. Category changes and nested drilldown pages therefore stay on the same visual plane instead of producing abrupt size jumps.\n\n## Keyboard and accessibility\nThis is a named `<nav>` containing native lists, anchors and buttons. It does not claim ARIA menu semantics or trap focus.\n- In disclosure mode, click, Enter or Space toggles the component's own trigger. ArrowDown opens at the first enabled destination; ArrowUp opens at the last. There is no separate button API to wire up.\n- Inside the destinations, ArrowUp/ArrowDown move between enabled entries, Home/End go to the first/last, and ArrowRight enters a branch. Back, ArrowLeft or Escape return one nested level and restore opener focus; Escape at the root closes a disclosure and restores trigger focus. In inline mode, the root stays visible. `goBack()` performs the same back action from code. A refresh retains a valid keyed path and falls back to the nearest valid ancestor when that path disappears.\n- Tab follows the document order. A disclosure closes when focus leaves it, from its close button or on an outside pointer press; a router navigation closes a disclosure too. Inline mode stays mounted and visible, with normal link navigation.\n- Disclosure mode gives its trigger `aria-expanded` and unique `aria-controls`. Inline mode names the always-visible `<nav>` directly. Disabled entries are skipped by keyboard navigation.\n- App routes use `slice.href()` and plain clicks use `slice.router.navigate()`. Modifier clicks and external links keep browser behaviour; `_blank` gets `noopener noreferrer`. Script/data URLs are rejected.\n- Built-in trigger and close labels have `slice.megaMenu.*` defaults in English and Spanish. Pass `label` (including `slice.t.ref(...)`) for an app-specific label; app dictionaries override defaults.\n\n## Quick preview\n:::component name=\"MegaMenu\"\n{\n  \"label\": \"Explore components\",\n  \"width\": \"640px\",\n  \"columns\": 2,\n  \"items\": [\n    { \"text\": \"Navigation\", \"items\": [{ \"text\": \"Navbar\", \"path\": \"/docs/navigation/navbar\" }, { \"text\": \"DropDown\", \"path\": \"/docs/navigation/dropdown\" }] },\n    { \"text\": \"Layout\", \"items\": [{ \"text\": \"Grid\", \"path\": \"/docs/layout/grid\" }, { \"text\": \"DockLayout\", \"path\": \"/docs/layout/dock-layout\" }] }\n  ]\n}\n:::\n\n## Store departments\n:::script label=\"Store category strip\" expected=\"Six departments in one wide disclosure, with a delivery note and an offers link\"\nconst stage = document.createElement('div');\nstage.style.cssText = 'width:100%;padding:20px 0;';\nconst status = document.createElement('p');\nstatus.textContent = 'Browse a department to see its selection.';\nconst menu = await slice.build('MegaMenu', {\n  label: 'All categories', columns: 6,\n  items: [\n    { text: 'Technology', icon: { name: 'desktop-pc' }, items: [{ text: 'Power and batteries', path: '/catalog/power' }, { text: 'Electronics', path: '/catalog/electronics' }, { text: 'Laptops', path: '/catalog/laptops' }] },\n    { text: 'Accessories', icon: { name: 'clock' }, items: [{ text: 'Mobile accessories', path: '/catalog/mobile' }, { text: 'Headphones', path: '/catalog/headphones' }, { text: 'Watches', path: '/catalog/watches' }] },\n    { text: 'Food and drinks', icon: { name: 'shopping-bag' }, items: [{ text: 'Pantry', path: '/catalog/pantry' }, { text: 'Drinks', path: '/catalog/drinks' }, { text: 'Pet supplies', path: '/catalog/pets' }] },\n    { text: 'Home and kitchen', icon: { name: 'home' }, items: [{ text: 'Furniture', path: '/catalog/furniture' }, { text: 'Kitchen', path: '/catalog/kitchen' }, { text: 'Decor', path: '/catalog/decor' }] },\n    { text: 'Sports', icon: { name: 'star' }, items: [{ text: 'Sports accessories', path: '/catalog/sports' }, { text: 'Outdoor', path: '/catalog/outdoor' }] },\n    { text: 'Personal care', icon: { name: 'heart' }, items: [{ text: 'Beauty', path: '/catalog/beauty' }, { text: 'Daily care', path: '/catalog/care' }] },\n  ],\n  footer: { description: 'Store pickup · home delivery based on your location', text: 'View offers →', path: '/offers' },\n  onSelect: (item, { event }) => { event.preventDefault(); status.textContent = `Selection: ${item.text}`; },\n});\n// Demo only: record the selection without leaving the documentation.\nmenu.addEventListener('click', (event) => { if (event.target.closest('a')) event.preventDefault(); }, true);\nstage.append(menu, status);\nreturn stage;\n:::\n\n## Compose with Navbar\n`Navbar.actions` already accepts nodes. Build MegaMenu, pass it as an action, and let the Navbar own the brand, top-level links and mobile panel. No enriched Navbar API is needed. The MegaMenu panel stays a descendant even while displayed in the browser top layer, so scoped CSS and the Navbar's focus boundary continue to work.\n\n:::script label=\"Product header with grouped navigation\" expected=\"Navbar composes a Solutions MegaMenu and a sign-in Button; both remain available in its mobile drawer\"\nconst solutions = await slice.build('MegaMenu', {\n  label: 'Solutions', width: '720px', columns: 3,\n  items: [\n    { text: 'Build', icon: { name: 'code' }, items: [{ text: 'Web applications', href: 'https://slicejs.com' }, { text: 'Component library', href: 'https://components.slicejs.com' }] },\n    { text: 'Learn', icon: { name: 'book' }, items: [{ text: 'Getting started', path: '/docs/navigation/navbar' }, { text: 'Navigation patterns', path: '/docs/navigation/dropdown' }] },\n    { text: 'Connect', icon: { name: 'users' }, items: [{ text: 'Source code', href: 'https://github.com/VKneider/slicejs-components', target: '_blank' }] },\n  ],\n});\nconst nav = await slice.build('Navbar', {\n  variant: 'surface', brand: { text: 'Northwind', path: '/' },\n  items: [{ text: 'Overview', path: '/' }],\n  actions: [solutions, { value: 'Sign in', variant: 'outlined' }],\n});\nreturn nav;\n:::\n\n## Local actions and reactive data\n:::script label=\"Choose a workspace without navigating\" expected=\"Choose a workspace; an existing Button changes which groups are available\"\nconst stage = document.createElement('div');\nstage.style.cssText = 'display:flex;align-items:start;gap:12px;flex-wrap:wrap';\nconst output = document.createElement('p');\noutput.textContent = 'Choose a workspace';\nconst menu = await slice.build('MegaMenu', {\n  label: 'Workspaces', width: '520px', columns: 2, variant: 'outlined',\n  items: [{ id: 'personal', text: 'Personal', items: [{ text: 'My projects', onClick: () => { output.textContent = 'Personal workspace selected'; } }] }],\n});\nconst add = await slice.build('Button', {\n  value: 'Show team workspace', variant: 'soft',\n  onClick: () => { menu.items = [...menu.items, { id: 'team', text: 'Team', items: [{ text: 'Design team', onClick: () => { output.textContent = 'Team workspace selected'; } }] }]; },\n});\nstage.append(menu, add, output);\nreturn stage;\n:::\n\n## Lifecycle notes\nThe component owns its Icon children, global pointer/scroll/resize listeners and ResizeObserver; all are released in `beforeDestroy()`, including icons built during a late refresh. Disclosure panels use a manual native popover and retain the component's normal document position; inline panels use normal document flow. Neither mode moves the panel into `document.body`. Destroy it with `slice.controller.destroyComponent`, as with every Slice component.\n\n:::related\n- [Navbar](/docs/navigation/navbar) - The header and its mobile navigation shell.\n- [DropDown](/docs/navigation/dropdown) - Commands, choices and nested submenus.\n- [SideMenu](/docs/navigation/side-menu) - Persistent side navigation.\n:::\n\n\n## Visual layouts with images\nThese examples use local SVG illustrations from `/images/mega-menu/`. They are docs assets, not a requirement of the component; an app supplies its own image URLs.\n\n:::script label=\"Categories with image headers\" expected=\"Three image-led groups, descriptions and link badges\"\nconst menu = await slice.build('MegaMenu', {\n  label: 'Explore departments', variant: 'soft', columns: 3, width: '960px',\n  items: [\n    { id: 'tech', text: 'Technology', image: '/images/mega-menu/technology.svg', imageAlt: 'Laptop illustration', description: 'For work and play', items: [\n      { text: 'Laptops', path: '/catalog/laptops', description: 'Find your everyday computer', badge: 'New' },\n      { text: 'Accessories', path: '/catalog/accessories' },\n    ] },\n    { id: 'home', text: 'Home', image: '/images/mega-menu/home.svg', imageAlt: 'House illustration', items: [\n      { text: 'Furniture', path: '/catalog/furniture' }, { text: 'Kitchen', path: '/catalog/kitchen' },\n    ] },\n    { id: 'outdoors', text: 'Outdoors', image: '/images/mega-menu/outdoors.svg', imageAlt: 'Mountain illustration', items: [\n      { text: 'Camping', path: '/catalog/camping' }, { text: 'Sports', path: '/catalog/sports' },\n    ] },\n  ],\n});\nreturn menu;\n:::\n\n:::script label=\"Featured layout reuses Card\" expected=\"Navigation groups on the left and a real Card with its own image and action on the right\"\nconst campaign = await slice.build('Card', {\n  title: 'A place for your next idea', text: 'Discover the new creative collection.',\n  image: '/images/mega-menu/technology.svg', imageAlt: 'Laptop illustration',\n  actions: [{ value: 'Explore collection', onClick: () => {} }],\n});\nconst menu = await slice.build('MegaMenu', {\n  label: 'Discover', layout: 'featured', featured: campaign, width: '960px', columns: 2,\n  items: [\n    { text: 'Products', items: [{ text: 'New arrivals', path: '/products/new', badge: 'New' }, { text: 'Best sellers', path: '/products/popular', description: 'The favourites of our community' }] },\n    { text: 'Resources', items: [{ text: 'Buying guides', path: '/guides' }, { text: 'Support', path: '/support' }] },\n  ],\n  footer: { description: 'New collections every season', text: 'View everything →', path: '/products' },\n});\nreturn menu;\n:::\n\n:::script label=\"Always-visible sidebar categories with nested navigation\" expected=\"The inline panel is visible without a trigger click; category and nested navigation changes keep the same panel height\"\nreturn await slice.build('MegaMenu', {\n  label: 'Browse catalogue', mode: 'inline', layout: 'sidebar', width: '100%', activeGroup: 'tech',\n  items: [\n    { id: 'tech', text: 'Technology', description: 'Choose a category to explore', image: '/images/mega-menu/technology.svg', imageAlt: '', items: [\n      { id: 'computers', text: 'Computers', description: 'Explore by format', items: [\n        { id: 'laptops', text: 'Laptops', items: [{ text: 'Ultrabooks', path: '/catalog/ultrabooks' }, { text: 'Gaming laptops', path: '/catalog/gaming' }] },\n        { text: 'Desktops', path: '/catalog/desktops' },\n      ] },\n      { text: 'Phones', path: '/catalog/phones', badge: 'Popular' },\n    ] },\n    { id: 'home', text: 'Home', image: '/images/mega-menu/home.svg', imageAlt: '', items: [{ text: 'Furniture', path: '/catalog/furniture' }, { text: 'Kitchen', path: '/catalog/kitchen' }] },\n    { id: 'outdoors', text: 'Outdoors', image: '/images/mega-menu/outdoors.svg', imageAlt: '', items: [{ text: 'Camping', path: '/catalog/camping' }] },\n  ],\n});\n:::\n";
    if (true) {
      await this.setupCopyButton();
    }
      {
         const container = this.querySelector('[data-block-id="doc-block-1"]');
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
            const left = await buildSide({"title":"MegaMenu","tone":"success","html":"<p>Several groups of destinations should be visible together, arranged in columns. The same disclosure can live in a Navbar action area or a separate category strip.</p>"});
            const right = await buildSide({"title":"Related components","tone":"danger","html":"<p>Use Navbar for the overall header, DropDown for commands or nested submenus, and SideMenu for persistent side navigation. MegaMenu is a navigation disclosure, not a form value or a modal dialog.</p>"});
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
         const container = this.querySelector('[data-block-id="doc-block-2"]');
         if (container) {
            let props = {};
            if ("{\n  \"label\": \"Explore components\",\n  \"width\": \"640px\",\n  \"columns\": 2,\n  \"items\": [\n    { \"text\": \"Navigation\", \"items\": [{ \"text\": \"Navbar\", \"path\": \"/docs/navigation/navbar\" }, { \"text\": \"DropDown\", \"path\": \"/docs/navigation/dropdown\" }] },\n    { \"text\": \"Layout\", \"items\": [{ \"text\": \"Grid\", \"path\": \"/docs/layout/grid\" }, { \"text\": \"DockLayout\", \"path\": \"/docs/layout/dock-layout\" }] }\n  ]\n}") {
               try {
                  props = JSON.parse("{\n  \"label\": \"Explore components\",\n  \"width\": \"640px\",\n  \"columns\": 2,\n  \"items\": [\n    { \"text\": \"Navigation\", \"items\": [{ \"text\": \"Navbar\", \"path\": \"/docs/navigation/navbar\" }, { \"text\": \"DropDown\", \"path\": \"/docs/navigation/dropdown\" }] },\n    { \"text\": \"Layout\", \"items\": [{ \"text\": \"Grid\", \"path\": \"/docs/layout/grid\" }, { \"text\": \"DockLayout\", \"path\": \"/docs/layout/dock-layout\" }] }\n  ]\n}");
               } catch (error) {
                  console.warn('Invalid component props JSON:', error);
               }
            }
            const component = await slice.build('MegaMenu', props);
            container.appendChild(component);
         }
       }
      {
         const container = this.querySelector('[data-block-id="doc-block-6"]');
         if (container) {
            const items = [{"title":"Navbar","path":"/docs/navigation/navbar","text":"The header and its mobile navigation shell."},{"title":"DropDown","path":"/docs/navigation/dropdown","text":"Commands, choices and nested submenus."},{"title":"SideMenu","path":"/docs/navigation/side-menu","text":"Persistent side navigation."}];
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
         const container = this.querySelector('[data-block-id="doc-block-10"]');
         if (container) {
            let props = {};
            if ("{\"props\":[{\"path\":\"label\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"items\",\"type\":\"array\",\"required\":false,\"default\":\"[]\",\"allowedValues\":[]},{\"path\":\"layout\",\"type\":\"string\",\"required\":false,\"default\":\"columns\",\"allowedValues\":[\"columns\",\"featured\",\"sidebar\"]},{\"path\":\"mode\",\"type\":\"string\",\"required\":false,\"default\":\"disclosure\",\"allowedValues\":[\"disclosure\",\"inline\"]},{\"path\":\"featured\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"activeGroup\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"onGroupChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"footer\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"open\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"disabled\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"columns\",\"type\":\"number\",\"required\":false,\"default\":\"0\",\"allowedValues\":[]},{\"path\":\"width\",\"type\":\"string\",\"required\":false,\"default\":\"1120px\",\"allowedValues\":[]},{\"path\":\"align\",\"type\":\"string\",\"required\":false,\"default\":\"start\",\"allowedValues\":[\"start\",\"center\",\"end\"]},{\"path\":\"variant\",\"type\":\"string\",\"required\":false,\"default\":\"ghost\",\"allowedValues\":[\"ghost\",\"outlined\",\"soft\"]},{\"path\":\"size\",\"type\":\"string\",\"required\":false,\"default\":\"md\",\"allowedValues\":[\"sm\",\"md\"]},{\"path\":\"customColor\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"closeOnSelect\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"onSelect\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onOpen\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onClose\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}") {
               try {
                  props = JSON.parse("{\"props\":[{\"path\":\"label\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"items\",\"type\":\"array\",\"required\":false,\"default\":\"[]\",\"allowedValues\":[]},{\"path\":\"layout\",\"type\":\"string\",\"required\":false,\"default\":\"columns\",\"allowedValues\":[\"columns\",\"featured\",\"sidebar\"]},{\"path\":\"mode\",\"type\":\"string\",\"required\":false,\"default\":\"disclosure\",\"allowedValues\":[\"disclosure\",\"inline\"]},{\"path\":\"featured\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"activeGroup\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"onGroupChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"footer\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"open\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"disabled\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"columns\",\"type\":\"number\",\"required\":false,\"default\":\"0\",\"allowedValues\":[]},{\"path\":\"width\",\"type\":\"string\",\"required\":false,\"default\":\"1120px\",\"allowedValues\":[]},{\"path\":\"align\",\"type\":\"string\",\"required\":false,\"default\":\"start\",\"allowedValues\":[\"start\",\"center\",\"end\"]},{\"path\":\"variant\",\"type\":\"string\",\"required\":false,\"default\":\"ghost\",\"allowedValues\":[\"ghost\",\"outlined\",\"soft\"]},{\"path\":\"size\",\"type\":\"string\",\"required\":false,\"default\":\"md\",\"allowedValues\":[\"sm\",\"md\"]},{\"path\":\"customColor\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"closeOnSelect\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"onSelect\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onOpen\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onClose\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}");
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
      () => slice.build("Card", props),
      () => slice.build("MegaMenu", props),
      () => slice.build("Navbar", props)
    ];
  }
}

customElements.define('slice-megamenudocumentation', MegaMenuDocumentation);
