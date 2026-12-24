---
title: ViewportService
route: /docs/services/viewport-service
navLabel: ViewportService
section: Services
group: Interaction
order: 70
description: Headless responsive viewport service with reactive breakpoints, matchMedia subscriptions, visualViewport keyboard detection, ResizeObserver, IntersectionObserver, and scroll-spy helpers.
component: ViewportServiceDocumentation
generate: true
tags: [service, viewport, responsive, breakpoints, matchMedia, resizeObserver, intersectionObserver, scrollSpy]
---

# ViewportService

## Overview

`ViewportService` centralizes browser viewport state and DOM observation behind a single headless API with automatic cleanup in `beforeDestroy()`. Instead of scattering `window.resize`, `matchMedia`, `ResizeObserver`, and `IntersectionObserver` listeners across components, you read reactive breakpoints (`xs`–`2xl`), orientation, `prefers-reduced-motion`, `prefers-color-scheme`, mobile soft-keyboard state via `visualViewport`, and element visibility from one service.

```javascript title="React to breakpoints and element size changes"
const viewport = await slice.build('ViewportService', {
   singleton: true,
   onBreakpointChange: (next, prev) => {
      console.log(`Breakpoint changed: ${prev} -> ${next}`);
   },
});

if (viewport.isBelow('md')) {
   // Switch to compact mobile layout
}

const stopResize = viewport.observeResize('#chart-container', ({ width, height }) => {
   resizeChart(width, height);
});
```

## Live Demo

Resize your browser window or drag the box width below to inspect live viewport state, breakpoint helpers, and `ResizeObserver` tracking.

```javascript slice-demo
const wrapper = document.createElement('div');
wrapper.style.cssText = 'display:grid;gap:14px;';

const stats = document.createElement('div');
stats.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;';

const vp = await slice.build('ViewportService', { throttle: 50 });

function renderStats(snap) {
   const cells = [
      ['Viewport', `${snap.width} × ${snap.height}px`],
      ['Breakpoint', snap.breakpoint.toUpperCase()],
      ['Orientation', snap.orientation],
      ['Color Scheme', snap.colorScheme],
      ['Reduced Motion', snap.reducedMotion ? 'Yes' : 'No'],
      ['Coarse Pointer', snap.coarsePointer ? 'Touch' : 'Fine'],
   ];
   stats.innerHTML = cells
      .map(([k, v]) => `
         <div style="padding:10px 12px;border-radius:10px;border:1px solid var(--border-color,#e2e8f0);background:var(--secondary-background-color,#f8fafc);">
            <div style="font-size:11px;opacity:0.7;text-transform:uppercase;letter-spacing:0.04em;">${k}</div>
            <div style="font-size:15px;font-weight:700;margin-top:2px;">${v}</div>
         </div>
      `)
      .join('');
}

renderStats(vp.getSnapshot());
const unwatch = vp.watch(renderStats);

const boxWrap = document.createElement('div');
boxWrap.style.cssText = 'display:grid;gap:8px;';

const boxLabel = document.createElement('div');
boxLabel.style.cssText = 'font-size:13px;font-weight:600;';
boxLabel.textContent = 'ResizeObserver target: measuring...';

const resizable = document.createElement('div');
resizable.style.cssText = 'resize:horizontal;overflow:auto;min-width:160px;max-width:100%;width:280px;padding:14px;border-radius:10px;border:2px dashed var(--primary-color,#3b82f6);background:var(--primary-background-color,#fff);font-size:13px;';
resizable.textContent = 'Drag the bottom-right corner to resize this container.';

const stopResize = vp.observeResize(resizable, ({ width, height }) => {
   boxLabel.textContent = `ResizeObserver target: ${Math.round(width)} × ${Math.round(height)}px`;
});

boxWrap.append(boxLabel, resizable);
wrapper.append(stats, boxWrap);

container.appendChild(wrapper);
```

## Breakpoint Helpers

The default scale matches standard responsive tiers (`xs: 0`, `sm: 640`, `md: 768`, `lg: 1024`, `xl: 1280`, `2xl: 1536`) and can be overridden via the `breakpoints` prop.

- `viewport.is(name)` — returns `true` when `name` is the exact active breakpoint.
- `viewport.isAtLeast(name)` / `viewport.up(name)` — returns `true` when `width >= breakpoints[name]`.
- `viewport.isBelow(name)` / `viewport.down(name)` — returns `true` when `width < breakpoints[name]`.
- `viewport.between(minName, maxName)` — returns `true` when `width` falls inside `[minName, maxName)`.

## Media Queries, Observers & Scroll-Spy

All subscriptions created through `ViewportService` return a cleanup function and are also automatically disconnected if the service is destroyed.

```javascript title="Observe intersection once and run scroll-spy on page sections"
// Lazy-reveal an element once it enters the viewport
const stopOnce = viewport.observeIntersection(
   '#analytics-card',
   ({ isIntersecting }) => {
      if (isIntersecting) loadAnalyticsWidget();
   },
   { once: true, rootMargin: '120px' }
);

// Highlight active navigation link as the user scrolls
const stopSpy = viewport.scrollSpy('section[data-nav]', (activeEl, index) => {
   highlightNavItem(activeEl.id, index);
});

// Watch a custom media query
const mq = viewport.matchMedia('(orientation: landscape)', (matches) => {
   console.log('Landscape:', matches);
});
```

## Slice Events

When `emitEvents` is enabled (the default), `ViewportService` publishes three events on `slice.events`:

- `viewport:change` — emitted with the full viewport snapshot on any dimension, orientation, or user-preference change.
- `viewport:breakpoint` — emitted with `{ breakpoint, previous, snapshot }` when crossing a breakpoint threshold.
- `viewport:orientation` — emitted with `{ orientation, previous, snapshot }` when switching between `'portrait'` and `'landscape'`.

:::note
Use `singleton: true` when sharing a single `ViewportService` across an application so only one `window.resize` listener runs globally.
:::
