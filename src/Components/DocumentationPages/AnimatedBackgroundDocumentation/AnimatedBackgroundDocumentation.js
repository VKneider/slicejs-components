export default class AnimatedBackgroundDocumentation extends HTMLElement {
  constructor(props) {
    super();
    slice.attachTemplate(this);
    slice.controller.setComponentProps(this, props);
     this.debuggerProps = [];
     this._inlineLinks = [];
     this.scriptScenarios = [
    {
      label: "All seven animated backgrounds",
      expected: "A carousel presents aurora, mesh, orbs, beams, grid, waves and spotlight without foreground content",
      kind: "script",
      content: "const effects = [\n  ['aurora', 'Aurora', ['#55c2ff', '#7ce6c7', '#f4bd61'], '#0f294d'],\n  ['mesh', 'Mesh', ['#5d7cff', '#e66eb2', '#7bd9d0'], '#211d4c'],\n  ['orbs', 'Orbs', ['#ff9b67', '#8d76e8', '#5ed2bd'], '#251b45'],\n  ['beams', 'Beams', ['#79c8ff', '#4ff0c6', '#f9d66d'], '#0b2439'],\n  ['grid', 'Grid', ['#55c5ff', '#8b6cff', '#5ee6a8'], '#111827'],\n  ['waves', 'Waves', ['#4da4ff', '#8e6bff', '#4ee0c1'], '#102d45'],\n  ['spotlight', 'Spotlight', ['#f3b45d', '#ed6d9f', '#79d4ff'], '#241b2f'],\n];\nconst slides = [];\nfor (const [effect, label, colors, background] of effects) {\n  const surface = await slice.build('AnimatedBackground', {\n    effect, minHeight: '340px', controls: true, colors,\n    customColor: { background, text: '#ffffff', accent: '#ffffff' },\n  });\n  surface.style.borderRadius = '12px';\n  const figure = document.createElement('figure');\n  figure.style.cssText = 'margin:0;display:grid;gap:12px';\n  const caption = document.createElement('figcaption');\n  caption.textContent = label;\n  caption.style.cssText = 'font-size:.9rem;font-weight:600';\n  figure.append(surface, caption);\n  slides.push(figure);\n}\nreturn slice.build('ElementCarrousel', {\n  label: 'Animated background styles', elements: slides,\n  perView: 1, arrows: 'outside', indicators: 'count', peek: 0,\n});",
      run: async function (component, slice, document, mount) {
const effects = [
  ['aurora', 'Aurora', ['#55c2ff', '#7ce6c7', '#f4bd61'], '#0f294d'],
  ['mesh', 'Mesh', ['#5d7cff', '#e66eb2', '#7bd9d0'], '#211d4c'],
  ['orbs', 'Orbs', ['#ff9b67', '#8d76e8', '#5ed2bd'], '#251b45'],
  ['beams', 'Beams', ['#79c8ff', '#4ff0c6', '#f9d66d'], '#0b2439'],
  ['grid', 'Grid', ['#55c5ff', '#8b6cff', '#5ee6a8'], '#111827'],
  ['waves', 'Waves', ['#4da4ff', '#8e6bff', '#4ee0c1'], '#102d45'],
  ['spotlight', 'Spotlight', ['#f3b45d', '#ed6d9f', '#79d4ff'], '#241b2f'],
];
const slides = [];
for (const [effect, label, colors, background] of effects) {
  const surface = await slice.build('AnimatedBackground', {
    effect, minHeight: '340px', controls: true, colors,
    customColor: { background, text: '#ffffff', accent: '#ffffff' },
  });
  surface.style.borderRadius = '12px';
  const figure = document.createElement('figure');
  figure.style.cssText = 'margin:0;display:grid;gap:12px';
  const caption = document.createElement('figcaption');
  caption.textContent = label;
  caption.style.cssText = 'font-size:.9rem;font-weight:600';
  figure.append(surface, caption);
  slides.push(figure);
}
return slice.build('ElementCarrousel', {
  label: 'Animated background styles', elements: slides,
  perView: 1, arrows: 'outside', indicators: 'count', peek: 0,
});
}
    },
    {
      label: "Light and dark background palettes",
      expected: "Six unobstructed surfaces compare aurora, beams, grid and waves palettes",
      kind: "script",
      content: "const variants = [];\nfor (const [effect, colors, background, text] of [\n  ['aurora', ['#55b8ff', '#8fe1c1', '#f5cb79'], '#dceefb', '#142c4b'],\n  ['aurora', ['#7c9dff', '#d17ce5', '#5bd6c4'], '#171b3a', '#ffffff'],\n  ['beams', ['#4e9eff', '#55dfb7', '#f6ce72'], '#e7f0f8', '#17324d'],\n  ['beams', ['#6b8cff', '#48dcb7', '#ef8eaf'], '#121b35', '#ffffff'],\n  ['grid', ['#3b82f6', '#14b8a6', '#a78bfa'], '#eef5ff', '#14213d'],\n  ['waves', ['#4f8fff', '#8b5cf6', '#2dd4bf'], '#15233f', '#ffffff'],\n]) {\n  variants.push(await slice.build('AnimatedBackground', {\n    effect, colors, minHeight: '220px', controls: true,\n    customColor: { background, text, accent: text },\n  }));\n}\nreturn slice.build('Grid', {\n  columns: { 0: 1, 700: 2, 1100: 3 }, gap: 16, items: variants,\n});",
      run: async function (component, slice, document, mount) {
const variants = [];
for (const [effect, colors, background, text] of [
  ['aurora', ['#55b8ff', '#8fe1c1', '#f5cb79'], '#dceefb', '#142c4b'],
  ['aurora', ['#7c9dff', '#d17ce5', '#5bd6c4'], '#171b3a', '#ffffff'],
  ['beams', ['#4e9eff', '#55dfb7', '#f6ce72'], '#e7f0f8', '#17324d'],
  ['beams', ['#6b8cff', '#48dcb7', '#ef8eaf'], '#121b35', '#ffffff'],
  ['grid', ['#3b82f6', '#14b8a6', '#a78bfa'], '#eef5ff', '#14213d'],
  ['waves', ['#4f8fff', '#8b5cf6', '#2dd4bf'], '#15233f', '#ffffff'],
]) {
  variants.push(await slice.build('AnimatedBackground', {
    effect, colors, minHeight: '220px', controls: true,
    customColor: { background, text, accent: text },
  }));
}
return slice.build('Grid', {
  columns: { 0: 1, 700: 2, 1100: 3 }, gap: 16, items: variants,
});
}
    }
  ];
  }

  async init() {
    this.markdownPath = "animated-background.md";
    this.markdownContent = "---\ntitle: AnimatedBackground\nroute: /docs/display/animated-background\nnavLabel: AnimatedBackground\nsection: Display\ngroup: Content\norder: 44\ndescription: Seven CSS motion styles—aurora, mesh, orbs, beams, grid, waves and spotlight—with theme palettes, pause controls and automatic motion suspension.\ncomponent: AnimatedBackgroundDocumentation\ngenerate: true\ntags: [landing, background, animation, aurora, mesh, orbs, beams, grid, waves, spotlight, motion]\n---\n\n# AnimatedBackground\n\nAdd a decorative moving surface behind a section while its content remains still, readable and interactive. The effect uses CSS gradients and transform animations; it does not load an animation library, images or a canvas renderer.\n\n## Quick Preview\n:::component name=\"AnimatedBackground\"\n{\n  \"effect\": \"aurora\",\n  \"minHeight\": \"280px\",\n  \"colors\": [\"#3e7ec7\", \"#63cdb7\", \"#dda452\"],\n  \"customColor\": {\n    \"background\": \"#102f4e\",\n    \"text\": \"#f7fafd\",\n    \"accent\": \"#b7e7db\"\n  }\n}\n:::\n\n## Choosing this component\nUse it behind a landing-page introduction, a product example or a closing call to action where motion supports the message. Keep essential text immediately visible. Use ScrollStory for a sequence tied to scrolling; this component does not move or reveal the content. Avoid placing animated decoration behind dense reading, data tables or critical form workflows.\n\n## Effects\n| Effect | Appearance | Typical use |\n| --- | --- | --- |\n| `aurora` | Broad ribbons of light drifting across the edges | A product introduction |\n| `mesh` | Overlapping soft color fields | A quieter feature or product section |\n| `orbs` | More defined circular forms | A compact invitation or closing section |\n| `beams` | Narrow diagonal columns of blurred light | A launch, campaign or technology header |\n| `grid` | A moving technical grid with soft glow | A product, code or infrastructure section |\n| `waves` | Wide overlapping bands that fold across the page | A fluid, editorial or atmospheric section |\n| `spotlight` | Large pools of directional light | A focused showcase or presentation surface |\n\n## API and behavior\n- `effect` is `aurora` (default), `mesh`, `orbs`, `beams`, `grid`, `waves` or `spotlight`. Changing it updates the decoration, leaving content nodes intact. Invalid values return to `aurora`.\n- `colors` is an array of up to four valid CSS color strings. Unsupported values are ignored. An empty array returns to theme-derived colors. `customColor: { background, text, accent }` controls the section's base surface, foreground and focus accent; `null` restores the theme.\n- `intensity` is 0–1, default `.7`; zero also suspends invisible animation. `overlay` is 0–1, default `.45`, the opacity of a base-colored veil above the effect and below the content. Recheck contrast with your actual colors and content: these controls do not automatically guarantee contrast for an arbitrary palette.\n- `speed` is `.1`–`3`, default `1`, relative to a 24-second base cycle. It changes CSS animation duration without rebuilding content. `minHeight` is a CSS minimum height, default `360px`; the section grows with its content.\n- `content` accepts a Node, an already-built Slice component, text or an array. All text stays text. It is moved into and owned by the background; changes to effect, colors and motion preserve its identity and focus. Replaced/removed nodes and the final subtree are destroyed. A composite cannot be replaced by its own descendant. Use a separate instance for each section.\n- `paused` expresses the application's requested pause, default `false`. Assigning it is silent. `pause()`, `play()` and `toggle()` change that request and invoke `onPauseChange(paused)` once when it changes. The built-in control uses the same methods.\n- Read-only `running` reports actual motion: it is false offscreen, in a hidden page, while detached, when paused, with zero intensity, or when reduced motion/forced colors are active. `play()` never overrides those conditions.\n- `controls` defaults to `true`, providing a native pause/resume button. `texts: { pause, play, paused }` overrides its built-in labels. Otherwise they follow the app's English/Spanish translator defaults. Under reduced motion, forced colors or zero intensity, the disabled control explains that the animation is paused.\n- Motion pauses offscreen and in a hidden browser tab; returning resumes only when the requested pause allows it. Temporary detach suspends observation and reconnect restores it. If IntersectionObserver is unavailable, visibility falls back to page visibility and connection state.\n\n## Effect gallery\nUse the carousel to inspect each background without foreground cards, forms or sample text. The caption sits below the surface, so the effect itself remains unobstructed. Each visible surface retains its own pause control.\n\n:::script label=\"All seven animated backgrounds\" expected=\"A carousel presents aurora, mesh, orbs, beams, grid, waves and spotlight without foreground content\"\nconst effects = [\n  ['aurora', 'Aurora', ['#55c2ff', '#7ce6c7', '#f4bd61'], '#0f294d'],\n  ['mesh', 'Mesh', ['#5d7cff', '#e66eb2', '#7bd9d0'], '#211d4c'],\n  ['orbs', 'Orbs', ['#ff9b67', '#8d76e8', '#5ed2bd'], '#251b45'],\n  ['beams', 'Beams', ['#79c8ff', '#4ff0c6', '#f9d66d'], '#0b2439'],\n  ['grid', 'Grid', ['#55c5ff', '#8b6cff', '#5ee6a8'], '#111827'],\n  ['waves', 'Waves', ['#4da4ff', '#8e6bff', '#4ee0c1'], '#102d45'],\n  ['spotlight', 'Spotlight', ['#f3b45d', '#ed6d9f', '#79d4ff'], '#241b2f'],\n];\nconst slides = [];\nfor (const [effect, label, colors, background] of effects) {\n  const surface = await slice.build('AnimatedBackground', {\n    effect, minHeight: '340px', controls: true, colors,\n    customColor: { background, text: '#ffffff', accent: '#ffffff' },\n  });\n  surface.style.borderRadius = '12px';\n  const figure = document.createElement('figure');\n  figure.style.cssText = 'margin:0;display:grid;gap:12px';\n  const caption = document.createElement('figcaption');\n  caption.textContent = label;\n  caption.style.cssText = 'font-size:.9rem;font-weight:600';\n  figure.append(surface, caption);\n  slides.push(figure);\n}\nreturn slice.build('ElementCarrousel', {\n  label: 'Animated background styles', elements: slides,\n  perView: 1, arrows: 'outside', indicators: 'count', peek: 0,\n});\n:::\n\n## Palette variations\nCompare the same effect families under light and dark palettes. The surfaces remain unobstructed; no Card, placeholder or sample content covers the motion.\n\n:::script label=\"Light and dark background palettes\" expected=\"Six unobstructed surfaces compare aurora, beams, grid and waves palettes\"\nconst variants = [];\nfor (const [effect, colors, background, text] of [\n  ['aurora', ['#55b8ff', '#8fe1c1', '#f5cb79'], '#dceefb', '#142c4b'],\n  ['aurora', ['#7c9dff', '#d17ce5', '#5bd6c4'], '#171b3a', '#ffffff'],\n  ['beams', ['#4e9eff', '#55dfb7', '#f6ce72'], '#e7f0f8', '#17324d'],\n  ['beams', ['#6b8cff', '#48dcb7', '#ef8eaf'], '#121b35', '#ffffff'],\n  ['grid', ['#3b82f6', '#14b8a6', '#a78bfa'], '#eef5ff', '#14213d'],\n  ['waves', ['#4f8fff', '#8b5cf6', '#2dd4bf'], '#15233f', '#ffffff'],\n]) {\n  variants.push(await slice.build('AnimatedBackground', {\n    effect, colors, minHeight: '220px', controls: true,\n    customColor: { background, text, accent: text },\n  }));\n}\nreturn slice.build('Grid', {\n  columns: { 0: 1, 700: 2, 1100: 3 }, gap: 16, items: variants,\n});\n:::\n\n## Accessibility and integration\nThe moving shapes and veil are decorative, `aria-hidden`, inert and non-interactive. Content keeps its own semantic headings, links, buttons and labels. Keyboard users can reach the native pause control. Reduced motion retains a static version; forced colors remove the decoration while preserving content. The background never captures pointer gestures or locks scrolling.\n\nKeep `controls: true` for continuous motion alongside content. If you hide it, provide an equivalent, clearly available external pause/stop mechanism; the system motion preference alone is not that mechanism. The [W3C explanation of Pause, Stop, Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) describes why visitors need control of automatically moving information.\n\nOnly the effect layer clips overflow. The host/content do not become a scroll container or clip a child's focus ring, shadow or overlay. Adjust the section's spacing with `--slice-animated-background-padding`, and its radius with `--slice-animated-background-radius`. Content remains in the normal flow; setting a small minimum height never fixes it to a height that can crop controls.\n\nThe component uses at most four gradient surfaces with transform-only CSS motion and no perpetual JavaScript frame loop. This is an implementation budget, not a field performance guarantee. Test real page size, target devices and color contrast before shipping a composition.\n";
    if (true) {
      await this.setupCopyButton();
    }
      {
         const container = this.querySelector('[data-block-id="doc-block-1"]');
         if (container) {
            let props = {};
            if ("{\n  \"effect\": \"aurora\",\n  \"minHeight\": \"280px\",\n  \"colors\": [\"#3e7ec7\", \"#63cdb7\", \"#dda452\"],\n  \"customColor\": {\n    \"background\": \"#102f4e\",\n    \"text\": \"#f7fafd\",\n    \"accent\": \"#b7e7db\"\n  }\n}") {
               try {
                  props = JSON.parse("{\n  \"effect\": \"aurora\",\n  \"minHeight\": \"280px\",\n  \"colors\": [\"#3e7ec7\", \"#63cdb7\", \"#dda452\"],\n  \"customColor\": {\n    \"background\": \"#102f4e\",\n    \"text\": \"#f7fafd\",\n    \"accent\": \"#b7e7db\"\n  }\n}");
               } catch (error) {
                  console.warn('Invalid component props JSON:', error);
               }
            }
            const component = await slice.build('AnimatedBackground', props);
            container.appendChild(component);
         }
       }
      {
         const container = this.querySelector('[data-block-id="doc-block-2"]');
         if (container) {
            const lines = ["| Effect | Appearance | Typical use |","| --- | --- | --- |","| `aurora` | Broad ribbons of light drifting across the edges | A product introduction |","| `mesh` | Overlapping soft color fields | A quieter feature or product section |","| `orbs` | More defined circular forms | A compact invitation or closing section |","| `beams` | Narrow diagonal columns of blurred light | A launch, campaign or technology header |","| `grid` | A moving technical grid with soft glow | A product, code or infrastructure section |","| `waves` | Wide overlapping bands that fold across the page | A fluid, editorial or atmospheric section |","| `spotlight` | Large pools of directional light | A focused showcase or presentation surface |"];
            const clean = (line) => {
               let value = line.trim();
               if (value.startsWith('|')) {
                  value = value.slice(1);
               }
               if (value.endsWith('|')) {
                  value = value.slice(0, -1);
               }
               // An escaped pipe (|) is a character inside the cell - a union
               // type, a value in prose - not a column break. Splitting on it
               // dropped every column after it (the description, usually).
               // (No regex here: this code lives in a template string, so every
               // backslash would have to be doubled, and a missed one shipped a
               // broken regex that killed the whole page.)
               const ESCAPED_PIPE = String.fromCharCode(92) + '|';
               const MARK = String.fromCharCode(1);
               return value
                  .split(ESCAPED_PIPE)
                  .join(MARK)
                  .split('|')
                  .map((cell) => cell.split(MARK).join('|').trim());
            };

            const formatCell = (text) => {
               let output = text
                  .replace(/&/g, '&amp;')
                  .replace(/</g, '&lt;')
                  .replace(/>/g, '&gt;');

               const applyBold = (input) => {
                  let result = '';
                  let index = 0;
                  while (index < input.length) {
                     const start = input.indexOf('**', index);
                     if (start === -1) {
                        result += input.slice(index);
                        break;
                     }
                     const end = input.indexOf('**', start + 2);
                     if (end === -1) {
                        result += input.slice(index);
                        break;
                     }
                     result += input.slice(index, start) + '<strong>' + input.slice(start + 2, end) + '</strong>';
                     index = end + 2;
                  }
                  return result;
               };

               const applyInlineCode = (input) => {
                  const parts = input.split(String.fromCharCode(96));
                  if (parts.length === 1) return input;
                  return parts
                     .map((part, idx) => (idx % 2 === 1 ? '<code>' + part + '</code>' : part))
                     .join('');
               };

               output = applyBold(output);
               output = applyInlineCode(output);
               // Internal links arrived as tokens; turn them into the same
               // placeholders the page replaces with Link components.
               output = output.replace(/SLICE_INLINE_LINK_(\d+)_TOKEN/g, '<span data-inline-link="$1"></span>');
               // External/unsafe links left in the cell become plain anchors.
               output = output.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (match, label, href) => {
                  if (!/^(?:https?:\/\/|\/\/|\/|#|mailto:|tel:)/i.test(href)) return label;
                  const external = /^(?:https?:\/\/|\/\/)/i.test(href);
                  const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : '';
                  return '<a href="' + href.replace(/"/g, '&quot;') + '"' + attrs + '>' + label + '</a>';
               });
               return output;
            };

            const headers = lines.length > 0 ? clean(lines[0]) : [];
            // Cells carry trusted inline markup (code/bold) from the parser, so
            // they use Table's explicit { html } opt-in (Table escapes plain strings).
            const rows = lines.slice(2).map((line) => clean(line).map((cell) => ({ html: formatCell(cell) })));
            const table = await slice.build('Table', { headers, rows });
            container.appendChild(table);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-5"]');
         if (container) {
            let props = {};
            if ("{\"props\":[{\"path\":\"effect\",\"type\":\"string\",\"required\":false,\"default\":\"aurora\",\"allowedValues\":[\"aurora\",\"mesh\",\"orbs\",\"beams\",\"grid\",\"waves\",\"spotlight\"]},{\"path\":\"colors\",\"type\":\"array\",\"required\":false,\"default\":\"[]\",\"allowedValues\":[]},{\"path\":\"speed\",\"type\":\"number\",\"required\":false,\"default\":\"1\",\"allowedValues\":[]},{\"path\":\"intensity\",\"type\":\"number\",\"required\":false,\"default\":\"0.7\",\"allowedValues\":[]},{\"path\":\"overlay\",\"type\":\"number\",\"required\":false,\"default\":\"0.45\",\"allowedValues\":[]},{\"path\":\"minHeight\",\"type\":\"string\",\"required\":false,\"default\":\"360px\",\"allowedValues\":[]},{\"path\":\"content\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"paused\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"controls\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"texts\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"customColor\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onPauseChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}") {
               try {
                  props = JSON.parse("{\"props\":[{\"path\":\"effect\",\"type\":\"string\",\"required\":false,\"default\":\"aurora\",\"allowedValues\":[\"aurora\",\"mesh\",\"orbs\",\"beams\",\"grid\",\"waves\",\"spotlight\"]},{\"path\":\"colors\",\"type\":\"array\",\"required\":false,\"default\":\"[]\",\"allowedValues\":[]},{\"path\":\"speed\",\"type\":\"number\",\"required\":false,\"default\":\"1\",\"allowedValues\":[]},{\"path\":\"intensity\",\"type\":\"number\",\"required\":false,\"default\":\"0.7\",\"allowedValues\":[]},{\"path\":\"overlay\",\"type\":\"number\",\"required\":false,\"default\":\"0.45\",\"allowedValues\":[]},{\"path\":\"minHeight\",\"type\":\"string\",\"required\":false,\"default\":\"360px\",\"allowedValues\":[]},{\"path\":\"content\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"paused\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"controls\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"texts\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"customColor\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onPauseChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}");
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
      () => slice.build("AnimatedBackground", props),
      () => slice.build("ElementCarrousel", props),
      () => slice.build("Grid", props)
    ];
  }
}

customElements.define('slice-animatedbackgrounddocumentation', AnimatedBackgroundDocumentation);
