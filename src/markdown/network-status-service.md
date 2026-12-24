---
title: NetworkStatusService
route: /docs/services/network-status-service
navLabel: NetworkStatusService
section: Services
group: Networking
order: 33
description: Reactive connectivity monitor, real HTTP reachability probes, and an offline task queue with automatic reconnect flushing.
component: NetworkStatusServiceDocumentation
generate: true
tags: [service, network, offline, online, connectivity, queue, ping, sync, toast]
---

# NetworkStatusService

## Overview

`NetworkStatusService` tracks browser connectivity (`online`, `offline`, and Network Information API metrics), verifies real reachability with cache-busted HTTP probes, and queues deferred tasks while offline so they flush automatically once the connection returns.

```javascript title="Build once as a singleton"
const net = await slice.build('NetworkStatusService', {
   singleton: true,
   pingUrl: '/health',
   notifyToast: true,
});
```

```javascript title="Watch status and queue offline work"
net.watch(this, (status) => {
   this.$banner.hidden = status.online;
});

await net.enqueue(() => fetch('/api/draft', { method: 'POST', body }), {
   key: 'save-draft',
   retries: 2,
});
```

## API

- `getStatus()` — returns `{ online, status, effectiveType, downlink, rtt, saveData, pendingCount, lastChangedAt, lastCheckedAt }`.
- `online` / `offline` / `status` — reactive getters (`status` is `'online'`, `'slow'`, or `'offline'`).
- `watch(component, callback, { immediate })` or `watch(callback, { immediate })` — subscribes to status changes and returns an unsubscribe function. Passing a Slice component auto-prunes the subscription when that component is destroyed.
- `checkNow(url?) -> Promise<Snapshot>` — runs a real `HEAD`/`GET` reachability probe with an `AbortController` timeout (or re-reads `navigator.onLine` if no URL is configured).
- `startPolling(intervalMs?)` / `stopPolling()` — starts or stops periodic reachability checks.
- `enqueue(task, { key?, runIfOnline?, retries?, queueOnError? }) -> Promise<any>` — executes immediately when online, or queues while offline. Tasks sharing the same `key` replace older queued entries so only the latest payload runs on reconnect.
- `flush() -> Promise<{ total, succeeded, failed, remaining, results }>` — drains queued tasks sequentially while online.
- `clearQueue() -> number` — discards all pending tasks safely.
- `beforeDestroy()` — removes `window` and `navigator.connection` listeners, stops polling, aborts any in-flight probe, and clears watchers and pending tasks.

### Slice Events & Context Sync

Every connectivity change emits global events through `slice.events`:

- `network:change` — emitted on any connectivity or Network Information change.
- `network:online` — emitted when transitioning from offline to online.
- `network:offline` — emitted when transitioning from online to offline.
- `network:flush` — emitted after the offline queue completes a flush pass.

Pass `context` and `contextPath` (default `'network'`) to mirror the status snapshot into a `slice.context` store automatically.

## Prop Scenarios

:::script label="Live status monitor and offline queue" expected="Toggle offline mode to queue actions, deduplicate by key, and watch them auto-flush when back online"
const net = await slice.build('NetworkStatusService', {
   sliceId: 'demo-net-queue',
   autoFlush: true,
});

const badge = document.createElement('div');
badge.style.cssText = 'display:inline-flex;align-items:center;gap:8px;padding:6px 12px;border-radius:999px;font-size:.85rem;font-weight:600;border:1px solid var(--medium-color);margin-bottom:12px;';

const logBox = document.createElement('pre');
logBox.style.cssText = 'margin:10px 0 0;padding:10px 12px;border-radius:8px;background:var(--secondary-background-color);border:1px solid var(--medium-color);font-size:.8rem;line-height:1.45;max-height:150px;overflow:auto;color:var(--font-primary-color);';

const entries = [];
const appendLog = (line) => {
   entries.unshift(`[${new Date().toLocaleTimeString()}] ${line}`);
   logBox.textContent = entries.slice(0, 8).join('\n');
};

