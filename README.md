<div align="center">
  <img src="src/public/images/Slice.js-logo.svg" alt="Slice.js logo" width="150" />
  <h1>Slice.js Components</h1>
  <p>Official Visual and Service Components Library and Documentation Registry for Slice.js</p>
  <p>By <a href="https://vkneider.dev"><strong>Victor Kneider</strong> (vkneider.dev)</a></p>
  <p>
    <a href="https://components.slicejs.com"><strong>Explore the docs »</strong></a>
    <br />
    <a href="https://github.com/VKneider/slice.js">Framework Repository</a>
    ·
    <a href="https://github.com/VKneider/slicejs-cli">CLI Repository</a>
    ·
    <a href="https://github.com/VKneider/slicejs-components/issues/new">Report Bug</a>
  </p>
</div>

## About this repository

_Deployment note:_ this repository is configured for Vercel serverless routing through `api/index`.

This repository contains **Slice.js Components**, the official Visual and Service components library for Slice.js. It serves as the source of truth for component documentation, hosting the Markdown sources that generate interactive documentation pages with live examples, API tables, and usage guides.

The `slicejs-cli` registry points to this repository to resolve component metadata and documentation. The repository was renamed from `slice.js_visual_library` to `slicejs-components`; old GitHub URLs redirect to the new name while compatibility lasts.

### Input component highlights

| Component | Use case | Documentation |
|-----------|----------|---------------|
| `RadioGroup` | Choose one value from a short set of options, including descriptive or card-style choices. | [RadioGroup guide](src/markdown/radio-group.md) |
| `Slider` | Select a numeric value or a two-thumb range with keyboard support, marks, and formatted output. | [Slider guide](src/markdown/slider.md) |
| `Switch` | Toggle an on/off setting; supports variants, sizes, and an accessible native control. | [Switch guide](src/markdown/switch.md) |

## Prerequisites

- Node.js >= 20
- **pnpm** — this project pins it via `packageManager` in `package.json`. Use pnpm, not npm.

## Local development

