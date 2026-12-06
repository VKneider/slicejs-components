---
title: MegaMenu
route: /docs/navigation/mega-menu
navLabel: MegaMenu
section: Navigation
group: Core
order: 35
description: A responsive grouped-navigation panel with disclosure or always-visible inline mode, nested pages, stable sidebar layouts, native anchors and keyboard support.
component: MegaMenuDocumentation
generate: true
tags: [navigation, mega-menu, categories, navbar, disclosure]
---

# MegaMenu

## Overview
`MegaMenu` renders a wide panel of navigation groups: a catalogue's departments, a product site's solutions or a documentation directory. Its default `disclosure` mode includes the native trigger button itself, so no extra button is required. Use `inline` mode when the panel should already be visible. Each group has a title, an optional Icon and a list of links; a footer can carry a note and a destination or action.

## When to use it
:::compare left="MegaMenu" right="Related components"
Several groups of destinations should be visible together, arranged in columns. The same disclosure can live in a Navbar action area or a separate category strip.
---
Use Navbar for the overall header, DropDown for commands or nested submenus, and SideMenu for persistent side navigation. MegaMenu is a navigation disclosure, not a form value or a modal dialog.
:::

## API and behavior
- `mode` controls the presentation: `disclosure` (default) renders the MegaMenu's own native trigger button and opens the panel on activation; `inline` renders the navigation panel directly with no trigger or close button. Inline mode is useful for a category strip or an always-available documentation directory.
- `layout` arranges the panel: `columns` (default), `featured` (groups with a separate content area) or `sidebar` (category selectors beside the active group). `variant` and `size` style only the disclosure trigger.
- `featured` accepts a Node or an already-built Slice component, such as Card. It is moved into the menu, preserved when the layout changes and destroyed when replaced or when the menu is destroyed. Build it with `await slice.build(...)`; do not pass HTML strings. A composite is owned as a unit: assigning its own descendant as its replacement is ignored, preserving that subtree.
- Groups can include `image` (URL), `imageAlt` and `description`. An image keeps its aspect ratio while loading; on error it is hidden and the category label remains. Treat decorative images as `imageAlt: ""`.
- Link entries may include `description`, a plain-text `badge`, and recursively nested `items`. Selecting a branch advances inside the same panel, with Back and a breadcrumb. Actions take precedence over nested items; leaf selections use the original navigation/callback contract. Empty branches show an explicit empty state.
- `activeGroup` selects a sidebar group by `id` (or text). Empty/missing values select the first available group. `selectGroup(key)` switches it; `onGroupChange(group)` reports user selections.
- `items` contains groups: `{ id, text, icon: { name }, items: [...] }`. Links use `{ id, text, path }` for an app route, or `{ text, href, target }` for another URL. `hidden` omits a group or entry; `disabled` disables an entry. Empty data leaves the disclosure available with no groups.
- An entry with `onClick(item, { group, event })` is a button action and takes precedence over its destination. `callback` is also accepted. An entry without a destination may be handled by `onSelect`; otherwise it is disabled.
- `onSelect(item, { group, event })` observes activation; footer actions pass `group: null`. `closeOnSelect` defaults to true. `onOpen()` and `onClose()` run once per visible transition, never during destruction.
- `footer` is `{ description, text, path }` (or `href`, `target`, `onClick`). Set it to `null` to remove it. All content is text, never interpreted as HTML.
- At 700px and below, featured content moves below the groups and sidebar selectors become a horizontal scrollable row. Nested pages fit inside the same viewport-bounded panel on both desktop and mobile.
- `columns: 0` fits as many columns as space allows (up to six). A number from 1–6 sets the maximum. Columns wrap on smaller screens; at 520px and below groups stack in one column with touch-sized links.
- `width` is a CSS width, capped at the viewport. `align` is `start`, `center` or `end`, with start/end following the writing direction. The panel flips above the trigger when space below is insufficient, and scrolls inside the available height.
- `variant` styles the trigger: `ghost`, `outlined`, `soft`. `size` is `sm` or `md`. Theme tokens provide colours; `customColor: { background, text, accent }` overrides one instance and `null` clears the override. These props still configure the panel palette, while the trigger appearance is relevant only in `disclosure` mode.
- All props have setters. Groups and links with stable `id` are reused during an `items` update, preserving focus. IDs must be unique within their level; omit them to use title/destination as the identity.
- `open`, `openMenu()`, `closeMenu(restoreFocus = false)` and `toggleMenu()` control a disclosure. `open: true` takes effect when it is mounted. They do not hide an inline panel. `disabled` closes and disables a disclosure trigger; it does not turn an always-visible inline panel into hidden navigation.
- Sidebar panels reserve a stable body height with `--slice-mega-menu-body-height`. Category changes and nested drilldown pages therefore stay on the same visual plane instead of producing abrupt size jumps.

