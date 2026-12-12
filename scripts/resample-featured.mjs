#!/usr/bin/env node
// Resample data/featured.json from active, direct-install npm-backed market
// plugins ranked by weekly downloads with 10-category balance and per-owner caps.
// Default mode is --dry-run; pass --write to update data/featured.json.
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { readSafeMarketCatalog } from './safe-market-catalog.mjs';
import { cleanText, TEXT_LIMITS } from './market-pool.mjs';

export const DEFAULT_CATEGORY_QUOTAS = Object.freeze({
  'ui-experience': 50,
  'agents-workflows': 48,
  'developer-tools': 46,
  'utilities': 30,
  'media-vision': 30,
  'integrations-sharing': 26,
  'knowledge-research': 24,
  'web-browser': 18,
  'multi-agents': 16,
  'ecosystem-resources': 12,
});

export const DEFAULT_MAX_PER_OWNER = 3;
export const DEFAULT_MAX_PER_OWNER_CATEGORY = 2;

// Repositories excluded from the editorial featured shelf only (catalog and
// market remain unaffected), e.g. duplicates of an already-featured original.
export const FEATURED_EXCLUSIONS = new Set([
  'lhuans/dsh-genui', // duplicate of omdsh-dev/dsh-genui (see 121cd839)
]);

function compareByDownloads(a, b) {
  return (
    ((b.npm_weekly_downloads ?? 0) - (a.npm_weekly_downloads ?? 0)) ||
    ((b.stargazers_count ?? 0) - (a.stargazers_count ?? 0)) ||
    String(b.pushed_at ?? '').localeCompare(String(a.pushed_at ?? '')) ||
    String(a.full_name ?? '').localeCompare(String(b.full_name ?? ''))
  );
}

function ownerOf(fullName) {
  return String(fullName).toLowerCase().split('/')[0];
}

function pickDescription(entry, existingDescriptions, selectionMeta) {
  const key = entry.full_name.toLowerCase();
  const candidates = [
    existingDescriptions?.get?.(key),
    selectionMeta?.get?.(key)?.s,
    entry.description,
  ];
  for (const raw of candidates) {
    if (typeof raw !== 'string') continue;
    const cleaned = cleanText(raw, TEXT_LIMITS.description);
    if (cleaned !== '') return cleaned;
  }
  return '';
}

export function resampleFeatured(
  catalogEntries,
  {
    quotas = DEFAULT_CATEGORY_QUOTAS,
    maxPerOwner = DEFAULT_MAX_PER_OWNER,
    maxPerOwnerCategory = DEFAULT_MAX_PER_OWNER_CATEGORY,
    exclusions = FEATURED_EXCLUSIONS,
    existingDescriptions = new Map(),
    selectionMeta = new Map(),
  } = {},
) {
  const excludedLower = new Set([...exclusions].map((s) => String(s).toLowerCase()));
  const categoryKeys = Object.keys(quotas);
  const eligible = catalogEntries
    .filter((entry) => {
      if (!entry || typeof entry.full_name !== 'string') return false;
      if (entry.archived || entry.disabled) return false;
      if (entry.install_status !== 'command') return false;
      if (!Number.isSafeInteger(entry.npm_weekly_downloads) || entry.npm_weekly_downloads <= 0) return false;
      if (!Object.hasOwn(quotas, entry.category)) return false;
      if (excludedLower.has(entry.full_name.toLowerCase())) return false;
      return true;
    })
    .sort(compareByDownloads);

  const ownerGlobal = new Map();
  const ownerCat = new Map();
  const pickedByCat = new Map(categoryKeys.map((cat) => [cat, []]));
  const pickedKeys = new Set();

  for (const entry of eligible) {
    const key = entry.full_name.toLowerCase();
    if (pickedKeys.has(key)) continue;
    const bucket = pickedByCat.get(entry.category);
    if (bucket.length >= quotas[entry.category]) continue;
    const owner = ownerOf(entry.full_name);
    if ((ownerGlobal.get(owner) ?? 0) >= maxPerOwner) continue;
    const ocKey = `${owner}::${entry.category}`;
    if ((ownerCat.get(ocKey) ?? 0) >= maxPerOwnerCategory) continue;

    pickedKeys.add(key);
    ownerGlobal.set(owner, (ownerGlobal.get(owner) ?? 0) + 1);
    ownerCat.set(ocKey, (ownerCat.get(ocKey) ?? 0) + 1);
    bucket.push(entry);
  }

  // Round-robin interleave across categories so every 10-slot shelf window
  // spans all domains while keeping higher-download picks first within each round.
  const interleaved = [];
  const maxDepth = Math.max(0, ...[...pickedByCat.values()].map((list) => list.length));
  for (let round = 0; round < maxDepth; round += 1) {
    const slice = [];
    for (const cat of categoryKeys) {
      const item = pickedByCat.get(cat)[round];
      if (item) slice.push(item);
    }
    slice.sort(compareByDownloads);
    interleaved.push(...slice);
  }

  const entries = interleaved.map((entry) => ({
    full_name: entry.full_name,
    description: pickDescription(entry, existingDescriptions, selectionMeta),
  }));

  const downloads = interleaved.map((e) => e.npm_weekly_downloads).sort((a, b) => a - b);
  const pct = (p) => (downloads.length ? downloads[Math.min(downloads.length - 1, Math.floor(downloads.length * p))] : 0);
  const categoryStats = Object.fromEntries(
    categoryKeys.map((cat) => {
      const list = pickedByCat.get(cat);
      const dws = list.map((e) => e.npm_weekly_downloads);
      return [
        cat,
        {
          quota: quotas[cat],
          picked: list.length,
          minDw: dws.length ? Math.min(...dws) : 0,
          maxDw: dws.length ? Math.max(...dws) : 0,
        },
      ];
    }),
  );

  return {
    entries,
    selected: interleaved,
    stats: {
      eligibleCount: eligible.length,
      selectedCount: entries.length,
      minDw: downloads[0] ?? 0,
      p25Dw: pct(0.25),
      medianDw: pct(0.5),
      p75Dw: pct(0.75),
      maxDw: downloads.at(-1) ?? 0,
      categoryStats,
    },
  };
}

function todayLocalIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

async function main() {
  const args = process.argv.slice(2);
  const shouldWrite = args.includes('--write');
  const dateArg = args.find((arg) => arg.startsWith('--date='))?.slice('--date='.length);
  const updatedAt = dateArg && /^\d{4}-\d{2}-\d{2}$/.test(dateArg) ? dateArg : todayLocalIso();

  const root = pathToFileURL(`${process.cwd()}/`);
  const [catalog, currentFeatured, selectionMetaRaw] = await Promise.all([
    readSafeMarketCatalog(root),
    readFile(new URL('data/featured.json', root), 'utf8').then(JSON.parse),
    readFile(new URL('data/plugin-selection-meta.json', root), 'utf8').then(JSON.parse).catch(() => ({ meta: {} })),
  ]);

  const existingDescriptions = new Map(
    (currentFeatured.entries ?? []).map((e) => [e.full_name.toLowerCase(), e.description]),
  );
  const selectionMeta = new Map(
    Object.entries(selectionMetaRaw.meta ?? {}).map(([k, v]) => [k.toLowerCase(), v]),
  );

  const result = resampleFeatured(catalog.entries, {
    existingDescriptions,
    selectionMeta,
  });

  const prevSet = new Set((currentFeatured.entries ?? []).map((e) => e.full_name.toLowerCase()));
  const nextSet = new Set(result.entries.map((e) => e.full_name.toLowerCase()));
  const kept = [...nextSet].filter((k) => prevSet.has(k)).length;
  const added = [...nextSet].filter((k) => !prevSet.has(k)).length;
  const removed = [...prevSet].filter((k) => !nextSet.has(k)).length;

  console.log(JSON.stringify({
    mode: shouldWrite ? 'write' : 'dry-run',
    updated_at: updatedAt,
    previousCount: prevSet.size,
    selectedCount: result.stats.selectedCount,
    kept,
    removed,
    added,
    eligibleCount: result.stats.eligibleCount,
    downloads: {
      min: result.stats.minDw,
      p25: result.stats.p25Dw,
      median: result.stats.medianDw,
      p75: result.stats.p75Dw,
      max: result.stats.maxDw,
    },
    categoryStats: result.stats.categoryStats,
  }, null, 2));

  if (shouldWrite) {
    const nextDoc = {
      schema_version: currentFeatured.schema_version ?? 1,
      updated_at: updatedAt,
      title_zh: currentFeatured.title_zh ?? '编辑精选',
      title_en: currentFeatured.title_en ?? "Editor's Picks",
      entries: result.entries,
      expected_repository_count: result.entries.length,
    };
    await writeFile(new URL('data/featured.json', root), `${JSON.stringify(nextDoc, null, 2)}\n`);
    console.log(`Wrote data/featured.json (${result.entries.length} entries, updated_at=${updatedAt}).`);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await main();
}
