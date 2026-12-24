---
title: GestureService
route: /docs/services/gesture-service
navLabel: GestureService
section: Services
group: Interaction
order: 65
description: Headless Pointer Events gesture engine for tap, double-tap, long-press, continuous pan, 4-way swipe, edge-swipe, pinch zoom, and two-finger rotate.
component: GestureServiceDocumentation
generate: true
tags: [service, gesture, touch, swipe, pan, pinch, rotate, longpress, doubletap, mobile, pointer]
---

# GestureService

## Overview

`GestureService` is a zero-dependency Pointer Events gesture engine for touch, pen, and mouse interactions. Attach it to any DOM element or Slice component to recognize `tap`, `doubleTap`, `longPress` (with start/cancel hooks), continuous `pan`, 4-direction `swipe`, `edgeSwipe`, two-finger `pinch`, and two-finger `rotate`.

```javascript title="Attach gestures to a component"
const gestures = await slice.build('GestureService', { singleton: true });

gestures.attach(this.$card, {
   onTap: () => this.select(),
   onDoubleTap: () => this.toggleFavorite(),
   onLongPress: () => this.openContextMenu(),
   onPan: ({ dx, dy }) => this.moveCard(dx, dy),
   onSwipeLeft: () => this.nextItem(),
   onEdgeSwipe: ({ edge }) => edge === 'left' && this.goBack(),
   onPinch: ({ scale }) => this.setZoom(scale),
   onRotate: ({ angle }) => this.setRotation(angle),
}, { owner: this });
```

## API

- `attach(target, handlers, options?) -> { detach() }` — attaches Pointer Event recognizers to `target`:
  - **Tap**: `onTap`, `onDoubleTap`
  - **Hold**: `onLongPressStart`, `onLongPress`, `onLongPressCancel`
  - **Drag**: `onPanStart`, `onPan`, `onPanEnd` (`{ dx, dy, deltaX, deltaY, vx, vy, phase }`)
  - **Swipe**: `onSwipe`, `onSwipeLeft`, `onSwipeRight`, `onSwipeUp`, `onSwipeDown`, `onEdgeSwipe`
  - **Multi-touch**: `onPinchStart`, `onPinch`, `onPinchEnd` (`scale`), `onRotateStart`, `onRotate`, `onRotateEnd` (`angle` in degrees)
- `detach(target)` — removes all gesture bindings on `target`.
- `activeCount` — count of currently active gesture bindings.
- `beforeDestroy()` — detaches all bindings and clears pending timers.

## Prop Scenarios

:::script label="Interactive Gesture Playground" expected="Drag/pan the card, swipe fast, double-tap, or press & hold to see live physics feedback and gesture telemetry"
const gestures = await slice.build('GestureService', { sliceId: 'demo-gestures-playground' });

const wrap = document.createElement('div');
wrap.style.cssText = 'width:100%;max-width:560px;display:flex;flex-direction:column;gap:12px;';

const stage = document.createElement('div');
stage.style.cssText = 'position:relative;height:230px;border-radius:16px;border:1px solid var(--medium-color);background:radial-gradient(circle at 20% 20%, color-mix(in srgb, var(--primary-color) 16%, var(--secondary-background-color)), var(--secondary-background-color));overflow:hidden;display:flex;align-items:center;justify-content:center;user-select:none;touch-action:none;cursor:grab;';

const hintTop = document.createElement('div');
hintTop.style.cssText = 'position:absolute;top:12px;left:14px;right:14px;display:flex;justify-content:space-between;align-items:center;pointer-events:none;z-index:2;';

const badge = document.createElement('span');
badge.style.cssText = 'padding:4px 11px;border-radius:999px;font-size:.75rem;font-weight:700;letter-spacing:.03em;background:var(--primary-color);color:#fff;box-shadow:0 3px 10px rgba(0,0,0,.18);';
badge.textContent = 'READY';

const telemetry = document.createElement('span');
telemetry.style.cssText = 'font-size:.76rem;font-family:monospace;color:var(--font-secondary-color);background:var(--primary-background-color);border:1px solid var(--medium-color);padding:3px 9px;border-radius:999px;';
telemetry.textContent = 'x: 0 · y: 0 · 1.00x · 0°';

hintTop.append(badge, telemetry);

const card = document.createElement('div');
card.style.cssText = 'position:relative;z-index:1;width:220px;padding:18px 20px;border-radius:14px;background:var(--primary-background-color);border:1px solid var(--medium-color);box-shadow:0 12px 28px rgba(0,0,0,.14);text-align:center;transition:transform 220ms cubic-bezier(.22,1,.36,1), box-shadow 180ms ease;pointer-events:none;';

const cardIcon = document.createElement('div');
cardIcon.style.cssText = 'font-size:1.55rem;line-height:1;margin-bottom:8px;';
cardIcon.textContent = '✦';

const cardTitle = document.createElement('div');
cardTitle.style.cssText = 'font-weight:700;font-size:.95rem;color:var(--font-primary-color);margin-bottom:4px;';
cardTitle.textContent = 'Interactive Gesture Card';

