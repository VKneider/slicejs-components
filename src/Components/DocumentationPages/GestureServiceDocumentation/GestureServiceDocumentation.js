export default class GestureServiceDocumentation extends HTMLElement {
  constructor(props) {
    super();
    slice.attachTemplate(this);
    slice.controller.setComponentProps(this, props);
     this.debuggerProps = [];
     this._inlineLinks = [];
     this.scriptScenarios = [
    {
      label: "Interactive Gesture Playground",
      expected: "Drag/pan the card, swipe fast, double-tap, or press & hold to see live physics feedback and gesture telemetry",
      kind: "script",
      content: "const gestures = await slice.build('GestureService', { sliceId: 'demo-gestures-playground' });\n\nconst wrap = document.createElement('div');\nwrap.style.cssText = 'width:100%;max-width:560px;display:flex;flex-direction:column;gap:12px;';\n\nconst stage = document.createElement('div');\nstage.style.cssText = 'position:relative;height:230px;border-radius:16px;border:1px solid var(--medium-color);background:radial-gradient(circle at 20% 20%, color-mix(in srgb, var(--primary-color) 16%, var(--secondary-background-color)), var(--secondary-background-color));overflow:hidden;display:flex;align-items:center;justify-content:center;user-select:none;touch-action:none;cursor:grab;';\n\nconst hintTop = document.createElement('div');\nhintTop.style.cssText = 'position:absolute;top:12px;left:14px;right:14px;display:flex;justify-content:space-between;align-items:center;pointer-events:none;z-index:2;';\n\nconst badge = document.createElement('span');\nbadge.style.cssText = 'padding:4px 11px;border-radius:999px;font-size:.75rem;font-weight:700;letter-spacing:.03em;background:var(--primary-color);color:#fff;box-shadow:0 3px 10px rgba(0,0,0,.18);';\nbadge.textContent = 'READY';\n\nconst telemetry = document.createElement('span');\ntelemetry.style.cssText = 'font-size:.76rem;font-family:monospace;color:var(--font-secondary-color);background:var(--primary-background-color);border:1px solid var(--medium-color);padding:3px 9px;border-radius:999px;';\ntelemetry.textContent = 'x: 0 · y: 0 · 1.00x · 0°';\n\nhintTop.append(badge, telemetry);\n\nconst card = document.createElement('div');\ncard.style.cssText = 'position:relative;z-index:1;width:220px;padding:18px 20px;border-radius:14px;background:var(--primary-background-color);border:1px solid var(--medium-color);box-shadow:0 12px 28px rgba(0,0,0,.14);text-align:center;transition:transform 220ms cubic-bezier(.22,1,.36,1), box-shadow 180ms ease;pointer-events:none;';\n\nconst cardIcon = document.createElement('div');\ncardIcon.style.cssText = 'font-size:1.55rem;line-height:1;margin-bottom:8px;';\ncardIcon.textContent = '✦';\n\nconst cardTitle = document.createElement('div');\ncardTitle.style.cssText = 'font-weight:700;font-size:.95rem;color:var(--font-primary-color);margin-bottom:4px;';\ncardTitle.textContent = 'Interactive Gesture Card';\n\nconst cardSub = document.createElement('div');\ncardSub.style.cssText = 'font-size:.78rem;color:var(--font-secondary-color);';\ncardSub.textContent = 'Pan · Swipe · Double-Tap · Hold · Pinch';\n\ncard.append(cardIcon, cardTitle, cardSub);\nstage.append(hintTop, card);\n\nconst feed = document.createElement('div');\nfeed.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;';\n\nconst chips = document.createElement('div');\nchips.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;align-items:center;';\n\nconst history = [];\nlet tx = 0;\nlet ty = 0;\nlet scale = 1;\nlet angle = 0;\n\nconst syncTransform = (instant = false) => {\n   card.style.transition = instant ? 'none' : 'transform 220ms cubic-bezier(.22,1,.36,1), box-shadow 180ms ease';\n   card.style.transform = `translate(${Math.round(tx)}px, ${Math.round(ty)}px) scale(${scale.toFixed(2)}) rotate(${Math.round(angle)}deg)`;\n   telemetry.textContent = `x: ${Math.round(tx)} · y: ${Math.round(ty)} · ${scale.toFixed(2)}x · ${Math.round(angle)}°`;\n};\n\nconst pushGesture = (label, icon = '✦') => {\n   badge.textContent = label.toUpperCase();\n   cardIcon.textContent = icon;\n   history.unshift(label);\n   chips.textContent = '';\n   for (const item of history.slice(0, 5)) {\n      const chip = document.createElement('span');\n      chip.style.cssText = 'padding:3px 9px;border-radius:999px;font-size:.74rem;font-weight:600;background:var(--secondary-background-color);border:1px solid var(--medium-color);color:var(--font-primary-color);';\n      chip.textContent = item;\n      chips.appendChild(chip);\n   }\n};\n\nconst spawnRipple = (x, y) => {\n   const r = stage.getBoundingClientRect();\n   const dot = document.createElement('span');\n   dot.style.cssText = `position:absolute;left:${x - r.left}px;top:${y - r.top}px;width:14px;height:14px;border-radius:50%;background:color-mix(in srgb, var(--primary-color) 45%, transparent);transform:translate(-50%,-50%) scale(1);opacity:.9;pointer-events:none;transition:transform 420ms ease, opacity 420ms ease;`;\n   stage.appendChild(dot);\n   requestAnimationFrame(() => {\n      dot.style.transform = 'translate(-50%,-50%) scale(6)';\n      dot.style.opacity = '0';\n   });\n   setTimeout(() => dot.remove(), 450);\n};\n\nlet baseTx = 0;\nlet baseTy = 0;\n\ngestures.attach(stage, {\n   onTap: ({ x, y }) => {\n      spawnRipple(x, y);\n      pushGesture('Tap', '●');\n   },\n   onDoubleTap: ({ x, y }) => {\n      spawnRipple(x, y);\n      scale = scale > 1.1 ? 1 : 1.18;\n      syncTransform(false);\n      pushGesture('Double Tap', '★');\n   },\n   onLongPress: ({ x, y }) => {\n      spawnRipple(x, y);\n      angle += 15;\n      syncTransform(false);\n      pushGesture('Long Press', '◉');\n   },\n   onPanStart: () => {\n      baseTx = tx;\n      baseTy = ty;\n   },\n   onPan: ({ dx, dy, phase }) => {\n      tx = Math.max(-130, Math.min(130, baseTx + dx));\n      ty = Math.max(-55, Math.min(55, baseTy + dy));\n      syncTransform(phase !== 'end');\n      if (phase === 'end') pushGesture('Pan', '✥');\n   },\n   onSwipe: ({ direction }) => {\n      const arrows = { left: '←', right: '→', up: '↑', down: '↓' };\n      const boost = { left: [-70, 0], right: [70, 0], up: [0, -36], down: [0, 36] }[direction];\n      tx = boost[0];\n      ty = boost[1];\n      syncTransform(false);\n      pushGesture(`Swipe ${direction}`, arrows[direction]);\n   },\n   onEdgeSwipe: ({ edge, direction }) => {\n      pushGesture(`Edge ${edge} → ${direction}`, '⇥');\n   },\n   onPinch: ({ scale: s }) => {\n      scale = Math.max(0.6, Math.min(1.8, s));\n      syncTransform(true);\n      pushGesture(`Pinch ${scale.toFixed(2)}x`, '⤢');\n   },\n   onRotate: ({ angle: a }) => {\n      angle = a;\n      syncTransform(true);\n      pushGesture(`Rotate ${Math.round(angle)}°`, '↻');\n   },\n});\n\nconst resetBtn = await slice.build('Button', {\n   value: 'Reset',\n   variant: 'outlined',\n   onClick: () => {\n      tx = 0; ty = 0; scale = 1; angle = 0;\n      syncTransform(false);\n      badge.textContent = 'READY';\n      cardIcon.textContent = '✦';\n   },\n});\n\nfeed.append(chips, resetBtn);\nwrap.append(stage, feed);\nreturn wrap;",
      run: async function (component, slice, document, mount) {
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
}
    }
  ];
  }

  async init() {
    this.markdownPath = "gesture-service.md";
    this.markdownContent = "---\ntitle: GestureService\nroute: /docs/services/gesture-service\nnavLabel: GestureService\nsection: Services\ngroup: Interaction\norder: 65\ndescription: Headless Pointer Events gesture engine for tap, double-tap, long-press, continuous pan, 4-way swipe, edge-swipe, pinch zoom, and two-finger rotate.\ncomponent: GestureServiceDocumentation\ngenerate: true\ntags: [service, gesture, touch, swipe, pan, pinch, rotate, longpress, doubletap, mobile, pointer]\n---\n\n# GestureService\n\n## Overview\n\n`GestureService` is a zero-dependency Pointer Events gesture engine for touch, pen, and mouse interactions. Attach it to any DOM element or Slice component to recognize `tap`, `doubleTap`, `longPress` (with start/cancel hooks), continuous `pan`, 4-direction `swipe`, `edgeSwipe`, two-finger `pinch`, and two-finger `rotate`.\n\n```javascript title=\"Attach gestures to a component\"\nconst gestures = await slice.build('GestureService', { singleton: true });\n\ngestures.attach(this.$card, {\n   onTap: () => this.select(),\n   onDoubleTap: () => this.toggleFavorite(),\n   onLongPress: () => this.openContextMenu(),\n   onPan: ({ dx, dy }) => this.moveCard(dx, dy),\n   onSwipeLeft: () => this.nextItem(),\n   onEdgeSwipe: ({ edge }) => edge === 'left' && this.goBack(),\n   onPinch: ({ scale }) => this.setZoom(scale),\n   onRotate: ({ angle }) => this.setRotation(angle),\n}, { owner: this });\n```\n\n## API\n\n- `attach(target, handlers, options?) -> { detach() }` — attaches Pointer Event recognizers to `target`:\n  - **Tap**: `onTap`, `onDoubleTap`\n  - **Hold**: `onLongPressStart`, `onLongPress`, `onLongPressCancel`\n  - **Drag**: `onPanStart`, `onPan`, `onPanEnd` (`{ dx, dy, deltaX, deltaY, vx, vy, phase }`)\n  - **Swipe**: `onSwipe`, `onSwipeLeft`, `onSwipeRight`, `onSwipeUp`, `onSwipeDown`, `onEdgeSwipe`\n  - **Multi-touch**: `onPinchStart`, `onPinch`, `onPinchEnd` (`scale`), `onRotateStart`, `onRotate`, `onRotateEnd` (`angle` in degrees)\n- `detach(target)` — removes all gesture bindings on `target`.\n- `activeCount` — count of currently active gesture bindings.\n- `beforeDestroy()` — detaches all bindings and clears pending timers.\n\n## Prop Scenarios\n\n:::script label=\"Interactive Gesture Playground\" expected=\"Drag/pan the card, swipe fast, double-tap, or press & hold to see live physics feedback and gesture telemetry\"\nconst gestures = await slice.build('GestureService', { sliceId: 'demo-gestures-playground' });\n\nconst wrap = document.createElement('div');\nwrap.style.cssText = 'width:100%;max-width:560px;display:flex;flex-direction:column;gap:12px;';\n\nconst stage = document.createElement('div');\nstage.style.cssText = 'position:relative;height:230px;border-radius:16px;border:1px solid var(--medium-color);background:radial-gradient(circle at 20% 20%, color-mix(in srgb, var(--primary-color) 16%, var(--secondary-background-color)), var(--secondary-background-color));overflow:hidden;display:flex;align-items:center;justify-content:center;user-select:none;touch-action:none;cursor:grab;';\n\nconst hintTop = document.createElement('div');\nhintTop.style.cssText = 'position:absolute;top:12px;left:14px;right:14px;display:flex;justify-content:space-between;align-items:center;pointer-events:none;z-index:2;';\n\nconst badge = document.createElement('span');\nbadge.style.cssText = 'padding:4px 11px;border-radius:999px;font-size:.75rem;font-weight:700;letter-spacing:.03em;background:var(--primary-color);color:#fff;box-shadow:0 3px 10px rgba(0,0,0,.18);';\nbadge.textContent = 'READY';\n\nconst telemetry = document.createElement('span');\ntelemetry.style.cssText = 'font-size:.76rem;font-family:monospace;color:var(--font-secondary-color);background:var(--primary-background-color);border:1px solid var(--medium-color);padding:3px 9px;border-radius:999px;';\ntelemetry.textContent = 'x: 0 · y: 0 · 1.00x · 0°';\n\nhintTop.append(badge, telemetry);\n\nconst card = document.createElement('div');\ncard.style.cssText = 'position:relative;z-index:1;width:220px;padding:18px 20px;border-radius:14px;background:var(--primary-background-color);border:1px solid var(--medium-color);box-shadow:0 12px 28px rgba(0,0,0,.14);text-align:center;transition:transform 220ms cubic-bezier(.22,1,.36,1), box-shadow 180ms ease;pointer-events:none;';\n\nconst cardIcon = document.createElement('div');\ncardIcon.style.cssText = 'font-size:1.55rem;line-height:1;margin-bottom:8px;';\ncardIcon.textContent = '✦';\n\nconst cardTitle = document.createElement('div');\ncardTitle.style.cssText = 'font-weight:700;font-size:.95rem;color:var(--font-primary-color);margin-bottom:4px;';\ncardTitle.textContent = 'Interactive Gesture Card';\n\nconst cardSub = document.createElement('div');\ncardSub.style.cssText = 'font-size:.78rem;color:var(--font-secondary-color);';\ncardSub.textContent = 'Pan · Swipe · Double-Tap · Hold · Pinch';\n\ncard.append(cardIcon, cardTitle, cardSub);\nstage.append(hintTop, card);\n\nconst feed = document.createElement('div');\nfeed.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;';\n\nconst chips = document.createElement('div');\nchips.style.cssText = 'display:flex;gap:6px;flex-wrap:wrap;align-items:center;';\n\nconst history = [];\nlet tx = 0;\nlet ty = 0;\nlet scale = 1;\nlet angle = 0;\n\nconst syncTransform = (instant = false) => {\n   card.style.transition = instant ? 'none' : 'transform 220ms cubic-bezier(.22,1,.36,1), box-shadow 180ms ease';\n   card.style.transform = `translate(${Math.round(tx)}px, ${Math.round(ty)}px) scale(${scale.toFixed(2)}) rotate(${Math.round(angle)}deg)`;\n   telemetry.textContent = `x: ${Math.round(tx)} · y: ${Math.round(ty)} · ${scale.toFixed(2)}x · ${Math.round(angle)}°`;\n};\n\nconst pushGesture = (label, icon = '✦') => {\n   badge.textContent = label.toUpperCase();\n   cardIcon.textContent = icon;\n   history.unshift(label);\n   chips.textContent = '';\n   for (const item of history.slice(0, 5)) {\n      const chip = document.createElement('span');\n      chip.style.cssText = 'padding:3px 9px;border-radius:999px;font-size:.74rem;font-weight:600;background:var(--secondary-background-color);border:1px solid var(--medium-color);color:var(--font-primary-color);';\n      chip.textContent = item;\n      chips.appendChild(chip);\n   }\n};\n\nconst spawnRipple = (x, y) => {\n   const r = stage.getBoundingClientRect();\n   const dot = document.createElement('span');\n   dot.style.cssText = `position:absolute;left:${x - r.left}px;top:${y - r.top}px;width:14px;height:14px;border-radius:50%;background:color-mix(in srgb, var(--primary-color) 45%, transparent);transform:translate(-50%,-50%) scale(1);opacity:.9;pointer-events:none;transition:transform 420ms ease, opacity 420ms ease;`;\n   stage.appendChild(dot);\n   requestAnimationFrame(() => {\n      dot.style.transform = 'translate(-50%,-50%) scale(6)';\n      dot.style.opacity = '0';\n   });\n   setTimeout(() => dot.remove(), 450);\n};\n\nlet baseTx = 0;\nlet baseTy = 0;\n\ngestures.attach(stage, {\n   onTap: ({ x, y }) => {\n      spawnRipple(x, y);\n      pushGesture('Tap', '●');\n   },\n   onDoubleTap: ({ x, y }) => {\n      spawnRipple(x, y);\n      scale = scale > 1.1 ? 1 : 1.18;\n      syncTransform(false);\n      pushGesture('Double Tap', '★');\n   },\n   onLongPress: ({ x, y }) => {\n      spawnRipple(x, y);\n      angle += 15;\n      syncTransform(false);\n      pushGesture('Long Press', '◉');\n   },\n   onPanStart: () => {\n      baseTx = tx;\n      baseTy = ty;\n   },\n   onPan: ({ dx, dy, phase }) => {\n      tx = Math.max(-130, Math.min(130, baseTx + dx));\n      ty = Math.max(-55, Math.min(55, baseTy + dy));\n      syncTransform(phase !== 'end');\n      if (phase === 'end') pushGesture('Pan', '✥');\n   },\n   onSwipe: ({ direction }) => {\n      const arrows = { left: '←', right: '→', up: '↑', down: '↓' };\n      const boost = { left: [-70, 0], right: [70, 0], up: [0, -36], down: [0, 36] }[direction];\n      tx = boost[0];\n      ty = boost[1];\n      syncTransform(false);\n      pushGesture(`Swipe ${direction}`, arrows[direction]);\n   },\n   onEdgeSwipe: ({ edge, direction }) => {\n      pushGesture(`Edge ${edge} → ${direction}`, '⇥');\n   },\n   onPinch: ({ scale: s }) => {\n      scale = Math.max(0.6, Math.min(1.8, s));\n      syncTransform(true);\n      pushGesture(`Pinch ${scale.toFixed(2)}x`, '⤢');\n   },\n   onRotate: ({ angle: a }) => {\n      angle = a;\n      syncTransform(true);\n      pushGesture(`Rotate ${Math.round(angle)}°`, '↻');\n   },\n});\n\nconst resetBtn = await slice.build('Button', {\n   value: 'Reset',\n   variant: 'outlined',\n   onClick: () => {\n      tx = 0; ty = 0; scale = 1; angle = 0;\n      syncTransform(false);\n      badge.textContent = 'READY';\n      cardIcon.textContent = '✦';\n   },\n});\n\nfeed.append(chips, resetBtn);\nwrap.append(stage, feed);\nreturn wrap;\n:::\n\n## Best Practices\n\n- Set `touch-action: none` on the target element when using `pan`, `pinch`, or `rotate` so the browser does not hijack the touch stream for scrolling or page zoom.\n- Pass `{ owner: this }` when calling `attach()` inside a Slice component so bindings prune automatically when the component is destroyed.\n\n:::related\nDragDropService, SwipeActionItem, Modal, ShortcutService\n:::\n";
    if (true) {
      await this.setupCopyButton();
    }
      {
         const container = this.querySelector('[data-block-id="doc-block-1"]');
         if (container) {
            const code = await slice.build('CodeVisualizer', {
               value: "const gestures = await slice.build('GestureService', { singleton: true });\n\ngestures.attach(this.$card, {\n   onTap: () => this.select(),\n   onDoubleTap: () => this.toggleFavorite(),\n   onLongPress: () => this.openContextMenu(),\n   onPan: ({ dx, dy }) => this.moveCard(dx, dy),\n   onSwipeLeft: () => this.nextItem(),\n   onEdgeSwipe: ({ edge }) => edge === 'left' && this.goBack(),\n   onPinch: ({ scale }) => this.setZoom(scale),\n   onRotate: ({ angle }) => this.setRotation(angle),\n}, { owner: this });",
               language: "javascript"
            });
            if ("Attach gestures to a component") {
               const label = document.createElement('div');
               label.classList.add('code-block-title');
               label.textContent = "Attach gestures to a component";
               container.appendChild(label);
            }
            container.appendChild(code);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-3"]');
         if (container) {
            let props = {};
            if ("{\"props\":[{\"path\":\"swipeThreshold\",\"type\":\"number\",\"required\":false,\"default\":\"40\",\"allowedValues\":[]},{\"path\":\"swipeVelocity\",\"type\":\"number\",\"required\":false,\"default\":\"0.25\",\"allowedValues\":[]},{\"path\":\"edgeThreshold\",\"type\":\"number\",\"required\":false,\"default\":\"28\",\"allowedValues\":[]},{\"path\":\"panThreshold\",\"type\":\"number\",\"required\":false,\"default\":\"6\",\"allowedValues\":[]},{\"path\":\"longPressDelay\",\"type\":\"number\",\"required\":false,\"default\":\"500\",\"allowedValues\":[]},{\"path\":\"longPressMoveTolerance\",\"type\":\"number\",\"required\":false,\"default\":\"10\",\"allowedValues\":[]},{\"path\":\"doubleTapDelay\",\"type\":\"number\",\"required\":false,\"default\":\"300\",\"allowedValues\":[]},{\"path\":\"doubleTapDistance\",\"type\":\"number\",\"required\":false,\"default\":\"30\",\"allowedValues\":[]}]}") {
               try {
                  props = JSON.parse("{\"props\":[{\"path\":\"swipeThreshold\",\"type\":\"number\",\"required\":false,\"default\":\"40\",\"allowedValues\":[]},{\"path\":\"swipeVelocity\",\"type\":\"number\",\"required\":false,\"default\":\"0.25\",\"allowedValues\":[]},{\"path\":\"edgeThreshold\",\"type\":\"number\",\"required\":false,\"default\":\"28\",\"allowedValues\":[]},{\"path\":\"panThreshold\",\"type\":\"number\",\"required\":false,\"default\":\"6\",\"allowedValues\":[]},{\"path\":\"longPressDelay\",\"type\":\"number\",\"required\":false,\"default\":\"500\",\"allowedValues\":[]},{\"path\":\"longPressMoveTolerance\",\"type\":\"number\",\"required\":false,\"default\":\"10\",\"allowedValues\":[]},{\"path\":\"doubleTapDelay\",\"type\":\"number\",\"required\":false,\"default\":\"300\",\"allowedValues\":[]},{\"path\":\"doubleTapDistance\",\"type\":\"number\",\"required\":false,\"default\":\"30\",\"allowedValues\":[]}]}");
               } catch (error) {
                  console.warn('Invalid component props JSON:', error);
               }
            }
            const component = await slice.build('PropsTable', props);
            container.appendChild(component);
         }
       }
    await this.renderScriptScenarios();
  }

  async update() {
    // Refresh dynamic content here if needed
  }

   beforeDestroy() {
     for (const link of this._inlineLinks) {
       if (typeof slice.isComponentAlive !== 'function' || slice.isComponentAlive(link)) {
         slice.controller.destroyComponent(link);
       }
     }
     this._inlineLinks = [];
   }

  async setupCopyButton() {
    const container = this.querySelector('[data-copy-md]');
    if (!container) return;

    const copyMenu = await slice.build('CopyMarkdownMenu', {
      markdownPath: this.markdownPath,
      markdownContent: this.markdownContent,
      label: 'Copy as markdown'
    });

    container.appendChild(copyMenu);
  }

  async renderScriptScenarios() {
    if (!Array.isArray(this.scriptScenarios) || this.scriptScenarios.length === 0) return;
    const host = this.querySelector('.documentation-content');
    if (!host) return;

      // Render where the author put the :::script blocks.
      //
      // The markdown parser already emits one <div class="script-block"> at the
      // position of each block, in document order, and those divs come from the same
      // parse as this.scriptScenarios â€” so the counts always line up. They used to be
      // ignored: every scenario was appended in one lump to the end of
      // .documentation-content under a second, generated <h2>Prop Scenarios</h2>. The
      // result was that the heading an author wrote sat over nothing at all â€” the divs
      // were never filled, nothing in the repo reads .script-block â€” the real demos were
      // exiled below the props table, and 38 of 53 pages showed the heading twice.
      const blocks = [...this.querySelectorAll('.script-block')];
      const inPlace = blocks.length === this.scriptScenarios.length;

      const section = document.createElement('section');
      if (!inPlace) {
         // Fallback, kept so a future parser change that desyncs the two cannot
         // silently drop every demo. An author-placed heading already exists in the
         // in-place case, so only invent one when we are building the section.
         section.classList.add('doc-script-scenarios');

         const title = document.createElement('h2');
         title.textContent = 'Prop Scenarios';
         section.appendChild(title);

         const subtitle = document.createElement('p');
         subtitle.classList.add('doc-script-subtitle');
         subtitle.textContent = 'Interactive demos validating component behavior.';
         section.appendChild(subtitle);
      }
      for (const [index, scenario] of this.scriptScenarios.entries()) {
      const demobox = await slice.build('DemoBox', {
        label: scenario.label,
        expected: scenario.expected || ''
      });

      const code = await slice.build('CodeVisualizer', {
        value: scenario.content,
        language: 'javascript'
      });

      const errorMessage = document.createElement('p');
      errorMessage.classList.add('doc-script-error');
      errorMessage.hidden = true;

      const executeScenario = async () => {
        demobox.clear();
        errorMessage.hidden = true;
        errorMessage.textContent = '';

        const createBuildFallbackNode = (name) => {
          const fallback = document.createElement('div');
          fallback.style.padding = '10px';
          fallback.style.border = '1px dashed var(--warning-color)';
          fallback.style.borderRadius = '8px';
          fallback.style.background = 'color-mix(in srgb, var(--primary-background-color) 85%, var(--warning-color))';
          fallback.style.color = 'var(--font-primary-color)';
          fallback.textContent = String(name || '')
            ? 'Component "' + String(name) + '" is not registered in this build yet.'
            : 'Requested component is not registered in this build yet.';
          return fallback;
        };

        const safeSlice = Object.create(slice);
        safeSlice.build = async (name, props) => {
          const built = await slice.build(name, props);
          if (built instanceof Node) {
            return built;
          }
          if (Array.isArray(built)) {
            const fragment = document.createDocumentFragment();
            let hasNode = false;
            built.forEach((item) => {
              if (item instanceof Node) {
                fragment.appendChild(item);
                hasNode = true;
              }
            });
            if (hasNode) {
              return fragment;
            }
          }
          return built ?? createBuildFallbackNode(name);
        };

        const mount = (node) => {
          if (node instanceof Node) {
            demobox.appendDemo(node);
          }
        };

        try {
          const fn = scenario.run;
          if (typeof fn !== 'function') {
            throw new TypeError('Precompiled scenario runner is missing.');
          }
          const result = await fn(this, safeSlice, document, mount);

          if (result instanceof Node) {
            demobox.appendDemo(result);
          } else if (Array.isArray(result)) {
            result.forEach((item) => {
              if (item instanceof Node) {
                demobox.appendDemo(item);
              }
            });
          }
        } catch (error) {
          errorMessage.textContent = 'Live preview error: ' + error.message;
          errorMessage.hidden = false;
        }
      };
      (inPlace ? blocks[index] : section).appendChild(demobox);
      demobox.appendCode(code);
      (inPlace ? blocks[index] : section).appendChild(errorMessage);

      await executeScenario();
    }
      if (!inPlace) host.appendChild(section);
  }
  // Static dependency hints for the production bundler (DependencyAnalyzer).
  // Listing every slice.build() target from :::script scenarios keeps them in
  // dist/bundles even when a demo constructs names dynamically or runs lazily.
  static _bundleScriptDependencies(props) {
    return [
      () => slice.build("Button", props),
      () => slice.build("GestureService", props)
    ];
  }
}

customElements.define('slice-gestureservicedocumentation', GestureServiceDocumentation);
