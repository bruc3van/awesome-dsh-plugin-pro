#!/usr/bin/env node
// Build or verify data/plugin-selection-meta.json — normalized zh summaries +
// bilingual keywords for AI selection consumption (dsh-market-pro).
// Writes only when meta entries actually change and formats one entry per line
// so Git delta compression stays tight even across daily snapshot refreshes.
import { existsSync, readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const defaultRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');

function clip(s, n) {
  return s.length > n ? s.slice(0, n) : s;
}

export function normalizeSelectionEntry(summary, keywords) {
  if (typeof summary !== 'string' || summary.length < 10) return null;
  const k = (Array.isArray(keywords) ? keywords : [])
    .filter((x) => typeof x === 'string' && x.trim().length > 0)
    .slice(0, 15)
    .map((x) => clip(x.trim(), 50));
  if (k.length < 2) return null;
  return { s: clip(summary, 200), k };
}

function entriesEqual(a, b) {
  if (!a || !b) return false;
  if (a.s !== b.s || a.k.length !== b.k.length) return false;
  for (let i = 0; i < a.k.length; i += 1) {
    if (a.k[i] !== b.k[i]) return false;
  }
  return true;
}

export function formatSelectionMeta(sourceFetchedAt, entries) {
  const sortedEntries = Array.isArray(entries)
    ? [...entries].sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0))
    : Object.entries(entries ?? {}).sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
  const lines = sortedEntries.map(([key, val]) => `${JSON.stringify(key)}:${JSON.stringify(val)}`);
  const body = lines.length > 0 ? `\n${lines.join(',\n')}\n` : '';
  return `{"source_fetched_at":${JSON.stringify(sourceFetchedAt)},"meta":{${body}}}\n`;
}

export function syncSelectionMeta(root = defaultRoot, { checkOnly = false } = {}) {
  const sidecarPath = resolve(root, 'data/plugin-selection-meta.json');
  const curatedPath = resolve(root, 'data/curated.json');
  const snapshotPath = resolve(root, 'data/repositories.json');
  const auditBase = resolve(root, 'Temp/metadata-audit/full-review');

  const existingRows = new Map();
  let existingSourceFetchedAt = null;
  let baseMode = 'empty';
  if (existsSync(sidecarPath)) {
    const existing = JSON.parse(readFileSync(sidecarPath, 'utf8'));
    existingSourceFetchedAt = existing.source_fetched_at ?? null;
    for (const [key, val] of Object.entries(existing.meta ?? {})) {
      const normalized = normalizeSelectionEntry(val?.s, val?.k);
      if (normalized) existingRows.set(key.toLowerCase(), normalized);
    }
    baseMode = 'committed-sidecar';
  }

  const rows = new Map(existingRows);
  const baseCount = rows.size;

  // Fallback historical audit inputs only bootstrap when sidecar is empty.
  if (baseCount === 0 && existsSync(`${auditBase}/selection-metadata-draft.json`)) {
    const draft = JSON.parse(readFileSync(`${auditBase}/selection-metadata-draft.json`, 'utf8'));
    for (const d of draft) {
      const key = d.full_name.toLowerCase();
      if (!rows.has(key)) {
        const normalized = normalizeSelectionEntry(d.summary_zh, d.keywords);
        if (normalized) rows.set(key, normalized);
      }
    }
    if (rows.size > 0) baseMode = 'audit-workspace';
  }

  let overlay = 0;
  if (baseCount === 0 && existsSync(`${auditBase}/decisions-r2`)) {
    for (const f of readdirSync(`${auditBase}/decisions-r2`).sort()) {
      for (const line of readFileSync(`${auditBase}/decisions-r2/${f}`, 'utf8').trim().split('\n')) {
        if (!line.trim()) continue;
        const d = JSON.parse(line);
        const key = d.full_name.toLowerCase();
        if (!rows.has(key)) {
          const normalized = normalizeSelectionEntry(d.summary_zh, d.keywords);
          if (normalized) {
            rows.set(key, normalized);
            overlay += 1;
          }
        }
      }
    }
  }

  let curatedInc = 0;
  const missing = [];
  const mismatched = [];
  try {
    const curated = JSON.parse(readFileSync(curatedPath, 'utf8'));
    for (const [rawKey, val] of Object.entries(curated.selection_metadata ?? {})) {
      const normalized = normalizeSelectionEntry(val?.s, val?.k);
      if (!normalized) continue;
      const key = rawKey.toLowerCase();
      curatedInc += 1;
      const existing = existingRows.get(key);
      if (!existing) missing.push(key);
      else if (!entriesEqual(existing, normalized)) mismatched.push(key);
      rows.set(key, normalized);
    }
  } catch {
    // curated.json optional in isolated fixtures
  }

  const sidecarExists = existsSync(sidecarPath);
  const metaChanged =
    rows.size !== existingRows.size ||
    missing.length > 0 ||
    mismatched.length > 0 ||
    !sidecarExists;

  if (checkOnly) {
    return {
      total: rows.size,
      baseCount,
      baseMode,
      overlay,
      curatedInc,
      missing,
      mismatched,
      sidecarExists,
      changed: metaChanged,
      written: false,
    };
  }

  if (!metaChanged) {
    return {
      total: rows.size,
      baseCount,
      baseMode,
      overlay,
      curatedInc,
      missing,
      mismatched,
      changed: false,
      written: false,
      sourceFetchedAt: existingSourceFetchedAt,
    };
  }

  let sourceFetchedAt = existingSourceFetchedAt;
  try {
    const snapshot = JSON.parse(readFileSync(snapshotPath, 'utf8'));
    sourceFetchedAt = snapshot.fetched_at ?? sourceFetchedAt;
  } catch {
    // snapshot optional in dev
  }

  const sortedEntries = [...rows.entries()].sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
  const out = formatSelectionMeta(sourceFetchedAt, sortedEntries);
  writeFileSync(sidecarPath, out);
  return {
    total: rows.size,
    baseCount,
    baseMode,
    overlay,
    curatedInc,
    missing,
    mismatched,
    changed: true,
    written: true,
    bytes: Buffer.byteLength(out),
    sourceFetchedAt,
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const checkOnly = process.argv.includes('--check');
  const result = syncSelectionMeta(defaultRoot, { checkOnly });
  if (checkOnly) {
    if (!result.sidecarExists || result.missing.length || result.mismatched.length) {
      console.error(
        !result.sidecarExists
          ? 'data/plugin-selection-meta.json is missing — run "node scripts/merge.mjs".'
          : `data/plugin-selection-meta.json is out of sync with curated.selection_metadata ` +
            `(${result.missing.length} missing, ${result.mismatched.length} mismatched) — run "node scripts/merge.mjs".`,
      );
      process.exit(1);
    }
    console.log(`selection-meta is in sync (${result.total} rows, ${result.curatedInc} curated entries checked).`);
  } else if (result.written) {
    console.log(
      `selection-meta: ${result.total} rows (${result.baseMode} base ${result.baseCount}, ` +
        `r2-overlay ${result.overlay}, curated +${result.curatedInc}, ` +
        `+${result.missing.length} added / ${result.mismatched.length} updated), ` +
        `${(result.bytes / 1024 / 1024).toFixed(2)} MB`,
    );
  } else {
    console.log(`selection-meta: ${result.total} rows unchanged — skipped rewrite.`);
  }
}
