---
title: ScrollStory
route: /docs/display/scroll-story
navLabel: ScrollStory
section: Display
group: Content
order: 45
description: A native-scroll narrative with sticky previews, live component content, explicit chapter controls and a readable mobile stack.
component: ScrollStoryDocumentation
generate: true
tags: [landing, scroll, story, sticky, media, animation, showcase]
---

# ScrollStory

Explain a product or process through a sequence of chapters while a preview remains alongside the text. Scrolling selects the nearest chapter; the browser keeps its normal scrolling behavior. A chapter control lets a visitor select a step directly.

## Quick Preview
:::component name="ScrollStory"
{
  "ariaLabel": "Build with Slice.js",
  "stepHeight": "60vh",
  "stickyOffset": 88,
  "mediaPosition": "end",
  "animation": "slide",
  "items": [
    {
      "id": "discover",
      "title": "Start with one clear outcome",
      "text": "Name the problem, define the result and focus the first step around one meaningful action.",
      "image": "/images/mega-menu/technology.svg",
      "imageAlt": "A laptop illustrating a focused starting point",
      "caption": "A calm, focused first chapter"
    },
    {
      "id": "compose",
      "title": "Build with real components",
      "text": "Compose the interface from pieces you already use. Live state stays intact as the story advances.",
      "image": "/images/mega-menu/home.svg",
      "imageAlt": "A house assembled from visual building blocks",
      "caption": "Real components, one coherent flow"
    },
    {
      "id": "deliver",
      "title": "Leave readers with a clear next step",
      "text": "End on a working result and one useful action, so the story becomes momentum instead of a long explanation.",
      "image": "/images/mega-menu/outdoors.svg",
      "imageAlt": "A mountain landscape illustrating progress and completion",
      "caption": "A complete result with a clear action"
    }
  ]
}
:::

## Choosing this component
Use it for a product walkthrough, a project case study or a process that genuinely has an order. Use FeatureList when benefits should be seen together, Timeline for dated events and Tabs when the reader should switch content without moving through a longer narrative. Keep the hero's essential headline and explanation immediately visible; ScrollStory belongs where a sequence helps explain the subject.

## API and behavior
- `items`: `{ id, title, text, image, imageAlt, caption, content }`. All text stays text. `hidden: true` omits a chapter. Stable, unique IDs retain the active chapter and supplied components when the array is refreshed or reordered; without an ID the array position is the identity. Duplicate IDs use the first entry.
- `content` accepts a Node, an already-built Slice component, text or an array of these. It takes precedence over `image`. The story moves and owns this subtree, preserves it across chapter/layout changes and destroys it when replaced, removed or when the story is destroyed. Use a separate instance per chapter. A composite cannot be replaced by its own descendant; that assignment retains the original subtree.
- `activeIndex` is zero-based and clamped to available chapters. Assigning it changes selection without scrolling or calling `onChange`. With `trackScroll: true` (default), the next scroll/measurement can select the chapter nearest the viewport's reading line.
- `selectStep(index, { scroll: true })` selects and scrolls to a chapter with a bounded, interruptible ease-out. Wheel, touch and keyboard input immediately cancel programmatic scrolling. Pass `{ scroll: false }` for explicit selection without moving the page. `onChange(index, { item, previousIndex, source })` reports actual changes from `navigation` or `scroll`; initialization, props and data reconciliation do not call it.
- `mediaPosition`: `end` (default) or `start`, following the page's writing direction. Below 760px of component width, or on viewports shorter than 520px, every preview moves beside its chapter in a normal reading stack. No node is cloned.
- `animation`: `fade` (default), `slide` or `none`. Selection transitions are interruptible: `fade` uses a short opacity change; `slide` adds only 6px of travel and a subtle blur, then settles in 340ms. Reduced motion removes decorative transitions and smooth chapter scrolling; content and selection remain available. No autoplay or scroll interception.
- `stickyOffset` is a nonnegative number of pixels, default `80`; account for the page's fixed header. `stepHeight` is a CSS minimum height, default `65vh`, used only in the desktop split view. `mediaAspectRatio` defaults to `4 / 3`; positive CSS-style numeric ratios such as `16 / 9` or `1` are accepted.
- `navigation: false` hides the desktop chapter controls. `trackScroll: false` makes selection entirely explicit. `headingLevel` defaults to `3`; choose it beneath the surrounding section heading. `ariaLabel` names the story region. `customColor: { background, text, accent }` overrides one story; `null` returns it to theme tokens.
- Images reserve preview space, expose `imageAlt` and show a translated fallback on errors or unsupported URLs. HTTP(S), relative URLs, blob URLs and raster base64 image data are supported. The first image is eager; subsequent images are lazy. This component does not implement responsive image sources or guarantee a hero's LCP.
- Native video/audio can be supplied inside `content`. Hidden media is paused on chapter changes; playback is never started automatically. The application supplies captions, native controls and any media-specific behavior.

## Keyboard and accessibility
The story is a named region containing an ordered list with real headings. All chapter text stays available. Chapter controls are native buttons with `aria-current="step"` and unique preview targets. Tab/Enter/Space work normally; ArrowLeft/ArrowRight and Home/End move among the controls, including RTL direction.

Passive scrolling never moves keyboard focus. If an interactive preview currently contains focus, automatic selection waits instead of hiding it. Explicit selection transfers focus to the destination chapter control when needed. Inactive desktop previews are hidden and inert; every mobile preview is readable. There is no focus trap or noisy live announcement on every scroll. English/Spanish built-in labels follow the app translator.

## Compose a live preview
This generated scenario combines ScrollStory with real Slice components. Enter a project name, try the progress action and switch chapters: each supplied preview keeps its state and remains an actual component, not a screenshot.
:::script label="A complete live product story" expected="Three real Slice previews retain state while chapter selection changes"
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
:::

## Integration notes
Sticky positioning needs a normally scrolling ancestor; avoid an intervening `overflow: hidden` ancestor that creates an unintended scroll container. The story also observes scrolling inside an actual overflow container. Set the offset for that container's header and leave enough room for the preview. Images and supplied media may need their own size/loading policy.

Changing chapters preserves content instead of rebuilding it. Temporary detach suspends observations, and reconnect resumes them. Destruction removes global listeners, animation work and size observers, and destroys the owned component subtree. The component uses CSS and browser APIs without an animation-library dependency.

Design research and prospective HeroSection directions are recorded in `docs/landing-page-design.md`. ScrollStory examples should remain parser-generated and demonstrate owned Slice components rather than separate demo components.
