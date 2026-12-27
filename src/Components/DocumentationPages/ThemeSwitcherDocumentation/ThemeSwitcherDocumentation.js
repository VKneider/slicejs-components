export default class ThemeSwitcherDocumentation extends HTMLElement {
  constructor(props) {
    super();
    slice.attachTemplate(this);
    slice.controller.setComponentProps(this, props);
     this.debuggerProps = [];
     this._inlineLinks = [];
     this.scriptScenarios = [
    {
      label: "default button variant",
      expected: "compact pill showing the active theme name",
      kind: "script",
      content: "const switcher = await slice.build('ThemeSwitcher', {\n  label: 'Theme'\n});\nreturn switcher;",
      run: async function (component, slice, document, mount) {
const switcher = await slice.build('ThemeSwitcher', {
  label: 'Theme'
});
return switcher;
}
    },
    {
      label: "menu-item variant",
      expected: "full-width row with caption on the left and value on the right",
      kind: "script",
      content: "const switcher = await slice.build('ThemeSwitcher', {\n  label: 'Appearance',\n  variant: 'menu-item'\n});\n\nconst host = document.createElement('div');\nhost.style.maxWidth = '240px';\nhost.appendChild(switcher);\nreturn host;",
      run: async function (component, slice, document, mount) {
const switcher = await slice.build('ThemeSwitcher', {
  label: 'Appearance',
  variant: 'menu-item'
});

const host = document.createElement('div');
host.style.maxWidth = '240px';
host.appendChild(switcher);
return host;
}
    },
    {
      label: "custom theme list",
      expected: "cycles through the provided themes in order",
      kind: "script",
      content: "const switcher = await slice.build('ThemeSwitcher', {\n  label: 'Theme',\n  themes: ['LIGHT', 'DARK']\n});\nreturn switcher;",
      run: async function (component, slice, document, mount) {
const switcher = await slice.build('ThemeSwitcher', {
  label: 'Theme',
  themes: ['LIGHT', 'DARK']
});
return switcher;
}
    },
    {
      label: "onChange callback",
      expected: "status text updates each time the theme is switched",
      kind: "script",
      content: "const status = document.createElement('p');\nstatus.textContent = 'Click the switcher to change the theme';\n\nconst switcher = await slice.build('ThemeSwitcher', {\n  label: 'Theme',\n  onChange: (name) => {\n    status.textContent = `Active theme: ${name}`;\n  }\n});\n\nconst host = document.createElement('div');\nhost.style.display = 'flex';\nhost.style.flexDirection = 'column';\nhost.style.gap = '10px';\nhost.appendChild(switcher);\nhost.appendChild(status);\nreturn host;",
      run: async function (component, slice, document, mount) {
const status = document.createElement('p');
status.textContent = 'Click the switcher to change the theme';

const switcher = await slice.build('ThemeSwitcher', {
  label: 'Theme',
  onChange: (name) => {
    status.textContent = `Active theme: ${name}`;
  }
});

const host = document.createElement('div');
host.style.display = 'flex';
host.style.flexDirection = 'column';
host.style.gap = '10px';
host.appendChild(switcher);
host.appendChild(status);
return host;
}
    },
    {
      label: "display map",
      expected: "the pill reads 'Light' with a sun icon instead of 'LIGHT'",
      kind: "script",
      content: "const switcher = await slice.build('ThemeSwitcher', {\n  label: 'Theme',\n  display: {\n    LIGHT: { label: 'Light', icon: 'sun' },\n    DARK: { label: 'Dark', icon: 'moon' }\n  }\n});\nreturn switcher;",
      run: async function (component, slice, document, mount) {
const switcher = await slice.build('ThemeSwitcher', {
  label: 'Theme',
  display: {
    LIGHT: { label: 'Light', icon: 'sun' },
    DARK: { label: 'Dark', icon: 'moon' }
  }
});
return switcher;
}
    }
  ];
  }

  async init() {
    this.markdownPath = "theme-switcher.md";
    this.markdownContent = "---\ntitle: ThemeSwitcher\nroute: /docs/input/theme-switcher\nnavLabel: ThemeSwitcher\nsection: Input Components\ngroup: Basic\norder: 16\ndescription: A one-click control that cycles through your registered themes and keeps every theme control in sync.\ncomponent: ThemeSwitcherDocumentation\ngenerate: true\ntags: [theme, switcher, toggle, dark-mode, settings]\n---\n\n# ThemeSwitcher\n\n## Overview\n`ThemeSwitcher` is a single button that **cycles** through the themes you give it,\nshowing the active theme's name as its value. It is the lightweight counterpart to\n[`ThemeSelector`](/docs/input/theme-selector): use `ThemeSelector` for a binary\nLIGHT/DARK toggle with icons, and `ThemeSwitcher` when you want a compact text control\nthat walks an arbitrary list of themes (e.g. `LIGHT → DARK → SOLARIZED → …`).\n\nIt works in two visual variants — a compact `button` pill for topbars/toolbars, and a\nfull-width `menu-item` row for dropdowns and user menus.\n\n## Core Behavior\n- `themes` is the ordered list to cycle through. Each click advances to the next entry\n  and wraps around at the end. Defaults to `['LIGHT', 'DARK']`.\n- On switch it calls `slice.setTheme(next)`, dispatches a global `themeChanged`\n  `CustomEvent` (so every other theme control on the page stays in sync), and invokes\n  the optional `onChange(themeName)` handler.\n- It also **listens** for `themeChanged`, so changing the theme anywhere else updates\n  the displayed value automatically.\n- `variant` switches the layout: `'button'` (default) hides the caption and renders a\n  pill; `'menu-item'` shows the `label` caption on the left and the value on the right.\n- `display` maps a theme name to its label and icon, e.g. `{ LIGHT: { label: 'Light', icon: 'sun' } }`.\n  It is **opt-in and empty by default**, so without it the raw registered theme name (`LIGHT`,\n  `SOLARIZED`) is what the user sees. A theme with no entry falls back to its raw name and a generic\n  palette icon, so a custom theme never renders blank.\n- The control renders an icon slot that follows the current theme; an unknown icon name is ignored\n  rather than breaking the button.\n- The document listener is registered in `init()` and removed in `beforeDestroy()`.\n\n## Live Preview\n:::component name=\"ThemeSwitcher\"\n{\n  \"label\": \"Theme\",\n  \"variant\": \"button\"\n}\n:::\n\n## Example\n```javascript title=\"Cycle through three themes in a topbar\"\nconst switcher = await slice.build('ThemeSwitcher', {\n  themes: ['LIGHT', 'DARK', 'SOLARIZED'],\n  variant: 'button',\n  onChange: (name) => slice.logger.logInfo('App', `Theme changed to ${name}`)\n});\nthis.appendChild(switcher);\n```\n\n## Prop Scenarios\n:::script label=\"default button variant\" expected=\"compact pill showing the active theme name\"\nconst switcher = await slice.build('ThemeSwitcher', {\n  label: 'Theme'\n});\nreturn switcher;\n:::\n\n:::script label=\"menu-item variant\" expected=\"full-width row with caption on the left and value on the right\"\nconst switcher = await slice.build('ThemeSwitcher', {\n  label: 'Appearance',\n  variant: 'menu-item'\n});\n\nconst host = document.createElement('div');\nhost.style.maxWidth = '240px';\nhost.appendChild(switcher);\nreturn host;\n:::\n\n:::script label=\"custom theme list\" expected=\"cycles through the provided themes in order\"\nconst switcher = await slice.build('ThemeSwitcher', {\n  label: 'Theme',\n  themes: ['LIGHT', 'DARK']\n});\nreturn switcher;\n:::\n\n:::script label=\"onChange callback\" expected=\"status text updates each time the theme is switched\"\nconst status = document.createElement('p');\nstatus.textContent = 'Click the switcher to change the theme';\n\nconst switcher = await slice.build('ThemeSwitcher', {\n  label: 'Theme',\n  onChange: (name) => {\n    status.textContent = `Active theme: ${name}`;\n  }\n});\n\nconst host = document.createElement('div');\nhost.style.display = 'flex';\nhost.style.flexDirection = 'column';\nhost.style.gap = '10px';\nhost.appendChild(switcher);\nhost.appendChild(status);\nreturn host;\n:::\n\n## Friendly theme names\nBy default the switcher prints the registered theme name. `display` maps a name to what the user\nshould actually read, plus an icon — without renaming the theme itself.\n\n:::script label=\"display map\" expected=\"the pill reads 'Light' with a sun icon instead of 'LIGHT'\"\nconst switcher = await slice.build('ThemeSwitcher', {\n  label: 'Theme',\n  display: {\n    LIGHT: { label: 'Light', icon: 'sun' },\n    DARK: { label: 'Dark', icon: 'moon' }\n  }\n});\nreturn switcher;\n:::\n\n## Best Practices\n:::tip\nUse the same theme names you registered in `sliceConfig.json` (`themeManager`). The value\nshown by the switcher is exactly the name passed to `slice.setTheme`, so keep them\nconsistent across `ThemeSwitcher`, `ThemeSelector`, and any custom theme UI.\n:::\n\n## Pitfalls\n:::warning\n`themes` must list theme names that actually exist under your themes folder. Cycling to\nan unregistered name makes `slice.setTheme` fail; the error is logged via\n`slice.logger.logError` and the displayed value falls back to the current theme.\n:::\n\n## Language\n\nThe built-in texts are `slice.themeSwitcher.*` keys with English and Spanish defaults, registered by\n`shared/text/texts.js` in the translator's lowest layer: an app dictionary always wins, and the\ncomponent keeps its English text when the translator is off.\n`label` and `texts` still win over the dictionary.\nKeys: `label`.\n\n:::related\n- [Theme selector](/docs/input/theme-selector) - The full list, with previews.\n- [Navbar](/docs/navigation/navbar) - Where the toggle usually sits.\n- [Color picker](/docs/input/color-picker) - Custom colours for one theme.\n:::\n";
    if (true) {
      await this.setupCopyButton();
    }
      {
         const container = this.querySelector('[data-block-id="doc-block-1"]');
         if (container) {
            let props = {};
            if ("{\n  \"label\": \"Theme\",\n  \"variant\": \"button\"\n}") {
               try {
                  props = JSON.parse("{\n  \"label\": \"Theme\",\n  \"variant\": \"button\"\n}");
               } catch (error) {
                  console.warn('Invalid component props JSON:', error);
               }
            }
            const component = await slice.build('ThemeSwitcher', props);
            container.appendChild(component);
         }
       }
      {
         const container = this.querySelector('[data-block-id="doc-block-2"]');
         if (container) {
            const code = await slice.build('CodeVisualizer', {
               value: "const switcher = await slice.build('ThemeSwitcher', {\n  themes: ['LIGHT', 'DARK', 'SOLARIZED'],\n  variant: 'button',\n  onChange: (name) => slice.logger.logInfo('App', `Theme changed to ${name}`)\n});\nthis.appendChild(switcher);",
               language: "javascript"
            });
            if ("Cycle through three themes in a topbar") {
               const label = document.createElement('div');
               label.classList.add('code-block-title');
               label.textContent = "Cycle through three themes in a topbar";
               container.appendChild(label);
            }
            container.appendChild(code);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-8"]');
         if (container) {
            const body = document.createElement('div');
            body.className = 'doc-callout-body';
            body.innerHTML = "<p>Use the same theme names you registered in <code>sliceConfig.json</code> (<code>themeManager</code>). The value shown by the switcher is exactly the name passed to <code>slice.setTheme</code>, so keep them consistent across <code>ThemeSwitcher</code>, <code>ThemeSelector</code>, and any custom theme UI.</p>";
            const callout = await slice.build('Callout', {
               tone: "success",
               variant: "soft",
               title: "Tip",
               content: Array.from(body.childNodes)
            });
            container.appendChild(callout || body);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-9"]');
         if (container) {
            const body = document.createElement('div');
            body.className = 'doc-callout-body';
            body.innerHTML = "<p><code>themes</code> must list theme names that actually exist under your themes folder. Cycling to an unregistered name makes <code>slice.setTheme</code> fail; the error is logged via <code>slice.logger.logError</code> and the displayed value falls back to the current theme.</p>";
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
         const container = this.querySelector('[data-block-id="doc-block-10"]');
         if (container) {
            const items = [{"title":"Theme selector","path":"/docs/input/theme-selector","text":"The full list, with previews."},{"title":"Navbar","path":"/docs/navigation/navbar","text":"Where the toggle usually sits."},{"title":"Color picker","path":"/docs/input/color-picker","text":"Custom colours for one theme."}];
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
         const container = this.querySelector('[data-block-id="doc-block-11"]');
         if (container) {
            let props = {};
            if ("{\"props\":[{\"path\":\"themes\",\"type\":\"array\",\"required\":false,\"default\":\"[\\\"LIGHT\\\",\\\"DARK\\\"]\",\"allowedValues\":[]},{\"path\":\"variant\",\"type\":\"string\",\"required\":false,\"default\":\"button\",\"allowedValues\":[\"button\",\"menu-item\"]},{\"path\":\"label\",\"type\":\"string\",\"required\":false,\"default\":\"Theme\",\"allowedValues\":[]},{\"path\":\"texts\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"display\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}") {
               try {
                  props = JSON.parse("{\"props\":[{\"path\":\"themes\",\"type\":\"array\",\"required\":false,\"default\":\"[\\\"LIGHT\\\",\\\"DARK\\\"]\",\"allowedValues\":[]},{\"path\":\"variant\",\"type\":\"string\",\"required\":false,\"default\":\"button\",\"allowedValues\":[\"button\",\"menu-item\"]},{\"path\":\"label\",\"type\":\"string\",\"required\":false,\"default\":\"Theme\",\"allowedValues\":[]},{\"path\":\"texts\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"display\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}");
               } catch (error) {
                  console.warn('Invalid component props JSON:', error);
               }
            }
            const component = await slice.build('PropsTable', props);
            container.appendChild(component);
         }
       }
      {
         const links = [{"text":"`ThemeSelector`","path":"/docs/input/theme-selector"}];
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
      () => slice.build("ThemeSwitcher", props)
    ];
  }
}

customElements.define('slice-themeswitcherdocumentation', ThemeSwitcherDocumentation);
