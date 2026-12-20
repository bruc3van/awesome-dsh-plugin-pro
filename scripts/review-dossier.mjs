#!/usr/bin/env node

// Build COMPACT review dossiers for the pending review queue.
//
// The old ad-hoc pre-fetch stored the full README twice (once as `readme`, once
// inside `manifests["README.md"]`), the whole package.json and up to 400 tree
// entries. That is ~19k chars per repository and is read into the reviewing
// agent's context for every repo, even for simple UI themes. This script keeps
// the evidence that matters and turns the rest into pointers:
//   - README: head 1200 chars + all headings + install / safety keyword hits
//     taken from the WHOLE README (not a blind 2000-char truncation);
//   - manifests: package.json whitelist (name/version/description/dsh/engines/
//     repository/bin) + cordis.patch.yml text;
//   - tree: top-level entries and manifest paths only.
// A reviewer can always fetch the full README/source when a safety keyword or
// an unclear verdict needs it. See data/review/README.md "审核上下文预算".
//
// Usage:
//   node scripts/review-dossier.mjs [--out Temp/review-dossiers]
//        [--limit N] [--batch-size 16] [--from-file names.txt]
//        [--concurrency 4]
//
// Auth: GITHUB_TOKEN / GH_TOKEN, falling back to `gh auth token`.
// Writes: <out>/data/<owner>__<repo>.json, <out>/chunks/batch-NN.txt,
//         <out>/index.json. No curation data is written.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

