// Pure, DOM-free multi-language syntax highlighter for CodeVisualizer.
// Zero external dependencies; single-pass tokenization (no placeholder leakage).

const LANG_ALIASES = Object.freeze({
   js: 'javascript',
   mjs: 'javascript',
   jsx: 'javascript',
   ts: 'typescript',
   tsx: 'typescript',
   py: 'python',
   sh: 'bash',
   shell: 'bash',
   zsh: 'bash',
   cs: 'csharp',
   'c#': 'csharp',
   xml: 'html',
   text: 'plain',
   txt: 'plain',
});

export const SUPPORTED_CODE_LANGUAGES = Object.freeze([
   'javascript',
   'typescript',
   'python',
   'sql',
   'java',
   'csharp',
   'bash',
   'html',
   'css',
   'json',
   'plain',
]);

const SUPPORTED_SET = new Set(SUPPORTED_CODE_LANGUAGES);

const KEYWORDS = Object.freeze({
   javascript: new Set([
      'async', 'await', 'break', 'case', 'catch', 'class', 'const', 'continue', 'debugger',
      'default', 'delete', 'do', 'else', 'export', 'extends', 'false', 'finally', 'for',
      'from', 'function', 'if', 'import', 'in', 'instanceof', 'let', 'new', 'null', 'of',
      'return', 'static', 'super', 'switch', 'this', 'throw', 'true', 'try', 'typeof',
      'undefined', 'var', 'void', 'while', 'with', 'yield',
   ]),
   typescript: new Set([
      'abstract', 'any', 'as', 'async', 'await', 'boolean', 'break', 'case', 'catch', 'class',
      'const', 'continue', 'default', 'delete', 'do', 'else', 'enum', 'export', 'extends',
      'false', 'finally', 'for', 'from', 'function', 'if', 'implements', 'import', 'in',
      'infer', 'instanceof', 'interface', 'is', 'keyof', 'let', 'namespace', 'never', 'new',
      'null', 'number', 'object', 'of', 'private', 'protected', 'public', 'readonly', 'return',
      'static', 'string', 'super', 'switch', 'this', 'throw', 'true', 'try', 'type', 'typeof',
      'undefined', 'unknown', 'var', 'void', 'while', 'yield',
   ]),
   python: new Set([
      'False', 'None', 'True', 'and', 'as', 'assert', 'async', 'await', 'break', 'class',
      'continue', 'def', 'del', 'elif', 'else', 'except', 'finally', 'for', 'from', 'global',
      'if', 'import', 'in', 'is', 'lambda', 'match', 'nonlocal', 'not', 'or', 'pass', 'raise',
      'return', 'try', 'while', 'with', 'yield',
   ]),
   sql: new Set([
      'ADD', 'ALL', 'ALTER', 'AND', 'AS', 'ASC', 'BETWEEN', 'BY', 'CASE', 'CHECK', 'COLUMN',
      'CONSTRAINT', 'CREATE', 'CROSS', 'DATABASE', 'DEFAULT', 'DELETE', 'DESC', 'DISTINCT',
      'DROP', 'ELSE', 'END', 'EXISTS', 'FOREIGN', 'FROM', 'FULL', 'GROUP', 'HAVING', 'IN',
      'INDEX', 'INNER', 'INSERT', 'INTO', 'IS', 'JOIN', 'KEY', 'LEFT', 'LIKE', 'LIMIT', 'NOT',
      'NULL', 'OFFSET', 'ON', 'OR', 'ORDER', 'OUTER', 'PRIMARY', 'REFERENCES', 'RIGHT',
      'SELECT', 'SET', 'TABLE', 'THEN', 'UNION', 'UNIQUE', 'UPDATE', 'VALUES', 'VIEW', 'WHEN',
      'WHERE', 'WITH',
   ]),
   java: new Set([
      'abstract', 'boolean', 'break', 'byte', 'case', 'catch', 'char', 'class', 'continue',
      'default', 'do', 'double', 'else', 'enum', 'extends', 'false', 'final', 'finally',
      'float', 'for', 'if', 'implements', 'import', 'instanceof', 'int', 'interface', 'long',
      'new', 'null', 'package', 'private', 'protected', 'public', 'record', 'return', 'short',
      'static', 'super', 'switch', 'this', 'throw', 'throws', 'true', 'try', 'var', 'void', 'while',
   ]),
   csharp: new Set([
      'abstract', 'as', 'async', 'await', 'base', 'bool', 'break', 'byte', 'case', 'catch',
      'char', 'class', 'const', 'continue', 'decimal', 'default', 'do', 'double', 'else',
      'enum', 'false', 'finally', 'float', 'for', 'foreach', 'if', 'in', 'int', 'interface',
      'internal', 'is', 'long', 'namespace', 'new', 'null', 'object', 'override', 'private',
      'protected', 'public', 'readonly', 'record', 'return', 'sealed', 'static', 'string',
      'struct', 'switch', 'this', 'throw', 'true', 'try', 'using', 'var', 'virtual', 'void', 'while',
   ]),
   bash: new Set([
      'case', 'do', 'done', 'elif', 'else', 'esac', 'export', 'fi', 'for', 'function', 'if',
      'in', 'local', 'readonly', 'return', 'set', 'then', 'unset', 'until', 'while',
   ]),
});

