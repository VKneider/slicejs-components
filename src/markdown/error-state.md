---
title: ErrorState
route: /docs/display/error-state
navLabel: ErrorState
section: Display
group: Basic
order: 25
description: The recoverable failure state for page and widget fetches, with tone, surface, error code, retry reentrancy protection and secondary escape action.
component: ErrorStateDocumentation
generate: true
tags: [error, failure, retry, fallback, state]
---

# ErrorState

## Overview

The sibling to [EmptyState](/docs/display/empty-state) for when a view or widget **failed to load**.
Use `EmptyState` when an absence is expected ("No messages yet"), and `ErrorState` when a request
broke and the user needs a clear recovery path.

`ErrorState` pairs a semantic `tone`, optional technical `code`, a built-in reentrancy-guarded retry
action (automatically driving `Button.loading` while your async retry runs), and an optional
secondary escape route or callback.

## API

- `tone` (`'danger' | 'warning' | 'neutral'`, default `'danger'`) — semantic severity and accent color. (`variant` is accepted as a deprecated alias.)
- `surface` (`'plain' | 'card' | 'inline'`, default `'plain'`) — `'plain'` for full sections, `'card'` for bordered panels, `'inline'` for compact horizontal widget errors.
- `size` (`'md' | 'sm'`, default `'md'`) — spacing and icon density.
- `icon` (string, default `''`) — `Icon` name; empty picks the tone's default icon; `false` or `'none'` hides the icon.
- `iconSize` (string, default `'large'`)
- `title` (string) — error heading. Hidden when empty.
- `description` (string) — human-readable explanation. Hidden when empty.
- `code` (string) — optional monospace status/error code pill (e.g. `'HTTP 503'`). Hidden when empty.
- `retryLabel` (string) — label for the retry `Button`. Defaults to localized `'Retry'` when `onRetry` is provided.
- `onRetry` (function) — async or sync retry handler. Guarded against double-clicks while running and toggles `loading: true` on the retry button automatically.
- `secondaryLabel` (string) — label for the optional secondary action `Button`.
- `secondaryRoute` (string) — route navigated by the secondary button.
- `onSecondary` (function) — secondary click handler (**wins over `secondaryRoute`**).

## Prop Scenarios

:::script label="Page-level fetch failure with retry" expected="a danger error state with code pill, async loading retry button and secondary action"
let attempts = 0;
const status = document.createElement('p');
status.style.cssText = 'font-family:system-ui,sans-serif;font-size:.8rem;color:var(--font-secondary-color);margin-top:8px;text-align:center;';
status.textContent = 'Click Retry to see the built-in loading and reentrancy guard.';

const err = await slice.build('ErrorState', {
  tone: 'danger',
  surface: 'card',
  title: 'Could not load invoices',
  description: 'The billing service timed out before responding. Your data is safe — try again in a moment.',
  code: 'HTTP 504 · TIMEOUT',
  retryLabel: 'Retry now',
  onRetry: async () => {
    attempts += 1;
    await new Promise((r) => setTimeout(r, 450));
    status.textContent = `Retry completed (attempt ${attempts}).`;
  },
  secondaryLabel: 'Back to dashboard',
  onSecondary: () => { status.textContent = 'Secondary escape action triggered.'; },
});

mount(err);
mount(status);
:::

:::script label="Inline widget warning" expected="a compact horizontal warning bar with an inline retry button"
return await slice.build('ErrorState', {
  tone: 'warning',
  surface: 'inline',
  size: 'sm',
  title: 'Live metrics unavailable',
  description: 'Showing cached snapshot from 5 minutes ago.',
  retryLabel: 'Refresh',
  onRetry: async () => new Promise((r) => setTimeout(r, 300)),
});
:::

:::script label="Neutral fallback without code" expected="a quiet neutral error block"
return await slice.build('ErrorState', {
  tone: 'neutral',
  size: 'sm',
  title: 'Preview unavailable',
  description: 'This file format cannot be rendered in the browser.',
});
:::

## Best Practices

:::tip
Keep the title plain-language ("Could not load orders") and put technical identifiers (`HTTP 503`,
`ERR_NETWORK`) in `code` so support teams can diagnose issues without scaring non-technical users.
:::

## Pitfalls

:::warning
Never render `EmptyState` inside a `catch` block: an empty list that failed to fetch looks like data
loss. Use `ErrorState` with `onRetry` so the user can recover without reloading the whole app.
:::

:::related
- [EmptyState](/docs/display/empty-state) - Expected absence of data (zero-state).
- [Alert](/docs/feedback/alert) - Inline banners and undo notifications.
- [Button](/docs/input/button) - Action triggers with native `loading` state.
:::
