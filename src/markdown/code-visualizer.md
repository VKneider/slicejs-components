---
title: CodeVisualizer
route: /docs/display/code-visualizer
navLabel: CodeVisualizer
section: Display
group: Code
order: 10
description: CodeVisualizer documentation with multi-language syntax highlighting, line numbers, line highlighting, and copy scenarios.
component: CodeVisualizerDocumentation
generate: true
tags: [code, syntax, highlight, display, python, sql, typescript]
---

# CodeVisualizer

## Overview
`CodeVisualizer` displays syntax-highlighted code blocks with a one-click copy-to-clipboard button, optional line numbers, and line-range highlighting. It uses a zero-dependency single-pass tokenizer mapped to Slice theme tokens across 10 languages plus plain text fallback.

## API and Behavior
- `value` (`string`): raw source code displayed and copied verbatim to the clipboard.
- `language` (`string`, default `'javascript'`): supports `javascript` (`js`), `typescript` (`ts`), `python` (`py`), `sql`, `java`, `csharp` (`cs`), `bash` (`sh`), `html`, `css`, `json`, and `plain` (`text`).
- `showLineNumbers` (`boolean`, default `false`): renders a non-selectable line-number gutter on the left.
- `highlightLines` (`string`, default `''`): comma-separated 1-based line numbers or ranges (for example `"2, 4-6"`) emphasized with a primary accent bar and soft tint.
- Reactive setters re-render automatically when `value`, `language`, `showLineNumbers`, or `highlightLines` change after mount.

## Live Preview
:::component name="CodeVisualizer"
{
  "value": "const answer = 42;\nconsole.log(answer);",
  "language": "javascript",
  "showLineNumbers": true,
  "highlightLines": "2"
}
:::

## Prop Scenarios
:::script label="JavaScript with line numbers and highlighted lines" expected="renders JS code with line gutter and highlighted lines 2-3"
const code = await slice.build('CodeVisualizer', {
  value: `function greet(name) {
  const message = "Hello, " + name;
  console.log(message);
  return message;
}

greet("World");`,
  language: 'javascript',
  showLineNumbers: true,
  highlightLines: '2-3'
});

return code;
:::

:::script label="Python and SQL highlighting" expected="renders Python and SQL blocks with language-specific keywords and comments"
const wrapper = document.createElement('div');
wrapper.style.display = 'grid';
wrapper.style.gap = '12px';

const py = await slice.build('CodeVisualizer', {
  value: `def binary_search(arr, target):
    # O(log n) search
    lo, hi = 0, len(arr) - 1
    return lo, hi`,
  language: 'python',
  showLineNumbers: true,
  highlightLines: '3'
});

const sql = await slice.build('CodeVisualizer', {
  value: `SELECT id, name, COUNT(*) AS total
FROM courses
WHERE active = 1 -- only published
GROUP BY id, name;`,
  language: 'sql',
  showLineNumbers: true
});

wrapper.append(py, sql);
return wrapper;
:::

:::script label="HTML and CSS highlighting" expected="renders HTML tags/attributes and CSS selectors/properties"
const wrapper = document.createElement('div');
wrapper.style.display = 'grid';
wrapper.style.gap = '12px';

const html = await slice.build('CodeVisualizer', {
  value: `<div class="container">
  <h1>Title</h1>
  <p>Description here</p>
</div>`,
  language: 'html'
});

const css = await slice.build('CodeVisualizer', {
  value: `.container {
  display: flex;
  gap: 1rem;
  background: #f9fafb;
  border-radius: 8px;
}`,
  language: 'css'
});

wrapper.append(html, css);
return wrapper;
:::

:::script label="Unknown language fallback" expected="renders plain escaped code without colors"
const code = await slice.build('CodeVisualizer', {
  value: 'some raw text without highlighting',
  language: 'text'
});

return code;
:::

## Best Practices
:::tip
Enable `showLineNumbers: true` and `highlightLines: "2, 4-6"` in tutorials, lectures, and code reviews to draw attention to key statements without altering the copied clipboard text.
:::

## Pitfalls
:::warning
Unknown language identifiers fall back cleanly to escaped plain text. Pass a supported language alias (`js`, `ts`, `py`, `sql`, `java`, `cs`, `sh`, `html`, `css`, `json`) for syntax token colors.
:::

:::related
- [Json viewer](/docs/display/json-viewer) - Data instead of source.
- [Html service](/docs/services/html-service) - Markup that must be sanitized first.
- [Table](/docs/data/table) - Code in a cell.
:::
