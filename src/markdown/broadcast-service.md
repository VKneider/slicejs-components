---
title: BroadcastService
route: /docs/services/broadcast-service
navLabel: BroadcastService
section: Services
group: Networking
order: 34
description: Cross-tab messaging and Slice context synchronization using BroadcastChannel with automatic localStorage storage-event fallback.
component: BroadcastServiceDocumentation
generate: true
tags: [service, broadcast, tabs, sync, channel, context, messaging, storage]
---

# BroadcastService

## Overview

`BroadcastService` keeps multiple open browser tabs of your Slice.js app in sync without a server round-trip. Use it to propagate logout events, theme switches, shopping cart updates, or `slice.context` patches across tabs. It uses the native `BroadcastChannel` API when available and falls back automatically to `window` `storage` events.

```javascript title="Broadcast logout and sync a context across tabs"
const bus = await slice.build('BroadcastService', {
   singleton: true,
   channel: 'my-app',
   context: 'session',
   contextKeys: ['theme', 'locale'],
});

bus.on('auth:logout', this, () => slice.router.navigate('/login'));
bus.post('auth:logout', { reason: 'user-clicked' });
```

## API

- `post(type, payload?) -> boolean` — broadcasts a typed message to all other tabs on the same `channel` (never echoes back to the sender).
- `on(type, componentOrFn, fn?) -> unsubscribe` — subscribes to a message `type` or `'*'` for all messages. Passing a Slice component as the second argument auto-prunes the listener when the component is destroyed.
- `syncContext(contextName, keys?) -> unsubscribe` — mirrors incoming context patches into `slice.context.patch(contextName, ...)`.
- `broadcastContext(contextName, patch) -> boolean` — patches local `slice.context` and broadcasts the same patch to other tabs.
- `tabId` — unique identifier for the current tab instance.
- `transport` — active transport (`'broadcast-channel'`, `'storage'`, or `'none'`).
- `listenerCount` — number of active subscriptions.
- `beforeDestroy()` — closes the channel and removes all listeners synchronously.

## Prop Scenarios

:::script label="Two-peer channel simulation" expected="Click any action button to broadcast a message from Tab A to Tab B over a real BroadcastChannel"
const tabA = await slice.build('BroadcastService', { sliceId: 'demo-bc-a', channel: 'docs-demo-bus' });
const tabB = await slice.build('BroadcastService', { sliceId: 'demo-bc-b', channel: 'docs-demo-bus' });

const wrap = document.createElement('div');
wrap.style.cssText = 'display:flex;flex-direction:column;gap:12px;max-width:520px;width:100%;';

const log = document.createElement('div');
log.style.cssText = 'padding:12px 14px;border-radius:12px;border:1px solid var(--medium-color);background:var(--secondary-background-color);font-family:monospace;font-size:.82rem;min-height:76px;display:flex;flex-direction:column;gap:4px;';
log.textContent = `Transport: ${tabA.transport} · Waiting for messages…`;

const lines = [];
tabB.on('*', (payload, meta) => {
   lines.unshift(`[Tab B ← ${meta.type}] ${JSON.stringify(payload)}`);
   log.textContent = lines.slice(0, 4).join('\n');
   log.style.whiteSpace = 'pre-line';
});

const row = document.createElement('div');
row.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';

const btnTheme = await slice.build('Button', {
   value: 'Sync Theme',
   variant: 'outlined',
   onClick: () => tabA.post('theme:change', { theme: 'DARK' }),
});
const btnCart = await slice.build('Button', {
   value: 'Update Cart (+1)',
   variant: 'outlined',
   onClick: () => tabA.post('cart:updated', { items: Math.floor(Math.random() * 9) + 1 }),
});
const btnLogout = await slice.build('Button', {
   value: 'Broadcast Logout',
   variant: 'danger',
   onClick: () => tabA.post('auth:logout', { reason: 'manual' }),
});

row.append(btnTheme, btnCart, btnLogout);
wrap.append(row, log);
return wrap;
:::

## Best Practices

- Use a descriptive `channel` name (for example `'acme-dashboard'`) so unrelated apps on the same origin do not collide.
- Pass `contextKeys` when calling `syncContext()` to avoid replicating ephemeral UI state across tabs.

:::related
NetworkStatusService, RealtimeService, StorageManager
:::
