---
title: AgentSetup
route: /docs/display/agent-setup
navLabel: AgentSetup
section: Display
group: Code
order: 20
description: Compact CLI command and AI agent setup prompt switcher with one-click clipboard copy, collapsible prompt preview, and full prop customization.
component: AgentSetupDocumentation
generate: true
status: new
tags: [agent, prompt, cli, copy, setup, onboarding, display, code]
---

# AgentSetup

## Overview
`AgentSetup` is a compact onboarding bar built for the modern **CLI + AI Agent Prompt** workflow: let developers copy a one-line `npx` / CLI command or switch to a ready-to-paste setup prompt for AI coding agents (Claude Code, Cursor, Codex, OpenCode) without cluttering a hero section.

Although designed for Slice.js agent setup, every tab, command, prompt, icon, prefix, and label is customizable via props so any project can adopt it for its own CLI, SDK, or MCP onboarding.

### When to use it
- **Landing heroes and quick-start CTAs**: offer both a terminal install command and an AI agent setup prompt in a single compact surface.
- **SDK, CLI, or MCP onboarding pages**: present `CLI`, `Agent Skill`, and `AI Prompt` tabs side by side with a stable Copy button that never shifts position across tabs.
- **Package manager or setup switchers**: pass custom `items` for `npm`, `pnpm`, and an AI prompt.

### When not to use it
- **Multi-line syntax-highlighted source code**: use [CodeVisualizer](/docs/display/code-visualizer).
- **General page navigation or rich interactive panels**: use [Tabs](/docs/navigation/tabs).

## Core Behavior
- **Two ways to configure**:
  - **Shorthand**: pass `command` and `prompt` for an automatic two-tab `CLI` + `AI Prompt` switcher.
  - **Custom `items`**: pass an array of `{ id, label, content, kind?, prefix?, icon?, hint?, copyLabel? }` for any number of tabs (`kind: 'command' | 'prompt'`).
- **One-click full copy**: copying on a `command` tab copies only the command (never the `$` prefix). Copying on a `prompt` tab always copies the complete prompt even when collapsed.
- **Compact hero ergonomics**: long or multi-line prompts collapse cleanly to 3 lines when `collapsible: true` (default) with an accessible `Show full prompt` / `Show less` toggle (`aria-expanded`).
- **Accessibility**: implements WAI-ARIA `tablist` / `tab` / `tabpanel` with roving `tabindex`, `ArrowLeft`/`ArrowRight`/`Home`/`End` keyboard navigation, and an `aria-live="polite"` status announcement on copy.
- **Built-in i18n**: ships English and Spanish defaults under `slice.agentSetup` and accepts per-instance overrides through the `texts` prop.

## Live Preview
:::component name="AgentSetup"
{
  "command": "npx slicejs-cli init my-app",
  "prompt": "Set up a Slice.js project in this workspace:\n1. Run `npx slicejs-cli init my-app` to scaffold the app.\n2. Run `npx slicejs-cli skill add` to install the official agent skill.\n3. Configure `slicejs-mcp` and read `AGENTS.md` before creating components.",
  "hint": "Switch tabs to copy either the CLI command or the full AI agent prompt."
}
:::

## Examples
:::script label="Multi-tab Slice.js agent onboarding (CLI + Skill + AI Prompt)" expected="three tabs (CLI, Agent Skill, AI Prompt) with per-tab hints and live copy status"
const wrapper = document.createElement('div');
wrapper.style.cssText = 'display:grid;gap:12px;width:100%;max-width:640px';

const status = document.createElement('p');
status.style.cssText = 'margin:0;font-size:0.82rem;color:var(--font-secondary-color)';
status.textContent = 'Select a tab or click Copy to test callbacks.';

const setup = await slice.build('AgentSetup', {
  variant: 'outlined',
  items: [
    {
      id: 'cli',
      label: 'CLI',
      kind: 'command',
      icon: 'terminal',
      content: 'npx slicejs-cli init my-app',
      hint: 'Scaffolds a routed Slice.js app with AGENTS.md, themes, and dev server.'
    },
    {
      id: 'skill',
      label: 'Agent Skill',
      kind: 'command',
      icon: 'code',
      content: 'npx slicejs-cli skill add',
      hint: 'Installs the official slice-js-developer skill into .claude/skills/.'
    },
    {
      id: 'prompt',
      label: 'AI Prompt',
      kind: 'prompt',
      icon: 'wand-magic-sparkles',
      content: [
        'Set up a Slice.js application in this workspace:',
        '1. Scaffold the project with `npx slicejs-cli init my-app`.',
        '2. Install the official agent skill with `npx slicejs-cli skill add`.',
        '3. Connect `slicejs-mcp` (`npx -y slicejs-mcp`) and read `AGENTS.md` before coding.'
      ].join('\n'),
      hint: 'Paste into Claude Code, Cursor, Codex, or OpenCode.'
    }
  ],
  onChange: (id) => {
    status.textContent = `Active tab switched to "${id}".`;
  },
  onCopy: ({ id, copied }) => {
    status.textContent = copied ? `Copied full content from "${id}".` : `Clipboard unavailable for "${id}".`;
  }
});

wrapper.append(setup, status);
return wrapper;
:::

:::script label="Custom product onboarding (soft variant, compact size)" expected="compact AgentSetup customized for a user's own project with custom prefix and expanded prompt"
const setup = await slice.build('AgentSetup', {
  variant: 'soft',
  size: 'sm',
  activeTab: 'prompt',
  expanded: true,
  commandPrefix: '>',
  command: 'pnpm dlx acme-sdk init',
  prompt: 'Install acme-sdk in this repository, configure ACME_API_KEY in .env.example, and wrap the client in src/Components/Service/AcmeService/.',
  texts: {
    cliTab: 'Install CLI',
    promptTab: 'Setup Prompt',
    copy: 'Copy'
  }
});

return setup;
:::

## Pitfalls
:::warning
Keep `command` as a single runnable command line without the leading `$` — `AgentSetup` renders `commandPrefix` visually and omits it when copying to the clipboard.
:::

:::related
- [CodeVisualizer](/docs/display/code-visualizer) - Syntax-highlighted multi-line source snippets.
- [Tabs](/docs/navigation/tabs) - Full-featured tab navigation for arbitrary views.
- [Callout](/docs/display/callout) - Highlighted editorial notes and tips.
:::