export const INSTALL_RE = /dsh\s+plugin|plugin_manager|npm\s+(?:i|install|add)|pnpm\s+(?:i|add|install)|yarn\s+add|bun\s+add|pip\s+install|git\s+clone|https?:\/\/\S+\.(?:tgz|zip)\b|github:[^\s`)]+|##+\s*(?:安装|install)|\b安装\b|\binstall\b/i;
export const SAFETY_RE = /llm\/stream|adapterStream|globalThis\.fetch|app\.asar|danger-full-access|approval|auto[- ]?approv|sandbox(?:Policy)?|permissionPreset|权限|沙箱|审批|自动放行|绕过|bypass|monkey[- ]?patch|deriveMessages|agent-loop|install\.ps1|install\.sh|setup\.ps1|preinstall|postinstall|child_process|spawn\s*\(|注入|inject|intercept|hook|改写|补丁|\bpatch\b/i;

const MANIFEST_RE = /^(?:.+?\/)?(package\.json|cordis\.patch\.ya?ml|cordis\.ya?ml|dsh\.plugin\.json|plugin\.json|manifest\.json)$/;
const MANIFEST_NAMES = ['package.json', 'cordis.patch.yml', 'cordis.patch.yaml', 'cordis.yml', 'dsh.plugin.json', 'plugin.json', 'manifest.json'];

/** Collect lines matching `re` with one context line, taken from the whole README. */
export function collectContextLines(text, re, { maxChars = 2200, maxHits = 60 } = {}) {
  const lines = String(text || '').split(/\r?\n/);
  const selected = new Set();
  let hits = 0;
  for (let i = 0; i < lines.length; i++) {
    re.lastIndex = 0;
    if (!re.test(lines[i])) continue;
    hits += 1;
    for (let j = Math.max(0, i - 1); j <= Math.min(lines.length - 1, i + 1); j++) selected.add(j);
    if (hits >= maxHits) break;
  }
  let out = '';
  let prev = -2;
  for (const idx of [...selected].sort((a, b) => a - b)) {
    if (idx > prev + 1) out += '…\n';
    const line = lines[idx].slice(0, 400);
    if (out.length + line.length + 1 > maxChars) break;
    out += `${line}\n`;
    prev = idx;
  }
  return out.trimEnd();
}

export function safetyTerms(text) {
  const found = [];
  const seen = new Set();
  for (const m of String(text || '').matchAll(/llm\/stream|adapterStream|globalThis\.fetch|app\.asar|danger-full-access|approval|auto[- ]?approv|sandbox(?:Policy)?|permissionPreset|monkey[- ]?patch|deriveMessages|agent-loop|install\.ps1|install\.sh|setup\.ps1|preinstall|postinstall|child_process|spawn\s*\(|inject|intercept|hook|bypass|bypass|绕过|沙箱|审批|自动放行|补丁|改写|注入/gi)) {
    const term = m[0].toLowerCase();
    if (!seen.has(term)) { seen.add(term); found.push(term); }
  }
  return found;
}

export function headingsOf(text) {
  return String(text || '')
    .split(/\r?\n/)
    .filter((line) => /^#{1,6}\s+\S/.test(line))
    .map((line) => line.replace(/\s+#+\s*$/, '').trim())
    .slice(0, 60);
}

/** Turn a full README into a bounded, loss-conscious summary. */
export function summarizeReadme(text) {
  const raw = String(text || '');
  return {
    chars: raw.length,
    head: raw.slice(0, 1200),
    headings: headingsOf(raw),
    install_excerpt: collectContextLines(raw, INSTALL_RE, { maxChars: 2000 }),
    safety_excerpt: collectContextLines(raw, SAFETY_RE, { maxChars: 2200 }),
    safety_terms: safetyTerms(raw),
    note: 'Summary only: head + all headings + keyword hits from the WHOLE README. Fetch the full README before judging anything safety-related or unclear.',
  };
}

export function summarizePackageJson(raw) {
  try {
    const json = JSON.parse(raw);
    const keep = {};
    for (const key of ['name', 'version', 'description', 'dsh', 'engines', 'repository', 'bin', 'main', 'exports']) {
      if (json[key] !== undefined) keep[key] = json[key];
    }
    return keep;
  } catch {
    return { _unparsed_head: String(raw).slice(0, 600) };
  }
}

function pickManifest(path, text) {
  return path.endsWith('package.json') ? summarizePackageJson(text) : String(text).slice(0, 1800);
}

export function summarizeTree(tree) {
  const entries = Array.isArray(tree?.tree) ? tree.tree : [];
  const top = entries
    .filter((e) => e.path && !e.path.includes('/'))
    .slice(0, 60)
    .map((e) => (e.type === 'tree' ? `${e.path}/` : e.path));
  const focus = entries
    .filter((e) => e.type === 'blob' && (MANIFEST_RE.test(e.path) || /^README/i.test(e.path.split('/').pop() ?? '')))
    .map((e) => e.path)
    .slice(0, 30);
  return { file_count: entries.length, truncated: Boolean(tree?.truncated), top, focus };
}

function arg(name, fallback) {
  const at = process.argv.indexOf(name);
  return at >= 0 && process.argv[at + 1] !== undefined ? process.argv[at + 1] : fallback;
}

function getToken() {
  if (process.env.GITHUB_TOKEN) return process.env.GITHUB_TOKEN;
  if (process.env.GH_TOKEN) return process.env.GH_TOKEN;
  try { return execFileSync('gh', ['auth', 'token'], { encoding: 'utf8' }).trim(); } catch { return ''; }
}

async function fetchApi(path, { token, raw = false, method = 'GET' } = {}) {
  const headers = { Accept: raw ? 'application/vnd.github.raw' : 'application/vnd.github+json', 'User-Agent': 'dsh-review-dossier' };
  if (token) headers.Authorization = `Bearer ${token}`;
  for (let attempt = 0; attempt < 3; attempt++) {
    const res = await fetch(`https://api.github.com${path}`, { method, headers, redirect: 'follow' });
    if (res.status === 404) return { status: 404 };
    if (res.status === 403 || res.status === 429) {
      const reset = Number(res.headers.get('x-ratelimit-reset')) * 1000;
      const wait = Math.min(Math.max(reset - Date.now() + 1000, 2000), 15000);
      if (attempt < 2) { await new Promise((r) => setTimeout(r, wait)); continue; }
    }
    if (!res.ok) return { status: res.status };
    return { status: res.status, body: raw ? await res.text() : await res.json() };
  }
  return { status: 0 };
}

async function plainFetch(url) {
  for (let attempt = 0; attempt < 2; attempt++) {
    const res = await fetch(url, { headers: { 'User-Agent': 'dsh-review-dossier' }, redirect: 'follow' });
    if (res.status === 404) return null;
    if (res.ok) return await res.text();
  }
  return null;
}

