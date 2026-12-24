---
title: WebCapabilitiesService
route: /docs/services/web-capabilities-service
navLabel: WebCapabilitiesService
section: Services
group: Interaction
order: 66
description: Unified wrapper for modern mobile & PWA browser APIs — install prompt, Web Share with clipboard fallback, Screen Wake Lock, and haptics.
component: WebCapabilitiesServiceDocumentation
generate: true
tags: [service, pwa, share, clipboard, wakelock, haptic, vibrate, mobile, install]
---

# WebCapabilitiesService

## Overview

`WebCapabilitiesService` wraps progressive mobile web APIs behind one consistent, safe interface with graceful fallbacks: PWA install prompt capture (`beforeinstallprompt`), native Web Share with automatic clipboard fallback, Screen Wake Lock with automatic re-acquisition on tab visibility, and tactile vibration presets.

```javascript title="Build once as a singleton"
const capabilities = await slice.build('WebCapabilitiesService', {
   singleton: true,
   onInstallAvailable: () => showInstallBanner(),
});

await capabilities.share({ title: 'Invoice #42', url: window.location.href });
await capabilities.keepAwake(true);
capabilities.haptic('success');
```

## API

- `getCapabilities()` — returns `{ share, clipboard, wakeLock, vibrate, installPrompt, standalone, notifications }`.
- `canInstall` / `installed` / `wakeLockActive` — reactive state getters.
- `promptInstall() -> Promise<{ supported, outcome }>` — triggers the deferred PWA install prompt.
- `share({ title?, text?, url?, files? }) -> Promise<{ ok, method, cancelled? }>` — invokes `navigator.share` and falls back to copying to clipboard when unavailable.
- `copyText(text) -> Promise<boolean>` — copies text via Clipboard API with a legacy fallback.
- `keepAwake(enable?) -> Promise<boolean>` / `releaseWakeLock()` — manages `navigator.wakeLock` and re-acquires automatically when returning to the tab (`reacquireWakeLock: true`).
- `haptic(pattern?) -> boolean` — triggers vibration presets (`'light'`, `'medium'`, `'heavy'`, `'success'`, `'warning'`, `'error'`) or custom vibration arrays.
- `beforeDestroy()` — removes listeners and releases any active Screen Wake Lock.

## Prop Scenarios

:::script label="Inspect device capabilities and test share/haptics" expected="View live capability detection and trigger Web Share (or clipboard fallback) and haptics"
const cap = await slice.build('WebCapabilitiesService', { sliceId: 'demo-web-cap' });

const pre = document.createElement('pre');
pre.style.cssText = 'margin:0 0 12px;padding:10px 12px;border-radius:8px;background:var(--secondary-background-color);border:1px solid var(--medium-color);font-size:.8rem;color:var(--font-primary-color);';
pre.textContent = JSON.stringify(cap.getCapabilities(), null, 2);

const status = document.createElement('p');
status.style.cssText = 'margin:10px 0 0;font-size:.85rem;color:var(--font-secondary-color);';
status.textContent = 'Ready.';

const row = document.createElement('div');
row.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';

row.appendChild(await slice.build('Button', {
   value: 'Share / Copy Link',
   onClick: async () => {
      const res = await cap.share({ title: 'Slice.js Components', url: window.location.href });
      status.textContent = `Share result: ${JSON.stringify(res)}`;
   },
}));

row.appendChild(await slice.build('Button', {
   value: 'Haptic (success)',
   variant: 'outlined',
   onClick: () => {
      const ok = cap.haptic('success');
      status.textContent = ok ? 'Vibration triggered.' : 'Vibration not supported on this device.';
   },
}));

const wrap = document.createElement('div');
wrap.appendChild(pre);
wrap.appendChild(row);
wrap.appendChild(status);
return wrap;
:::

## Best Practices

- Build `WebCapabilitiesService` early during app startup so it catches `beforeinstallprompt` before the browser discards it.
- Always release `keepAwake(false)` when leaving screens like QR tickets, timers, or checkout flows.

:::related
NetworkStatusService, GestureService, FileDownloadService, ToastProvider
:::
