import test from 'node:test';
import assert from 'node:assert/strict';

const origHTMLElement = globalThis.HTMLElement;
const origCustomElements = globalThis.customElements;

class FakeHTMLElement {
   constructor() {
      this._children = [];
      this._innerHTML = '';
      this._ops = [];
   }
   get children() { return this._children; }
   get firstElementChild() { return this._children[0] ?? null; }
   get innerHTML() { return this._innerHTML; }
   set innerHTML(val) {
      this._innerHTML = val;
      this._ops.push({ op: 'innerHTML', val });
      if (val === '') this._children = [];
   }
   appendChild(node) {
      this._ops.push({ op: 'appendChild', node });
      this._children.push(node);
      return node;
   }
   replaceChildren(...nodes) {
      this._ops.push({ op: 'replaceChildren', nodes });
      this._children = [...nodes];
   }
}

globalThis.HTMLElement = FakeHTMLElement;
globalThis.customElements = { define() {} };

const { default: Route } = await import('./Route.js');

test('Route derives component/metadata/errorComponent from routes.js, swaps atomically on revisit, and refreshes Pattern A static props', async () => {
   const origSlice = globalThis.slice;
   const setPropsCalls = [];
   const buildCalls = [];

   class PatternADetail {
      static props = {
         params: { type: 'object', default: {} },
         metadata: { type: 'object', default: {} }
      };
      constructor(props) {
         this.props = props;
         this._params = props.params || {};
         this._metadata = props.metadata || {};
         this.childrenDuringUpdate = null;
      }
      get params() { return this._params; }
      set params(v) { this._params = v; }
      get metadata() { return this._metadata; }
      set metadata(v) { this._metadata = v; }
      async update() {
         this.childrenDuringUpdate = [...routeEl.children];
         await Promise.resolve();
      }
   }

   const routeEl = new Route({ path: '/items/${id}' });

   globalThis.slice = {
      path: '/items/42',
      router: {
         pathToRouteMap: new Map([
            ['/items/${id}', { path: '/items/${id}', component: 'PatternADetail', metadata: { title: 'Item' }, errorComponent: 'ItemError' }]
         ])
      },
      setComponentProps(comp, patch) {
         setPropsCalls.push({ comp, patch });
         Object.assign(comp, patch);
      },
      controller: { componentCategories: new Map([['PatternADetail', 'AppComponents'], ['BrokenComp', 'AppComponents']]) },
      async build(name, props, opts) {
         buildCalls.push({ name, props, opts });
         if (name === 'BrokenComp') return null;
         return new PatternADetail(props);
      },
      logger: { logError() {}, logWarning() {} }
   };

   try {
      routeEl.init();
      assert.equal(routeEl.component, 'PatternADetail');
      assert.deepEqual(routeEl.props.metadata, { title: 'Item' });
      assert.equal(routeEl.props.errorComponent, 'ItemError');

      // Initial render
      const matched = await routeEl.renderIfCurrentRoute();
      assert.equal(matched, true);
      assert.equal(buildCalls.length, 1);
      assert.equal(buildCalls[0].opts?.fallback, 'ItemError');
      assert.equal(routeEl.children.length, 1);
      const instance = routeEl.children[0];
      assert.deepEqual(instance.params, { id: '42' });

      // Cached revisit with new param: must NOT blank innerHTML before update(), must update Pattern A props
      routeEl._ops.length = 0;
      globalThis.slice.path = '/items/99';
      await routeEl.renderIfCurrentRoute();

      assert.deepEqual(instance.childrenDuringUpdate, [instance], 'Route must keep view mounted during async update()');
      assert.equal(routeEl._ops.some((o) => o.op === 'innerHTML'), false, 'must not blank outlet with innerHTML = ""');
      assert.deepEqual(instance.params, { id: '99' });
      assert.equal(setPropsCalls.length, 1);
      assert.equal(routeEl._ops.length, 0, 'skips redundant replaceChildren when cached view is already sole child');

      // Failed build returning null must not crash
      const brokenRoute = new Route({ path: '/broken', component: 'BrokenComp' });
      await assert.doesNotReject(() => brokenRoute.render({}));
      assert.equal(brokenRoute.rendered, false);
   } finally {
      Route.componentCache = {};
      globalThis.slice = origSlice;
      globalThis.HTMLElement = origHTMLElement;
      globalThis.customElements = origCustomElements;
   }
});
