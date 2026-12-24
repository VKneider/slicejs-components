import test from 'node:test';
import assert from 'node:assert/strict';

// Minimal DOM shim so MultiRoute.js can be imported and tested directly in Node.
const registered = new Map();
const origHTMLElement = globalThis.HTMLElement;
const origCustomElements = globalThis.customElements;
const origCustomEvent = globalThis.CustomEvent;

class FakeHTMLElement {
   constructor() {
      this._children = [];
      this._innerHTML = '';
      this._ops = [];
      this._events = [];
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
   dispatchEvent(event) {
      this._events.push(event);
      return true;
   }
}

globalThis.HTMLElement = FakeHTMLElement;
globalThis.customElements = { define(name, cls) { registered.set(name, cls); } };
if (typeof globalThis.CustomEvent === 'undefined') {
   globalThis.CustomEvent = class CustomEvent {
      constructor(type, init = {}) {
         this.type = type;
         this.detail = init.detail;
      }
   };
}

const { default: MultiRoute } = await import('./MultiRoute.js');

test('MultiRoute cached revisit keeps previous view during update(), swaps atomically, and updates Pattern A static props', async () => {
   const origSlice = globalThis.slice;
   const setPropsCalls = [];

   class PatternAView {
      static props = {
         params: { type: 'object', default: {} },
         metadata: { type: 'object', default: {} },
      };
      constructor() {
         this._params = {};
         this._metadata = {};
         this.childrenDuringUpdate = null;
      }
      get params() { return this._params; }
      set params(v) { this._params = v; }
      get metadata() { return this._metadata; }
      set metadata(v) { this._metadata = v; }
      async update() {
         this.childrenDuringUpdate = [...mr.children];
         await Promise.resolve();
      }
   }

   const mr = new MultiRoute({
      routes: [
         { path: '/item/${id}', component: 'PatternAView', metadata: { title: 'Item' } },
      ],
   });
   const previousView = { name: 'HomeView' };
   mr._children = [previousView];

   const cached = new PatternAView();
   mr.renderedComponents.set('PatternAView', cached);

   globalThis.slice = {
      path: '/item/77',
      setComponentProps(comp, patch) {
         setPropsCalls.push({ comp, patch });
         Object.assign(comp, patch);
      },
      controller: { componentCategories: new Map([['PatternAView', 'Visual']]) },
      logger: { logError() {}, logWarning() {} },
   };

   try {
      await mr.render();

      assert.deepEqual(cached.childrenDuringUpdate, [previousView], 'outlet must stay populated during async update()');
      assert.equal(mr._ops.some((o) => o.op === 'innerHTML'), false, 'must not blank outlet with innerHTML = ""');
      assert.equal(mr._ops.length, 1);
      assert.equal(mr._ops[0].op, 'replaceChildren');
      assert.deepEqual(mr.children, [cached]);
      assert.deepEqual(cached.params, { id: '77' });
      assert.deepEqual(cached.metadata, { title: 'Item' });
      assert.equal(setPropsCalls.length, 1);

      // Re-rendering the same cached component already mounted skips redundant DOM swap
      mr._ops.length = 0;
      globalThis.slice.path = '/item/88';
      await mr.render();
      assert.deepEqual(cached.params, { id: '88' });
      assert.equal(mr._ops.length, 0, 'should skip redundant replaceChildren when component is already the sole child');
   } finally {
      globalThis.slice = origSlice;
   }
});

test('MultiRoute skips slice.setComponentProps when cached component does not declare params/metadata in static props', async () => {
   const origSlice = globalThis.slice;
   let setPropsCalled = 0;

   class ButtonLikeView {
      static props = { value: { type: 'string', default: '' } };
      constructor() {
         this.props = { params: { id: '1' }, metadata: {} };
      }
      async update() {}
   }

   const mr = new MultiRoute({
      routes: [
         { path: '/btn/${id}', component: 'ButtonLikeView', metadata: { kind: 'demo' } },
      ],
   });
   const cached = new ButtonLikeView();
   mr.renderedComponents.set('ButtonLikeView', cached);

   globalThis.slice = {
      path: '/btn/2',
      setComponentProps() { setPropsCalled += 1; },
      controller: { componentCategories: new Map([['ButtonLikeView', 'Visual']]) },
      logger: { logError() {}, logWarning() {} },
   };

   try {
      await mr.render();
      assert.equal(setPropsCalled, 0, 'must not call setComponentProps for undeclared props');
      assert.deepEqual(cached.props.params, { id: '2' });
      assert.deepEqual(cached.props.metadata, { kind: 'demo' });
   } finally {
      globalThis.slice = origSlice;
   }
});

test('MultiRoute derives routes from slice.router.getChildRoutes(parentPath), forwards errorComponent, and stays null-safe on failed build', async () => {
   const origSlice = globalThis.slice;
   const buildCalls = [];

   globalThis.slice = {
      path: '/admin/users',
      router: {
         getChildRoutes(parentPath) {
            assert.equal(parentPath, '/admin');
            return [
               { path: '/admin', component: 'AdminOverview', metadata: { title: 'Overview' } },
               { path: '/admin/users', component: 'AdminUsers', metadata: { title: 'Users' }, errorComponent: 'AdminError' },
               { path: '/admin/broken', component: 'BrokenView' }
            ];
         }
      },
      controller: {
         componentCategories: new Map([
            ['AdminOverview', 'AppComponents'],
            ['AdminUsers', 'AppComponents'],
            ['BrokenView', 'AppComponents']
         ])
      },
      async build(name, props, opts) {
         buildCalls.push({ name, props, opts });
         if (name === 'BrokenView') return null;
         return { tagName: 'SLICE-VIEW', name, props };
      },
      logger: { logError() {}, logWarning() {} }
   };

   try {
      const mr = new MultiRoute({ parentPath: '/admin' });
      mr.init();
      assert.equal(mr.props.routes.length, 3);

      await mr.render();
      assert.equal(buildCalls.length, 1);
      assert.equal(buildCalls[0].name, 'AdminUsers');
      assert.equal(buildCalls[0].opts?.fallback, 'AdminError');
      assert.equal(mr.children.length, 1);
      assert.equal(mr.children[0].name, 'AdminUsers');

      // Failed build returning null must not crash or blank the current view
      globalThis.slice.path = '/admin/broken';
      await assert.doesNotReject(() => mr.render());
      assert.equal(mr.renderedComponents.has('BrokenView'), false);
   } finally {
      globalThis.slice = origSlice;
      globalThis.HTMLElement = origHTMLElement;
      globalThis.customElements = origCustomElements;
      globalThis.CustomEvent = origCustomEvent;
   }
});