## Keyboard and accessibility
This is a named `<nav>` containing native lists, anchors and buttons. It does not claim ARIA menu semantics or trap focus.
- In disclosure mode, click, Enter or Space toggles the component's own trigger. ArrowDown opens at the first enabled destination; ArrowUp opens at the last. There is no separate button API to wire up.
- Inside the destinations, ArrowUp/ArrowDown move between enabled entries, Home/End go to the first/last, and ArrowRight enters a branch. Back, ArrowLeft or Escape return one nested level and restore opener focus; Escape at the root closes a disclosure and restores trigger focus. In inline mode, the root stays visible. `goBack()` performs the same back action from code. A refresh retains a valid keyed path and falls back to the nearest valid ancestor when that path disappears.
- Tab follows the document order. A disclosure closes when focus leaves it, from its close button or on an outside pointer press; a router navigation closes a disclosure too. Inline mode stays mounted and visible, with normal link navigation.
- Disclosure mode gives its trigger `aria-expanded` and unique `aria-controls`. Inline mode names the always-visible `<nav>` directly. Disabled entries are skipped by keyboard navigation.
- App routes use `slice.href()` and plain clicks use `slice.router.navigate()`. Modifier clicks and external links keep browser behaviour; `_blank` gets `noopener noreferrer`. Script/data URLs are rejected.
- Built-in trigger and close labels have `slice.megaMenu.*` defaults in English and Spanish. Pass `label` (including `slice.t.ref(...)`) for an app-specific label; app dictionaries override defaults.

## Quick preview
:::component name="MegaMenu"
{
  "label": "Explore components",
  "width": "640px",
  "columns": 2,
  "items": [
    { "text": "Navigation", "items": [{ "text": "Navbar", "path": "/docs/navigation/navbar" }, { "text": "DropDown", "path": "/docs/navigation/dropdown" }] },
    { "text": "Layout", "items": [{ "text": "Grid", "path": "/docs/layout/grid" }, { "text": "DockLayout", "path": "/docs/layout/dock-layout" }] }
  ]
}
:::

## Store departments
:::script label="Store category strip" expected="Six departments in one wide disclosure, with a delivery note and an offers link"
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
:::

## Compose with Navbar
`Navbar.actions` already accepts nodes. Build MegaMenu, pass it as an action, and let the Navbar own the brand, top-level links and mobile panel. No enriched Navbar API is needed. The MegaMenu panel stays a descendant even while displayed in the browser top layer, so scoped CSS and the Navbar's focus boundary continue to work.

:::script label="Product header with grouped navigation" expected="Navbar composes a Solutions MegaMenu and a sign-in Button; both remain available in its mobile drawer"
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
:::

## Local actions and reactive data
:::script label="Choose a workspace without navigating" expected="Choose a workspace; an existing Button changes which groups are available"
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
:::

## Lifecycle notes
The component owns its Icon children, global pointer/scroll/resize listeners and ResizeObserver; all are released in `beforeDestroy()`, including icons built during a late refresh. Disclosure panels use a manual native popover and retain the component's normal document position; inline panels use normal document flow. Neither mode moves the panel into `document.body`. Destroy it with `slice.controller.destroyComponent`, as with every Slice component.

:::related
- [Navbar](/docs/navigation/navbar) - The header and its mobile navigation shell.
- [DropDown](/docs/navigation/dropdown) - Commands, choices and nested submenus.
- [SideMenu](/docs/navigation/side-menu) - Persistent side navigation.
:::


## Visual layouts with images
These examples use local SVG illustrations from `/images/mega-menu/`. They are docs assets, not a requirement of the component; an app supplies its own image URLs.

:::script label="Categories with image headers" expected="Three image-led groups, descriptions and link badges"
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
:::

:::script label="Featured layout reuses Card" expected="Navigation groups on the left and a real Card with its own image and action on the right"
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
:::

:::script label="Always-visible sidebar categories with nested navigation" expected="The inline panel is visible without a trigger click; category and nested navigation changes keep the same panel height"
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
:::