const cardSub = document.createElement('div');
cardSub.style.cssText = 'font-size:.78rem;color:var(--font-secondary-color);';
cardSub.textContent = 'Pan · Swipe · Double-Tap · Hold · Pinch';

card.append(cardIcon, cardTitle, cardSub);
stage.append(hintTop, card);

const feed = document.createElement('div');
feed.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;';

const chips = document.createElement('div');
chips.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;align-items:center;';

const history = [];
let tx = 0;
let ty = 0;
let scale = 1;
let angle = 0;

const syncTransform = (instant = false) => {
   card.style.transition = instant ? 'none' : 'transform 220ms cubic-bezier(.22,1,.36,1), box-shadow 180ms ease';
   card.style.transform = `translate(${Math.round(tx)}px, ${Math.round(ty)}px) scale(${scale.toFixed(2)}) rotate(${Math.round(angle)}deg)`;
   telemetry.textContent = `x: ${Math.round(tx)} · y: ${Math.round(ty)} · ${scale.toFixed(2)}x · ${Math.round(angle)}°`;
};

const pushGesture = (label, icon = '✦') => {
   badge.textContent = label.toUpperCase();
   cardIcon.textContent = icon;
   history.unshift(label);
   chips.textContent = '';
   for (const item of history.slice(0, 5)) {
      const chip = document.createElement('span');
      chip.style.cssText = 'padding:3px 9px;border-radius:999px;font-size:.74rem;font-weight:600;background:var(--secondary-background-color);border:1px solid var(--medium-color);color:var(--font-primary-color);';
      chip.textContent = item;
      chips.appendChild(chip);
   }
};

const spawnRipple = (x, y) => {
   const r = stage.getBoundingClientRect();
   const dot = document.createElement('span');
   dot.style.cssText = `position:absolute;left:${x - r.left}px;top:${y - r.top}px;width:14px;height:14px;border-radius:50%;background:color-mix(in srgb, var(--primary-color) 45%, transparent);transform:translate(-50%,-50%) scale(1);opacity:.9;pointer-events:none;transition:transform 420ms ease, opacity 420ms ease;`;
   stage.appendChild(dot);
   requestAnimationFrame(() => {
      dot.style.transform = 'translate(-50%,-50%) scale(6)';
      dot.style.opacity = '0';
   });
   setTimeout(() => dot.remove(), 450);
};

let baseTx = 0;
let baseTy = 0;

gestures.attach(stage, {
   onTap: ({ x, y }) => {
      spawnRipple(x, y);
      pushGesture('Tap', '●');
   },
   onDoubleTap: ({ x, y }) => {
      spawnRipple(x, y);
      scale = scale > 1.1 ? 1 : 1.18;
      syncTransform(false);
      pushGesture('Double Tap', '★');
   },
   onLongPress: ({ x, y }) => {
      spawnRipple(x, y);
      angle += 15;
      syncTransform(false);
      pushGesture('Long Press', '◉');
   },
   onPanStart: () => {
      baseTx = tx;
      baseTy = ty;
   },
   onPan: ({ dx, dy, phase }) => {
      tx = Math.max(-130, Math.min(130, baseTx + dx));
      ty = Math.max(-55, Math.min(55, baseTy + dy));
      syncTransform(phase !== 'end');
      if (phase === 'end') pushGesture('Pan', '✥');
   },
   onSwipe: ({ direction }) => {
      const arrows = { left: '←', right: '→', up: '↑', down: '↓' };
      const boost = { left: [-70, 0], right: [70, 0], up: [0, -36], down: [0, 36] }[direction];
      tx = boost[0];
      ty = boost[1];
      syncTransform(false);
      pushGesture(`Swipe ${direction}`, arrows[direction]);
   },
   onEdgeSwipe: ({ edge, direction }) => {
      pushGesture(`Edge ${edge} → ${direction}`, '⇥');
   },
   onPinch: ({ scale: s }) => {
      scale = Math.max(0.6, Math.min(1.8, s));
      syncTransform(true);
      pushGesture(`Pinch ${scale.toFixed(2)}x`, '⤢');
   },
   onRotate: ({ angle: a }) => {
      angle = a;
      syncTransform(true);
      pushGesture(`Rotate ${Math.round(angle)}°`, '↻');
   },
});

const resetBtn = await slice.build('Button', {
   value: 'Reset',
   variant: 'outlined',
   onClick: () => {
      tx = 0; ty = 0; scale = 1; angle = 0;
      syncTransform(false);
      badge.textContent = 'READY';
      cardIcon.textContent = '✦';
   },
});

feed.append(chips, resetBtn);
wrap.append(stage, feed);
return wrap;
:::

## Best Practices

- Set `touch-action: none` on the target element when using `pan`, `pinch`, or `rotate` so the browser does not hijack the touch stream for scrolling or page zoom.
- Pass `{ owner: this }` when calling `attach()` inside a Slice component so bindings prune automatically when the component is destroyed.

:::related
DragDropService, SwipeActionItem, Modal, ShortcutService
:::
