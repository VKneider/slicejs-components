---
title: SwipeActionItem
route: /docs/layout/swipe-action-item
navLabel: SwipeActionItem
section: Layout
group: Containers
order: 27
description: Mobile swipeable list row with left/right action trays, rubber-band drag, full-swipe primary action, and list-group coordination.
component: SwipeActionItemDocumentation
generate: true
tags: [visual, swipe, mobile, list, actions, touch, drawer, row]
---

# SwipeActionItem

## Overview

`SwipeActionItem` brings native mobile swipe-to-act rows (like iOS Mail, WhatsApp, or Gmail) to Slice.js lists. Users can drag horizontally to reveal left or right action trays, perform a full-swipe to trigger the primary action immediately, or use Left/Right arrow keys on desktop.

```javascript title="Build a swipeable inbox row"
const row = await slice.build('SwipeActionItem', {
   group: 'inbox',
   content: 'Quarterly roadmap review',
   leftActions: [{ id: 'archive', label: 'Archive', tone: 'success' }],
   rightActions: [
      { id: 'mute', label: 'Mute', tone: 'warning' },
      { id: 'delete', label: 'Delete', tone: 'danger' },
   ],
   onAction: ({ action, fullSwipe }) => handleRowAction(action.id, fullSwipe),
});
```

## API

- `open(side)` — programmatically opens `'left'` or `'right'` tray.
- `close()` — snaps the row back to neutral.
- `setContent(nodeOrText)` — updates the row surface content.
- `openSide` — currently open side (`'left'`, `'right'`, or `null`).

## Prop Scenarios

:::script label="Coordinated swipeable list" expected="Drag any row left or right (or focus and press Arrow keys). Opening one row closes the others."
const status = document.createElement('p');
status.style.cssText = 'margin:0 0 10px;font-size:.85rem;color:var(--font-secondary-color);';
status.textContent = 'Swipe a row left or right to trigger an action.';

const list = document.createElement('div');
list.style.cssText = 'display:flex;flex-direction:column;gap:8px;max-width:440px;';

const messages = [
   'Deploy v2.2 to staging',
   'Review PinInput & NetworkStatusService PR',
   'Mobile gesture testing checklist',
];

for (const msg of messages) {
   const row = await slice.build('SwipeActionItem', {
      group: 'demo-inbox',
      content: msg,
      leftActions: [{ id: 'archive', label: 'Archive', tone: 'success' }],
      rightActions: [
         { id: 'snooze', label: 'Snooze', tone: 'warning' },
         { id: 'delete', label: 'Delete', tone: 'danger' },
      ],
      onAction: ({ action, fullSwipe }) => {
         status.textContent = `Triggered "${action.label}" on "${msg}"${fullSwipe ? ' (full-swipe)' : ''}`;
      },
   });
   list.appendChild(row);
}

const wrap = document.createElement('div');
wrap.append(status, list);
return wrap;
:::

## Best Practices

- Assign the same `group` string to sibling rows in a list so only one row stays open at a time.
- Limit each side to 1–3 concise actions so trays fit comfortably on narrow mobile viewports.

:::related
DataList, Modal, GestureService, ConfirmActionModal
:::
