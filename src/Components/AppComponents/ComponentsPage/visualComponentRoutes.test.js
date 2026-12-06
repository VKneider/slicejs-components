import test from 'node:test';
import assert from 'node:assert/strict';

import { buildVisualRoutes, getAllRoutes, resolveInitialDocsPath } from './visualComponentRoutes.js';

test('default docs route is present in flattened multiroute list', () => {
  const { routes } = buildVisualRoutes();
  const flat = getAllRoutes(routes);
  const hasDocsDefault = flat.some((route) => route.path === '/docs');
  assert.equal(hasDocsDefault, true);
});

test('resolveInitialDocsPath falls back to docs default for non-docs paths', () => {
  assert.equal(resolveInitialDocsPath('/'), '/docs');
  assert.equal(resolveInitialDocsPath('/about'), '/docs');
  assert.equal(resolveInitialDocsPath('/docs/input/button'), '/docs/input/button');
});

test('keeps Guides as a top-level navigation section instead of More', () => {
  const generatedRoutes = {
    Guides: {
      title: 'Guides',
      path: '/docs/guides',
      items: [
        {
          title: 'Data and loading',
          path: '/docs/guides/data-and-loading',
          component: 'DataAndLoadingDocumentation'
        }
      ]
    },
    Display: {
      title: 'Display',
      path: '/docs/display',
      items: [
        {
          title: 'Avatar',
          path: '/docs/display/avatar',
          component: 'AvatarDocumentation'
        }
      ]
    }
  };

  const { routes, buildCompactNavigationItems } = buildVisualRoutes(generatedRoutes);
  const items = buildCompactNavigationItems(routes);
  const guides = items.find((item) => item.value === 'Guides');
  const more = items.find((item) => item.value === 'More');

  assert.ok(guides);
  assert.deepEqual(guides.items.map((item) => item.value), ['Data and loading']);
  assert.equal(more, undefined);
});

test('keeps Developer Tools as a top-level navigation section instead of More', () => {
  const generatedRoutes = {
    DeveloperTools: {
      title: 'Developer Tools',
      path: '/docs/developer-tools',
      items: [
        {
          title: 'MiniInspector',
          path: '/docs/developer/mini-inspector',
          component: 'MiniInspectorDocumentation'
        }
      ]
    }
  };

  const { routes, buildCompactNavigationItems } = buildVisualRoutes(generatedRoutes);
  const items = buildCompactNavigationItems(routes);
  const developerTools = items.find((item) => item.value === 'Developer Tools');

  assert.ok(developerTools);
  assert.equal(developerTools.items[0].value, 'MiniInspector');
  assert.equal(developerTools.items[0].path, '/docs/developer/mini-inspector');
});

test('Services is a single top-level section without a nested Services wrapper', () => {
  const generatedRoutes = {
    Services: {
      title: 'Services',
      path: '/docs/services',
      items: [{ title: 'DomService', path: '/docs/services/dom-service', component: 'DomServiceDocumentation' }]
    }
  };

  const { routes, buildCompactNavigationItems } = buildVisualRoutes(generatedRoutes);
  const items = buildCompactNavigationItems(routes);
  const services = items.filter((item) => item.value === 'Services');

  assert.equal(services.length, 1);
  assert.deepEqual(services[0].items.map((item) => item.value), ['DomService']);
});

test('internal authoring docs stay out of the public sidebar and leftovers are not buried under More', () => {
  const generatedRoutes = {
    Internal: {
      title: 'Internal',
      path: '/docs/internal',
      items: [{ title: 'Parser Rules', path: '/docs/internal/markdown-parser-rules', component: 'MarkdownParserRulesDocumentation' }]
    },
    Recipes: {
      title: 'Recipes',
      path: '/docs/recipes',
      items: [{ title: 'Bento', path: '/docs/recipes/bento', component: 'BentoDocumentation' }]
    }
  };

  const { routes, buildCompactNavigationItems } = buildVisualRoutes(generatedRoutes);
  const items = buildCompactNavigationItems(routes);

  assert.equal(items.some((item) => item.value === 'Internal'), false);
  assert.equal(items.some((item) => item.value === 'More'), false);
  assert.equal(items.find((item) => item.value === 'Recipes')?.items[0].path, '/docs/recipes/bento');
});