1. **Clone the repository**
   ```bash
   git clone https://github.com/VKneider/slicejs-components.git
   cd slicejs-components
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Install the test browser** (once — Playwright's browser is not auto-downloaded under this
   project's pnpm config)
   ```bash
   pnpm exec playwright install chromium
   ```

4. **Start the development server** (for local preview, port 3001)
   ```bash
   pnpm run dev
   ```

## Available commands

| Command | Description |
|---------|-------------|
| `pnpm run dev` | Start development server (port 3001) |
| `pnpm test` | Run logic tests (parser + routes) via node:test |
| `pnpm run test:e2e` | Run component tests (Playwright, real Slice runtime) |
| `pnpm run test:e2e:visual` | Run opt-in visual-regression screenshots |
| `pnpm run docs:generate` | Generate documentation pages from markdown |
| `pnpm run docs:lint-md` | Validate markdown front matter and structure |
| `pnpm run docs:sync-registry` | Sync registry, index and routes without full regeneration |
| `pnpm run docs:agent` | Generate the machine-readable Slice.js Components catalog manifest |

## Testing

Every component has a `<Component>.spec.js` next to it, run against the **real Slice runtime** with
Playwright (a `mount` fixture builds the component with `slice.build` on a chrome-free `/__test`
page). Logic (parser/routes) and Service components use `node:test`.

```bash
pnpm test            # node:test (parser, routes, services) — *.test.js
pnpm run test:e2e    # Playwright component tests — *.spec.js
```

Both run as the PR gate in CI. The full testing guide, the `mount` API, and how to add a test for a
new component are in **[`playwright/README.md`](playwright/README.md)** and
**[`CONTRIBUTING.md`](CONTRIBUTING.md#testing)**.

## Writing component documentation

Documentation sources live in `src/markdown/` — every official Visual and Service component has a
markdown file. The **single source of truth** for the format (required front matter, supported
`:::` blocks, the `:::script` live-example contract, and generation rules) is:

- **[`src/markdown/parser-rules.md`](src/markdown/parser-rules.md)** — the full contract (also
  rendered in the live docs at `/docs/internal/markdown-parser-rules`)
- **[`src/markdown/_TEMPLATE.md`](src/markdown/_TEMPLATE.md)** — a copy-paste scaffold for a new page

Use the **canonical** component prop names in examples — see
[`COMPONENT_API_STANDARDS.md`](COMPONENT_API_STANDARDS.md). Keep `parser-rules.md` authoritative;
don't duplicate the parser rules here.

## Parser

The built-in parser converts markdown files into Slice.js documentation components:

```bash
pnpm run docs:generate
```

This:
- Generates JS, HTML, and CSS files in `src/Components/DocumentationPages/<Component>/`
- Updates route definitions in `src/routes.js`
- Updates the docs index at `src/Components/AppComponents/ComponentsPage/docsIndex.js`
- Syncs the component registry at `src/Components/components.js`
- Copies global styles and shared components

### Validation

```bash
pnpm run docs:lint-md
```

Validates that all markdown files have the required front matter fields (`title`, `route`, `section`, `group`, `order`, `component`) and flags manual props tables that should be removed.

## Project structure

```
slicejs-components/
├── src/
│   ├── markdown/                    # Markdown documentation sources
│   ├── Components/
│   │   ├── Visual/                  # Visual components — each has .js/.html/.css + <Name>.spec.js
│   │   ├── Service/                 # Service components (logic; tested with node:test)
│   │   ├── DocumentationPages/      # Generated documentation components
│   │   ├── AppComponents/           # Shared app components (incl. the TestHarness mount page)
│   │   └── components.js            # Component registry
│   ├── routes.js                    # Main routes (auto-generated)
│   ├── App/                         # Application shell
│   └── Styles/                      # Global styles
├── agent/
│   └── docs-manifest.json            # Agent catalog index for Components documentation
├── playwright.config.js             # Component-test runner (auto-starts/stops the dev server)
├── playwright/
│   ├── harness/sliceFixtures.js     # The `mount` fixture (real Slice runtime)
│   └── README.md                    # Testing guide + mount API
├── parser/                          # Markdown → component parser
│   ├── index.js                     # Parser entry point
│   ├── lib/                         # markdownParser, generator, docsIndex, report, routesSync
│   ├── templates/                   # DocumentationBase.css, CopyMarkdownMenu
│   └── tests/                       # Parser tests (node:test)
└── api/                             # API server
```

## Contributing

We welcome contributions to the component library and documentation. Full guide:
**[CONTRIBUTING.md](CONTRIBUTING.md)**.

- **Component authoring rules** (prop naming, deprecation/alias policy, CSS encapsulation, a11y) — [COMPONENT_API_STANDARDS.md](COMPONENT_API_STANDARDS.md)
- **Testing** (the `mount` harness + how to add a component test) — [playwright/README.md](playwright/README.md)
- **SEO** (sitemap and manifest generation, per-route metadata, real 404s, what is still open) — [SEO.md](SEO.md)

> ⚠️ This repository **is the published component registry** — the CLI downloads components from
> it. Any prop rename is a public API change, so never remove an old prop name without keeping it
> working as a deprecated alias.

### Quick steps — new component
1. `pnpm run slice:create`, then implement it per [COMPONENT_API_STANDARDS.md](COMPONENT_API_STANDARDS.md)
2. Add `<Component>.spec.js` and run `pnpm run test:e2e` until green
3. Add a markdown docs page, then `pnpm run docs:lint-md` && `pnpm run docs:generate`
4. Open a pull request (the template lists the test + docs gates)

### Quick steps — docs only
1. Edit markdown in `src/markdown/`
2. `pnpm run docs:lint-md` to validate
3. `pnpm run docs:generate` to regenerate outputs
4. Preview with `pnpm run dev`
5. Submit a pull request

## License

Distributed under the MIT License. See `LICENSE` for more information.

## Author

Created and maintained by [Victor Kneider](https://vkneider.dev) (`vkneider.dev`).

## Links

- Author: https://vkneider.dev
- 📘 Documentation: https://components.slicejs.com
- 🐙 GitHub: https://github.com/VKneider/slicejs-components
- 🧩 Framework: https://github.com/VKneider/slice.js
- 🛠️ CLI: https://github.com/VKneider/slicejs-cli