const renderBadge = (s) => {
   const color = s.online ? 'var(--success-color)' : 'var(--danger-color)';
   badge.style.borderColor = color;
   badge.style.color = color;
   badge.textContent = `${s.online ? 'ONLINE' : 'OFFLINE'} · status: ${s.status} · queued: ${s.pendingCount}`;
};

net.watch((s) => renderBadge(s));

let counter = 0;
const controls = document.createElement('div');
controls.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';

controls.appendChild(await slice.build('Button', {
   value: 'Simulate Offline',
   variant: 'outlined',
   onClick: () => {
      window.dispatchEvent(new Event('offline'));
      appendLog('Simulated browser offline event.');
   },
}));

controls.appendChild(await slice.build('Button', {
   value: 'Enqueue Draft Save',
   onClick: () => {
      const version = ++counter;
      appendLog(`Enqueued draft v${version} (key: "draft").`);
      net.enqueue(async () => {
         appendLog(`Executed draft v${version}!`);
         return version;
      }, { key: 'draft' });
      renderBadge(net.getStatus());
   },
}));

controls.appendChild(await slice.build('Button', {
   value: 'Simulate Online (Auto-Flush)',
   onClick: () => {
      window.dispatchEvent(new Event('online'));
      appendLog('Simulated browser online event — draining queue...');
   },
}));

const wrap = document.createElement('div');
wrap.appendChild(badge);
wrap.appendChild(controls);
wrap.appendChild(logBox);
return wrap;
:::

:::script label="On-demand reachability check" expected="Run checkNow() to inspect the current connectivity snapshot and timestamp"
const net = await slice.build('NetworkStatusService', {
   sliceId: 'demo-net-check',
});

const pre = document.createElement('pre');
pre.style.cssText = 'margin:10px 0 0;padding:10px 12px;border-radius:8px;background:var(--secondary-background-color);border:1px solid var(--medium-color);font-size:.8rem;color:var(--font-primary-color);';
pre.textContent = JSON.stringify(net.getStatus(), null, 2);

const btn = await slice.build('Button', {
   value: 'Run checkNow()',
   onClick: async () => {
      const snapshot = await net.checkNow();
      pre.textContent = JSON.stringify(snapshot, null, 2);
   },
});

const wrap = document.createElement('div');
wrap.appendChild(btn);
wrap.appendChild(pre);
return wrap;
:::

## Best Practices

- Build `NetworkStatusService` once with `{ singleton: true }` at app startup so every view shares the same connectivity state and offline queue.
- Pass `this` as the first argument to `watch(this, fn)` inside visual components so subscriptions are pruned automatically when the component is destroyed.
- Use `key` on `enqueue(task, { key: 'save-profile' })` for idempotent saves so repeated offline edits collapse into a single request on reconnect.

:::tip
`navigator.onLine` can still report `true` when the device is connected to a Wi-Fi router without upstream internet. Configure `pingUrl` pointing to a lightweight same-origin endpoint (such as `/health`) and call `checkNow()` before critical operations.
:::

:::note
**Choosing between `NetworkStatusService` and `TaskQueueService`:** Use `NetworkStatusService.enqueue(task, { key })` as a lightweight, in-memory shortcut when you only need to run an action immediately or collapse repeated offline edits (such as auto-saving a draft) until reconnect. For concurrency limits, priorities, exponential backoff, or durable persistence across page reloads, use [TaskQueueService](/docs/services/task-queue-service) with `pauseWhenOffline: true` — it automatically listens to `network:offline` and `network:online` emitted by `NetworkStatusService`.
:::

## Common Pitfalls

- **Waiting on `checkNow()` inside `init()`**: Never `await` network probes during route initialization; let the page mount immediately and react via `watch()`.
- **Using non-idempotent tasks with `retries`**: Only set `retries > 0` on tasks that are safe to repeat if a previous attempt timed out after reaching the server.

:::related
TaskQueueService, FetchManager, QueryService, RealtimeService, ToastProvider
:::
