export default class MarqueeDocumentation extends HTMLElement {
  constructor(props) {
    super();
    slice.attachTemplate(this);
    slice.controller.setComponentProps(this, props);
     this.debuggerProps = [];
     this._inlineLinks = [];
     this.scriptScenarios = [
    {
      label: "One set of Cards, decorative repetition",
      expected: "Original Cards stay alive; visual copies do not run their constructors",
      kind: "script",
      content: "const cards = [];\nfor (const [title, text] of [\n  ['Navbar', 'Structure the page navigation.'],\n  ['Card', 'Give one piece of content its own space.'],\n  ['Grid', 'Arrange the pieces to fit the content.'],\n]) {\n  cards.push(await slice.build('Card', { title, text }));\n}\nconst marquee = await slice.build('Marquee', {\n  ariaLabel: 'Component previews', items: cards, itemWidth: '240px', speed: 32,\n});\nreturn marquee;",
      run: async function (component, slice, document, mount) {
const cards = [];
for (const [title, text] of [
  ['Navbar', 'Structure the page navigation.'],
  ['Card', 'Give one piece of content its own space.'],
  ['Grid', 'Arrange the pieces to fit the content.'],
]) {
  cards.push(await slice.build('Card', { title, text }));
}
const marquee = await slice.build('Marquee', {
  ariaLabel: 'Component previews', items: cards, itemWidth: '240px', speed: 32,
});
return marquee;
}
    },
    {
      label: "Badges and icons, reverse direction",
      expected: "Existing Badge and Icon instances repeat visually in a reverse strip",
      kind: "script",
      content: "const items = [];\nfor (const [name, label] of [\n  ['rocket', 'Fast setup'],\n  ['palette', 'Themeable'],\n  ['check-circle', 'Accessible'],\n  ['shield-check', 'Typed'],\n]) {\n  const row = document.createElement('div');\n  row.style.cssText = 'display:flex;align-items:center;gap:10px;padding:4px 12px';\n  row.append(\n    await slice.build('Icon', { name, size: 'md' }),\n    await slice.build('Badge', { label, variant: 'soft', tone: 'accent' }),\n  );\n  items.push(row);\n}\nreturn slice.build('Marquee', {\n  ariaLabel: 'Slice.js qualities', items, itemWidth: '190px', gap: 18,\n  speed: 46, direction: 'reverse', fade: true,\n});",
      run: async function (component, slice, document, mount) {
const items = [];
for (const [name, label] of [
  ['rocket', 'Fast setup'],
  ['palette', 'Themeable'],
  ['check-circle', 'Accessible'],
  ['shield-check', 'Typed'],
]) {
  const row = document.createElement('div');
  row.style.cssText = 'display:flex;align-items:center;gap:10px;padding:4px 12px';
  row.append(
    await slice.build('Icon', { name, size: 'md' }),
    await slice.build('Badge', { label, variant: 'soft', tone: 'accent' }),
  );
  items.push(row);
}
return slice.build('Marquee', {
  ariaLabel: 'Slice.js qualities', items, itemWidth: '190px', gap: 18,
  speed: 46, direction: 'reverse', fade: true,
});
}
    },
    {
      label: "Illustrated Cards as a visual strip",
      expected: "Real Cards keep one accessible source list and gracefully use a static layout when needed",
      kind: "script",
      content: "const items = [];\nfor (const [src, alt, caption] of [\n  ['/images/mega-menu/technology.svg', 'Technology illustration', 'Technology'],\n  ['/images/mega-menu/home.svg', 'Home illustration', 'Home'],\n  ['/images/mega-menu/outdoors.svg', 'Outdoors illustration', 'Outdoors'],\n]) {\n  const card = await slice.build('Card', {\n    title: caption, image: src, imageAlt: alt,\n  });\n  items.push(card);\n}\nreturn slice.build('Marquee', {\n  ariaLabel: 'Illustrated categories', items, itemWidth: '220px', gap: 20,\n  speed: 28, pauseOnHover: true,\n});",
      run: async function (component, slice, document, mount) {
const items = [];
for (const [src, alt, caption] of [
  ['/images/mega-menu/technology.svg', 'Technology illustration', 'Technology'],
  ['/images/mega-menu/home.svg', 'Home illustration', 'Home'],
  ['/images/mega-menu/outdoors.svg', 'Outdoors illustration', 'Outdoors'],
]) {
  const card = await slice.build('Card', {
    title: caption, image: src, imageAlt: alt,
  });
  items.push(card);
}
return slice.build('Marquee', {
  ariaLabel: 'Illustrated categories', items, itemWidth: '220px', gap: 20,
  speed: 28, pauseOnHover: true,
});
}
    },
    {
      label: "Interactive content remains usable",
      expected: "Buttons and Inputs stay in a single static list instead of being visually duplicated",
      kind: "script",
      content: "const items = [];\nfor (const label of ['Create', 'Review', 'Publish']) {\n  const panel = document.createElement('div');\n  panel.style.cssText = 'display:grid;gap:10px;min-width:210px;padding:16px';\n  const heading = document.createElement('strong');\n  heading.textContent = label;\n  const input = await slice.build('Input', { label: `${label} note`, placeholder: 'Add a note' });\n  const button = await slice.build('Button', { value: label, variant: 'outlined', onClick: () => {} });\n  panel.append(heading, input, button);\n  items.push(panel);\n}\nreturn slice.build('Marquee', {\n  ariaLabel: 'Workflow controls', items, itemWidth: '240px', gap: 16, controls: true,\n});",
      run: async function (component, slice, document, mount) {
const items = [];
for (const label of ['Create', 'Review', 'Publish']) {
  const panel = document.createElement('div');
  panel.style.cssText = 'display:grid;gap:10px;min-width:210px;padding:16px';
  const heading = document.createElement('strong');
  heading.textContent = label;
  const input = await slice.build('Input', { label: `${label} note`, placeholder: 'Add a note' });
  const button = await slice.build('Button', { value: label, variant: 'outlined', onClick: () => {} });
  panel.append(heading, input, button);
  items.push(panel);
}
return slice.build('Marquee', {
  ariaLabel: 'Workflow controls', items, itemWidth: '240px', gap: 16, controls: true,
});
}
    }
  ];
  }

