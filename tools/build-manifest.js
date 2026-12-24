#!/usr/bin/env node
// Indexes every <project>/<ref>/<kind>/data.js into dashboard/manifest.json, for navigation and the landing page.
'use strict';
const fs = require('fs');
const path = require('path');

const root = path.resolve(process.argv[3] || path.join(__dirname, '..'));
const outFile = process.argv[2] || path.join(root, 'dashboard', 'manifest.json');
const MAIN_REFS = ['master', 'main'];
const SKIP_DIRS = new Set(['.git', 'node_modules', 'dashboard', 'tools']);
const SUMMARY_RUNS = 150;

function* findDataFiles(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* findDataFiles(full);
    else if (entry.name === 'data.js') yield full;
  }
}

function loadDataJs(file) {
  const text = fs.readFileSync(file, 'utf8');
  return JSON.parse(text.slice(text.indexOf('{')));
}

const round = v => (typeof v === 'number' ? Number(v.toPrecision(5)) : null);

function summarize(entries) {
  const recent = entries.slice(-SUMMARY_RUNS);
  const benches = new Map();
  recent.forEach((entry, i) => {
    for (const bench of entry.benches) {
      if (!benches.has(bench.name)) benches.set(bench.name, { name: bench.name, unit: bench.unit, values: new Array(recent.length).fill(null) });
      benches.get(bench.name).values[i] = round(bench.value);
    }
  });
  return { dates: recent.map(e => e.date), benches: [...benches.values()] };
}

const projects = new Map();
for (const file of findDataFiles(root)) {
  const dir = path.relative(root, path.dirname(file)).split(path.sep).join('/');
  const parts = dir.split('/');
  if (parts.length < 3) continue;
  const [project, kind, ref] = [parts[0], parts[parts.length - 1], parts.slice(1, -1).join('/')];
  const data = loadDataJs(file);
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
  if (type === 'main' && (kind === 'benchmarks-total' || kind === 'benchmarks')) {
    p.mainRef = ref;
    p.summaryKind = kind;
    p.summary = summarize(entries);
  }
}

const manifest = {
  generated: Date.now(),
  projects: [...projects.values()]
    .map(p => ({ ...p, mainRef: p.mainRef || Object.keys(p.refs).find(r => MAIN_REFS.includes(r)) }))
    .sort((a, b) => a.id.localeCompare(b.id)),
};
fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, JSON.stringify(manifest));
console.log(`Wrote ${outFile}: ${manifest.projects.length} projects, ${manifest.projects.reduce((n, p) => n + Object.keys(p.refs).length, 0)} refs`);
