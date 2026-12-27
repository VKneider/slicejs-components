import { test, expect } from '../../../../playwright/harness/sliceFixtures.js';

const LONG_PROMPT = [
  'Set up a Slice.js application in this workspace following the official workflow:',
  '1. Run `npx slicejs-cli init my-app` to scaffold the project.',
  '2. Run `npx slicejs-cli skill add` to install the slice-js-developer skill.',
  '3. Configure `slicejs-mcp` (`npx -y slicejs-mcp`) and read `AGENTS.md` before writing code.',
].join('\n');

test.describe('AgentSetup', () => {
  test('smoke: mounts cleanly with default props and zero page errors', async ({ mount }) => {
    const c = await mount('AgentSetup');
    await expect(c.component).toBeVisible();
    await expect(c.locator('.slice-agent-setup__shell')).toBeVisible();
    await expect(c.locator('.slice-agent-setup__copy')).toBeDisabled();
    expect(c.pageErrors()).toEqual([]);
  });

  test('shorthand command + prompt renders two tabs and starts on CLI', async ({ mount }) => {
    const c = await mount('AgentSetup', {
      command: 'npx slicejs-cli init my-app',
      prompt: LONG_PROMPT,
    });

    const tabs = c.locator('[role="tab"]');
    await expect(tabs).toHaveCount(2);
    await expect(tabs.nth(0)).toHaveAttribute('aria-selected', 'true');
    await expect(tabs.nth(0)).toHaveAttribute('tabindex', '0');
    await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'false');
    await expect(tabs.nth(1)).toHaveAttribute('tabindex', '-1');

    await expect(c.locator('.slice-agent-setup__prefix')).toHaveText('$');
    await expect(c.locator('.slice-agent-setup__command')).toHaveText('npx slicejs-cli init my-app');
    await expect(c.locator('.slice-agent-setup__prompt-wrap')).toBeHidden();
  });

  test('switching tabs via click updates DOM, ARIA, and fires onChange', async ({ mount }) => {
    const c = await mount(
      'AgentSetup',
      {
        command: 'npx slicejs-cli init my-app',
        prompt: LONG_PROMPT,
      },
      { spies: ['onChange'] }
    );

    await c.locator('[role="tab"]').nth(1).click();

    await expect(c.locator('[role="tab"]').nth(1)).toHaveAttribute('aria-selected', 'true');
    await expect(c.locator('.slice-agent-setup__command-row')).toBeHidden();
    await expect(c.locator('.slice-agent-setup__prompt-wrap')).toBeVisible();
    await expect(c.locator('.slice-agent-setup__prompt')).toHaveText(LONG_PROMPT);
    expect(await c.events('onChange')).toBe(1);
    expect(await c.component.evaluate((el) => el.activeTab)).toBe('prompt');
  });

  test('a11y: keyboard arrows, Home, and End navigate tabs with roving tabindex', async ({ mount, page }) => {
    const c = await mount('AgentSetup', {
      items: [
        { id: 'cli', label: 'CLI', kind: 'command', content: 'npx slicejs-cli init my-app' },
        { id: 'skill', label: 'Agent Skill', kind: 'command', content: 'npx slicejs-cli skill add' },
        { id: 'prompt', label: 'AI Prompt', kind: 'prompt', content: LONG_PROMPT },
      ],
    });

    const firstTab = c.locator('[role="tab"]').nth(0);
    await firstTab.focus();

    await page.keyboard.press('ArrowRight');
    await expect(c.locator('[role="tab"]').nth(1)).toBeFocused();
    await expect(c.locator('.slice-agent-setup__command')).toHaveText('npx slicejs-cli skill add');

    await page.keyboard.press('End');
    await expect(c.locator('[role="tab"]').nth(2)).toBeFocused();
    await expect(c.locator('.slice-agent-setup__prompt-wrap')).toBeVisible();

    await page.keyboard.press('Home');
    await expect(c.locator('[role="tab"]').nth(0)).toBeFocused();
    await expect(c.locator('.slice-agent-setup__command')).toHaveText('npx slicejs-cli init my-app');

    await page.keyboard.press('ArrowLeft');
    await expect(c.locator('[role="tab"]').nth(2)).toBeFocused();
  });

  test('long prompt collapses by default and toggles open/closed via aria-expanded', async ({ mount }) => {
    const c = await mount('AgentSetup', {
      command: 'npx slicejs-cli init my-app',
      prompt: LONG_PROMPT,
      activeTab: 'prompt',
    });

    const wrap = c.locator('.slice-agent-setup__prompt-wrap');
    const toggle = c.locator('.slice-agent-setup__toggle');

    await expect(wrap).toHaveClass(/is-collapsible/);
    await expect(wrap).not.toHaveClass(/is-expanded/);
    await expect(toggle).toBeVisible();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');

    await toggle.click();
    await expect(wrap).toHaveClass(/is-expanded/);
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');

    await toggle.click();
    await expect(wrap).not.toHaveClass(/is-expanded/);
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });

  test('copy button writes full command (no prefix) and full prompt even when collapsed', async ({ mount, page }) => {
    const c = await mount(
      'AgentSetup',
      {
        command: 'npx slicejs-cli init my-app',
        prompt: LONG_PROMPT,
      },
      { spies: ['onCopy'] }
    );

    await page.evaluate(() => {
      window.__copiedTexts = [];
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: {
          writeText: async (text) => {
            window.__copiedTexts.push(text);
          },
        },
      });
    });

    await c.locator('.slice-agent-setup__copy').click();
    await expect(c.locator('.slice-agent-setup__copy')).toHaveClass(/is-copied/);
    await expect(c.locator('.slice-agent-setup__copy-label')).toHaveText('Copied');
    await expect(c.locator('.slice-agent-setup__status')).toHaveText('Command copied to clipboard.');
    expect(await page.evaluate(() => window.__copiedTexts)).toEqual(['npx slicejs-cli init my-app']);

    // Switch to AI Prompt (collapsed) and copy — full text must be written.
    await c.locator('[role="tab"]').nth(1).click();
    await c.locator('.slice-agent-setup__copy').click();
    await expect(c.locator('.slice-agent-setup__status')).toHaveText('Prompt copied to clipboard.');
    expect(await page.evaluate(() => window.__copiedTexts)).toEqual([
      'npx slicejs-cli init my-app',
      LONG_PROMPT,
    ]);
    expect(await c.events('onCopy')).toBe(2);
  });

  test('single-item configuration hides the tablist and renders item hint', async ({ mount }) => {
    const c = await mount('AgentSetup', {
      items: [
        {
          id: 'only',
          label: 'CLI',
          kind: 'command',
          prefix: '>',
          content: 'pnpm dlx slicejs-cli init',
          hint: 'Requires Node.js 20+.',
        },
      ],
    });

    await expect(c.locator('.slice-agent-setup__tabs')).toBeHidden();
    await expect(c.locator('.slice-agent-setup__prefix')).toHaveText('>');
    await expect(c.locator('.slice-agent-setup__command')).toHaveText('pnpm dlx slicejs-cli init');
    await expect(c.locator('.slice-agent-setup__hint')).toHaveText('Requires Node.js 20+.');
  });

  test('variant, size, and texts props update DOM and fall back on invalid values', async ({ mount }) => {
    const c = await mount('AgentSetup', {
      command: 'npx slicejs-cli get Button',
      prompt: 'Install Button from the registry.',
      variant: 'soft',
      size: 'sm',
      texts: {
        cliTab: 'Terminal',
        promptTab: 'Agent',
        copy: 'Copy snippet',
      },
    });

    await expect(c.component).toHaveAttribute('data-variant', 'soft');
    await expect(c.component).toHaveAttribute('data-size', 'sm');
    await expect(c.locator('[role="tab"]').nth(0)).toContainText('Terminal');
    await expect(c.locator('[role="tab"]').nth(1)).toContainText('Agent');
    await expect(c.locator('.slice-agent-setup__copy-label')).toHaveText('Copy snippet');

    await c.component.evaluate((el) => {
      el.variant = 'invalid-variant';
      el.size = 'huge';
    });

    await expect(c.component).toHaveAttribute('data-variant', 'outlined');
    await expect(c.component).toHaveAttribute('data-size', 'md');
  });

  test('beforeDestroy cleans up child Icon components without leaking activeComponents', async ({ mountHtml }) => {
    const h = await mountHtml('<div id="host"></div>');

    const result = await h.page.evaluate(async () => {
      const before = window.slice.controller.activeComponents.size;
      const comp = await window.slice.build('AgentSetup', {
        command: 'npx slicejs-cli init my-app',
        prompt: 'Set up Slice.js in this workspace.',
      });
      document.getElementById('host').appendChild(comp);
      const during = window.slice.controller.activeComponents.size;
      window.slice.controller.destroyComponent(comp);
      const after = window.slice.controller.activeComponents.size;
      return { before, during, after };
    });

    expect(result.during).toBeGreaterThan(result.before);
    expect(result.after).toBe(result.before);
  });
});
