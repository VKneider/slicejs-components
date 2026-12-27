export default class MultiRouteDocumentation extends HTMLElement {
  constructor(props) {
    super();
    slice.attachTemplate(this);
    slice.controller.setComponentProps(this, props);
     this.debuggerProps = [];
     this._inlineLinks = [];
     this.scriptScenarios = [
    {
      label: "app shell sections",
      expected: "route list models section switching in a persistent shell",
      kind: "script",
      content: "const multi = await slice.build('MultiRoute', {\n  routes: [\n    { path: '/docs', component: 'DocumentationLibraryHome' },\n    { path: '/docs/input/button', component: 'ButtonDocumentation' },\n    { path: '/docs/layout/card', component: 'CardDocumentation' }\n  ]\n});\n\nconst summary = document.createElement('p');\nsummary.textContent = `Configured route entries: ${multi.props.routes.length}`;\nreturn summary;",
      run: async function (component, slice, document, mount) {
const multi = await slice.build('MultiRoute', {
  routes: [
    { path: '/docs', component: 'DocumentationLibraryHome' },
    { path: '/docs/input/button', component: 'ButtonDocumentation' },
    { path: '/docs/layout/card', component: 'CardDocumentation' }
  ]
});

const summary = document.createElement('p');
summary.textContent = `Configured route entries: ${multi.props.routes.length}`;
return summary;
}
    },
    {
      label: "dynamic route matching",
      expected: "matchRoute resolves params for ${param} patterns",
      kind: "script",
      content: "const multi = await slice.build('MultiRoute', {\n  routes: [\n    { path: '/projects/${projectId}', component: 'CardDocumentation' },\n    { path: '/teams/${teamId}', component: 'CardDocumentation' }\n  ]\n});\n\nconst result = multi.matchRoute('/projects/alpha-42');\nconst output = document.createElement('p');\noutput.textContent = result.route\n  ? `Matched ${result.route.path} with projectId=${result.params.projectId}`\n  : 'No route matched';\nreturn output;",
      run: async function (component, slice, document, mount) {
const multi = await slice.build('MultiRoute', {
  routes: [
    { path: '/projects/${projectId}', component: 'CardDocumentation' },
    { path: '/teams/${teamId}', component: 'CardDocumentation' }
  ]
});

const result = multi.matchRoute('/projects/alpha-42');
const output = document.createElement('p');
output.textContent = result.route
  ? `Matched ${result.route.path} with projectId=${result.params.projectId}`
  : 'No route matched';
return output;
}
    },
    {
      label: "metadata per route",
      expected: "each route can carry metadata for guards and UI",
      kind: "script",
      content: "const multi = await slice.build('MultiRoute', {\n  routes: [\n    { path: '/admin', component: 'CardDocumentation', metadata: { private: true, title: 'Admin' } },\n    { path: '/public', component: 'CardDocumentation', metadata: { private: false, title: 'Public' } }\n  ]\n});\n\nconst route = multi.props.routes.find((entry) => entry.path === '/admin');\nconst note = document.createElement('p');\nnote.textContent = `Admin route private=${route.metadata.private}`;\nreturn note;",
      run: async function (component, slice, document, mount) {
const multi = await slice.build('MultiRoute', {
  routes: [
    { path: '/admin', component: 'CardDocumentation', metadata: { private: true, title: 'Admin' } },
    { path: '/public', component: 'CardDocumentation', metadata: { private: false, title: 'Public' } }
  ]
});

const route = multi.props.routes.find((entry) => entry.path === '/admin');
const note = document.createElement('p');
note.textContent = `Admin route private=${route.metadata.private}`;
return note;
}
    },
    {
      label: "fallback for a path nobody claims",
      expected: "a URL that matches no entry renders the fallback component inside the container",
      kind: "script",
      content: "// The page's own URL is not in this list, so nothing matches.\nconst multi = await slice.build('MultiRoute', {\n  routes: [{ path: '/only/this', component: 'Card' }],\n  fallback: 'EmptyState'\n});\n\nawait multi.render();\n\nconst rendered = multi.firstElementChild?.tagName.toLowerCase() ?? 'nothing';\nconst note = document.createElement('p');\nnote.textContent = `Rendered: <${rendered}> (without fallback the slot would be empty)`;\nreturn note;",
      run: async function (component, slice, document, mount) {
// The page's own URL is not in this list, so nothing matches.
const multi = await slice.build('MultiRoute', {
  routes: [{ path: '/only/this', component: 'Card' }],
  fallback: 'EmptyState'
});

await multi.render();

const rendered = multi.firstElementChild?.tagName.toLowerCase() ?? 'nothing';
const note = document.createElement('p');
note.textContent = `Rendered: <${rendered}> (without fallback the slot would be empty)`;
return note;
}
    },
    {
      label: "tabs navigation showcase",
      expected: "tabs/buttons call await slice.router.navigate and MultiRoute switches content",
      kind: "script",
      content: "const tabs = document.createElement('div');\ntabs.style.display = 'flex';\ntabs.style.gap = '8px';\ntabs.style.marginBottom = '12px';\n\nconst routes = [\n  { path: '/docs/multiroute-showcase/overview', component: 'DemoRouteHome', metadata: { title: 'Overview' } },\n  { path: '/docs/multiroute-showcase/form', component: 'DemoRouteDetails', metadata: { title: 'Form' } },\n  { path: '/docs/multiroute-showcase/state', component: 'DemoRouteState', metadata: { title: 'State' } }\n];\n\nconst multi = await slice.build('MultiRoute', {\n  routes\n});\n\nfor (const entry of routes) {\n  const button = await slice.build('Button', {\n    value: entry.metadata.title,\n    onClick: async () => {\n      await slice.router.navigate(entry.path);\n    }\n  });\n  tabs.appendChild(button);\n}\n\nconst host = document.createElement('div');\nconst note = document.createElement('p');\nnote.textContent = 'Use buttons to navigate between MultiRoute paths.';\nhost.appendChild(note);\nhost.appendChild(tabs);\nhost.appendChild(multi);\nreturn host;",
      run: async function (component, slice, document, mount) {
const tabs = document.createElement('div');
tabs.style.display = 'flex';
tabs.style.gap = '8px';
tabs.style.marginBottom = '12px';

const routes = [
  { path: '/docs/multiroute-showcase/overview', component: 'DemoRouteHome', metadata: { title: 'Overview' } },
  { path: '/docs/multiroute-showcase/form', component: 'DemoRouteDetails', metadata: { title: 'Form' } },
  { path: '/docs/multiroute-showcase/state', component: 'DemoRouteState', metadata: { title: 'State' } }
];

const multi = await slice.build('MultiRoute', {
  routes
});

for (const entry of routes) {
  const button = await slice.build('Button', {
    value: entry.metadata.title,
    onClick: async () => {
      await slice.router.navigate(entry.path);
    }
  });
  tabs.appendChild(button);
}

const host = document.createElement('div');
const note = document.createElement('p');
note.textContent = 'Use buttons to navigate between MultiRoute paths.';
host.appendChild(note);
host.appendChild(tabs);
host.appendChild(multi);
return host;
}
    }
  ];
  }

  async init() {
    this.markdownPath = "multi-route.md";
    this.markdownContent = "---\ntitle: MultiRoute\nroute: /docs/routing/multi-route\nnavLabel: MultiRoute\nsection: Routing\ngroup: Containers\norder: 51\ndescription: MultiRoute container documentation with app-shell and dynamic route scenarios.\ncomponent: MultiRouteDocumentation\ngenerate: true\ntags: [multiroute, routing, app-shell]\n---\n\n# MultiRoute\n\n## Overview\n`MultiRoute` maps multiple URL paths to components and renders only the active match.\n\n## Core Behavior\n- Shows the child whose `path` matches the current URL; matching is case-insensitive and tolerant of a trailing slash (`/About` and `/about/` match `/about`).\n- Supports exact and dynamic `${param}` path matching.\n- **Single source of truth via `parentPath`:** pass `parentPath: '/admin'` (or `'/'`) instead of duplicating `routes: [...]` to automatically derive the child routes declared under `children: [...]` in `routes.js` via `slice.router.getChildRoutes(parentPath)`. Passing an explicit `routes` array remains 100% supported.\n- Caches rendered components, keeps the current view visible while `await update()` runs, and swaps atomically via `replaceChildren()` (skipping redundant DOM mutations when the same view stays active).\n- Propagates updated `params` and `metadata` on cached revisits both on `cachedComponent.props` (legacy) and via `slice.setComponentProps()` for Pattern A components that declare `params` or `metadata` in `static props`.\n- Forwards per-route `errorComponent` (when declared in `routes.js` `children` or the route entry) to `slice.build(..., { fallback })` and stays null-safe if a build fails.\n- Emits `route-rendered` with `path`, `component`, `params`, and `metadata`.\n- Does **not** register its paths with the Router. `routes.js` is the single source of truth, so every path a MultiRoute can show must also exist there (either via nested `children` + `parentPath`, or explicit top-level routes pointing at the shell). Otherwise a direct load, refresh, or deep-link to that URL resolves before the container mounts and falls through to `/404`.\n- `fallback: '<Component>'` renders that component when no route matches, instead of leaving the slot empty. It is built once and reused across paths, so switching between unknown URLs does not rebuild it. Opt-in: without it the container simply clears, which is what it always did. Use it for a container that *is* the whole view (a section with its own children); not in a shell that is updated on every route change, where it would fire the moment the user leaves for another section.\n\n## Prop Scenarios\n:::script label=\"app shell sections\" expected=\"route list models section switching in a persistent shell\"\nconst multi = await slice.build('MultiRoute', {\n  routes: [\n    { path: '/docs', component: 'DocumentationLibraryHome' },\n    { path: '/docs/input/button', component: 'ButtonDocumentation' },\n    { path: '/docs/layout/card', component: 'CardDocumentation' }\n  ]\n});\n\nconst summary = document.createElement('p');\nsummary.textContent = `Configured route entries: ${multi.props.routes.length}`;\nreturn summary;\n:::\n\n:::script label=\"dynamic route matching\" expected=\"matchRoute resolves params for ${param} patterns\"\nconst multi = await slice.build('MultiRoute', {\n  routes: [\n    { path: '/projects/${projectId}', component: 'CardDocumentation' },\n    { path: '/teams/${teamId}', component: 'CardDocumentation' }\n  ]\n});\n\nconst result = multi.matchRoute('/projects/alpha-42');\nconst output = document.createElement('p');\noutput.textContent = result.route\n  ? `Matched ${result.route.path} with projectId=${result.params.projectId}`\n  : 'No route matched';\nreturn output;\n:::\n\n:::script label=\"metadata per route\" expected=\"each route can carry metadata for guards and UI\"\nconst multi = await slice.build('MultiRoute', {\n  routes: [\n    { path: '/admin', component: 'CardDocumentation', metadata: { private: true, title: 'Admin' } },\n    { path: '/public', component: 'CardDocumentation', metadata: { private: false, title: 'Public' } }\n  ]\n});\n\nconst route = multi.props.routes.find((entry) => entry.path === '/admin');\nconst note = document.createElement('p');\nnote.textContent = `Admin route private=${route.metadata.private}`;\nreturn note;\n:::\n\n:::script label=\"fallback for a path nobody claims\" expected=\"a URL that matches no entry renders the fallback component inside the container\"\n// The page's own URL is not in this list, so nothing matches.\nconst multi = await slice.build('MultiRoute', {\n  routes: [{ path: '/only/this', component: 'Card' }],\n  fallback: 'EmptyState'\n});\n\nawait multi.render();\n\nconst rendered = multi.firstElementChild?.tagName.toLowerCase() ?? 'nothing';\nconst note = document.createElement('p');\nnote.textContent = `Rendered: <${rendered}> (without fallback the slot would be empty)`;\nreturn note;\n:::\n\n:::script label=\"tabs navigation showcase\" expected=\"tabs/buttons call await slice.router.navigate and MultiRoute switches content\"\nconst tabs = document.createElement('div');\ntabs.style.display = 'flex';\ntabs.style.gap = '8px';\ntabs.style.marginBottom = '12px';\n\nconst routes = [\n  { path: '/docs/multiroute-showcase/overview', component: 'DemoRouteHome', metadata: { title: 'Overview' } },\n  { path: '/docs/multiroute-showcase/form', component: 'DemoRouteDetails', metadata: { title: 'Form' } },\n  { path: '/docs/multiroute-showcase/state', component: 'DemoRouteState', metadata: { title: 'State' } }\n];\n\nconst multi = await slice.build('MultiRoute', {\n  routes\n});\n\nfor (const entry of routes) {\n  const button = await slice.build('Button', {\n    value: entry.metadata.title,\n    onClick: async () => {\n      await slice.router.navigate(entry.path);\n    }\n  });\n  tabs.appendChild(button);\n}\n\nconst host = document.createElement('div');\nconst note = document.createElement('p');\nnote.textContent = 'Use buttons to navigate between MultiRoute paths.';\nhost.appendChild(note);\nhost.appendChild(tabs);\nhost.appendChild(multi);\nreturn host;\n:::\n\n## Best Practices\n:::tip\nUse `MultiRoute` inside app-shell layouts where navbar/sidebar stay mounted while inner sections switch by URL.\n:::\n\n## Pitfalls\n:::warning\nDo not declare duplicate route paths in the same `routes` array; the first match wins.\n:::\n\n:::related\n- [Route](/docs/routing/route) - One route at a time.\n- [Not found](/docs/navigation/not-found) - The fallback a container can mount.\n- [Layout](/docs/layout/layout) - The shell the container mounts into.\n:::\n";
    if (true) {
      await this.setupCopyButton();
    }
      {
         const container = this.querySelector('[data-block-id="doc-block-6"]');
         if (container) {
            const body = document.createElement('div');
            body.className = 'doc-callout-body';
            body.innerHTML = "<p>Use <code>MultiRoute</code> inside app-shell layouts where navbar/sidebar stay mounted while inner sections switch by URL.</p>";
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
         const container = this.querySelector('[data-block-id="doc-block-7"]');
         if (container) {
            const body = document.createElement('div');
            body.className = 'doc-callout-body';
            body.innerHTML = "<p>Do not declare duplicate route paths in the same <code>routes</code> array; the first match wins.</p>";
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
         const container = this.querySelector('[data-block-id="doc-block-8"]');
         if (container) {
            const items = [{"title":"Route","path":"/docs/routing/route","text":"One route at a time."},{"title":"Not found","path":"/docs/navigation/not-found","text":"The fallback a container can mount."},{"title":"Layout","path":"/docs/layout/layout","text":"The shell the container mounts into."}];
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
      () => slice.build("MultiRoute", props)
    ];
  }
}

customElements.define('slice-multiroutedocumentation', MultiRouteDocumentation);