  async init() {
    this.markdownPath = "marquee.md";
    this.markdownContent = "---\ntitle: Marquee\nroute: /docs/display/marquee\nnavLabel: Marquee\nsection: Display\ngroup: Content\norder: 46\ndescription: A continuous informational strip with one accessible source list, inert native visual copies, pixel-based speed and static fallbacks for interactive content or reduced motion.\ncomponent: MarqueeDocumentation\ngenerate: true\ntags: [landing, marquee, logos, strip, animation, motion, cards]\n---\n\n# Marquee\n\nMove an informational row of logos, images, text or non-interactive components at a constant pixel speed. The source items remain a single accessible list. Repetition uses inert native visual snapshots; it never constructs duplicate Slice components.\n\n## Quick Preview\n:::component name=\"Marquee\"\nprops:\n  ariaLabel: \"Pieces of Slice.js\"\n  items: [\"Navbar\", \"SideMenu\", \"Card\", \"Grid\", \"ScrollStory\", \"AnimatedBackground\"]\n  speed: 36\n  gap: 24\n:::\n\n## Choosing this component\nUse it for an informational logo strip, screenshots, component previews or a short repeated message. Use ElementCarrousel when visitors need to select slides, swipe through items or interact with cards. Marquee is horizontal and continuous; it does not select an active item or replace normal navigation.\n\n## API and behavior\n- `items` accepts text, Nodes/live components, or `{ id, text, image, imageAlt, content, path, href, target }`. Text is never parsed as HTML. `hidden: true` omits an entry; unique data IDs and Node identity preserve existing content across updates. Duplicate IDs use the first entry.\n- `content` inside an entry takes precedence over its data/image fields. Supplied nodes move into and are owned by the strip. Removed/replaced content and the final subtree are destroyed; refreshing or reversing the strip preserves the originals. A composite is owned as a unit, including when an existing child is wrapped in a new parent.\n- `speed` is pixels per second, default `36`, clamped to `1`–`300`. Updating it preserves the current animation position. `direction` is `normal` (toward inline-start) or `reverse`; direction follows RTL. One linear Web Animation moves the whole track; there is no perpetual JavaScript frame loop.\n- `gap` is pixels, default `24`, clamped to `0`–`200`. `itemWidth` is an optional CSS width such as `260px`; empty uses each item's natural width. Size/content/image-load changes remeasure the strip and refill its visual repetition.\n- `paused` expresses the requested pause. Assigning it is silent. `pause()`, `play()` and `toggle()` notify `onPauseChange(paused)` once per actual request change. Read-only `running` also accounts for visibility, motion preference, hover and whether the content can safely repeat.\n- `pauseOnHover` defaults to `true` on hover-capable fine pointers and applies to the moving viewport, not the pause control. Movement also pauses offscreen, in a hidden page or during temporary detach, without overwriting the requested pause.\n- `controls: true` provides a native pause/resume control. `texts` can override `label`, `pause`, `play`, `static` and `empty`; otherwise built-in en/es texts follow the app translator. `ariaLabel` names the region. `fade: true` softens the moving row's edges; static content is never masked.\n- `customColor: { background, text, accent }` sets the surface used by the control/empty state, the foreground and the focus accent. `null` restores the theme. Native visual snapshots refresh on root-theme, local appearance, size and source-DOM changes. Call `update()` after external stylesheet/ancestor changes that do not otherwise trigger observation.\n- Data images use HTTP(S), relative, blob or raster base64 image URLs. `imageAlt` belongs to the original image; copies are decorative. Unsupported/broken images retain a text fallback. Paths/links are real native anchors with router-aware plain clicks.\n\n## Safe static presentation\nReduced motion, forced colors or a missing Web Animations API show the original list wrapped into normal rows, without visual copies. Links, controls, editable content, media/canvas, embedded resources, shadow/third-party custom elements and complex SVG references also remain static, so there are no inert lookalike controls or duplicated actions. Basic SVG paths, including ordinary Slice Icons, can be copied visually without duplicated IDs.\n\nThe repetition budget is bounded: at most 32 extra groups, 200 source elements and 1600 copied elements. Content that exceeds it remains static. A plain native snapshot freezes computed styles; it is presentation, not a second live instance. Do not use it for synchronized app state, interactive project navigation or arbitrarily complex visuals.\n\n## Compose actual Cards\nThis parser-generated live scenario uses real Card instances. The originals stay registered once; repetitions are inert visual copies.\n:::script label=\"One set of Cards, decorative repetition\" expected=\"Original Cards stay alive; visual copies do not run their constructors\"\nconst cards = [];\nfor (const [title, text] of [\n  ['Navbar', 'Structure the page navigation.'],\n  ['Card', 'Give one piece of content its own space.'],\n  ['Grid', 'Arrange the pieces to fit the content.'],\n]) {\n  cards.push(await slice.build('Card', { title, text }));\n}\nconst marquee = await slice.build('Marquee', {\n  ariaLabel: 'Component previews', items: cards, itemWidth: '240px', speed: 32,\n});\nreturn marquee;\n:::\n\n## Variants with existing visual components\nUse different item sources without changing the strip's ownership model. The next examples compose Badge, Icon and Card from the existing catalog; each original is registered once, and decorative repetition remains inert.\n\n:::script label=\"Badges and icons, reverse direction\" expected=\"Existing Badge and Icon instances repeat visually in a reverse strip\"\nconst items = [];\nfor (const [name, label] of [\n  ['rocket', 'Fast setup'],\n  ['palette', 'Themeable'],\n  ['check-circle', 'Accessible'],\n  ['shield-check', 'Typed'],\n]) {\n  const row = document.createElement('div');\n  row.style.cssText = 'display:flex;align-items:center;gap:10px;padding:4px 12px';\n  row.append(\n    await slice.build('Icon', { name, size: 'md' }),\n    await slice.build('Badge', { label, variant: 'soft', tone: 'accent' }),\n  );\n  items.push(row);\n}\nreturn slice.build('Marquee', {\n  ariaLabel: 'Slice.js qualities', items, itemWidth: '190px', gap: 18,\n  speed: 46, direction: 'reverse', fade: true,\n});\n:::\n\n:::script label=\"Illustrated Cards as a visual strip\" expected=\"Real Cards keep one accessible source list and gracefully use a static layout when needed\"\nconst items = [];\nfor (const [src, alt, caption] of [\n  ['/images/mega-menu/technology.svg', 'Technology illustration', 'Technology'],\n  ['/images/mega-menu/home.svg', 'Home illustration', 'Home'],\n  ['/images/mega-menu/outdoors.svg', 'Outdoors illustration', 'Outdoors'],\n]) {\n  const card = await slice.build('Card', {\n    title: caption, image: src, imageAlt: alt,\n  });\n  items.push(card);\n}\nreturn slice.build('Marquee', {\n  ariaLabel: 'Illustrated categories', items, itemWidth: '220px', gap: 20,\n  speed: 28, pauseOnHover: true,\n});\n:::\n\n## Static and interactive content\nInteractive Slice controls deliberately disable repetition. They stay usable in the original list rather than becoming misleading inert copies. The control and normal Tab order continue to work.\n\n:::script label=\"Interactive content remains usable\" expected=\"Buttons and Inputs stay in a single static list instead of being visually duplicated\"\nconst items = [];\nfor (const label of ['Create', 'Review', 'Publish']) {\n  const panel = document.createElement('div');\n  panel.style.cssText = 'display:grid;gap:10px;min-width:210px;padding:16px';\n  const heading = document.createElement('strong');\n  heading.textContent = label;\n  const input = await slice.build('Input', { label: `${label} note`, placeholder: 'Add a note' });\n  const button = await slice.build('Button', { value: label, variant: 'outlined', onClick: () => {} });\n  panel.append(heading, input, button);\n  items.push(panel);\n}\nreturn slice.build('Marquee', {\n  ariaLabel: 'Workflow controls', items, itemWidth: '240px', gap: 16, controls: true,\n});\n:::\n\n## Keyboard, semantics and cleanup\nThere is one ordered-in-DOM source list. Copies are hidden from assistive technology, inert, without copied IDs or autonomous custom elements. Native links/controls trigger a static layout and keep their normal keyboard behavior. Keyboard users can pause movement with the control. There is no repeated live announcement on each loop, no gesture interception and no deprecated HTML `marquee` element.\n\nKeep the pause control or provide an equivalent external mechanism for continuous motion alongside other content. Reduced motion is not a substitute for a visible pause mechanism. Temporary detach suspends observers and keeps original content alive; reconnect resumes observation. Destruction cancels the animation, observers, global listeners and the owned subtree. Snapshot construction is bounded work during updates, not per-frame work; target-device performance still needs validation.\n";
    if (true) {
      await this.setupCopyButton();
    }
      {
         const container = this.querySelector('[data-block-id="doc-block-1"]');
         if (container) {
            let props = {};
            if ("props:\n  ariaLabel: \"Pieces of Slice.js\"\n  items: [\"Navbar\", \"SideMenu\", \"Card\", \"Grid\", \"ScrollStory\", \"AnimatedBackground\"]\n  speed: 36\n  gap: 24") {
               try {
                  props = JSON.parse("props:\n  ariaLabel: \"Pieces of Slice.js\"\n  items: [\"Navbar\", \"SideMenu\", \"Card\", \"Grid\", \"ScrollStory\", \"AnimatedBackground\"]\n  speed: 36\n  gap: 24");
               } catch (error) {
                  console.warn('Invalid component props JSON:', error);
               }
            }
            const component = await slice.build('Marquee', props);
            container.appendChild(component);
         }
       }
      {
         const container = this.querySelector('[data-block-id="doc-block-6"]');
         if (container) {
            let props = {};
            if ("{\"props\":[{\"path\":\"items\",\"type\":\"array\",\"required\":false,\"default\":\"[]\",\"allowedValues\":[]},{\"path\":\"speed\",\"type\":\"number\",\"required\":false,\"default\":\"36\",\"allowedValues\":[]},{\"path\":\"direction\",\"type\":\"string\",\"required\":false,\"default\":\"normal\",\"allowedValues\":[\"normal\",\"reverse\"]},{\"path\":\"gap\",\"type\":\"number\",\"required\":false,\"default\":\"24\",\"allowedValues\":[]},{\"path\":\"itemWidth\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"paused\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"pauseOnHover\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"controls\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"fade\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"ariaLabel\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"texts\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"customColor\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onPauseChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}") {
               try {
                  props = JSON.parse("{\"props\":[{\"path\":\"items\",\"type\":\"array\",\"required\":false,\"default\":\"[]\",\"allowedValues\":[]},{\"path\":\"speed\",\"type\":\"number\",\"required\":false,\"default\":\"36\",\"allowedValues\":[]},{\"path\":\"direction\",\"type\":\"string\",\"required\":false,\"default\":\"normal\",\"allowedValues\":[\"normal\",\"reverse\"]},{\"path\":\"gap\",\"type\":\"number\",\"required\":false,\"default\":\"24\",\"allowedValues\":[]},{\"path\":\"itemWidth\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"paused\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"pauseOnHover\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"controls\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"fade\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"ariaLabel\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"texts\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"customColor\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onPauseChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}");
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
      () => slice.build("Badge", props),
      () => slice.build("Button", props),
      () => slice.build("Card", props),
      () => slice.build("Icon", props),
      () => slice.build("Input", props),
      () => slice.build("Marquee", props)
    ];
  }
}

customElements.define('slice-marqueedocumentation', MarqueeDocumentation);
