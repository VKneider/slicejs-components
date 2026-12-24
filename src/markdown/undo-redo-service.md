---
title: UndoRedoService
route: /docs/services/undo-redo-service
navLabel: UndoRedoService
section: Services
group: Storage
order: 25
description: Bounded undo/redo history supporting immutable state snapshots, rapid-edit grouping, and imperative do/undo commands.
component: UndoRedoServiceDocumentation
generate: true
tags: [service, undo, redo, history, command, state, editor]
---

# UndoRedoService

## Overview

`UndoRedoService` manages undo and redo stacks for editors, forms, drawing tools, and interactive workflows. It works in both **state snapshot mode** (`initState` / `push`) and **command mode** (`execute({ do, undo })`), with optional rapid-edit coalescing via `groupKey` and `groupDelay`.

```javascript title="Snapshot mode with rapid-edit grouping"
const history = await slice.build('UndoRedoService', {
   maxHistory: 50,
   groupDelay: 400,
});

history.initState({ text: '' });
history.push({ text: 'Hello' }, { groupKey: 'typing', label: 'Edit text' });
const previous = history.undo();
const next = history.redo();
```

## API

- `initState(state, { label? })` — sets the initial baseline state and resets both stacks.
- `push(state, { label?, groupKey?, groupDelay? })` — records a new state snapshot (or coalesces into the current step when `groupKey` repeats within `groupDelay` ms).
- `execute({ do, undo, label? })` — runs an imperative command and records it on the undo stack.
- `undo()` / `redo()` — steps backward or forward and returns the restored state or command result.
- `canUndo` / `canRedo` / `undoCount` / `redoCount` / `current` / `getSnapshot()`.
- `watch(component, fn)` or `watch(fn)` — subscribes to history changes with automatic cleanup when a Slice component is destroyed.
- `clear()` / `beforeDestroy()`.

## Prop Scenarios

:::script label="Interactive undo/redo text history" expected="Type or click preset actions, then Undo and Redo through the history stack"
const history = await slice.build('UndoRedoService', { sliceId: 'demo-undoredo', maxHistory: 20 });
history.initState('Initial draft');

const display = document.createElement('div');
display.style.cssText = 'padding:12px;border-radius:8px;border:1px solid var(--medium-color);background:var(--secondary-background-color);font-weight:600;margin-bottom:10px;color:var(--font-primary-color);';

const meta = document.createElement('p');
meta.style.cssText = 'margin:0 0 10px;font-size:.82rem;color:var(--font-secondary-color);';

const row = document.createElement('div');
row.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';

let step = 1;
const addBtn = await slice.build('Button', {
   value: 'Append Revision',
   onClick: () => history.push(`Revision #${step++}`, { label: `Rev ${step - 1}` }),
});
const undoBtn = await slice.build('Button', {
   value: 'Undo',
   variant: 'outlined',
   onClick: () => history.undo(),
});
const redoBtn = await slice.build('Button', {
   value: 'Redo',
   variant: 'outlined',
   onClick: () => history.redo(),
});

history.watch((snap) => {
   display.textContent = String(snap.current ?? '');
   meta.textContent = `Undo steps: ${snap.undoCount} · Redo steps: ${snap.redoCount}`;
   undoBtn.disabled = !snap.canUndo;
   redoBtn.disabled = !snap.canRedo;
});

row.append(addBtn, undoBtn, redoBtn);
const wrap = document.createElement('div');
wrap.append(display, meta, row);
return wrap;
:::

## Best Practices

- Combine `UndoRedoService` with `ShortcutService` to bind `mod+z` and `mod+shift+z` globally.
- Use `groupKey` + `groupDelay` (e.g. `400` ms) for text inputs or sliders so every keystroke does not create a separate undo step.

:::related
ShortcutService, StorageService, SignaturePad, UnsavedChangesGuard
:::