const BUILTINS = new Set([
   'Array', 'Boolean', 'Date', 'Error', 'Function', 'JSON', 'Map', 'Math', 'Number', 'Object',
   'Promise', 'RegExp', 'Set', 'String', 'Symbol', 'System', 'List', 'Dict', 'Tuple', 'Optional',
   'console', 'document', 'window', 'slice', 'setTimeout', 'setInterval',
   'print', 'len', 'range', 'enumerate', 'zip', 'sum', 'min', 'max', 'int', 'str', 'float', 'bool', 'list', 'dict', 'set',
   'COUNT', 'SUM', 'AVG', 'MIN', 'MAX', 'COALESCE', 'NOW', 'UUID', 'VARCHAR', 'INT', 'TEXT', 'JSONB', 'TIMESTAMPTZ',
   'echo', 'cd', 'ls', 'mkdir', 'rm', 'cp', 'mv', 'grep', 'curl', 'git', 'node', 'pnpm', 'npm',
]);

export function normalizeCodeLanguage(language) {
   const raw = String(language || 'javascript').trim().toLowerCase();
   if (SUPPORTED_SET.has(raw)) return raw;
   return LANG_ALIASES[raw] || 'plain';
}

export function escapeHtml(text) {
   return String(text ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
}

export function parseHighlightedLines(spec) {
   const out = new Set();
   if (!spec) return out;
   if (Array.isArray(spec)) {
      for (const n of spec) {
         const v = Math.floor(Number(n));
         if (Number.isFinite(v) && v >= 1) out.add(v);
      }
      return out;
   }
   for (const part of String(spec).split(',')) {
      const trimmed = part.trim();
      if (!trimmed) continue;
      const range = trimmed.match(/^(\d+)\s*-\s*(\d+)$/);
      if (range) {
         const start = Math.max(1, Number(range[1]));
         const end = Math.min(start + 500, Math.max(start, Number(range[2])));
         for (let i = start; i <= end; i++) out.add(i);
      } else if (/^\d+$/.test(trimmed)) {
         const n = Number(trimmed);
         if (n >= 1) out.add(n);
      }
   }
   return out;
}

function wrapToken(type, text) {
   const escaped = escapeHtml(text);
   if (type === 'plain') return escaped;
   return `<span class="code-${type}">${escaped}</span>`;
}

function highlightHtmlLine(line) {
   const parts = [];
   const re = /(<!--.*?-->)|(<\/?[a-zA-Z0-9-]+)|(\s[a-zA-Z0-9:-]+(?==))|("[^"]*"|'[^']*')/g;
   let last = 0;
   let m;
   while ((m = re.exec(line)) !== null) {
      if (m.index > last) parts.push(escapeHtml(line.slice(last, m.index)));
      if (m[1]) parts.push(wrapToken('comment', m[1]));
      else if (m[2]) parts.push(wrapToken('tag', m[2]));
      else if (m[3]) parts.push(` ${wrapToken('attribute', m[3].trimStart())}`);
      else if (m[4]) parts.push(wrapToken('string', m[4]));
      last = re.lastIndex;
   }
   if (last < line.length) parts.push(escapeHtml(line.slice(last)));
   return parts.join('');
}

function highlightCssLine(line) {
   const trimmed = line.trim();
   if (trimmed.endsWith('{') && !trimmed.includes(':')) {
      const braceIdx = line.lastIndexOf('{');
      const selector = line.slice(0, braceIdx);
      return `${wrapToken('selector', selector)}${escapeHtml(line.slice(braceIdx))}`;
   }
   const parts = [];
   const re = /(\/\*.*?\*\/)|(#[0-9a-fA-F]{3,8}\b)|(\b\d+(?:\.\d+)?(?:px|rem|em|%|vh|vw|deg|ms|s)?\b)|([a-zA-Z-]+(?=\s*:))|("[^"]*"|'[^']*')/g;
   let last = 0;
   let m;
   while ((m = re.exec(line)) !== null) {
      if (m.index > last) parts.push(escapeHtml(line.slice(last, m.index)));
      if (m[1]) parts.push(wrapToken('comment', m[1]));
      else if (m[2]) parts.push(wrapToken('color', m[2]));
      else if (m[3]) parts.push(wrapToken('number', m[3]));
      else if (m[4]) parts.push(wrapToken('property', m[4]));
      else if (m[5]) parts.push(wrapToken('string', m[5]));
      last = re.lastIndex;
   }
   if (last < line.length) parts.push(escapeHtml(line.slice(last)));
   return parts.join('');
}

function highlightJsonLine(line) {
   const parts = [];
   const re = /("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false|null)\b|\b(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)\b/g;
   let last = 0;
   let m;
   while ((m = re.exec(line)) !== null) {
      if (m.index > last) parts.push(escapeHtml(line.slice(last, m.index)));
      if (m[1] && m[2]) {
         parts.push(wrapToken('property', m[1]));
         parts.push(escapeHtml(m[2]));
      } else if (m[1]) {
         parts.push(wrapToken('string', m[1]));
      } else if (m[3]) {
         parts.push(wrapToken('keyword', m[3]));
      } else if (m[4]) {
         parts.push(wrapToken('number', m[4]));
      }
      last = re.lastIndex;
   }
   if (last < line.length) parts.push(escapeHtml(line.slice(last)));
   return parts.join('');
}

function highlightImperativeLine(line, lang) {
   const commentPrefix = lang === 'python' || lang === 'bash'
      ? '#'
      : (lang === 'sql' ? '--' : '//');
   const kwSet = KEYWORDS[lang] || KEYWORDS.javascript;
   const isSql = lang === 'sql';

   const parts = [];
   let i = 0;
   const len = line.length;

   while (i < len) {
      if (line.startsWith(commentPrefix, i)) {
         parts.push(wrapToken('comment', line.slice(i)));
         break;
      }
      if (line.startsWith('/*', i)) {
         const end = line.indexOf('*/', i + 2);
         const stop = end === -1 ? len : end + 2;
         parts.push(wrapToken('comment', line.slice(i, stop)));
         i = stop;
         continue;
      }
      const ch = line[i];
      if (ch === '"' || ch === "'" || (ch === '`' && (lang === 'javascript' || lang === 'typescript' || lang === 'bash'))) {
         let j = i + 1;
         while (j < len) {
            if (line[j] === '\\') { j += 2; continue; }
            if (line[j] === ch) { j += 1; break; }
            j += 1;
         }
         parts.push(wrapToken('string', line.slice(i, j)));
         i = j;
         continue;
      }
      if (/[0-9]/.test(ch) && (i === 0 || !/[a-zA-Z0-9_$]/.test(line[i - 1]))) {
         let j = i + 1;
         while (j < len && /[0-9a-fA-FxX._]/.test(line[j])) j++;
         parts.push(wrapToken('number', line.slice(i, j)));
         i = j;
         continue;
      }
      if (/[a-zA-Z_$]/.test(ch)) {
         let j = i + 1;
         while (j < len && /[a-zA-Z0-9_$]/.test(line[j])) j++;
         const word = line.slice(i, j);
         const lookup = isSql ? word.toUpperCase() : word;
         if (kwSet.has(lookup)) {
            parts.push(wrapToken('keyword', word));
         } else if (BUILTINS.has(lookup) || BUILTINS.has(word)) {
            parts.push(wrapToken('builtin', word));
         } else if (i > 0 && line[i - 1] === '.' && line[j] === '(') {
            parts.push(wrapToken('method', word));
         } else {
            parts.push(escapeHtml(word));
         }
         i = j;
         continue;
      }
      let j = i + 1;
      while (j < len && !/[a-zA-Z0-9_$"'`#/-]/.test(line[j])) j++;
      parts.push(escapeHtml(line.slice(i, j)));
      i = j;
   }

   return parts.join('');
}

export function highlightCodeLine(line, language) {
   if (!line) return '';
   const lang = normalizeCodeLanguage(language);
   if (lang === 'plain') return escapeHtml(line);
   if (lang === 'html') return highlightHtmlLine(line);
   if (lang === 'css') return highlightCssLine(line);
   if (lang === 'json') return highlightJsonLine(line);
   return highlightImperativeLine(line, lang);
}

export function highlightCode(code, language = 'javascript') {
   const lang = normalizeCodeLanguage(language);
   const raw = String(code ?? '').replace(/\r\n/g, '\n');
   if (lang === 'plain') return escapeHtml(raw);
   return raw
      .split('\n')
      .map((line) => highlightCodeLine(line, lang))
      .join('\n');
}

export function renderCodeVisualizerMarkup({ value = '', language = 'javascript', showLineNumbers = false, highlightLines = '' } = {}) {
   const codeText = String(value ?? '');
   const rawLang = String(language || 'plain');
   const safeLangClass = rawLang.toLowerCase().replace(/[^a-z0-9_-]/g, '') || 'plain';
   const hlSet = parseHighlightedLines(highlightLines);
   const useLineWrappers = Boolean(showLineNumbers) || hlSet.size > 0;

   if (!useLineWrappers) {
      return `<pre><code class="language-${safeLangClass}">${highlightCode(codeText, rawLang)}</code></pre>`;
   }

   const lang = normalizeCodeLanguage(rawLang);
   const lines = codeText.replace(/\r\n/g, '\n').split('\n');
   const rendered = lines.map((line, index) => {
      const lineNumber = index + 1;
      const isHighlighted = hlSet.has(lineNumber);
      const lineHtml = highlightCodeLine(line, lang) || ' ';
      const gutter = showLineNumbers
         ? `<span class="code-line-number" aria-hidden="true">${lineNumber}</span>`
         : '';
      const cls = isHighlighted ? 'code-line is-highlighted' : 'code-line';
      return `<span class="${cls}" data-line="${lineNumber}">${gutter}<span class="code-line-content">${lineHtml}</span></span>`;
   }).join('');

   return `<pre><code class="language-${safeLangClass} has-line-wrappers">${rendered}</code></pre>`;
}
