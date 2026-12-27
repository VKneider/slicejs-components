export default class BreadcrumbsDocumentation extends HTMLElement {
  constructor(props) {
    super();
    slice.attachTemplate(this);
    slice.controller.setComponentProps(this, props);
     this.debuggerProps = [];
     this._inlineLinks = [];
     this.scriptScenarios = [
    {
      label: "Docs hierarchy trail",
      expected: "parent sections are links and current page is highlighted",
      kind: "script",
      content: "const breadcrumbs = await slice.build('Breadcrumbs', {\n  items: [\n    { text: 'Docs', path: '/docs' },\n    { text: 'Navigation', path: '/docs/navigation' },\n    { text: 'Breadcrumbs', path: '/docs/navigation/breadcrumbs' }\n  ]\n});\n\nreturn breadcrumbs;",
      run: async function (component, slice, document, mount) {
const breadcrumbs = await slice.build('Breadcrumbs', {
  items: [
    { text: 'Docs', path: '/docs' },
    { text: 'Navigation', path: '/docs/navigation' },
    { text: 'Breadcrumbs', path: '/docs/navigation/breadcrumbs' }
  ]
});

return breadcrumbs;
}
    },
    {
      label: "Collapsed long trail",
      expected: "middle segments collapse into ellipsis",
      kind: "script",
      content: "const breadcrumbs = await slice.build('Breadcrumbs', {\n  maxItems: 3,\n  items: [\n    { text: 'Docs', path: '/docs' },\n    { text: 'Navigation', path: '/docs/navigation' },\n    { text: 'Routing', path: '/docs/routing' },\n    { text: 'Guards', path: '/docs/routing/guards' }\n  ]\n});\n\nreturn breadcrumbs;",
      run: async function (component, slice, document, mount) {
const breadcrumbs = await slice.build('Breadcrumbs', {
  maxItems: 3,
  items: [
    { text: 'Docs', path: '/docs' },
    { text: 'Navigation', path: '/docs/navigation' },
    { text: 'Routing', path: '/docs/routing' },
    { text: 'Guards', path: '/docs/routing/guards' }
  ]
});

return breadcrumbs;
}
    },
    {
      label: "Route tree + currentPath (MultiRoute style)",
      expected: "trail resolves from children tree",
      kind: "script",
      content: "const routeChildren = [\n  {\n    path: '/docs',\n    text: 'Docs',\n    children: [\n      {\n        path: '/navigation',\n        text: 'Navigation',\n        children: [\n          { path: '/breadcrumbs', text: 'Breadcrumbs' }\n        ]\n      }\n    ]\n  }\n];\n\nconst breadcrumbs = await slice.build('Breadcrumbs', {\n  children: routeChildren,\n  currentPath: '/docs/navigation/breadcrumbs'\n});\n\nreturn breadcrumbs;",
      run: async function (component, slice, document, mount) {
const routeChildren = [
  {
    path: '/docs',
    text: 'Docs',
    children: [
      {
        path: '/navigation',
        text: 'Navigation',
        children: [
          { path: '/breadcrumbs', text: 'Breadcrumbs' }
        ]
      }
    ]
  }
];

const breadcrumbs = await slice.build('Breadcrumbs', {
  children: routeChildren,
  currentPath: '/docs/navigation/breadcrumbs'
});

return breadcrumbs;
}
    },
    {
      label: "Functional MultiRoute + Demo components",
      expected: "breadcrumbs and view swap together",
      kind: "script",
      content: "const container = document.createElement('section');\ncontainer.style.display = 'grid';\ncontainer.style.gap = '10px';\n\nconst controls = document.createElement('div');\ncontrols.style.display = 'flex';\ncontrols.style.gap = '8px';\ncontrols.style.flexWrap = 'wrap';\n\nconst frame = document.createElement('div');\nframe.style.border = '1px solid color-mix(in srgb, var(--primary-color-shade) 55%, transparent)';\nframe.style.borderRadius = '10px';\nframe.style.padding = '10px';\n\nconst routes = [\n  { path: '/demo/home', component: 'DemoRouteHome' },\n  { path: '/demo/details', component: 'DemoRouteDetails' },\n  { path: '/demo/state', component: 'DemoRouteState' }\n];\n\nconst children = [\n  {\n    path: '/demo',\n    text: 'Demo',\n    children: [\n      {\n        path: '/home',\n        text: 'Home'\n      },\n      {\n        path: '/details',\n        text: 'Details'\n      },\n      {\n        path: '/state',\n        text: 'State'\n      }\n    ]\n  }\n];\n\nconst breadcrumbs = await slice.build('Breadcrumbs', {\n  children,\n  currentPath: '/demo/home'\n});\n\nconst multi = await slice.build('MultiRoute', { routes });\n\nlet demoPath = '/demo/home';\nconst originalMatchRoute = multi.matchRoute.bind(multi);\nmulti.matchRoute = () => originalMatchRoute(demoPath);\n\nconst setDemoPath = async (path) => {\n  demoPath = path;\n  breadcrumbs.currentPath = path;\n  await multi.render();\n};\n\nfor (const route of routes) {\n  const button = await slice.build('Button', {\n    value: route.path.split('/').pop(),\n    onClick: () => setDemoPath(route.path)\n  });\n  controls.appendChild(button);\n}\n\nframe.appendChild(multi);\ncontainer.appendChild(breadcrumbs);\ncontainer.appendChild(controls);\ncontainer.appendChild(frame);\n\nawait setDemoPath('/demo/home');\n\nreturn container;",
      run: async function (component, slice, document, mount) {
const container = document.createElement('section');
container.style.display = 'grid';
container.style.gap = '10px';

const controls = document.createElement('div');
controls.style.display = 'flex';
controls.style.gap = '8px';
controls.style.flexWrap = 'wrap';

const frame = document.createElement('div');
frame.style.border = '1px solid color-mix(in srgb, var(--primary-color-shade) 55%, transparent)';
frame.style.borderRadius = '10px';
frame.style.padding = '10px';

const routes = [
  { path: '/demo/home', component: 'DemoRouteHome' },
  { path: '/demo/details', component: 'DemoRouteDetails' },
  { path: '/demo/state', component: 'DemoRouteState' }
];

const children = [
  {
    path: '/demo',
    text: 'Demo',
    children: [
      {
        path: '/home',
        text: 'Home'
      },
      {
        path: '/details',
        text: 'Details'
      },
      {
        path: '/state',
        text: 'State'
      }
    ]
  }
];

const breadcrumbs = await slice.build('Breadcrumbs', {
  children,
  currentPath: '/demo/home'
});

const multi = await slice.build('MultiRoute', { routes });

let demoPath = '/demo/home';
const originalMatchRoute = multi.matchRoute.bind(multi);
multi.matchRoute = () => originalMatchRoute(demoPath);

const setDemoPath = async (path) => {
  demoPath = path;
  breadcrumbs.currentPath = path;
  await multi.render();
};

for (const route of routes) {
  const button = await slice.build('Button', {
    value: route.path.split('/').pop(),
    onClick: () => setDemoPath(route.path)
  });
  controls.appendChild(button);
}

frame.appendChild(multi);
container.appendChild(breadcrumbs);
container.appendChild(controls);
container.appendChild(frame);

await setDemoPath('/demo/home');

return container;
}
    },
    {
      label: "Parent links only",
      expected: "current page is hidden for compact headers",
      kind: "script",
      content: "const breadcrumbs = await slice.build('Breadcrumbs', {\n  includeCurrent: false,\n  separator: '>',\n  items: [\n    { text: 'Docs', path: '/docs' },\n    { text: 'Navigation', path: '/docs/navigation' },\n    { text: 'Breadcrumbs', path: '/docs/navigation/breadcrumbs' }\n  ]\n});\n\nreturn breadcrumbs;",
      run: async function (component, slice, document, mount) {
const breadcrumbs = await slice.build('Breadcrumbs', {
  includeCurrent: false,
  separator: '>',
  items: [
    { text: 'Docs', path: '/docs' },
    { text: 'Navigation', path: '/docs/navigation' },
    { text: 'Breadcrumbs', path: '/docs/navigation/breadcrumbs' }
  ]
});

return breadcrumbs;
}
    }
  ];
  }

  async init() {
    this.markdownPath = "breadcrumbs.md";
    this.markdownContent = "---\ntitle: Breadcrumbs\nroute: /docs/navigation/breadcrumbs\nnavLabel: Breadcrumbs\nsection: Navigation\ngroup: Core\norder: 34\ndescription: Breadcrumbs component for hierarchical navigation context and quick backtracking.\ncomponent: BreadcrumbsDocumentation\ngenerate: true\ntags: [breadcrumbs, navigation, hierarchy]\n---\n\n# Breadcrumbs\n\n## Overview\n`Breadcrumbs` shows the current navigation hierarchy in a compact horizontal trail (for example:\n`Docs / Navigation / Breadcrumbs`). It helps users understand where they are and quickly go back\nto a parent section.\n\n## Core Behavior\n- `items` use the canonical navigation shape `{ text, path }`.\n- `children` accepts a route-tree shape (`{ path, text?, title?, children? }`) like route configs,\n  and auto-resolves the breadcrumb trail for `currentPath` (or `window.location.pathname`).\n- Every segment except the current one is rendered as a link and uses `slice.router.navigate(path)`.\n- The last segment is marked with `aria-current=\"page\"` by default.\n- `includeCurrent: false` hides the last segment when you only want parent links.\n- `maxItems` collapses long trails into an ellipsis segment (`...`) to keep layouts tidy.\n\n## Live Preview\n:::component name=\"Breadcrumbs\"\n{\n  \"items\": [\n    { \"text\": \"Docs\", \"path\": \"/docs\" },\n    { \"text\": \"Navigation\", \"path\": \"/docs/navigation\" },\n    { \"text\": \"Breadcrumbs\", \"path\": \"/docs/navigation/breadcrumbs\" }\n  ]\n}\n:::\n\n## Prop Scenarios\n:::script label=\"Docs hierarchy trail\" expected=\"parent sections are links and current page is highlighted\"\nconst breadcrumbs = await slice.build('Breadcrumbs', {\n  items: [\n    { text: 'Docs', path: '/docs' },\n    { text: 'Navigation', path: '/docs/navigation' },\n    { text: 'Breadcrumbs', path: '/docs/navigation/breadcrumbs' }\n  ]\n});\n\nreturn breadcrumbs;\n:::\n\n:::script label=\"Collapsed long trail\" expected=\"middle segments collapse into ellipsis\"\nconst breadcrumbs = await slice.build('Breadcrumbs', {\n  maxItems: 3,\n  items: [\n    { text: 'Docs', path: '/docs' },\n    { text: 'Navigation', path: '/docs/navigation' },\n    { text: 'Routing', path: '/docs/routing' },\n    { text: 'Guards', path: '/docs/routing/guards' }\n  ]\n});\n\nreturn breadcrumbs;\n:::\n\n:::script label=\"Route tree + currentPath (MultiRoute style)\" expected=\"trail resolves from children tree\"\nconst routeChildren = [\n  {\n    path: '/docs',\n    text: 'Docs',\n    children: [\n      {\n        path: '/navigation',\n        text: 'Navigation',\n        children: [\n          { path: '/breadcrumbs', text: 'Breadcrumbs' }\n        ]\n      }\n    ]\n  }\n];\n\nconst breadcrumbs = await slice.build('Breadcrumbs', {\n  children: routeChildren,\n  currentPath: '/docs/navigation/breadcrumbs'\n});\n\nreturn breadcrumbs;\n:::\n\n:::script label=\"Functional MultiRoute + Demo components\" expected=\"breadcrumbs and view swap together\"\nconst container = document.createElement('section');\ncontainer.style.display = 'grid';\ncontainer.style.gap = '10px';\n\nconst controls = document.createElement('div');\ncontrols.style.display = 'flex';\ncontrols.style.gap = '8px';\ncontrols.style.flexWrap = 'wrap';\n\nconst frame = document.createElement('div');\nframe.style.border = '1px solid color-mix(in srgb, var(--primary-color-shade) 55%, transparent)';\nframe.style.borderRadius = '10px';\nframe.style.padding = '10px';\n\nconst routes = [\n  { path: '/demo/home', component: 'DemoRouteHome' },\n  { path: '/demo/details', component: 'DemoRouteDetails' },\n  { path: '/demo/state', component: 'DemoRouteState' }\n];\n\nconst children = [\n  {\n    path: '/demo',\n    text: 'Demo',\n    children: [\n      {\n        path: '/home',\n        text: 'Home'\n      },\n      {\n        path: '/details',\n        text: 'Details'\n      },\n      {\n        path: '/state',\n        text: 'State'\n      }\n    ]\n  }\n];\n\nconst breadcrumbs = await slice.build('Breadcrumbs', {\n  children,\n  currentPath: '/demo/home'\n});\n\nconst multi = await slice.build('MultiRoute', { routes });\n\nlet demoPath = '/demo/home';\nconst originalMatchRoute = multi.matchRoute.bind(multi);\nmulti.matchRoute = () => originalMatchRoute(demoPath);\n\nconst setDemoPath = async (path) => {\n  demoPath = path;\n  breadcrumbs.currentPath = path;\n  await multi.render();\n};\n\nfor (const route of routes) {\n  const button = await slice.build('Button', {\n    value: route.path.split('/').pop(),\n    onClick: () => setDemoPath(route.path)\n  });\n  controls.appendChild(button);\n}\n\nframe.appendChild(multi);\ncontainer.appendChild(breadcrumbs);\ncontainer.appendChild(controls);\ncontainer.appendChild(frame);\n\nawait setDemoPath('/demo/home');\n\nreturn container;\n:::\n\n:::script label=\"Parent links only\" expected=\"current page is hidden for compact headers\"\nconst breadcrumbs = await slice.build('Breadcrumbs', {\n  includeCurrent: false,\n  separator: '>',\n  items: [\n    { text: 'Docs', path: '/docs' },\n    { text: 'Navigation', path: '/docs/navigation' },\n    { text: 'Breadcrumbs', path: '/docs/navigation/breadcrumbs' }\n  ]\n});\n\nreturn breadcrumbs;\n:::\n\n## Best Practices\n:::tip\nUse `Breadcrumbs` near page titles or section headers, not as the primary navigation. Keep labels\nshort and meaningful so the trail stays scannable.\n:::\n\n:::tip\nWhen your app already has route definitions as trees (e.g. nested children under `Route`/`MultiRoute`),\npass that structure in `children` and provide `currentPath` so `Breadcrumbs` stays in sync without\nduplicating `items` arrays.\n:::\n\n## Pitfalls\n:::warning\nAvoid non-clickable parent segments with empty `path` values if users are expected to navigate\nback from the breadcrumb trail.\n:::\n\n## Language\n\nThe built-in texts are `slice.breadcrumbs.*` keys with English and Spanish defaults, registered by\n`shared/text/texts.js` in the translator's lowest layer: an app dictionary always wins, and the\ncomponent keeps its English text when the translator is off.\nThe text prop `texts` still wins over the dictionary.\nKeys: `label`.\n\n:::related\n- [Navbar](/docs/navigation/navbar) - The bar the trail usually sits under.\n- [Side menu](/docs/navigation/side-menu) - The whole map, instead of the path.\n- [Link](/docs/routing/link) - Every crumb is one.\n:::\n";
    if (true) {
      await this.setupCopyButton();
    }
      {
         const container = this.querySelector('[data-block-id="doc-block-1"]');
         if (container) {
            let props = {};
            if ("{\n  \"items\": [\n    { \"text\": \"Docs\", \"path\": \"/docs\" },\n    { \"text\": \"Navigation\", \"path\": \"/docs/navigation\" },\n    { \"text\": \"Breadcrumbs\", \"path\": \"/docs/navigation/breadcrumbs\" }\n  ]\n}") {
               try {
                  props = JSON.parse("{\n  \"items\": [\n    { \"text\": \"Docs\", \"path\": \"/docs\" },\n    { \"text\": \"Navigation\", \"path\": \"/docs/navigation\" },\n    { \"text\": \"Breadcrumbs\", \"path\": \"/docs/navigation/breadcrumbs\" }\n  ]\n}");
               } catch (error) {
                  console.warn('Invalid component props JSON:', error);
               }
            }
            const component = await slice.build('Breadcrumbs', props);
            container.appendChild(component);
         }
       }
      {
         const container = this.querySelector('[data-block-id="doc-block-7"]');
         if (container) {
            const body = document.createElement('div');
            body.className = 'doc-callout-body';
            body.innerHTML = "<p>Use <code>Breadcrumbs</code> near page titles or section headers, not as the primary navigation. Keep labels short and meaningful so the trail stays scannable.</p>";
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
         const container = this.querySelector('[data-block-id="doc-block-8"]');
         if (container) {
            const body = document.createElement('div');
            body.className = 'doc-callout-body';
            body.innerHTML = "<p>When your app already has route definitions as trees (e.g. nested children under <code>Route</code>/<code>MultiRoute</code>), pass that structure in <code>children</code> and provide <code>currentPath</code> so <code>Breadcrumbs</code> stays in sync without duplicating <code>items</code> arrays.</p>";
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
            body.innerHTML = "<p>Avoid non-clickable parent segments with empty <code>path</code> values if users are expected to navigate back from the breadcrumb trail.</p>";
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
            const items = [{"title":"Navbar","path":"/docs/navigation/navbar","text":"The bar the trail usually sits under."},{"title":"Side menu","path":"/docs/navigation/side-menu","text":"The whole map, instead of the path."},{"title":"Link","path":"/docs/routing/link","text":"Every crumb is one."}];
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
            if ("{\"props\":[{\"path\":\"items\",\"type\":\"array\",\"required\":false,\"default\":\"[]\",\"allowedValues\":[]},{\"path\":\"items[].text\",\"type\":\"string\",\"required\":true,\"default\":null,\"allowedValues\":[]},{\"path\":\"items[].path\",\"type\":\"string\",\"required\":false,\"default\":null,\"allowedValues\":[]},{\"path\":\"children\",\"type\":\"array\",\"required\":false,\"default\":\"[]\",\"allowedValues\":[]},{\"path\":\"children[].path\",\"type\":\"string\",\"required\":true,\"default\":null,\"allowedValues\":[]},{\"path\":\"children[].text\",\"type\":\"string\",\"required\":false,\"default\":null,\"allowedValues\":[]},{\"path\":\"children[].title\",\"type\":\"string\",\"required\":false,\"default\":null,\"allowedValues\":[]},{\"path\":\"children[].children\",\"type\":\"array\",\"required\":false,\"default\":null,\"allowedValues\":[]},{\"path\":\"currentPath\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"separator\",\"type\":\"string\",\"required\":false,\"default\":\"/\",\"allowedValues\":[]},{\"path\":\"includeCurrent\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"maxItems\",\"type\":\"number\",\"required\":false,\"default\":\"0\",\"allowedValues\":[]},{\"path\":\"onClick\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onClickCallback\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"texts\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}") {
               try {
                  props = JSON.parse("{\"props\":[{\"path\":\"items\",\"type\":\"array\",\"required\":false,\"default\":\"[]\",\"allowedValues\":[]},{\"path\":\"items[].text\",\"type\":\"string\",\"required\":true,\"default\":null,\"allowedValues\":[]},{\"path\":\"items[].path\",\"type\":\"string\",\"required\":false,\"default\":null,\"allowedValues\":[]},{\"path\":\"children\",\"type\":\"array\",\"required\":false,\"default\":\"[]\",\"allowedValues\":[]},{\"path\":\"children[].path\",\"type\":\"string\",\"required\":true,\"default\":null,\"allowedValues\":[]},{\"path\":\"children[].text\",\"type\":\"string\",\"required\":false,\"default\":null,\"allowedValues\":[]},{\"path\":\"children[].title\",\"type\":\"string\",\"required\":false,\"default\":null,\"allowedValues\":[]},{\"path\":\"children[].children\",\"type\":\"array\",\"required\":false,\"default\":null,\"allowedValues\":[]},{\"path\":\"currentPath\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"separator\",\"type\":\"string\",\"required\":false,\"default\":\"/\",\"allowedValues\":[]},{\"path\":\"includeCurrent\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"maxItems\",\"type\":\"number\",\"required\":false,\"default\":\"0\",\"allowedValues\":[]},{\"path\":\"onClick\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onClickCallback\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"texts\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}");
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
      () => slice.build("Breadcrumbs", props),
      () => slice.build("Button", props),
      () => slice.build("MultiRoute", props)
    ];
  }
}

customElements.define('slice-breadcrumbsdocumentation', BreadcrumbsDocumentation);
