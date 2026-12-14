import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  buildRegistryManifest,
  computeContentHash,
  hashBufferNormalized,
  renderComponentChangelog
} from '../../scripts/build-registry-manifest.mjs';

test('hashBufferNormalized treats CRLF and LF identically for text files', () => {
  const lf = hashBufferNormalized(Buffer.from('export default class A {\n  init() {}\n}\n', 'utf8'), 'A.js');
  const crlf = hashBufferNormalized(Buffer.from('export default class A {\r\n  init() {}\r\n}\r\n', 'utf8'), 'A.js');
  assert.equal(lf, crlf);
});

test('computeContentHash is deterministic regardless of key insertion order', () => {
  const a = computeContentHash({ 'Visual/X/X.js': 'aaa', 'Visual/X/X.css': 'bbb' });
  const b = computeContentHash({ 'Visual/X/X.css': 'bbb', 'Visual/X/X.js': 'aaa' });
  assert.equal(a, b);
});

test('buildRegistryManifest indexes Visual and Service components with hashes, shared deps, and git history', () => {
  const manifest = buildRegistryManifest();
  assert.equal(manifest.schemaVersion, 1);
  assert.equal(manifest.catalog, 'slicejs-components');

  const button = manifest.components['Visual/Button'];
  assert.ok(button, 'Visual/Button must be present');
  assert.ok(button.files.includes('Button.js'));
  assert.ok(!button.files.some((f) => f.endsWith('.spec.js')), 'spec files must be excluded');
  assert.match(button.contentHash, /^[a-f0-9]{64}$/);
  assert.ok(button.lastChanged?.commit, 'lastChanged commit should be populated from git');

  const story = manifest.components['Visual/ScrollStory'];
  assert.ok(story, 'Visual/ScrollStory must be present');
  assert.ok(story.sharedFiles.includes('shared/text/texts.js'), 'ScrollStory must track shared/text/texts.js');
  assert.ok(story.fileHashes['shared/text/texts.js'], 'shared dependency hash must be included in fileHashes');

  assert.ok(manifest.components['Service/StorageService'], 'Service/StorageService must be present');
  assert.equal(manifest.components['Service/LocalStorageManager'], undefined, 'retired LocalStorageManager must be absent');

  const changelog = renderComponentChangelog(manifest);
  assert.match(changelog, /## Recently Updated Components/);
  assert.match(changelog, /### Button/);
  assert.match(changelog, /### StorageService/);
});
