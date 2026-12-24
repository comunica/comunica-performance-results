#!/usr/bin/env node
// Builds the GitHub Pages site into an output directory, leaving the repository untouched:
// every <project>/<ref>/<kind>/ gets the dashboard page as index.html (the original page is kept as classic.html),
// plus a landing page, the dashboard assets and dashboard/manifest.json.
// Usage: node tools/build-site.js [outDir=_site] [root=repository root]
'use strict';
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const root = path.resolve(process.argv[3] || path.join(__dirname, '..'));
const out = path.resolve(process.argv[2] || path.join(root, '_site'));
const MAIN_REFS = ['master', 'main'];
const SUMMARY_KINDS = ['benchmarks-total', 'benchmarks'];
// Tools for which github-action-benchmark treats a higher value as better
const BIGGER_IS_BETTER = new Set(['customBiggerIsBetter', 'benchmarkjs', 'pytest']);
const SKIP_DIRS = new Set(['node_modules', 'dashboard', 'tools']);
const SUMMARY_RUNS = 150;
const SUMMARY_DAYS = 100;

const skip = full => {
  const name = path.basename(full);
  return name.startsWith('.') || SKIP_DIRS.has(name) || full === out;
};

function* walkDirs(dir) {
  yield dir;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory() && !skip(full)) yield* walkDirs(full);
  }
}

function loadDataJs(file) {
  const text = fs.readFileSync(file, 'utf8');
  return JSON.parse(text.slice(text.indexOf('{')));
}

const round = v => (typeof v === 'number' ? Number(v.toPrecision(5)) : null);

function summarize(entries) {
  // The last 150 runs, extended to cover at least 100 days so the landing page can compare against 90 days ago
  const since = entries[entries.length - 1].date - SUMMARY_DAYS * 864e5;
  const recent = entries.filter((e, i) => i >= entries.length - SUMMARY_RUNS || e.date >= since);
  const benches = new Map();
  recent.forEach((entry, i) => {
    for (const bench of entry.benches) {
      if (!benches.has(bench.name)) benches.set(bench.name, { name: bench.name, unit: bench.unit, values: new Array(recent.length).fill(null) });
      const b = benches.get(bench.name);
      b.values[i] = round(bench.value);
      if (BIGGER_IS_BETTER.has(entry.tool)) b.higher = true;
    }
  });
  return { dates: recent.map(e => e.date), benches: [...benches.values()] };
}

function buildManifest(dataDirs) {
  const projects = new Map();
  for (const dir of dataDirs) {
    const parts = dir.split('/');
    if (parts.length < 3) continue;
    const [project, kind, ref] = [parts[0], parts[parts.length - 1], parts.slice(1, -1).join('/')];
    const data = loadDataJs(path.join(root, dir, 'data.js'));
    const [name, entries] = Object.entries(data.entries)[0] || [];
    if (!entries || entries.length === 0) continue;

    if (!projects.has(project)) projects.set(project, { id: project, repoUrl: data.repoUrl, refs: {} });
    const p = projects.get(project);
    const type = ref.startsWith('refs/tags/') ? 'tag' : MAIN_REFS.includes(ref) ? 'main' : 'branch';
    p.refs[ref] = p.refs[ref] || { ref, type, kinds: {} };
    p.refs[ref].kinds[kind] = {
      path: dir,
      name,
      runs: entries.length,
      benches: new Set(entries.flatMap(e => e.benches.map(b => b.name))).size,
      first: entries[0].date,
      last: entries[entries.length - 1].date,
      commit: entries[entries.length - 1].commit.id,
    };
  }

  // Each project gets a home ref (its main branch, else its most recently updated ref) and a summary kind for the landing page.
  for (const p of projects.values()) {
    const refs = Object.values(p.refs);
    const lastOf = r => Math.max(...Object.values(r.kinds).map(k => k.last));
    p.mainRef = refs.find(r => r.type === 'main')?.ref;
    p.homeRef = p.mainRef ?? refs.sort((a, b) => lastOf(b) - lastOf(a))[0].ref;
    const kinds = p.refs[p.homeRef].kinds;
    p.summaryKind = SUMMARY_KINDS.find(k => kinds[k]) ?? Object.keys(kinds).sort()[0];
    const data = loadDataJs(path.join(root, kinds[p.summaryKind].path, 'data.js'));
    p.summary = summarize(Object.values(data.entries)[0]);
  }
  return { generated: Date.now(), projects: [...projects.values()].sort((a, b) => a.id.localeCompare(b.id)) };
}

const esc = v => String(v).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const hashOf = file => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex').slice(0, 10);

// Directory names come from branch names, so everything taken from them is escaped
function page({ rel, dataPath, title, fallback, versions }) {
  return `<!DOCTYPE html>
<html lang="en" data-root="${esc(rel)}"${dataPath ? ` data-path="${esc(dataPath)}"` : ''}>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <link rel="icon" href="https://comunica.dev/favicon.ico">
  <link rel="stylesheet" href="${esc(rel)}/dashboard/assets/perf.css?v=${versions.css}">
</head>
<body>
  <main class="pf-main" id="main"><p class="pf-loading">Loading…</p></main>
  <noscript><p class="pf-main">This page needs JavaScript. ${fallback}</p></noscript>
  <script src="${esc(rel)}/dashboard/assets/perf.js?v=${versions.js}" defer></script>
</body>
</html>
`;
}

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

const assetsSrc = path.join(__dirname, '..', 'dashboard', 'assets');
fs.cpSync(assetsSrc, path.join(out, 'dashboard', 'assets'), { recursive: true });
const versions = { js: hashOf(path.join(assetsSrc, 'perf.js')), css: hashOf(path.join(assetsSrc, 'perf.css')) };

const dataDirs = [];
for (const dir of walkDirs(root)) {
  const rel = path.relative(root, dir).split(path.sep).join('/');
  const target = path.join(out, rel);
  fs.mkdirSync(target, { recursive: true });
  const files = fs.readdirSync(dir, { withFileTypes: true }).filter(e => e.isFile());
  const isData = rel !== '' && files.some(e => e.name === 'data.js');
  for (const file of files) {
    if (file.name.startsWith('.')) continue;
    const dest = isData && file.name === 'index.html' ? 'classic.html' : file.name;
    fs.copyFileSync(path.join(dir, file.name), path.join(target, dest));
  }
  if (!isData) continue;
  dataDirs.push(rel);
  fs.writeFileSync(path.join(target, 'index.html'), page({
    rel: rel.split('/').map(() => '..').join('/'),
    dataPath: rel,
    title: `${rel.split('/').join(' · ')} · Comunica performance`,
    fallback: 'The raw results are in <a href="data.js">data.js</a>, and the original charts are in <a href="classic.html">classic.html</a>.',
    versions,
  }));
}

fs.writeFileSync(path.join(out, 'index.html'), page({
  rel: '.',
  title: 'Performance results · Comunica',
  fallback: 'The raw results are in each results directory, as listed in the <a href="https://github.com/comunica/comunica-performance-results">repository</a>.',
  versions,
}));

const manifest = buildManifest(dataDirs);
fs.writeFileSync(path.join(out, 'dashboard', 'manifest.json'), JSON.stringify(manifest));
if (!manifest.projects.length) throw new Error(`No results found under ${root}`);
console.log(`Built ${out}: ${dataDirs.length} result pages, ${manifest.projects.length} projects, ${manifest.projects.reduce((n, p) => n + Object.keys(p.refs).length, 0)} refs`);
