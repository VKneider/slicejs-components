export default class AgentSetupDocumentation extends HTMLElement {
  constructor(props) {
    super();
    slice.attachTemplate(this);
    slice.controller.setComponentProps(this, props);
     this.debuggerProps = [];
     this._inlineLinks = [];
     this.scriptScenarios = [
    {
      label: "Multi-tab Slice.js agent onboarding (CLI + Skill + AI Prompt)",
      expected: "three tabs (CLI, Agent Skill, AI Prompt) with per-tab hints and live copy status",
      kind: "script",
      content: "const wrapper = document.createElement('div');\nwrapper.style.cssText = 'display:grid;gap:12px;width:100%;max-width:640px';\n\nconst status = document.createElement('p');\nstatus.style.cssText = 'margin:0;font-size:0.82rem;color:var(--font-secondary-color)';\nstatus.textContent = 'Select a tab or click Copy to test callbacks.';\n\nconst setup = await slice.build('AgentSetup', {\n  variant: 'outlined',\n  items: [\n    {\n      id: 'cli',\n      label: 'CLI',\n      kind: 'command',\n      icon: 'terminal',\n      content: 'npx slicejs-cli init my-app',\n      hint: 'Scaffolds a routed Slice.js app with AGENTS.md, themes, and dev server.'\n    },\n    {\n      id: 'skill',\n      label: 'Agent Skill',\n      kind: 'command',\n      icon: 'code',\n      content: 'npx slicejs-cli skill add',\n      hint: 'Installs the official slice-js-developer skill into .claude/skills/.'\n    },\n    {\n      id: 'prompt',\n      label: 'AI Prompt',\n      kind: 'prompt',\n      icon: 'wand-magic-sparkles',\n      content: [\n        'Set up a Slice.js application in this workspace:',\n        '1. Scaffold the project with `npx slicejs-cli init my-app`.',\n        '2. Install the official agent skill with `npx slicejs-cli skill add`.',\n        '3. Connect `slicejs-mcp` (`npx -y slicejs-mcp`) and read `AGENTS.md` before coding.'\n      ].join('\\n'),\n      hint: 'Paste into Claude Code, Cursor, Codex, or OpenCode.'\n    }\n  ],\n  onChange: (id) => {\n    status.textContent = `Active tab switched to \"${id}\".`;\n  },\n  onCopy: ({ id, copied }) => {\n    status.textContent = copied ? `Copied full content from \"${id}\".` : `Clipboard unavailable for \"${id}\".`;\n  }\n});\n\nwrapper.append(setup, status);\nreturn wrapper;",
      run: async function (component, slice, document, mount) {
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
}
    },
    {
      label: "Custom product onboarding (soft variant, compact size)",
      expected: "compact AgentSetup customized for a user's own project with custom prefix and expanded prompt",
      kind: "script",
      content: "const setup = await slice.build('AgentSetup', {\n  variant: 'soft',\n  size: 'sm',\n  activeTab: 'prompt',\n  expanded: true,\n  commandPrefix: '>',\n  command: 'pnpm dlx acme-sdk init',\n  prompt: 'Install acme-sdk in this repository, configure ACME_API_KEY in .env.example, and wrap the client in src/Components/Service/AcmeService/.',\n  texts: {\n    cliTab: 'Install CLI',\n    promptTab: 'Setup Prompt',\n    copy: 'Copy'\n  }\n});\n\nreturn setup;",
      run: async function (component, slice, document, mount) {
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
}
    }
  ];
  }

  async init() {
    this.markdownPath = "agent-setup.md";
    this.markdownContent = "---\ntitle: AgentSetup\nroute: /docs/display/agent-setup\nnavLabel: AgentSetup\nsection: Display\ngroup: Code\norder: 20\ndescription: Compact CLI command and AI agent setup prompt switcher with one-click clipboard copy, collapsible prompt preview, and full prop customization.\ncomponent: AgentSetupDocumentation\ngenerate: true\nstatus: new\ntags: [agent, prompt, cli, copy, setup, onboarding, display, code]\n---\n\n# AgentSetup\n\n## Overview\n`AgentSetup` is a compact onboarding bar built for the modern **CLI + AI Agent Prompt** workflow: let developers copy a one-line `npx` / CLI command or switch to a ready-to-paste setup prompt for AI coding agents (Claude Code, Cursor, Codex, OpenCode) without cluttering a hero section.\n\nAlthough designed for Slice.js agent setup, every tab, command, prompt, icon, prefix, and label is customizable via props so any project can adopt it for its own CLI, SDK, or MCP onboarding.\n\n### When to use it\n- **Landing heroes and quick-start CTAs**: offer both a terminal install command and an AI agent setup prompt in a single compact surface.\n- **SDK, CLI, or MCP onboarding pages**: present `CLI`, `Agent Skill`, and `AI Prompt` tabs side by side with a stable Copy button that never shifts position across tabs.\n- **Package manager or setup switchers**: pass custom `items` for `npm`, `pnpm`, and an AI prompt.\n\n### When not to use it\n- **Multi-line syntax-highlighted source code**: use [CodeVisualizer](/docs/display/code-visualizer).\n- **General page navigation or rich interactive panels**: use [Tabs](/docs/navigation/tabs).\n\n## Core Behavior\n- **Two ways to configure**:\n  - **Shorthand**: pass `command` and `prompt` for an automatic two-tab `CLI` + `AI Prompt` switcher.\n  - **Custom `items`**: pass an array of `{ id, label, content, kind?, prefix?, icon?, hint?, copyLabel? }` for any number of tabs (`kind: 'command' | 'prompt'`).\n- **One-click full copy**: copying on a `command` tab copies only the command (never the `$` prefix). Copying on a `prompt` tab always copies the complete prompt even when collapsed.\n- **Compact hero ergonomics**: long or multi-line prompts collapse cleanly to 3 lines when `collapsible: true` (default) with an accessible `Show full prompt` / `Show less` toggle (`aria-expanded`).\n- **Accessibility**: implements WAI-ARIA `tablist` / `tab` / `tabpanel` with roving `tabindex`, `ArrowLeft`/`ArrowRight`/`Home`/`End` keyboard navigation, and an `aria-live=\"polite\"` status announcement on copy.\n- **Built-in i18n**: ships English and Spanish defaults under `slice.agentSetup` and accepts per-instance overrides through the `texts` prop.\n\n## Live Preview\n:::component name=\"AgentSetup\"\n{\n  \"command\": \"npx slicejs-cli init my-app\",\n  \"prompt\": \"Set up a Slice.js project in this workspace:\\n1. Run `npx slicejs-cli init my-app` to scaffold the app.\\n2. Run `npx slicejs-cli skill add` to install the official agent skill.\\n3. Configure `slicejs-mcp` and read `AGENTS.md` before creating components.\",\n  \"hint\": \"Switch tabs to copy either the CLI command or the full AI agent prompt.\"\n}\n:::\n\n## Examples\n:::script label=\"Multi-tab Slice.js agent onboarding (CLI + Skill + AI Prompt)\" expected=\"three tabs (CLI, Agent Skill, AI Prompt) with per-tab hints and live copy status\"\nconst wrapper = document.createElement('div');\nwrapper.style.cssText = 'display:grid;gap:12px;width:100%;max-width:640px';\n\nconst status = document.createElement('p');\nstatus.style.cssText = 'margin:0;font-size:0.82rem;color:var(--font-secondary-color)';\nstatus.textContent = 'Select a tab or click Copy to test callbacks.';\n\nconst setup = await slice.build('AgentSetup', {\n  variant: 'outlined',\n  items: [\n    {\n      id: 'cli',\n      label: 'CLI',\n      kind: 'command',\n      icon: 'terminal',\n      content: 'npx slicejs-cli init my-app',\n      hint: 'Scaffolds a routed Slice.js app with AGENTS.md, themes, and dev server.'\n    },\n    {\n      id: 'skill',\n      label: 'Agent Skill',\n      kind: 'command',\n      icon: 'code',\n      content: 'npx slicejs-cli skill add',\n      hint: 'Installs the official slice-js-developer skill into .claude/skills/.'\n    },\n    {\n      id: 'prompt',\n      label: 'AI Prompt',\n      kind: 'prompt',\n      icon: 'wand-magic-sparkles',\n      content: [\n        'Set up a Slice.js application in this workspace:',\n        '1. Scaffold the project with `npx slicejs-cli init my-app`.',\n        '2. Install the official agent skill with `npx slicejs-cli skill add`.',\n        '3. Connect `slicejs-mcp` (`npx -y slicejs-mcp`) and read `AGENTS.md` before coding.'\n      ].join('\\n'),\n      hint: 'Paste into Claude Code, Cursor, Codex, or OpenCode.'\n    }\n  ],\n  onChange: (id) => {\n    status.textContent = `Active tab switched to \"${id}\".`;\n  },\n  onCopy: ({ id, copied }) => {\n    status.textContent = copied ? `Copied full content from \"${id}\".` : `Clipboard unavailable for \"${id}\".`;\n  }\n});\n\nwrapper.append(setup, status);\nreturn wrapper;\n:::\n\n:::script label=\"Custom product onboarding (soft variant, compact size)\" expected=\"compact AgentSetup customized for a user's own project with custom prefix and expanded prompt\"\nconst setup = await slice.build('AgentSetup', {\n  variant: 'soft',\n  size: 'sm',\n  activeTab: 'prompt',\n  expanded: true,\n  commandPrefix: '>',\n  command: 'pnpm dlx acme-sdk init',\n  prompt: 'Install acme-sdk in this repository, configure ACME_API_KEY in .env.example, and wrap the client in src/Components/Service/AcmeService/.',\n  texts: {\n    cliTab: 'Install CLI',\n    promptTab: 'Setup Prompt',\n    copy: 'Copy'\n  }\n});\n\nreturn setup;\n:::\n\n## Pitfalls\n:::warning\nKeep `command` as a single runnable command line without the leading `$` — `AgentSetup` renders `commandPrefix` visually and omits it when copying to the clipboard.\n:::\n\n:::related\n- [CodeVisualizer](/docs/display/code-visualizer) - Syntax-highlighted multi-line source snippets.\n- [Tabs](/docs/navigation/tabs) - Full-featured tab navigation for arbitrary views.\n- [Callout](/docs/display/callout) - Highlighted editorial notes and tips.\n:::\n";
    if (true) {
      await this.setupCopyButton();
    }
      {
         const container = this.querySelector('[data-block-id="doc-block-1"]');
         if (container) {
            const presets = {
               new: { label: 'New', tone: 'accent' },
               updated: { label: 'Updated', tone: 'info' },
               deprecated: { label: 'Deprecated', tone: 'warning' },
               beta: { label: 'Beta', tone: 'info' },
               experimental: { label: 'Experimental', tone: 'neutral' }
            };
            const key = String("new").toLowerCase();
            const preset = presets[key] || { label: "new", tone: 'neutral' };
            const badge = await slice.build('Badge', {
               label: preset.label,
               tone: preset.tone,
               variant: 'soft',
               size: 'sm',
               shape: 'rounded'
            });
            if (badge) container.appendChild(badge);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-2"]');
         if (container) {
            let props = {};
            if ("{\n  \"command\": \"npx slicejs-cli init my-app\",\n  \"prompt\": \"Set up a Slice.js project in this workspace:\\n1. Run `npx slicejs-cli init my-app` to scaffold the app.\\n2. Run `npx slicejs-cli skill add` to install the official agent skill.\\n3. Configure `slicejs-mcp` and read `AGENTS.md` before creating components.\",\n  \"hint\": \"Switch tabs to copy either the CLI command or the full AI agent prompt.\"\n}") {
               try {
                  props = JSON.parse("{\n  \"command\": \"npx slicejs-cli init my-app\",\n  \"prompt\": \"Set up a Slice.js project in this workspace:\\n1. Run `npx slicejs-cli init my-app` to scaffold the app.\\n2. Run `npx slicejs-cli skill add` to install the official agent skill.\\n3. Configure `slicejs-mcp` and read `AGENTS.md` before creating components.\",\n  \"hint\": \"Switch tabs to copy either the CLI command or the full AI agent prompt.\"\n}");
               } catch (error) {
                  console.warn('Invalid component props JSON:', error);
               }
            }
            const component = await slice.build('AgentSetup', props);
            container.appendChild(component);
         }
       }
      {
         const container = this.querySelector('[data-block-id="doc-block-5"]');
         if (container) {
            const body = document.createElement('div');
            body.className = 'doc-callout-body';
            body.innerHTML = "<p>Keep <code>command</code> as a single runnable command line without the leading <code>$</code> — <code>AgentSetup</code> renders <code>commandPrefix</code> visually and omits it when copying to the clipboard.</p>";
            const callout = await slice.build('Callout', {
               tone: "warning",
               variant: "soft",
               title: "Warning",
               content: Array.from(body.childNodes)
            });
            container.appendChild(callout || body);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-6"]');
         if (container) {
            const items = [{"title":"CodeVisualizer","path":"/docs/display/code-visualizer","text":"Syntax-highlighted multi-line source snippets."},{"title":"Tabs","path":"/docs/navigation/tabs","text":"Full-featured tab navigation for arbitrary views."},{"title":"Callout","path":"/docs/display/callout","text":"Highlighted editorial notes and tips."}];
            const cards = [];
            for (const item of items) {
               const card = await slice.build('Card', {
                  title: item.title,
                  text: item.text || '',
                  // The small mark beside the title, not the banner: a page
                  // of four related links should not be four big arrows.
                  headerIcon: 'arrow-right',
                  interactive: true,
                  onClick: () => {
                     if (/^https?:/i.test(item.path)) {
                        window.open(item.path, '_blank', 'noopener,noreferrer');
                     } else {
                        slice.router.navigate(item.path);
                     }
                  }
               });
               if (card) cards.push(card);
            }
            const grid = await slice.build('Grid', {
               columns: items.length === 4 ? 2 : Math.min(3, Math.max(1, cards.length)),
               gap: '14px',
               items: cards
            });
            if (grid) container.appendChild(grid);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-7"]');
         if (container) {
            let props = {};
            if ("{\"props\":[{\"path\":\"items\",\"type\":\"array\",\"required\":false,\"default\":\"[]\",\"allowedValues\":[]},{\"path\":\"command\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"prompt\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"commandPrefix\",\"type\":\"string\",\"required\":false,\"default\":\"$\",\"allowedValues\":[]},{\"path\":\"activeTab\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"variant\",\"type\":\"string\",\"required\":false,\"default\":\"outlined\",\"allowedValues\":[\"outlined\",\"soft\",\"filled\"]},{\"path\":\"size\",\"type\":\"string\",\"required\":false,\"default\":\"md\",\"allowedValues\":[\"sm\",\"md\"]},{\"path\":\"hint\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"collapsible\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"expanded\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"ariaLabel\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"texts\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onCopy\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}") {
               try {
                  props = JSON.parse("{\"props\":[{\"path\":\"items\",\"type\":\"array\",\"required\":false,\"default\":\"[]\",\"allowedValues\":[]},{\"path\":\"command\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"prompt\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"commandPrefix\",\"type\":\"string\",\"required\":false,\"default\":\"$\",\"allowedValues\":[]},{\"path\":\"activeTab\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"variant\",\"type\":\"string\",\"required\":false,\"default\":\"outlined\",\"allowedValues\":[\"outlined\",\"soft\",\"filled\"]},{\"path\":\"size\",\"type\":\"string\",\"required\":false,\"default\":\"md\",\"allowedValues\":[\"sm\",\"md\"]},{\"path\":\"hint\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"collapsible\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"expanded\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"ariaLabel\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"texts\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onCopy\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}");
               } catch (error) {
                  console.warn('Invalid component props JSON:', error);
               }
            }
            const component = await slice.build('PropsTable', props);
            container.appendChild(component);
         }
       }
      {
         const links = [{"text":"CodeVisualizer","path":"/docs/display/code-visualizer"},{"text":"Tabs","path":"/docs/navigation/tabs"}];
         for (const [index, linkProps] of links.entries()) {
            const placeholder = this.querySelector('[data-inline-link="' + index + '"]');
            if (!placeholder) continue;
            const link = await slice.build('Link', linkProps);
            placeholder.replaceWith(link);
            this._inlineLinks.push(link);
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
      () => slice.build("AgentSetup", props)
    ];
  }
}

customElements.define('slice-agentsetupdocumentation', AgentSetupDocumentation);
