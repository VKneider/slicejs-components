---
title: IdleService
route: /docs/services/idle-service
navLabel: IdleService
section: Services
group: Interaction
order: 68
description: User inactivity detector with configurable timeout, pre-idle warning window, throttled activity listeners, visibility reconciliation, and Slice event hooks.
component: IdleServiceDocumentation
generate: true
tags: [service, idle, inactivity, timeout, session, security, timer, visibility]
---

# IdleService

## Overview

`IdleService` monitors user activity (`pointerdown`, `pointermove`, `keydown`, `scroll`, `touchstart`) and detects when a session goes idle. It supports a pre-idle warning window (ideal for "Your session is about to expire" modals), throttles high-frequency pointer events, and reconciles elapsed time automatically when a background tab returns to focus via `visibilitychange`.

```javascript title="Warn 30 seconds before a 5-minute session timeout"
const idle = await slice.build('IdleService', {
   singleton: true,
   timeout: 5 * 60 * 1000,
   warningBefore: 30 * 1000,
   onWarning: () => showExtendSessionModal(),
   onIdle: () => logoutUser(),
   onActive: () => hideExtendSessionModal(),
});
```

## API

- `start()` — starts activity listeners and countdown timers (called automatically when `autoStart: true`).
- `stop()` — removes listeners and cancels pending timers.
- `reset()` — marks the user active now and restarts the countdown.
- `watch(componentOrFn, fn?) -> unsubscribe` — subscribes to `'active'`, `'warning'`, and `'idle'` state transitions.
- `getStatus()` — returns `{ state, idle, warning, running, remainingMs, lastActiveAt }`.
- `idle` / `warning` / `running` / `remainingMs` / `lastActiveAt` — read-only state getters.
- Slice events: emits `idle:warning`, `idle:idle`, and `idle:active` on `slice.events`.
- `beforeDestroy()` — stops timers, removes listeners, and clears watchers synchronously.

## Prop Scenarios

:::script label="Live 5-second inactivity detector" expected="Stop moving the pointer over the page for 3s to enter Warning, and 5s to enter Idle. Click Reset or interact to return to Active."
const svc = await slice.build('IdleService', {
   sliceId: 'demo-idle-live',
   timeout: 5000,
   warningBefore: 2000,
   throttle: 250,
});

const wrap = document.createElement('div');
wrap.style.cssText = 'display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:14px 16px;border-radius:12px;border:1px solid var(--medium-color);background:var(--secondary-background-color);max-width:500px;width:100%;';

const pill = document.createElement('span');
pill.style.cssText = 'padding:4px 12px;border-radius:999px;font-size:.8rem;font-weight:700;background:var(--success-color, #16a34a);color:#fff;';
pill.textContent = 'ACTIVE';

const info = document.createElement('span');
info.style.cssText = 'font-size:.85rem;color:var(--font-secondary-color);flex:1;';
info.textContent = 'Timeout: 5s (warning at 3s)';

const syncUI = (status) => {
   const colors = {
      active: 'var(--success-color, #16a34a)',
      warning: 'var(--warning-color, #d97706)',
      idle: 'var(--danger-color, #dc2626)',
   };
   pill.style.background = colors[status.state] || colors.active;
   pill.textContent = status.state.toUpperCase();
};

svc.watch(syncUI);

const resetBtn = await slice.build('Button', {
   value: 'Reset Timer',
   variant: 'outlined',
   onClick: () => svc.reset(),
});

wrap.append(pill, info, resetBtn);
return wrap;
:::

## Best Practices

- Combine `IdleService` with `BroadcastService` so activity in one tab resets the idle timer in other open tabs.
- Always pair `onWarning` with a clear "Stay signed in" action that calls `idle.reset()`.

:::related
BroadcastService, Modal, NetworkStatusService
:::
