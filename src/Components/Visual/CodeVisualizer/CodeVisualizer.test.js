import test from 'node:test';
import assert from 'node:assert/strict';

import {
   normalizeCodeLanguage,
   parseHighlightedLines,
   highlightCode,
   renderCodeVisualizerMarkup,
} from './codeHighlight.js';

test.describe('CodeVisualizer codeHighlight', () => {
   test('normalizes language aliases and falls back safely to plain', () => {
      assert.equal(normalizeCodeLanguage('js'), 'javascript');
      assert.equal(normalizeCodeLanguage('tsx'), 'typescript');
      assert.equal(normalizeCodeLanguage('py'), 'python');
      assert.equal(normalizeCodeLanguage('c#'), 'csharp');
      assert.equal(normalizeCodeLanguage('sh'), 'bash');
      assert.equal(normalizeCodeLanguage('unknown-lang'), 'plain');
   });

   test('highlights multi-language syntax safely with HTML escaping and zero placeholder leaks', () => {
      const js = highlightCode('const x = arr.slice(0, 2); // $1 <script>', 'javascript');
      assert.ok(js.includes('<span class="code-keyword">const</span>'));
      assert.ok(js.includes('<span class="code-comment">// $1 &lt;script&gt;</span>'));
      assert.ok(!js.includes('__TOKEN_'), 'must never leak placeholder tokens');
      assert.ok(!js.includes('<script>'), 'must escape raw HTML tags');

      const py = highlightCode('def f(n):\n    # loop\n    return len(range(n))', 'python');
      assert.ok(py.includes('<span class="code-keyword">def</span>'));
      assert.ok(py.includes('<span class="code-comment"># loop</span>'));
      assert.ok(py.includes('<span class="code-builtin">len</span>'));

      const sql = highlightCode('SELECT id FROM users WHERE active = 1 -- filter', 'sql');
      assert.ok(sql.includes('<span class="code-keyword">SELECT</span>'));
      assert.ok(sql.includes('<span class="code-comment">-- filter</span>'));

      const html = highlightCode('<div class="card">Hello</div>', 'html');
      assert.ok(html.includes('<span class="code-tag">&lt;div</span>'));
      assert.ok(html.includes('<span class="code-attribute">class</span>'));

      const css = highlightCode('.card {\n  color: #3b82f6;\n}', 'css');
      assert.ok(css.includes('<span class="code-selector">.card </span>'));
      assert.ok(css.includes('<span class="code-property">color</span>'));
      assert.ok(css.includes('<span class="code-color">#3b82f6</span>'));

      const json = highlightCode('{"ok": true, "count": 3}', 'json');
      assert.ok(json.includes('<span class="code-property">&quot;ok&quot;</span>'));
      assert.ok(json.includes('<span class="code-keyword">true</span>'));
   });

   test('parses highlightLines ranges and renders backward-compatible vs numbered/highlighted markup', () => {
      assert.deepEqual(Array.from(parseHighlightedLines('2, 4-6, 9')).sort((a, b) => a - b), [2, 4, 5, 6, 9]);
      assert.deepEqual(Array.from(parseHighlightedLines([1, 3])), [1, 3]);

      const plainMarkup = renderCodeVisualizerMarkup({
         value: 'const a = 1;\nconst b = 2;',
         language: 'javascript',
         showLineNumbers: false,
         highlightLines: '',
      });
      assert.ok(!plainMarkup.includes('has-line-wrappers'), 'default render keeps legacy structure');

      const richMarkup = renderCodeVisualizerMarkup({
         value: 'const a = 1;\nconst b = 2;\nconst c = 3;',
         language: 'javascript',
         showLineNumbers: true,
         highlightLines: '2-3',
      });
      assert.ok(richMarkup.includes('has-line-wrappers'));
      assert.ok(richMarkup.includes('<span class="code-line-number" aria-hidden="true">1</span>'));
      assert.ok(richMarkup.includes('<span class="code-line is-highlighted" data-line="2">'));
      assert.ok(richMarkup.includes('<span class="code-line is-highlighted" data-line="3">'));
   });
});
