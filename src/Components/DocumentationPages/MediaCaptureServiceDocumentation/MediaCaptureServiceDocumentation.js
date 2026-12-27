export default class MediaCaptureServiceDocumentation extends HTMLElement {
  constructor(props) {
    super();
    slice.attachTemplate(this);
    slice.controller.setComponentProps(this, props);
     this.debuggerProps = [];
     this._inlineLinks = [];
     this.scriptScenarios = [
    {
      label: "Browser media capability inspector",
      expected: "Shows which capture and encoding APIs are available in the current browser context",
      kind: "script",
      content: "const media = await slice.build('MediaCaptureService', { sliceId: 'demo-media-cap' });\nconst sup = media.checkSupport();\n\nconst grid = document.createElement('div');\ngrid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;width:100%;max-width:560px;';\n\nfor (const [key, ok] of Object.entries(sup)) {\n   const card = document.createElement('div');\n   card.style.cssText = 'padding:12px 14px;border-radius:12px;border:1px solid var(--medium-color);background:var(--secondary-background-color);display:flex;justify-content:space-between;align-items:center;font-size:.82rem;font-weight:600;';\n   const name = document.createElement('span');\n   name.textContent = key;\n   const badge = document.createElement('span');\n   badge.style.cssText = `padding:2px 8px;border-radius:999px;font-size:.72rem;font-weight:700;color:#fff;background:${ok ? 'var(--success-color, #16a34a)' : 'var(--danger-color, #dc2626)'};`;\n   badge.textContent = ok ? 'YES' : 'NO';\n   card.append(name, badge);\n   grid.appendChild(card);\n}\nreturn grid;",
      run: async function (component, slice, document, mount) {
const media = await slice.build('MediaCaptureService', { sliceId: 'demo-media-cap' });
const sup = media.checkSupport();

const grid = document.createElement('div');
grid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;width:100%;max-width:560px;';

for (const [key, ok] of Object.entries(sup)) {
   const card = document.createElement('div');
   card.style.cssText = 'padding:12px 14px;border-radius:12px;border:1px solid var(--medium-color);background:var(--secondary-background-color);display:flex;justify-content:space-between;align-items:center;font-size:.82rem;font-weight:600;';
   const name = document.createElement('span');
   name.textContent = key;
   const badge = document.createElement('span');
   badge.style.cssText = `padding:2px 8px;border-radius:999px;font-size:.72rem;font-weight:700;color:#fff;background:${ok ? 'var(--success-color, #16a34a)' : 'var(--danger-color, #dc2626)'};`;
   badge.textContent = ok ? 'YES' : 'NO';
   card.append(name, badge);
   grid.appendChild(card);
}
return grid;
}
    }
  ];
  }

  async init() {
    this.markdownPath = "media-capture-service.md";
    this.markdownContent = "---\ntitle: MediaCaptureService\nroute: /docs/services/media-capture-service\nnavLabel: MediaCaptureService\nsection: Services\ngroup: Interaction\norder: 69\ndescription: Headless camera, microphone, screen capture, photo snapshot, MediaRecorder, audio volume meter, and mobile HEIC/HEIF photo normalization service.\ncomponent: MediaCaptureServiceDocumentation\ngenerate: true\ntags: [service, media, camera, microphone, audio, screen, recorder, snapshot, heic, heif, webrtc]\n---\n\n# MediaCaptureService\n\n## Overview\n\n`MediaCaptureService` wraps native `MediaDevices`, `MediaRecorder`, and the Web Audio `AnalyserNode` in a clean Slice.js service, plus a mobile-ready `normalizeImage()` helper that detects Android/iOS `HEIC`/`HEIF` photos, converts and resizes them to web-safe `WebP`/`JPEG`/`PNG`, and guarantees every hardware track shuts down automatically in `beforeDestroy()`.\n\n```javascript title=\"Capture a photo or normalize a mobile HEIC/HEIF upload\"\nconst media = await slice.build('MediaCaptureService', {\n   singleton: true,\n   // Optional client-side decoder (e.g. heic2any) for browsers without native HEIC decoding\n   heicDecoder: (blob) => heic2any({ blob, toType: 'image/jpeg' }),\n});\n\nconst normalized = await media.normalizeImage(pickedFile, {\n   format: 'image/webp',\n   maxWidth: 1600,\n});\n```\n\n## API\n\n- `checkSupport()` — returns `{ camera, microphone, screen, devices, recorder, audioMeter, webpEncode, avifEncode, heicDecoderConfigured }`.\n- `isHeicFile(fileOrBlob) -> boolean` — detects `HEIC`/`HEIF` files by MIME type or extension (even when mobile browsers omit `file.type`).\n- `normalizeImage(fileOrBlob, { format?, quality?, maxWidth?, heicDecoder? })` — decodes (natively or via `heicDecoder`), resizes, and returns `{ blob, file, dataUrl, width, height, format, originalFormat, wasHeic, converted }`. Throws an error with `code: 'HEIC_UNSUPPORTED'` if HEIC cannot be decoded natively and no `heicDecoder` was provided.\n- `listDevices(kind?) -> Promise<MediaDeviceInfo[]>` — enumerates available cameras, microphones, or speakers.\n- `startCamera(options?)` / `startAudio(options?)` / `startScreen(options?)` — returns a tracked `MediaStream`.\n- `capturePhoto(videoOrStream, { format?, quality?, maxWidth? })` — returns `{ blob, dataUrl, width, height, format }`.\n- `startRecording(stream, { mimeType?, timeslice?, onData?, onStop? })` — returns `{ stop(), pause(), resume(), state }`.\n- `monitorVolume(stream, callback)` — emits normalized `0..1` microphone RMS levels on `requestAnimationFrame` and returns `{ stop() }`.\n- `stopStream(stream)` / `stopAll()` — stops tracks immediately.\n- `beforeDestroy()` — stops all streams, active recorders, and audio meters synchronously.\n\n## Prop Scenarios\n\n:::script label=\"Browser media capability inspector\" expected=\"Shows which capture and encoding APIs are available in the current browser context\"\nconst media = await slice.build('MediaCaptureService', { sliceId: 'demo-media-cap' });\nconst sup = media.checkSupport();\n\nconst grid = document.createElement('div');\ngrid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;width:100%;max-width:560px;';\n\nfor (const [key, ok] of Object.entries(sup)) {\n   const card = document.createElement('div');\n   card.style.cssText = 'padding:12px 14px;border-radius:12px;border:1px solid var(--medium-color);background:var(--secondary-background-color);display:flex;justify-content:space-between;align-items:center;font-size:.82rem;font-weight:600;';\n   const name = document.createElement('span');\n   name.textContent = key;\n   const badge = document.createElement('span');\n   badge.style.cssText = `padding:2px 8px;border-radius:999px;font-size:.72rem;font-weight:700;color:#fff;background:${ok ? 'var(--success-color, #16a34a)' : 'var(--danger-color, #dc2626)'};`;\n   badge.textContent = ok ? 'YES' : 'NO';\n   card.append(name, badge);\n   grid.appendChild(card);\n}\nreturn grid;\n:::\n\n## Best Practices\n\n- Always call `stopStream(stream)` (or let `beforeDestroy()` run `stopAll()`) as soon as capture finishes so the browser's camera/microphone indicator turns off promptly.\n- Pass a `heicDecoder` adapter (or handle `err.code === 'HEIC_UNSUPPORTED'` server-side) when accepting mobile camera roll uploads from Android/iOS users.\n\n:::related\nImageCropper, FileUpload, Image, WebCapabilitiesService\n:::\n";
    if (true) {
      await this.setupCopyButton();
    }
      {
         const container = this.querySelector('[data-block-id="doc-block-1"]');
         if (container) {
            const code = await slice.build('CodeVisualizer', {
               value: "const media = await slice.build('MediaCaptureService', {\n   singleton: true,\n   // Optional client-side decoder (e.g. heic2any) for browsers without native HEIC decoding\n   heicDecoder: (blob) => heic2any({ blob, toType: 'image/jpeg' }),\n});\n\nconst normalized = await media.normalizeImage(pickedFile, {\n   format: 'image/webp',\n   maxWidth: 1600,\n});",
               language: "javascript"
            });
            if ("Capture a photo or normalize a mobile HEIC/HEIF upload") {
               const label = document.createElement('div');
               label.classList.add('code-block-title');
               label.textContent = "Capture a photo or normalize a mobile HEIC/HEIF upload";
               container.appendChild(label);
            }
            container.appendChild(code);
         }
      }
      {
         const container = this.querySelector('[data-block-id="doc-block-3"]');
         if (container) {
            let props = {};
            if ("{\"props\":[{\"path\":\"defaultVideoConstraints\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"defaultAudioConstraints\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"photoFormat\",\"type\":\"string\",\"required\":false,\"default\":\"image/jpeg\",\"allowedValues\":[\"image/jpeg\",\"image/png\",\"image/webp\",\"image/avif\"]},{\"path\":\"photoQuality\",\"type\":\"number\",\"required\":false,\"default\":\"0.92\",\"allowedValues\":[]},{\"path\":\"heicDecoder\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}") {
               try {
                  props = JSON.parse("{\"props\":[{\"path\":\"defaultVideoConstraints\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"defaultAudioConstraints\",\"type\":\"object\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]},{\"path\":\"photoFormat\",\"type\":\"string\",\"required\":false,\"default\":\"image/jpeg\",\"allowedValues\":[\"image/jpeg\",\"image/png\",\"image/webp\",\"image/avif\"]},{\"path\":\"photoQuality\",\"type\":\"number\",\"required\":false,\"default\":\"0.92\",\"allowedValues\":[]},{\"path\":\"heicDecoder\",\"type\":\"function\",\"required\":false,\"default\":\"null\",\"allowedValues\":[]}]}");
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
      () => slice.build("MediaCaptureService", props)
    ];
  }
}

customElements.define('slice-mediacaptureservicedocumentation', MediaCaptureServiceDocumentation);
