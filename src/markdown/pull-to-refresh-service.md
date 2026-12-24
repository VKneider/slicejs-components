---
title: PullToRefreshService
route: /docs/services/pull-to-refresh-service
navLabel: PullToRefreshService
section: Services
group: Interaction
order: 67
description: Headless pull-to-refresh service that attaches to any scrollable container with rubber-band physics, async refresh locking, and an optional lightweight indicator.
component: PullToRefreshServiceDocumentation
generate: true
tags: [service, pull-to-refresh, mobile, touch, scroll, gesture, headless, feed]
---

# PullToRefreshService

## Overview

`PullToRefreshService` is a headless interaction service (following the same pattern as `DragDropService` and `InfiniteScrollService`) that adds mobile pull-to-refresh behavior to any scrollable container without duplicating gesture math. Use it with its lightweight built-in indicator for a quick drop-in, or pass `indicator: false` and drive your own custom UI from `onPull({ distance, progress, state })`.

```javascript title="Attach pull-to-refresh to a feed container"
const ptr = await slice.build('PullToRefreshService', { singleton: true });

ptr.attach(this.$feed, {
   owner: this,
   threshold: 72,
   onPull: ({ progress, state }) => this.updateCustomHeader(progress, state),
   onRefresh: async () => {
      await this.reloadMessages();
   },
});
```

## API

- `attach(container, options?) -> { detach(), refresh() }` — binds pointer-based pull-to-refresh to `container` (only engages when `scrollTop <= 0`).
  - `onRefresh({ container })` — async callback executed when released past `threshold`; concurrent refreshes are blocked until it resolves.
  - `onPull({ distance, progress, state, container })` — live telemetry on every move (`progress` in `0..1`, `state` in `'idle' | 'pulling' | 'ready' | 'refreshing' | 'done'`).
  - `indicator` — `true` (default) mounts a lightweight localized indicator; `false` keeps the service 100% headless.
  - `owner` — Slice component instance for automatic pruning when destroyed.
- `detach(container)` — removes listeners and any injected indicator from `container`.
- `activeCount` — count of currently attached containers.
- `beforeDestroy()` — detaches all containers synchronously.

## Prop Scenarios

:::script label="Scrollable feed with pull-to-refresh" expected="Drag down from the top of the feed (or click Simulate Refresh) to reload items with rubber-band physics"
const ptr = await slice.build('PullToRefreshService', { sliceId: 'demo-ptr-feed', threshold: 60 });

const wrap = document.createElement('div');
wrap.style.cssText = 'display:flex;flex-direction:column;gap:10px;max-width:440px;width:100%;';

const feed = document.createElement('div');
feed.style.cssText = 'height:220px;overflow-y:auto;border-radius:14px;border:1px solid var(--medium-color);background:var(--primary-background-color);touch-action:pan-y;user-select:none;cursor:grab;';

let count = 1;
const renderItems = () => {
   const list = feed.querySelector('.ptr-demo-items') || document.createElement('div');
   list.className = 'ptr-demo-items';
   list.style.cssText = 'display:flex;flex-direction:column;gap:8px;padding:12px;';
   list.textContent = '';
   for (let i = 0; i < 4; i++) {
      const item = document.createElement('div');
      item.style.cssText = 'padding:10px 12px;border-radius:10px;background:var(--secondary-background-color);border:1px solid var(--medium-color);font-size:.86rem;';
      item.textContent = `Feed batch #${count} · Update ${i + 1}`;
      list.appendChild(item);
   }
   if (!list.parentNode) feed.appendChild(list);
};
renderItems();

const handle = ptr.attach(feed, {
   onRefresh: async () => {
      await new Promise((r) => setTimeout(r, 600));
      count += 1;
      renderItems();
   },
});

const simBtn = await slice.build('Button', {
   value: 'Trigger refresh()',
   variant: 'outlined',
   onClick: () => handle.refresh(),
});

wrap.append(feed, simBtn);
return wrap;
:::

## Best Practices

- Set `indicator: false` when you want to animate a custom brand logo, skeleton, or progress ring using the `progress` (`0..1`) value from `onPull`.
- Pass `owner: this` when attaching inside a Slice component so bindings clean up automatically if the component is destroyed.

:::related
InfiniteScrollService, GestureService, DragDropService, DataList
:::
