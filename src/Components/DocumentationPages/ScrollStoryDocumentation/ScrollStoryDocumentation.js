export default class ScrollStoryDocumentation extends HTMLElement {
  constructor(props) {
    super();
    slice.attachTemplate(this);
    slice.controller.setComponentProps(this, props);
     this.debuggerProps = [];
     this._inlineLinks = [];
     this.scriptScenarios = [
    {
      label: "A complete live product story",
      expected: "Three real Slice previews retain state while chapter selection changes",
      kind: "script",
      content: "const field = await slice.build('Input', { label: 'Project name', value: 'Northwind' });\nconst start = document.createElement('div');\nstart.style.cssText = 'display:grid;gap:16px;align-content:start';\nstart.append(\n  await slice.build('Badge', { label: 'Step 1', tone: 'accent', variant: 'soft' }),\n  field,\n);\nconst startCard = await slice.build('Card', {\n  title: 'Define the project',\n  text: 'Start with one useful input and a short, concrete goal.',\n  content: start,\n  variant: 'elevated',\n});\n\nlet progress = 35;\nconst progressBar = await slice.build('ProgressBar', { value: progress, max: 100, label: 'Project setup' });\nconst progressStatus = document.createElement('output');\nprogressStatus.textContent = `${progress}% complete`;\nprogressStatus.setAttribute('aria-live', 'polite');\nconst next = await slice.build('Button', {\n  value: 'Complete the next step',\n  icon: 'check',\n  variant: 'soft',\n  onClick: () => {\n    progress = Math.min(100, progress + 20);\n    progressBar.value = progress;\n    progressStatus.textContent = `${progress}% complete`;\n  },\n});\nconst build = document.createElement('div');\nbuild.style.cssText = 'display:grid;gap:16px;align-content:start';\nbuild.append(progressBar, progressStatus, next);\nconst buildCard = await slice.build('Card', {\n  title: 'Build in small increments',\n  text: 'The story can show working controls while the narrative moves forward.',\n  content: build,\n  badge: { label: 'Interactive', tone: 'success', variant: 'soft' },\n  variant: 'elevated',\n});\n\nconst finish = await slice.build('Card', {\n  title: 'Ready for the next action',\n  subtitle: 'A complete, reusable composition',\n  text: 'Cards, forms and feedback components keep their state inside a readable sequence.',\n  image: '/images/mega-menu/outdoors.svg',\n  imageAlt: 'Mountain landscape',\n  badge: { label: 'Ready', tone: 'success', variant: 'filled' },\n  actions: [{ value: 'Open the overview', variant: 'outlined', onClick: () => {} }],\n  variant: 'elevated',\n});\n\nreturn slice.build('ScrollStory', {\n  ariaLabel: 'From a component to a complete flow',\n  mediaPosition: 'start',\n  animation: 'slide',\n  stickyOffset: 88,\n  stepHeight: '60vh',\n  items: [\n    { id: 'define', title: 'Define one useful outcome', text: 'The first preview is a real form. Type a name before moving to another chapter.', content: startCard, caption: 'The typed value survives chapter selection.' },\n    { id: 'build', title: 'Build with visible progress', text: 'Advance the progress component, then continue. The preview does not reset.', content: buildCard, caption: 'Interactive state belongs to the supplied component.' },\n    { id: 'deliver', title: 'Finish with a clear action', text: 'End on a polished result using the same components your application already knows.', content: finish, caption: 'One sequence, real components, no placeholder dashboard.' },\n  ],\n});",
      run: async function (component, slice, document, mount) {
const field = await slice.build('Input', { label: 'Project name', value: 'Northwind' });
const start = document.createElement('div');
start.style.cssText = 'display:grid;gap:16px;align-content:start';
start.append(
  await slice.build('Badge', { label: 'Step 1', tone: 'accent', variant: 'soft' }),
  field,
);
const startCard = await slice.build('Card', {
  title: 'Define the project',
  text: 'Start with one useful input and a short, concrete goal.',
  content: start,
  variant: 'elevated',
});

let progress = 35;
const progressBar = await slice.build('ProgressBar', { value: progress, max: 100, label: 'Project setup' });
const progressStatus = document.createElement('output');
progressStatus.textContent = `${progress}% complete`;
progressStatus.setAttribute('aria-live', 'polite');
const next = await slice.build('Button', {
  value: 'Complete the next step',
  icon: 'check',
  variant: 'soft',
  onClick: () => {
    progress = Math.min(100, progress + 20);
    progressBar.value = progress;
    progressStatus.textContent = `${progress}% complete`;
  },
});
const build = document.createElement('div');
build.style.cssText = 'display:grid;gap:16px;align-content:start';
build.append(progressBar, progressStatus, next);
const buildCard = await slice.build('Card', {
  title: 'Build in small increments',
  text: 'The story can show working controls while the narrative moves forward.',
  content: build,
  badge: { label: 'Interactive', tone: 'success', variant: 'soft' },
  variant: 'elevated',
});

const finish = await slice.build('Card', {
  title: 'Ready for the next action',
  subtitle: 'A complete, reusable composition',
  text: 'Cards, forms and feedback components keep their state inside a readable sequence.',
  image: '/images/mega-menu/outdoors.svg',
  imageAlt: 'Mountain landscape',
  badge: { label: 'Ready', tone: 'success', variant: 'filled' },
  actions: [{ value: 'Open the overview', variant: 'outlined', onClick: () => {} }],
  variant: 'elevated',
});

return slice.build('ScrollStory', {
  ariaLabel: 'From a component to a complete flow',
  mediaPosition: 'start',
  animation: 'slide',
  stickyOffset: 88,
  stepHeight: '60vh',
  items: [
    { id: 'define', title: 'Define one useful outcome', text: 'The first preview is a real form. Type a name before moving to another chapter.', content: startCard, caption: 'The typed value survives chapter selection.' },
    { id: 'build', title: 'Build with visible progress', text: 'Advance the progress component, then continue. The preview does not reset.', content: buildCard, caption: 'Interactive state belongs to the supplied component.' },
    { id: 'deliver', title: 'Finish with a clear action', text: 'End on a polished result using the same components your application already knows.', content: finish, caption: 'One sequence, real components, no placeholder dashboard.' },
  ],
});
}
    }
  ];
  }

  async init() {
    this.markdownPath = "scroll-story.md";
    this.markdownContent = "---\ntitle: ScrollStory\nroute: /docs/display/scroll-story\nnavLabel: ScrollStory\nsection: Display\ngroup: Content\norder: 45\ndescription: A native-scroll narrative with sticky previews, live component content, explicit chapter controls and a readable mobile stack.\ncomponent: ScrollStoryDocumentation\ngenerate: true\ntags: [landing, scroll, story, sticky, media, animation, showcase]\n---\n\n# ScrollStory\n\nExplain a product or process through a sequence of chapters while a preview remains alongside the text. Scrolling selects the nearest chapter; the browser keeps its normal scrolling behavior. A chapter control lets a visitor select a step directly.\n\n## Quick Preview\n:::component name=\"ScrollStory\"\n{\n  \"ariaLabel\": \"Build with Slice.js\",\n  \"stepHeight\": \"60vh\",\n  \"stickyOffset\": 88,\n  \"mediaPosition\": \"end\",\n  \"animation\": \"slide\",\n  \"items\": [\n    {\n      \"id\": \"discover\",\n      \"title\": \"Start with one clear outcome\",\n      \"text\": \"Name the problem, define the result and focus the first step around one meaningful action.\",\n      \"image\": \"/images/mega-menu/technology.svg\",\n      \"imageAlt\": \"A laptop illustrating a focused starting point\",\n      \"caption\": \"A calm, focused first chapter\"\n    },\n    {\n      \"id\": \"compose\",\n      \"title\": \"Build with real components\",\n      \"text\": \"Compose the interface from pieces you already use. Live state stays intact as the story advances.\",\n      \"image\": \"/images/mega-menu/home.svg\",\n      \"imageAlt\": \"A house assembled from visual building blocks\",\n      \"caption\": \"Real components, one coherent flow\"\n    },\n    {\n      \"id\": \"deliver\",\n      \"title\": \"Leave readers with a clear next step\",\n      \"text\": \"End on a working result and one useful action, so the story becomes momentum instead of a long explanation.\",\n      \"image\": \"/images/mega-menu/outdoors.svg\",\n      \"imageAlt\": \"A mountain landscape illustrating progress and completion\",\n      \"caption\": \"A complete result with a clear action\"\n    }\n  ]\n}\n:::\n\n## Choosing this component\nUse it for a product walkthrough, a project case study or a process that genuinely has an order. Use FeatureList when benefits should be seen together, Timeline for dated events and Tabs when the reader should switch content without moving through a longer narrative. Keep the hero's essential headline and explanation immediately visible; ScrollStory belongs where a sequence helps explain the subject.\n\n## API and behavior\n- `items`: `{ id, title, text, image, imageAlt, caption, content }`. All text stays text. `hidden: true` omits a chapter. Stable, unique IDs retain the active chapter and supplied components when the array is refreshed or reordered; without an ID the array position is the identity. Duplicate IDs use the first entry.\n- `content` accepts a Node, an already-built Slice component, text or an array of these. It takes precedence over `image`. The story moves and owns this subtree, preserves it across chapter/layout changes and destroys it when replaced, removed or when the story is destroyed. Use a separate instance per chapter. A composite cannot be replaced by its own descendant; that assignment retains the original subtree.\n- `activeIndex` is zero-based and clamped to available chapters. Assigning it changes selection without scrolling or calling `onChange`. With `trackScroll: true` (default), the next scroll/measurement can select the chapter nearest the viewport's reading line.\n- `selectStep(index, { scroll: true })` selects and scrolls to a chapter with a bounded, interruptible ease-out. Wheel, touch and keyboard input immediately cancel programmatic scrolling. Pass `{ scroll: false }` for explicit selection without moving the page. `onChange(index, { item, previousIndex, source })` reports actual changes from `navigation` or `scroll`; initialization, props and data reconciliation do not call it.\n- `mediaPosition`: `end` (default) or `start`, following the page's writing direction. Below 760px of component width, or on viewports shorter than 520px, every preview moves beside its chapter in a normal reading stack. No node is cloned.\n- `animation`: `fade` (default), `slide` or `none`. Selection transitions are interruptible: `fade` uses a short opacity change; `slide` adds only 6px of travel and a subtle blur, then settles in 340ms. Reduced motion removes decorative transitions and smooth chapter scrolling; content and selection remain available. No autoplay or scroll interception.\n- `stickyOffset` is a nonnegative number of pixels, default `80`; account for the page's fixed header. `stepHeight` is a CSS minimum height, default `65vh`, used only in the desktop split view. `mediaAspectRatio` defaults to `4 / 3`; positive CSS-style numeric ratios such as `16 / 9` or `1` are accepted.\n- `navigation: false` hides the desktop chapter controls. `trackScroll: false` makes selection entirely explicit. `headingLevel` defaults to `3`; choose it beneath the surrounding section heading. `ariaLabel` names the story region. `customColor: { background, text, accent }` overrides one story; `null` returns it to theme tokens.\n- Images reserve preview space, expose `imageAlt` and show a translated fallback on errors or unsupported URLs. HTTP(S), relative URLs, blob URLs and raster base64 image data are supported. The first image is eager; subsequent images are lazy. This component does not implement responsive image sources or guarantee a hero's LCP.\n- Native video/audio can be supplied inside `content`. Hidden media is paused on chapter changes; playback is never started automatically. The application supplies captions, native controls and any media-specific behavior.\n\n## Keyboard and accessibility\nThe story is a named region containing an ordered list with real headings. All chapter text stays available. Chapter controls are native buttons with `aria-current=\"step\"` and unique preview targets. Tab/Enter/Space work normally; ArrowLeft/ArrowRight and Home/End move among the controls, including RTL direction.\n\nPassive scrolling never moves keyboard focus. If an interactive preview currently contains focus, automatic selection waits instead of hiding it. Explicit selection transfers focus to the destination chapter control when needed. Inactive desktop previews are hidden and inert; every mobile preview is readable. There is no focus trap or noisy live announcement on every scroll. English/Spanish built-in labels follow the app translator.\n\n## Compose a live preview\nThis generated scenario combines ScrollStory with real Slice components. Enter a project name, try the progress action and switch chapters: each supplied preview keeps its state and remains an actual component, not a screenshot.\n:::script label=\"A complete live product story\" expected=\"Three real Slice previews retain state while chapter selection changes\"\nconst field = await slice.build('Input', { label: 'Project name', value: 'Northwind' });\nconst start = document.createElement('div');\nstart.style.cssText = 'display:grid;gap:16px;align-content:start';\nstart.append(\n  await slice.build('Badge', { label: 'Step 1', tone: 'accent', variant: 'soft' }),\n  field,\n);\nconst startCard = await slice.build('Card', {\n  title: 'Define the project',\n  text: 'Start with one useful input and a short, concrete goal.',\n  content: start,\n  variant: 'elevated',\n});\n\nlet progress = 35;\nconst progressBar = await slice.build('ProgressBar', { value: progress, max: 100, label: 'Project setup' });\nconst progressStatus = document.createElement('output');\nprogressStatus.textContent = `${progress}% complete`;\nprogressStatus.setAttribute('aria-live', 'polite');\nconst next = await slice.build('Button', {\n  value: 'Complete the next step',\n  icon: 'check',\n  variant: 'soft',\n  onClick: () => {\n    progress = Math.min(100, progress + 20);\n    progressBar.value = progress;\n    progressStatus.textContent = `${progress}% complete`;\n  },\n});\nconst build = document.createElement('div');\nbuild.style.cssText = 'display:grid;gap:16px;align-content:start';\nbuild.append(progressBar, progressStatus, next);\nconst buildCard = await slice.build('Card', {\n  title: 'Build in small increments',\n  text: 'The story can show working controls while the narrative moves forward.',\n  content: build,\n  badge: { label: 'Interactive', tone: 'success', variant: 'soft' },\n  variant: 'elevated',\n});\n\nconst finish = await slice.build('Card', {\n  title: 'Ready for the next action',\n  subtitle: 'A complete, reusable composition',\n  text: 'Cards, forms and feedback components keep their state inside a readable sequence.',\n  image: '/images/mega-menu/outdoors.svg',\n  imageAlt: 'Mountain landscape',\n  badge: { label: 'Ready', tone: 'success', variant: 'filled' },\n  actions: [{ value: 'Open the overview', variant: 'outlined', onClick: () => {} }],\n  variant: 'elevated',\n});\n\nreturn slice.build('ScrollStory', {\n  ariaLabel: 'From a component to a complete flow',\n  mediaPosition: 'start',\n  animation: 'slide',\n  stickyOffset: 88,\n  stepHeight: '60vh',\n  items: [\n    { id: 'define', title: 'Define one useful outcome', text: 'The first preview is a real form. Type a name before moving to another chapter.', content: startCard, caption: 'The typed value survives chapter selection.' },\n    { id: 'build', title: 'Build with visible progress', text: 'Advance the progress component, then continue. The preview does not reset.', content: buildCard, caption: 'Interactive state belongs to the supplied component.' },\n    { id: 'deliver', title: 'Finish with a clear action', text: 'End on a polished result using the same components your application already knows.', content: finish, caption: 'One sequence, real components, no placeholder dashboard.' },\n  ],\n});\n:::\n\n## Integration notes\nSticky positioning needs a normally scrolling ancestor; avoid an intervening `overflow: hidden` ancestor that creates an unintended scroll container. The story also observes scrolling inside an actual overflow container. Set the offset for that container's header and leave enough room for the preview. Images and supplied media may need their own size/loading policy.\n\nChanging chapters preserves content instead of rebuilding it. Temporary detach suspends observations, and reconnect resumes them. Destruction removes global listeners, animation work and size observers, and destroys the owned component subtree. The component uses CSS and browser APIs without an animation-library dependency.\n\nDesign research and prospective HeroSection directions are recorded in `docs/landing-page-design.md`. ScrollStory examples should remain parser-generated and demonstrate owned Slice components rather than separate demo components.\n";
    if (true) {
      await this.setupCopyButton();
    }
      {
         const container = this.querySelector('[data-block-id="doc-block-1"]');
         if (container) {
            let props = {};
            if ("{\n  \"ariaLabel\": \"Build with Slice.js\",\n  \"stepHeight\": \"60vh\",\n  \"stickyOffset\": 88,\n  \"mediaPosition\": \"end\",\n  \"animation\": \"slide\",\n  \"items\": [\n    {\n      \"id\": \"discover\",\n      \"title\": \"Start with one clear outcome\",\n      \"text\": \"Name the problem, define the result and focus the first step around one meaningful action.\",\n      \"image\": \"/images/mega-menu/technology.svg\",\n      \"imageAlt\": \"A laptop illustrating a focused starting point\",\n      \"caption\": \"A calm, focused first chapter\"\n    },\n    {\n      \"id\": \"compose\",\n      \"title\": \"Build with real components\",\n      \"text\": \"Compose the interface from pieces you already use. Live state stays intact as the story advances.\",\n      \"image\": \"/images/mega-menu/home.svg\",\n      \"imageAlt\": \"A house assembled from visual building blocks\",\n      \"caption\": \"Real components, one coherent flow\"\n    },\n    {\n      \"id\": \"deliver\",\n      \"title\": \"Leave readers with a clear next step\",\n      \"text\": \"End on a working result and one useful action, so the story becomes momentum instead of a long explanation.\",\n      \"image\": \"/images/mega-menu/outdoors.svg\",\n      \"imageAlt\": \"A mountain landscape illustrating progress and completion\",\n      \"caption\": \"A complete result with a clear action\"\n    }\n  ]\n}") {
               try {
                  props = JSON.parse("{\n  \"ariaLabel\": \"Build with Slice.js\",\n  \"stepHeight\": \"60vh\",\n  \"stickyOffset\": 88,\n  \"mediaPosition\": \"end\",\n  \"animation\": \"slide\",\n  \"items\": [\n    {\n      \"id\": \"discover\",\n      \"title\": \"Start with one clear outcome\",\n      \"text\": \"Name the problem, define the result and focus the first step around one meaningful action.\",\n      \"image\": \"/images/mega-menu/technology.svg\",\n      \"imageAlt\": \"A laptop illustrating a focused starting point\",\n      \"caption\": \"A calm, focused first chapter\"\n    },\n    {\n      \"id\": \"compose\",\n      \"title\": \"Build with real components\",\n      \"text\": \"Compose the interface from pieces you already use. Live state stays intact as the story advances.\",\n      \"image\": \"/images/mega-menu/home.svg\",\n      \"imageAlt\": \"A house assembled from visual building blocks\",\n      \"caption\": \"Real components, one coherent flow\"\n    },\n    {\n      \"id\": \"deliver\",\n      \"title\": \"Leave readers with a clear next step\",\n      \"text\": \"End on a working result and one useful action, so the story becomes momentum instead of a long explanation.\",\n      \"image\": \"/images/mega-menu/outdoors.svg\",\n      \"imageAlt\": \"A mountain landscape illustrating progress and completion\",\n      \"caption\": \"A complete result with a clear action\"\n    }\n  ]\n}");
               } catch (error) {
                  console.warn('Invalid component props JSON:', error);
               }
            }
            const component = await slice.build('ScrollStory', props);
            container.appendChild(component);
         }
       }
      {
         const container = this.querySelector('[data-block-id="doc-block-3"]');
         if (container) {
            let props = {};
            if ("{\"props\":[{\"path\":\"items\",\"type\":\"array\",\"required\":false,\"default\":\"[]\",\"allowedValues\":[]},{\"path\":\"activeIndex\",\"type\":\"number\",\"required\":false,\"default\":\"0\",\"allowedValues\":[]},{\"path\":\"mediaPosition\",\"type\":\"string\",\"required\":false,\"default\":\"end\",\"allowedValues\":[\"start\",\"end\"]},{\"path\":\"animation\",\"type\":\"string\",\"required\":false,\"default\":\"fade\",\"allowedValues\":[\"fade\",\"slide\",\"none\"]},{\"path\":\"stickyOffset\",\"type\":\"number\",\"required\":false,\"default\":\"80\",\"allowedValues\":[]},{\"path\":\"stepHeight\",\"type\":\"string\",\"required\":false,\"default\":\"65vh\",\"allowedValues\":[]},{\"path\":\"mediaAspectRatio\",\"type\":\"string\",\"required\":false,\"default\":\"4 / 3\",\"allowedValues\":[]},{\"path\":\"headingLevel\",\"type\":\"number\",\"required\":false,\"default\":\"3\",\"allowedValues\":[]},{\"path\":\"trackScroll\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"navigation\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"ariaLabel\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"customColor\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}") {
               try {
                  props = JSON.parse("{\"props\":[{\"path\":\"items\",\"type\":\"array\",\"required\":false,\"default\":\"[]\",\"allowedValues\":[]},{\"path\":\"activeIndex\",\"type\":\"number\",\"required\":false,\"default\":\"0\",\"allowedValues\":[]},{\"path\":\"mediaPosition\",\"type\":\"string\",\"required\":false,\"default\":\"end\",\"allowedValues\":[\"start\",\"end\"]},{\"path\":\"animation\",\"type\":\"string\",\"required\":false,\"default\":\"fade\",\"allowedValues\":[\"fade\",\"slide\",\"none\"]},{\"path\":\"stickyOffset\",\"type\":\"number\",\"required\":false,\"default\":\"80\",\"allowedValues\":[]},{\"path\":\"stepHeight\",\"type\":\"string\",\"required\":false,\"default\":\"65vh\",\"allowedValues\":[]},{\"path\":\"mediaAspectRatio\",\"type\":\"string\",\"required\":false,\"default\":\"4 / 3\",\"allowedValues\":[]},{\"path\":\"headingLevel\",\"type\":\"number\",\"required\":false,\"default\":\"3\",\"allowedValues\":[]},{\"path\":\"trackScroll\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"navigation\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"ariaLabel\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"customColor\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}");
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
      () => slice.build("Input", props),
      () => slice.build("ProgressBar", props),
      () => slice.build("ScrollStory", props)
    ];
  }
}

customElements.define('slice-scrollstorydocumentation', ScrollStoryDocumentation);
