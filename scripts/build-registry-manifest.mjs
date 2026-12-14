import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_ROOT = path.resolve(SCRIPT_DIR, '..');
const DEFAULT_REPOSITORY = 'VKneider/slicejs-components';
const DEFAULT_RAW_BASE_URL = 'https://raw.githubusercontent.com/VKneider/slicejs-components';

const TEXT_EXTENSIONS = new Set([
  '.js', '.mjs', '.cjs', '.css', '.html', '.htm', '.json', '.svg', '.txt', '.md'
]);

const EXCLUDED_FILE_PATTERNS = [
  /\.spec\.[cm]?js$/i,
  /\.test\.[cm]?js$/i,
  /\.md$/i,
  /\.snap$/i,
  /\.png$/i,
  /\.jpe?g$/i,
  /\.webp$/i,
  /^debug\.log$/i
];

export function hashBufferNormalized(buffer, filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const content = TEXT_EXTENSIONS.has(ext)
    ? Buffer.from(buffer.toString('utf8').replace(/\r\n/g, '\n'), 'utf8')
    : buffer;
  return crypto.createHash('sha256').update(content).digest('hex');
}

export function computeContentHash(fileHashes) {
  const canonical = Object.keys(fileHashes)
    .sort()
    .map((key) => `${key}\0${fileHashes[key]}\n`)
    .join('');
  return crypto.createHash('sha256').update(canonical, 'utf8').digest('hex');
}

function readOfficialRegistry(componentsRoot) {
  const registryPath = path.join(componentsRoot, 'components.js');
  const source = fs.readFileSync(registryPath, 'utf8');
  const match = source.match(/const components = ({[\s\S]*?});/);
  if (!match) throw new Error(`Could not parse ${registryPath}`);
  const parsed = JSON.parse(match[1]);
  const official = {};
  for (const [name, category] of Object.entries(parsed)) {
    if (category === 'Visual' || category === 'Service') {
      official[name] = category;
    }
  }
  return official;
}

function listComponentFiles(componentDir) {
  const results = [];
  if (!fs.existsSync(componentDir)) return results;

  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name.startsWith('.') || entry.name === '__snapshots__' || entry.name === 'node_modules') continue;
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
      } else if (entry.isFile()) {
        if (EXCLUDED_FILE_PATTERNS.some((re) => re.test(entry.name))) continue;
        results.push(fullPath);
      }
    }
  };

  walk(componentDir);
  return results.sort((a, b) => a.localeCompare(b));
}

function extractRelativeJsImports(source) {
  const imports = new Set();
  const re = /(?:import|export)\s+(?:[^'"]*?\s+from\s+)?['"](\.[^'"]+)['"]|import\(\s*['"](\.[^'"]+)['"]\s*\)/g;
  let match;
  while ((match = re.exec(source)) !== null) {
    const spec = match[1] || match[2];
    if (spec) imports.add(spec);
  }
  return [...imports];
}

function resolveSharedDependencies(entryFiles, componentsRoot) {
  const sharedRoot = path.join(componentsRoot, 'shared');
  const sharedFiles = new Set();
  const visited = new Set();
  const queue = [...entryFiles];

  while (queue.length > 0) {
    const current = queue.shift();
    if (visited.has(current)) continue;
    visited.add(current);
    if (!/\.[cm]?js$/i.test(current) || !fs.existsSync(current)) continue;

    const source = fs.readFileSync(current, 'utf8');
    for (const spec of extractRelativeJsImports(source)) {
      const resolved = path.resolve(path.dirname(current), spec);
      const candidates = [resolved, `${resolved}.js`, `${resolved}.mjs`];
      const hit = candidates.find((c) => fs.existsSync(c) && fs.statSync(c).isFile());
      if (!hit) continue;
      const normalized = path.normalize(hit);
      if (normalized.startsWith(sharedRoot + path.sep)) {
        const rel = path.relative(componentsRoot, normalized).replace(/\\/g, '/');
        if (!sharedFiles.has(rel)) {
          sharedFiles.add(rel);
          queue.push(normalized);
        }
      }
    }
  }

  return [...sharedFiles].sort((a, b) => a.localeCompare(b));
}

function readGitHistoryByComponent(root, maxPerComponent = 5) {
  const history = new Map();
  let headCommit = null;

  try {
    headCommit = execFileSync('git', ['rev-parse', '--short', 'HEAD'], {
      cwd: root,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore']
    }).trim() || null;
  } catch {
    return { headCommit: null, history };
  }

  let logOut = '';
  try {
    logOut = execFileSync(
      'git',
      ['log', '--name-only', '--format=COMMIT:%h\x1f%cs\x1f%s', '--', 'src/Components/Visual', 'src/Components/Service'],
      {
        cwd: root,
        encoding: 'utf8',
        maxBuffer: 16 * 1024 * 1024,
        stdio: ['ignore', 'pipe', 'ignore']
      }
    );
  } catch {
    return { headCommit, history };
  }

  let current = null;
  let touchedKeys = new Set();

  const flush = () => {
    if (!current || touchedKeys.size === 0) return;
    for (const key of touchedKeys) {
      let list = history.get(key);
      if (!list) {
        list = [];
        history.set(key, list);
      }
      if (list.length < maxPerComponent) {
        list.push(current);
      }
    }
  };

  for (const rawLine of logOut.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) continue;
    if (line.startsWith('COMMIT:')) {
      flush();
      const [commit, date, ...subjectParts] = line.slice('COMMIT:'.length).split('\x1f');
      current = { commit, date, subject: subjectParts.join(' ').trim() };
      touchedKeys = new Set();
      continue;
    }
    const match = line.match(/^src\/Components\/(Visual|Service)\/([^/]+)\//);
    if (match) {
      const fileName = path.basename(line);
      if (EXCLUDED_FILE_PATTERNS.some((re) => re.test(fileName))) continue;
      touchedKeys.add(`${match[1]}/${match[2]}`);
    }
  }
  flush();

  return { headCommit, history };
}

