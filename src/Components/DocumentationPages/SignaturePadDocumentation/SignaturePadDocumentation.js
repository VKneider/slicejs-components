export default class SignaturePadDocumentation extends HTMLElement {
  constructor(props) {
    super();
    slice.attachTemplate(this);
    slice.controller.setComponentProps(this, props);
     this.debuggerProps = [];
     this._inlineLinks = [];
     this.scriptScenarios = [
    {
      label: "Interactive signature pad with SVG & PNG export",
      expected: "Draw with mouse or touch, undo strokes, or export the signature as SVG",
      kind: "script",
      content: "const output = document.createElement('p');\noutput.style.cssText = 'margin:10px 0 0;font-size:.82rem;color:var(--font-secondary-color);font-family:monospace;';\noutput.textContent = 'Empty — draw inside the box above.';\n\nconst pad = await slice.build('SignaturePad', {\n   label: 'Delivery Confirmation',\n   required: true,\n   height: 170,\n   onChange: ({ empty, strokeCount }) => {\n      output.textContent = empty\n         ? 'Empty — draw inside the box above.'\n         : `Signed (${strokeCount} stroke${strokeCount === 1 ? '' : 's'})`;\n   },\n});\n\nconst actions = document.createElement('div');\nactions.style.cssText = 'display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;';\n\nactions.appendChild(await slice.build('Button', {\n   value: 'Validate',\n   variant: 'outlined',\n   onClick: () => {\n      const ok = pad.validate();\n      output.textContent = ok ? 'Valid signature!' : 'Signature is required.';\n   },\n}));\n\nactions.appendChild(await slice.build('Button', {\n   value: 'Inspect SVG length',\n   onClick: () => {\n      const svg = pad.toSVG();\n      output.textContent = `SVG ready (${svg.length} chars)`;\n   },\n}));\n\nconst wrap = document.createElement('div');\nwrap.style.cssText = 'width:100%;max-width:500px;';\nwrap.append(pad, actions, output);\nreturn wrap;",
      run: async function (component, slice, document, mount) {
const output = document.createElement('p');
output.style.cssText = 'margin:10px 0 0;font-size:.82rem;color:var(--font-secondary-color);font-family:monospace;';
output.textContent = 'Empty — draw inside the box above.';

const pad = await slice.build('SignaturePad', {
   label: 'Delivery Confirmation',
   required: true,
   height: 170,
   onChange: ({ empty, strokeCount }) => {
      output.textContent = empty
         ? 'Empty — draw inside the box above.'
         : `Signed (${strokeCount} stroke${strokeCount === 1 ? '' : 's'})`;
   },
});

const actions = document.createElement('div');
actions.style.cssText = 'display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;';

actions.appendChild(await slice.build('Button', {
   value: 'Validate',
   variant: 'outlined',
   onClick: () => {
      const ok = pad.validate();
      output.textContent = ok ? 'Valid signature!' : 'Signature is required.';
   },
}));

actions.appendChild(await slice.build('Button', {
   value: 'Inspect SVG length',
   onClick: () => {
      const svg = pad.toSVG();
      output.textContent = `SVG ready (${svg.length} chars)`;
   },
}));

const wrap = document.createElement('div');
wrap.style.cssText = 'width:100%;max-width:500px;';
wrap.append(pad, actions, output);
return wrap;
}
    }
  ];
  }

  async init() {
    this.markdownPath = "signature-pad.md";
    this.markdownContent = "---\ntitle: SignaturePad\nroute: /docs/input/signature-pad\nnavLabel: SignaturePad\nsection: Input Components\ngroup: Basic\norder: 18\ndescription: Touch-friendly signature canvas with smooth Bezier strokes, velocity-sensitive stroke width, HiDPI rendering, undo/clear, and PNG/SVG export.\ncomponent: SignaturePadDocumentation\ngenerate: true\ntags: [visual, signature, canvas, draw, touch, mobile, form, input, svg]\n---\n\n# SignaturePad\n\n## Overview\n\n`SignaturePad` captures handwritten signatures with mouse, touch, or stylus via Pointer Events. It renders smooth quadratic Bézier strokes on a HiDPI canvas, adapts stroke width to drawing speed, provides built-in undo/clear controls, and exports both PNG data URLs and crisp SVG vectors.\n\n```javascript title=\"Build a required SignaturePad\"\nconst sig = await slice.build('SignaturePad', {\n   label: 'Recipient Signature',\n   required: true,\n   onChange: ({ empty, strokeCount }) => console.log({ empty, strokeCount }),\n});\n\n// Export as PNG or SVG\nconst png = sig.toDataURL();\nconst svg = sig.toSVG();\n```\n\n## API\n\n- `value` — PNG data URL when signed, or `''` when empty.\n- `empty` / `strokeCount` — state getters.\n- `undo()` / `clear()` — removes the last stroke or clears the canvas.\n- `toDataURL(type?, quality?)` — exports a raster image data URL.\n- `toSVG()` — exports the strokes as a standalone `<svg>` string.\n- `validate()` — validates `required` and shows inline feedback.\n\n## Prop Scenarios\n\n:::script label=\"Interactive signature pad with SVG & PNG export\" expected=\"Draw with mouse or touch, undo strokes, or export the signature as SVG\"\nconst output = document.createElement('p');\noutput.style.cssText = 'margin:10px 0 0;font-size:.82rem;color:var(--font-secondary-color);font-family:monospace;';\noutput.textContent = 'Empty — draw inside the box above.';\n\nconst pad = await slice.build('SignaturePad', {\n   label: 'Delivery Confirmation',\n   required: true,\n   height: 170,\n   onChange: ({ empty, strokeCount }) => {\n      output.textContent = empty\n         ? 'Empty — draw inside the box above.'\n         : `Signed (${strokeCount} stroke${strokeCount === 1 ? '' : 's'})`;\n   },\n});\n\nconst actions = document.createElement('div');\nactions.style.cssText = 'display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;';\n\nactions.appendChild(await slice.build('Button', {\n   value: 'Validate',\n   variant: 'outlined',\n   onClick: () => {\n      const ok = pad.validate();\n      output.textContent = ok ? 'Valid signature!' : 'Signature is required.';\n   },\n}));\n\nactions.appendChild(await slice.build('Button', {\n   value: 'Inspect SVG length',\n   onClick: () => {\n      const svg = pad.toSVG();\n      output.textContent = `SVG ready (${svg.length} chars)`;\n   },\n}));\n\nconst wrap = document.createElement('div');\nwrap.style.cssText = 'width:100%;max-width:500px;';\nwrap.append(pad, actions, output);\nreturn wrap;\n:::\n\n## Best Practices\n\n- Set `backgroundColor: '#ffffff'` when exporting PNG signatures destined for PDFs or light-mode emails so strokes remain legible regardless of viewer background.\n- Pair with `Form` and call `validate()` before submission when a signature is mandatory.\n\n:::related\nForm, FileUpload, PinInput, UndoRedoService\n:::\n";
    if (true) {
      await this.setupCopyButton();
    }
      {
         const container = this.querySelector('[data-block-id="doc-block-1"]');
         if (container) {
            const code = await slice.build('CodeVisualizer', {
               value: "const sig = await slice.build('SignaturePad', {\n   label: 'Recipient Signature',\n   required: true,\n   onChange: ({ empty, strokeCount }) => console.log({ empty, strokeCount }),\n});\n\n// Export as PNG or SVG\nconst png = sig.toDataURL();\nconst svg = sig.toSVG();",
               language: "javascript"
            });
            if ("Build a required SignaturePad") {
               const label = document.createElement('div');
               label.classList.add('code-block-title');
               label.textContent = "Build a required SignaturePad";
               container.appendChild(label);
            }
            container.appendChild(code);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-3"]');
         if (container) {
            let props = {};
            if ("{\"props\":[{\"path\":\"label\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"placeholder\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"height\",\"type\":\"number\",\"required\":false,\"default\":\"190\",\"allowedValues\":[]},{\"path\":\"penColor\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"colors\",\"type\":\"array\",\"required\":false,\"default\":\"[\\\"\\\",\\\"#2563eb\\\",\\\"#0f766e\\\",\\\"#dc2626\\\"]\",\"allowedValues\":[]},{\"path\":\"showColors\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"backgroundColor\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"minWidth\",\"type\":\"number\",\"required\":false,\"default\":\"1.6\",\"allowedValues\":[]},{\"path\":\"maxWidth\",\"type\":\"number\",\"required\":false,\"default\":\"4\",\"allowedValues\":[]},{\"path\":\"disabled\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"required\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"showControls\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"name\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"texts\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onEndStroke\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}") {
               try {
                  props = JSON.parse("{\"props\":[{\"path\":\"label\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"placeholder\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"height\",\"type\":\"number\",\"required\":false,\"default\":\"190\",\"allowedValues\":[]},{\"path\":\"penColor\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"colors\",\"type\":\"array\",\"required\":false,\"default\":\"[\\\"\\\",\\\"#2563eb\\\",\\\"#0f766e\\\",\\\"#dc2626\\\"]\",\"allowedValues\":[]},{\"path\":\"showColors\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"backgroundColor\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"minWidth\",\"type\":\"number\",\"required\":false,\"default\":\"1.6\",\"allowedValues\":[]},{\"path\":\"maxWidth\",\"type\":\"number\",\"required\":false,\"default\":\"4\",\"allowedValues\":[]},{\"path\":\"disabled\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"required\",\"type\":\"boolean\",\"required\":false,\"default\":\"false\",\"allowedValues\":[]},{\"path\":\"showControls\",\"type\":\"boolean\",\"required\":false,\"default\":\"true\",\"allowedValues\":[]},{\"path\":\"name\",\"type\":\"string\",\"required\":false,\"default\":\"\",\"allowedValues\":[]},{\"path\":\"texts\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onChange\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"onEndStroke\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}");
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
      () => slice.build("Button", props),
      () => slice.build("SignaturePad", props)
    ];
  }
}

customElements.define('slice-signaturepaddocumentation', SignaturePadDocumentation);