export async function buildDossier(item, { token, fetchImpl = fetchApi, getTokenFn = getToken } = {}) {
  const slug = item.full_name;
  const d = {
    repo: slug,
    meta: {
      description: item.description ?? null,
      language: item.language ?? null,
      stars: item.stargazers_count ?? null,
      forks: item.forks_count ?? null,
      license: item.license ?? null,
      created_at: item.created_at ?? null,
      pushed_at: item.pushed_at ?? null,
      topics: item.topics ?? [],
      first_seen: item.first_seen ?? null,
    },
  };
  const tk = token ?? getTokenFn();
  const repo = await fetchImpl(`/repos/${slug}`, { token: tk });
  if (repo.status !== 200) { d.status = repo.status || 0; return d; }
  d.status = 200;
  const r = repo.body;
  d.gh = {
    id: r.id, default_branch: r.default_branch, archived: r.archived, disabled: r.disabled,
    fork: r.fork, size: r.size, stars: r.stargazers_count, forks: r.forks_count,
    subscribers: r.subscribers_count, open_issues: r.open_issues_count,
    created_at: r.created_at, pushed_at: r.pushed_at, homepage: r.homepage ?? null, topics: r.topics ?? [],
  };
  const readme = await fetchImpl(`/repos/${slug}/readme`, { token: tk, raw: true });
  const readmeText = readme.status === 200 && typeof readme.body === 'string' ? readme.body : '';
  d.readme = summarizeReadme(readmeText);
  d.readme.url = `https://github.com/${slug}#readme`;

  const branch = r.default_branch || 'main';
  const tree = await fetchImpl(`/repos/${slug}/git/trees/${encodeURIComponent(branch)}?recursive=1`, { token: tk });
  d.tree = tree.status === 200 ? summarizeTree(tree.body) : { file_count: 0, top: [], focus: [], error: tree.status };

  d.manifests = {};
  let manifestCount = 0;
  for (const path of (d.tree.focus || []).filter((p) => MANIFEST_RE.test(p)).slice(0, 8)) {
    if (manifestCount >= 6) break;
    if (path.length > 200) continue;
    const raw = await plainFetch(`https://raw.githubusercontent.com/${slug}/${branch}/${path.split('/').map(encodeURIComponent).join('/')}`);
    if (raw !== null) {
      d.manifests[path] = pickManifest(path, raw);
      manifestCount += 1;
    }
  }
  return d;
}

function normaliseInput(raw) {
  if (raw && typeof raw === 'object' && raw.full_name) return raw;
  return null;
}

async function main() {
  const out = resolve(ROOT, arg('--out', 'Temp/review-dossiers'));
  const limit = Number(arg('--limit', '0')) || Infinity;
  const batchSize = Number(arg('--batch-size', '16')) || 16;
  const concurrency = Math.max(1, Number(arg('--concurrency', '4')) || 4);
  const fromFile = arg('--from-file', '');
  const pending = JSON.parse(readFileSync(resolve(ROOT, 'data/review/pending.json'), 'utf8'));
  let queue = Array.isArray(pending.pending) ? pending.pending : [];
  if (fromFile) {
    const names = readFileSync(resolve(ROOT, fromFile), 'utf8').split('\n').map((s) => s.trim()).filter(Boolean);
    const snap = existsSync(resolve(ROOT, 'data/repositories.json'))
      ? JSON.parse(readFileSync(resolve(ROOT, 'data/repositories.json'), 'utf8')).repositories ?? []
      : [];
    const byName = new Map(snap.map((r) => [String(r.full_name).toLowerCase(), r]));
    queue = names.map((name) => byName.get(name.toLowerCase()) ?? { full_name: name });
  }
  queue = queue.slice(0, limit);
  mkdirSync(resolve(out, 'data'), { recursive: true });
  mkdirSync(resolve(out, 'chunks'), { recursive: true });
  let next = 0;
  let ok = 0, failed = 0;
  const token = getToken();
  await Promise.all(Array.from({ length: concurrency }, async () => {
    while (true) {
      const i = next++;
      if (i >= queue.length) break;
      const item = queue[i];
      let d;
      try { d = await buildDossier(item, { token }); } catch (error) { d = { repo: item.full_name, status: 0, error: error.message }; }
      writeFileSync(resolve(out, 'data', item.full_name.replace('/', '__') + '.json'), JSON.stringify(d, null, 1) + '\n');
      if (d.status === 200) ok++; else failed++;
      if ((i + 1) % 20 === 0) console.error(`progress ${i + 1}/${queue.length} (${ok} ok, ${failed} failed)`);
    }
  }));
  for (let i = 0, n = 1; i < queue.length; i += batchSize, n++) {
    writeFileSync(resolve(out, 'chunks', `batch-${String(n).padStart(2, '0')}.txt`), queue.slice(i, i + batchSize).map((x) => x.full_name).join('\n') + '\n');
  }
  let size = 0;
  for (const item of queue) {
    const p = resolve(out, 'data', item.full_name.replace('/', '__') + '.json');
    if (existsSync(p)) size += readFileSync(p, 'utf8').length;
  }
  writeFileSync(resolve(out, 'index.json'), JSON.stringify({ generated_at: new Date().toISOString(), total: queue.length, ok, failed, avg_dossier_chars: Math.round(size / Math.max(1, queue.length)) }, null, 2) + '\n');
  console.log(`review dossiers: ${queue.length} (${ok} ok, ${failed} failed) → ${out}`);
  console.log(`avg dossier: ${Math.round(size / Math.max(1, queue.length))} chars; chunks of ${batchSize} written to ${out}/chunks`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  await main();
}
