---
title: SignaturePad
route: /docs/input/signature-pad
navLabel: SignaturePad
section: Input Components
group: Basic
order: 18
description: Touch-friendly signature canvas with smooth Bezier strokes, velocity-sensitive stroke width, HiDPI rendering, undo/clear, and PNG/SVG export.
component: SignaturePadDocumentation
generate: true
tags: [visual, signature, canvas, draw, touch, mobile, form, input, svg]
---

# SignaturePad

## Overview

`SignaturePad` captures handwritten signatures with mouse, touch, or stylus via Pointer Events. It renders smooth quadratic Bézier strokes on a HiDPI canvas, adapts stroke width to drawing speed, provides built-in undo/clear controls, and exports both PNG data URLs and crisp SVG vectors.

```javascript title="Build a required SignaturePad"
const sig = await slice.build('SignaturePad', {
   label: 'Recipient Signature',
   required: true,
   onChange: ({ empty, strokeCount }) => console.log({ empty, strokeCount }),
});

// Export as PNG or SVG
const png = sig.toDataURL();
const svg = sig.toSVG();
```

## API

- `value` — PNG data URL when signed, or `''` when empty.
- `empty` / `strokeCount` — state getters.
- `undo()` / `clear()` — removes the last stroke or clears the canvas.
- `toDataURL(type?, quality?)` — exports a raster image data URL.
- `toSVG()` — exports the strokes as a standalone `<svg>` string.
- `validate()` — validates `required` and shows inline feedback.

## Prop Scenarios

:::script label="Interactive signature pad with SVG & PNG export" expected="Draw with mouse or touch, undo strokes, or export the signature as SVG"
const output = document.createElement('p');
output.style.cssText = 'margin:10px 0 0;font-size:.82rem;color:var(--font-secondary-color);font-family:monospace;';
output.textContent = 'Empty — draw inside the box above.';

const pad = await slice.build('SignaturePad', {
   label: 'Delivery Confirmation',
   required: true,
   height: 170,
   onChange: ({ empty, strokeCount }) => {
      output.textContent = empty
         ? 'Empty — draw inside the box above.'
         : `Signed (${strokeCount} stroke${strokeCount === 1 ? '' : 's'})`;
   },
});

const actions = document.createElement('div');
actions.style.cssText = 'display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;';

actions.appendChild(await slice.build('Button', {
   value: 'Validate',
   variant: 'outlined',
   onClick: () => {
      const ok = pad.validate();
      output.textContent = ok ? 'Valid signature!' : 'Signature is required.';
   },
}));

actions.appendChild(await slice.build('Button', {
   value: 'Inspect SVG length',
   onClick: () => {
      const svg = pad.toSVG();
      output.textContent = `SVG ready (${svg.length} chars)`;
   },
}));

const wrap = document.createElement('div');
wrap.style.cssText = 'width:100%;max-width:500px;';
wrap.append(pad, actions, output);
return wrap;
:::

## Best Practices

- Set `backgroundColor: '#ffffff'` when exporting PNG signatures destined for PDFs or light-mode emails so strokes remain legible regardless of viewer background.
- Pair with `Form` and call `validate()` before submission when a signature is mandatory.

:::related
Form, FileUpload, PinInput, UndoRedoService
:::
