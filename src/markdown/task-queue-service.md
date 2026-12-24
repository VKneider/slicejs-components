---
title: TaskQueueService
route: /docs/services/task-queue-service
navLabel: TaskQueueService
section: Services
group: Networking
order: 35
description: Generic asynchronous operation queue with concurrency limits, priority ordering, exponential backoff retries, optional offline pause, and pluggable persistence.
component: TaskQueueServiceDocumentation
generate: true
tags: [service, queue, tasks, async, concurrency, retry, backoff, offline, sync, storage]
---

# TaskQueueService

## Overview

`TaskQueueService` is a generic asynchronous operation queue you can reuse across any workflow—API mutations, file uploads, background sync, batch processing, or offline outboxes. It runs in memory by default and accepts any pluggable `{ load, save }` persistence adapter (such as `StorageService` or `IndexedDbManager`) when tasks need to survive page reloads.

```javascript title="Enqueue prioritized operations with retry and optional persistence"
const queue = await slice.build('TaskQueueService', {
   singleton: true,
   concurrency: 2,
   maxRetries: 3,
   retryDelay: 1000,
   pauseWhenOffline: true,
});

queue.register('upload-photo', async (payload) => api.upload(payload));
await queue.enqueue('upload-photo', { fileId: 'img-42' }, { priority: 10 });
```

## API

- `register(type, handler) -> unsubscribe` — registers an async `(payload, ctx) => result` handler for named, persistable tasks.
- `enqueue(fnOrType, payload?, options?) -> Promise<result>` — enqueues either an inline async function or a named task (`{ priority, maxRetries, id, delay }`).
- `setStorage(adapter)` — connects a pluggable `{ load(), save(items) }` persistence layer and restores pending tasks.
- `pause()` / `resume()` / `cancel(id)` / `retryFailed()` / `clear()` / `drain()`.
- `getStats()` — returns `{ pending, running, completed, failed, paused, total }`.
- `getFailed()` — returns failed task metadata and error messages.
- `watch(componentOrFn, fn?) -> unsubscribe` — observes queue lifecycle events (`enqueued`, `started`, `completed`, `retrying`, `failed`, `paused`, `resumed`).
- Slice events: emits `queue:enqueued`, `queue:started`, `queue:completed`, `queue:failed`, and `queue:drained` on `slice.events`.
- `beforeDestroy()` — detaches network listeners, clears pending retry timers, and clears watchers synchronously.

## Prop Scenarios

:::script label="Live prioritized queue runner" expected="Enqueue normal or high-priority tasks and watch concurrency, progress, and stats update in real time"
const queue = await slice.build('TaskQueueService', {
   sliceId: 'demo-task-queue',
   concurrency: 2,
   maxRetries: 1,
   retryDelay: 300,
});

const wrap = document.createElement('div');
wrap.style.cssText = 'display:flex;flex-direction:column;gap:12px;max-width:520px;width:100%;';

const statsBar = document.createElement('div');
statsBar.style.cssText = 'padding:10px 14px;border-radius:12px;border:1px solid var(--medium-color);background:var(--secondary-background-color);font-family:monospace;font-size:.82rem;';

const updateStats = () => {
   const s = queue.getStats();
   statsBar.textContent = `pending: ${s.pending} · running: ${s.running} · completed: ${s.completed} · failed: ${s.failed} · ${s.paused ? 'PAUSED' : 'ACTIVE'}`;
};
updateStats();
queue.watch(updateStats);

const row = document.createElement('div');
row.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';

const addNormal = await slice.build('Button', {
   value: 'Enqueue Task',
   variant: 'outlined',
   onClick: () => {
      queue.enqueue(() => new Promise((r) => setTimeout(r, 700)), { priority: 1 });
   },
});

const addUrgent = await slice.build('Button', {
   value: 'Enqueue Urgent (P10)',
   onClick: () => {
      queue.enqueue(() => new Promise((r) => setTimeout(r, 500)), { priority: 10 });
   },
});

const togglePause = await slice.build('Button', {
   value: 'Pause / Resume',
   variant: 'outlined',
   onClick: () => {
      if (queue.paused) queue.resume();
      else queue.pause();
   },
});

row.append(addNormal, addUrgent, togglePause);
wrap.append(row, statsBar);
return wrap;
:::

## Best Practices

- Register named handlers with `register(type, fn)` instead of inline closures whenever you attach a persistence adapter so tasks remain serializable across reloads.
- Enable `pauseWhenOffline: true` when queuing network mutations so retries wait for connectivity instead of burning attempts while offline. When paired with [NetworkStatusService](/docs/services/network-status-service), `TaskQueueService` also reacts to `network:offline` and `network:online` events from real `checkNow()` reachability probes.

:::note
**Choosing between `TaskQueueService` and `NetworkStatusService`:** Use `TaskQueueService` whenever you need concurrency caps, priority ordering, exponential backoff, delayed jobs, or reload-safe persistence via `setStorage()`. If you only need a lightweight, in-memory shortcut that deduplicates repeated offline saves by `key`, `NetworkStatusService.enqueue(task, { key })` is enough on its own.
:::

:::related
NetworkStatusService, FetchManager, IndexedDbManager, StorageService
:::