export function buildRegistryManifest(options = {}) {
  const root = options.root || DEFAULT_ROOT;
  const componentsRoot = path.join(root, 'src', 'Components');
  const packageJson = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  const revision = options.revision || process.env.SLICE_DOCS_REVISION || 'master';
  const rawBaseUrl = options.rawBaseUrl || process.env.SLICE_COMPONENTS_RAW_BASE_URL || DEFAULT_RAW_BASE_URL;
  const maxChanges = Number.isInteger(options.maxChanges) ? options.maxChanges : 5;

  const official = readOfficialRegistry(componentsRoot);
  const { headCommit, history } = options.skipGit
    ? { headCommit: null, history: new Map() }
    : readGitHistoryByComponent(root, maxChanges);

  const entries = Object.entries(official)
    .map(([name, category]) => ({ key: `${category}/${name}`, name, category }))
    .sort((a, b) => a.key.localeCompare(b.key));

  const components = {};

  for (const { key, name, category } of entries) {
    const componentDir = path.join(componentsRoot, category, name);
    const fullFiles = listComponentFiles(componentDir);
    if (fullFiles.length === 0) continue;

    const sharedFiles = resolveSharedDependencies(fullFiles, componentsRoot);
    const files = fullFiles.map((f) => path.relative(componentDir, f).replace(/\\/g, '/'));
    const fileHashes = {};

    for (const fullFile of fullFiles) {
      const relFromComponents = path.relative(componentsRoot, fullFile).replace(/\\/g, '/');
      fileHashes[relFromComponents] = hashBufferNormalized(fs.readFileSync(fullFile), fullFile);
    }
    for (const sharedRel of sharedFiles) {
      const sharedFull = path.join(componentsRoot, sharedRel);
      fileHashes[sharedRel] = hashBufferNormalized(fs.readFileSync(sharedFull), sharedFull);
    }

    const recentChanges = history.get(key) || [];
    components[key] = {
      name,
      category,
      files,
      sharedFiles,
      fileHashes,
      contentHash: computeContentHash(fileHashes),
      lastChanged: recentChanges[0] || null,
      recentChanges
    };
  }

  return {
    schemaVersion: 1,
    catalog: 'slicejs-components',
    version: packageJson.version,
    revision,
    commit: headCommit,
    repository: DEFAULT_REPOSITORY,
    rawBaseUrl,
    components
  };
}

export function renderComponentChangelog(manifest) {
  const lines = [
    '# Slice.js Components — Per-Component Changelog',
    '',
    `> Generated automatically from \`agent/registry-manifest.json\` (catalog \`v${manifest.version}\`${manifest.commit ? `, commit \`${manifest.commit}\`` : ''}). Do not edit manually.`,
    ''
  ];

  const all = Object.values(manifest.components);
  const recentlyUpdated = [...all]
    .filter((c) => c.lastChanged?.date)
    .sort((a, b) => b.lastChanged.date.localeCompare(a.lastChanged.date) || a.name.localeCompare(b.name))
    .slice(0, 15);

  if (recentlyUpdated.length > 0) {
    lines.push('## Recently Updated Components', '');
    lines.push('| Component | Category | Last Changed | Commit | Summary |');
    lines.push('| --- | --- | --- | --- | --- |');
    for (const comp of recentlyUpdated) {
      const subject = String(comp.lastChanged.subject || '').replace(/\|/g, '\\|');
      lines.push(`| **${comp.name}** | ${comp.category} | ${comp.lastChanged.date} | \`${comp.lastChanged.commit}\` | ${subject} |`);
    }
    lines.push('');
  }

  for (const category of ['Visual', 'Service']) {
    const group = all
      .filter((c) => c.category === category)
      .sort((a, b) => a.name.localeCompare(b.name));
    if (group.length === 0) continue;

    lines.push(`## ${category} Components (${group.length})`, '');
    for (const comp of group) {
      const shortHash = comp.contentHash.slice(0, 12);
      const lastDate = comp.lastChanged?.date ? ` · updated ${comp.lastChanged.date}` : '';
      lines.push(`### ${comp.name} (\`${shortHash}\`${lastDate})`);
      lines.push('');
      if (comp.recentChanges.length === 0) {
        lines.push('- No recorded component history.');
      } else {
        for (const change of comp.recentChanges) {
          lines.push(`- \`${change.date}\` (\`${change.commit}\`): ${change.subject}`);
        }
      }
      lines.push('');
    }
  }

  return `${lines.join('\n').replace(/\n+$/, '')}\n`;
}

export function writeRegistryArtifacts(options = {}) {
  const root = options.root || DEFAULT_ROOT;
  const manifest = buildRegistryManifest(options);
  const agentDir = path.join(root, 'agent');
  fs.mkdirSync(agentDir, { recursive: true });

  const manifestPath = path.join(agentDir, 'registry-manifest.json');
  const changelogPath = path.join(agentDir, 'CHANGELOG.components.md');

  fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
  fs.writeFileSync(changelogPath, renderComponentChangelog(manifest), 'utf8');

  return {
    manifest,
    manifestPath,
    changelogPath
  };
}

const isDirectRun = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirectRun) {
  const { manifest, manifestPath, changelogPath } = writeRegistryArtifacts();
  const count = Object.keys(manifest.components).length;
  console.log(`Wrote ${path.relative(DEFAULT_ROOT, manifestPath)} (${count} components)`);
  console.log(`Wrote ${path.relative(DEFAULT_ROOT, changelogPath)}`);
}
