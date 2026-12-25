#!/usr/bin/env node

// Validates the schema-3 market catalog the npm feed ships to dsh-market-pro.
// market-v2 has its own validator; this one guards the other artifact, because
// the two feeds read different projections and only a gate on each can keep
// them from drifting. Rules: repository identity, the review gate, every
// market exclusion list (market_exclusions / self), the install_status
// contract, plugin-level copy limits, and the subscription envelope.

import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { categoryKeys } from './categories.mjs';
import { TEXT_LIMITS, cleanText, marketBlockedRepoNames } from './market-pool.mjs';
import { loadState } from './render.mjs';
import {
  buildCompactMarketCatalog,
  buildShardedMarketCatalog,
  decodeShardedMarketEntry,
  readSafeMarketCatalog,
  subscriptionBlockedViolations,
  V5_MAX_CHUNK_BYTES,
  V5_SUBSCRIPTION_PATH,
} from './safe-market-catalog.mjs';

const errors = [];
const warnings = [];

const [catalog, state, indexBytes, packagesData] = await Promise.all([
  readSafeMarketCatalog(new URL('../', import.meta.url)),
  loadState(),
  readFile(new URL('../data/dsh-market-index.json', import.meta.url)).then((buffer) => buffer.byteLength).catch(() => 0),
  readFile(new URL('../data/packages.json', import.meta.url), 'utf8').then(JSON.parse),
]);
const approved = new Set(Object.keys(state.approved).map((key) => key.toLowerCase()));
const approvedDates = new Map(
  Object.entries(state.approved).map(([key, value]) => [key.toLowerCase(), typeof value === 'string' ? value.trim().slice(0, 10) : '']),
);
const blocked = marketBlockedRepoNames(state.curated);
const excluded = new Set(Object.keys(state.curated.excluded_repos || {}).map((key) => key.toLowerCase()));
const excludedIds = new Set(
  Object.keys(state.curated.excluded_repo_ids || {}).map(Number).filter((id) => Number.isInteger(id)),
);
const snapshotIdsBySlug = new Map(
  (state.snapshot.repositories || []).map((repo) => [String(repo.full_name).toLowerCase(), repo.id]),
);
const categories = new Set(categoryKeys);
const SLUG = /^[A-Za-z0-9._-]+\/[A-Za-z0-9._-]+$/;
const STATUSES = new Set(['command', 'manual', 'none']);

if (catalog.schema_version !== 3) errors.push(`schema_version must be 3, got ${JSON.stringify(catalog.schema_version)}`);
if (!Array.isArray(catalog.entries) || catalog.entries.length === 0) errors.push('entries must be a non-empty array');
if (catalog.repository_count !== catalog.entries.length) {
  errors.push(`repository_count ${catalog.repository_count} does not match ${catalog.entries.length} entries`);
}
if (!Array.isArray(catalog.subscription?.plugins) || catalog.subscription.plugins.length === 0) {
  errors.push('subscription.plugins must be a non-empty array');
} else {
  const blockedViolations = subscriptionBlockedViolations(
    catalog.subscription,
    state.curated,
    state.snapshot,
    catalog.featured,
    { approved: state.approved, packages: packagesData },
  );
  for (const violation of blockedViolations.slice(0, 10)) {
    errors.push(`subscription plugin "${violation.plugin}" references ${violation.reason} repository "${violation.repo}" — refresh the official index before publishing`);
  }
}
// The editorial shortlist is an explicit endorsement shelf: a pick may be a
// repository the market rows exclude (the subscription marks such picks
// `featured` too), so membership in entries[] is not required. Identity and
// copy still have to be sane.
if (catalog.featured !== undefined) {
  const featured = catalog.featured;
  if (featured === null || typeof featured !== 'object' || Array.isArray(featured)) errors.push('featured must be an object when present');
  else {
    if (!Array.isArray(featured.entries) || featured.entries.length === 0) errors.push('featured.entries must be a non-empty array');
    else {
      const seenFeatured = new Set();
      for (const [index, entry] of featured.entries.entries()) {
        const where = `featured.entries[${index}]`;
        const slug = typeof entry?.full_name === 'string' ? entry.full_name : '';
        if (!SLUG.test(slug)) errors.push(`${where}: full_name must match owner/name`);
        else if (seenFeatured.has(slug.toLowerCase())) errors.push(`${where}: duplicate pick ${slug}`);
        seenFeatured.add(slug.toLowerCase());
        if (typeof entry?.description !== 'string' || entry.description.trim() === '') errors.push(`${where}: description must not be empty`);
        else if (entry.description !== cleanText(entry.description, TEXT_LIMITS.description)) errors.push(`${where}: description is not folded/capped`);
      }
    }
    for (const field of ['title_zh', 'title_en']) {
      if (featured[field] !== undefined && (typeof featured[field] !== 'string' || featured[field] !== cleanText(featured[field], TEXT_LIMITS.title))) {
        errors.push(`featured.${field} must be a folded string within the title cap`);
      }
    }
    if (featured.updated_at !== undefined && !/^\d{4}-\d{2}-\d{2}$/.test(String(featured.updated_at))) errors.push('featured.updated_at must be YYYY-MM-DD');
  }
}

if (catalog.ecosystem !== undefined) {
  const eco = catalog.ecosystem;
  if (eco === null || typeof eco !== 'object' || Array.isArray(eco)) errors.push('ecosystem must be an object when present');
  else {
    if (eco.schema_version !== 1) errors.push(`ecosystem.schema_version must be 1, got ${JSON.stringify(eco.schema_version)}`);
    for (const field of ['title_zh', 'title_en']) {
      if (typeof eco[field] !== 'string' || eco[field].trim() === '' || eco[field] !== cleanText(eco[field], TEXT_LIMITS.title)) {
        errors.push(`ecosystem.${field} must be a non-empty folded string within the title cap`);
      }
    }
    const ecoCats = new Set();
    if (!Array.isArray(eco.categories) || eco.categories.length === 0) errors.push('ecosystem.categories must be a non-empty array');
    else {
      for (const [index, cat] of eco.categories.entries()) {
        const id = typeof cat?.id === 'string' ? cat.id : '';
        if (!/^[a-z0-9][a-z0-9-]{0,31}$/.test(id)) errors.push(`ecosystem.categories[${index}]: invalid id ${JSON.stringify(id)}`);
        else if (ecoCats.has(id)) errors.push(`ecosystem.categories[${index}]: duplicate id ${id}`);
        ecoCats.add(id);
        for (const field of ['zh', 'en']) {
          if (typeof cat?.[field] !== 'string' || !cat[field].trim() || cat[field] !== cleanText(cat[field], TEXT_LIMITS.title)) {
            errors.push(`ecosystem.categories[${index}].${field} must be a non-empty folded string`);
          }
        }
      }
    }
    if (!Array.isArray(eco.entries) || eco.entries.length === 0) errors.push('ecosystem.entries must be a non-empty array');
    else {
      const seenEco = new Set();
      for (const [index, entry] of eco.entries.entries()) {
        const where = `ecosystem.entries[${index}]`;
        const slug = typeof entry?.full_name === 'string' ? entry.full_name : '';
        const lowerSlug = slug.toLowerCase();
        if (!SLUG.test(slug)) errors.push(`${where}: full_name must match owner/name`);
        else if (seenEco.has(lowerSlug)) errors.push(`${where}: duplicate entry ${slug}`);
        seenEco.add(lowerSlug);
        if (!ecoCats.has(entry?.category)) errors.push(`${where}: unknown category ${JSON.stringify(entry?.category)}`);
        for (const [field, limit] of [
          ['role_zh', TEXT_LIMITS.title],
          ['role_en', TEXT_LIMITS.title],
          ['summary_zh', TEXT_LIMITS.description],
          ['summary_en', TEXT_LIMITS.description],
        ]) {
          if (typeof entry?.[field] !== 'string' || entry[field].trim() === '' || entry[field] !== cleanText(entry[field], limit)) {
            errors.push(`${where}: ${field} must be a non-empty folded string within limit`);
          }
        }
        if (!Number.isSafeInteger(entry?.stars) || entry.stars < 0) errors.push(`${where}: stars must be a non-negative integer`);
        for (const field of ['homepage', 'icon']) {
          const value = entry?.[field];
          if (value === undefined) continue;
          let valid = false;
          try {
            const parsedUrl = new URL(value);
            valid = typeof value === 'string' && parsedUrl.protocol === 'https:' && parsedUrl.hostname !== '' && !parsedUrl.username && !parsedUrl.password;
          } catch {}
          if (!valid) errors.push(`${where}: ${field} must be a valid https URL`);
        }
        if (entry?.pushed_at !== undefined && !/^\d{4}-\d{2}-\d{2}$/.test(String(entry.pushed_at))) {
          errors.push(`${where}: pushed_at must be YYYY-MM-DD`);
        }
        if (entry?.platforms !== undefined) {
          if (!Array.isArray(entry.platforms) || entry.platforms.some((p) => typeof p !== 'string' || !p.trim())) {
            errors.push(`${where}: platforms must be an array of non-empty strings`);
          }
        }
        if (entry?.notice !== undefined) {
          if (entry.notice?.level !== 'warning' && entry.notice?.level !== 'info') errors.push(`${where}: notice.level must be warning or info`);
          for (const field of ['zh', 'en']) {
            const val = entry.notice?.[field];
            if (typeof val !== 'string' || !val.trim() || val !== cleanText(val, TEXT_LIMITS.description)) {
              errors.push(`${where}: notice.${field} must be a non-empty folded string`);
            }
          }
        }
        if (excluded.has(lowerSlug) || excludedIds.has(snapshotIdsBySlug.get(lowerSlug))) {
          warnings.push(`${where}: ${slug} is on excluded_repos / excluded_repo_ids`);
        }
        if (!snapshotIdsBySlug.has(lowerSlug)) {
          warnings.push(`${where}: ${slug} is absent from data/repositories.json (using manual metadata fallback)`);
        }
      }
    }
    if (eco.updated_at !== undefined && !/^\d{4}-\d{2}-\d{2}$/.test(String(eco.updated_at))) errors.push('ecosystem.updated_at must be YYYY-MM-DD');
  }
}

const seen = new Set();
const counts = { command: 0, manual: 0, none: 0 };
for (const [index, row] of catalog.entries.entries()) {
  const where = `entries[${index}]`;
  if (row === null || typeof row !== 'object' || Array.isArray(row)) {
    errors.push(`${where} is not an object`);
    continue;
  }
  if (typeof row.full_name !== 'string' || !SLUG.test(row.full_name)) {
    errors.push(`${where}: full_name must match owner/name, got ${JSON.stringify(row.full_name)}`);
    continue;
  }
  const lower = row.full_name.toLowerCase();
  if (seen.has(lower)) errors.push(`${where}: duplicate repository ${row.full_name}`);
  seen.add(lower);
  if (!approved.has(lower)) errors.push(`${where}: "${row.full_name}" is not in data/approved.json — the market is review-gated`);
  else {
    const expectedAddedAt = approvedDates.get(lower) ?? '';
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(row.added_at ?? '')) || row.added_at !== expectedAddedAt) {
      errors.push(`${where}: added_at ${JSON.stringify(row.added_at)} disagrees with data/approved.json (${JSON.stringify(expectedAddedAt)})`);
    }
  }
  if (excluded.has(lower)) errors.push(`${where}: "${row.full_name}" is in curated.json excluded_repos`);
  if (blocked.has(lower)) errors.push(`${where}: "${row.full_name}" is on a market exclusion list (market_exclusions / self)`);
  const repoId = row.id ?? snapshotIdsBySlug.get(lower);
  if (excludedIds.has(repoId)) errors.push(`${where}: id ${repoId} is in curated.json excluded_repo_ids`);
  if (!categories.has(row.category)) errors.push(`${where}: category ${JSON.stringify(row.category)} is not a valid category key`);
  if (!STATUSES.has(row.install_status)) {
    errors.push(`${where}: install_status ${JSON.stringify(row.install_status)} is not command/manual/none`);
  } else {
    counts[row.install_status] += 1;
    const packages = row.packages;
    if (row.install_status === 'none' && packages !== undefined) errors.push(`${where}: install_status none but packages is present`);
    if (row.install_status !== 'none') {
      if (packages === undefined) errors.push(`${where}: install_status ${row.install_status} but packages is missing`);
      else if (packages.mode !== row.install_status) {
        errors.push(`${where}: packages.mode ${JSON.stringify(packages.mode)} disagrees with install_status ${row.install_status}`);
      } else if (row.install_status === 'command' && (!Array.isArray(packages.targets) || packages.targets.length === 0)) {
        errors.push(`${where}: command install carries no targets`);
      }
      if (packages.verification !== undefined) errors.push(`${where}: packages.verification must stay in packages.json, not the catalog`);
      for (const [targetIndex, target] of (Array.isArray(packages.targets) ? packages.targets : []).entries()) {
        if (target?.source !== undefined || target?.command !== undefined) {
          errors.push(`${where}: packages.targets[${targetIndex}] must be lean (source/command stay in packages.json)`);
        }
      }
    }
  }
  for (const [field, limit] of [['description', TEXT_LIMITS.description], ['title_zh', TEXT_LIMITS.title],
    ['title_en', TEXT_LIMITS.title], ['description_en', TEXT_LIMITS.description]]) {
    const value = row[field];
    if (value === undefined) continue;
    if (typeof value !== 'string' || value.trim() === '') {
      errors.push(`${where}: ${field} must be a non-empty string when present`);
      continue;
    }
    if (value !== cleanText(value, limit)) errors.push(`${where}: ${field} is not folded/capped like the wire pass`);
  }
  // Nothing but the subscription copy may leak markup into a card title.
  for (const field of ['title_zh', 'title_en']) {
    if (typeof row[field] === 'string' && /[<>\u0000-\u001f]/.test(row[field])) errors.push(`${where}: ${field} contains markup or control characters`);
  }
}

// Validate the compact schema-4 projection alongside schema 3.
const compactCatalog = buildCompactMarketCatalog(catalog);
if (compactCatalog.schema_version !== 4) {
  errors.push(`compact schema_version must be 4, got ${JSON.stringify(compactCatalog.schema_version)}`);
}
if (!Array.isArray(compactCatalog.category_table) || compactCatalog.category_table.length === 0) {
  errors.push('compact catalog category_table must be non-empty');
}
if (compactCatalog.entries.length !== catalog.entries.length) {
  errors.push(`compact catalog entries (${compactCatalog.entries.length}) disagree with schema-3 entries (${catalog.entries.length})`);
} else {
  for (let i = 0; i < catalog.entries.length; i += 1) {
    if (compactCatalog.entries[i].a !== catalog.entries[i].added_at) {
      errors.push(`compact entries[${i}].a (${JSON.stringify(compactCatalog.entries[i].a)}) disagrees with schema-3 added_at (${JSON.stringify(catalog.entries[i].added_at)})`);
      break;
    }
    const expectedDw = Number.isSafeInteger(catalog.entries[i].npm_weekly_downloads) && catalog.entries[i].npm_weekly_downloads > 0
      ? catalog.entries[i].npm_weekly_downloads
      : undefined;
    const expectedDm = expectedDw !== undefined &&
      Number.isSafeInteger(catalog.entries[i].npm_weekly_downloads_mirror) &&
      catalog.entries[i].npm_weekly_downloads_mirror > 0
      ? catalog.entries[i].npm_weekly_downloads_mirror
      : undefined;
    if (compactCatalog.entries[i].dw !== expectedDw || compactCatalog.entries[i].dm !== expectedDm) {
      errors.push(`compact entries[${i}] dw/dm disagrees with schema-3 npm_weekly_downloads`);
      break;
    }
    if (expectedDm !== undefined && expectedDm > expectedDw) {
      errors.push(`compact entries[${i}].dm (${expectedDm}) exceeds dw (${expectedDw})`);
      break;
    }
  }
}

// The CDN serves each file uncompressed to its per-file cap (jsDelivr is
// documented at 20 MB, measured at 50 MiB; unpkg mirrors are less predictable),
// so the shipped payload gets an explicit byte budget. The legacy schema-3
// file was retired on 2026-11-22 (its projection crossed the 24 MB ceiling —
// AGENTS.md); only the compact schema-4 feed ships.
// Temporary transition buffer through 2027-01-31 while Schema 5 sharding rolls
// out across dsh-market-pro and dsh-market-pro.com; warn at 20 MB and cap at
// 24 MB so daily publication does not halt mid-migration.
const compactBytes = Buffer.byteLength(`${JSON.stringify(compactCatalog)}\n`, 'utf8');
const WARN_BYTES = 20 * 1000 * 1000;
const MAX_BYTES = 24 * 1000 * 1000;
if (compactBytes > MAX_BYTES) {
  errors.push(`compact market-catalog-v4.json is ${compactBytes} bytes — over the ${MAX_BYTES}-byte CDN cap; split or slim it before publishing`);
} else if (compactBytes > WARN_BYTES) {
  warnings.push(`compact market-catalog-v4.json is ${compactBytes} bytes — past the ${WARN_BYTES}-byte warning line`);
}
if (indexBytes > 0) {
  const INDEX_LIMIT = 5 * 1024 * 1024;
  const ratio = indexBytes / INDEX_LIMIT;
  if (ratio > 0.9) warnings.push(`subscription index is ${indexBytes} bytes — ${Math.round(ratio * 100)}% of the gateway's 5 MiB limit`);
}

// Validate the sharded schema-5 projection alongside schema 4.
const sharded = buildShardedMarketCatalog(catalog);
if (sharded.manifest.schema_version !== 5) {
  errors.push(`sharded schema_version must be 5, got ${JSON.stringify(sharded.manifest.schema_version)}`);
}
if (sharded.manifest.subscription_path !== V5_SUBSCRIPTION_PATH) {
  errors.push(`sharded subscription_path must be ${V5_SUBSCRIPTION_PATH}`);
}
if (!Array.isArray(sharded.chunks) || sharded.chunks.length === 0) {
  errors.push('sharded catalog must contain at least one chunk');
}
let shardedEntriesTotal = 0;
let maxChunkBytes = 0;
let shardedTotalBytes = Buffer.byteLength(`${JSON.stringify(sharded.manifest)}\n`, 'utf8');
const decodedBySlug = new Map();
for (const chunk of sharded.chunks) {
  shardedTotalBytes += chunk.bytes;
  if (chunk.bytes > maxChunkBytes) maxChunkBytes = chunk.bytes;
  if (chunk.bytes > V5_MAX_CHUNK_BYTES) {
    errors.push(`sharded chunk ${chunk.id} is ${chunk.bytes} bytes — exceeds the ${V5_MAX_CHUNK_BYTES}-byte chunk cap`);
  }
  const actualSha = createHash('sha256').update(chunk.body, 'utf8').digest('hex');
  if (actualSha !== chunk.sha256) {
    errors.push(`sharded chunk ${chunk.id} sha256 mismatch`);
  }
  const parsed = JSON.parse(chunk.body);
  if (!Array.isArray(parsed.entries) || parsed.entries.length !== chunk.count) {
    errors.push(`sharded chunk ${chunk.id} entry count mismatch`);
    continue;
  }
  shardedEntriesTotal += parsed.entries.length;
  for (const entry of parsed.entries) {
    const decoded = decodeShardedMarketEntry(entry, sharded.manifest);
    decodedBySlug.set(decoded.n.toLowerCase(), decoded);
  }
}
if (shardedEntriesTotal !== compactCatalog.entries.length) {
  errors.push(`sharded catalog entries (${shardedEntriesTotal}) disagree with schema-4 entries (${compactCatalog.entries.length})`);
} else {
  for (const row of compactCatalog.entries) {
    const decoded = decodedBySlug.get(row.n.toLowerCase());
    if (!decoded || JSON.stringify(decoded) !== JSON.stringify(row)) {
      errors.push(`sharded round-trip mismatch for ${row.n}`);
      break;
    }
  }
}

if (errors.length) {
  console.error(`data/market-catalog.json failed validation with ${errors.length} problem(s):\n`);
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}
for (const warning of warnings) console.warn(`  ⚠ ${warning}`);

const total = catalog.entries.length;
console.log(
  `market catalog is valid — ${total} repositories ` +
    `(${counts.command} installable, ${counts.manual} manual, ${counts.none} catalog-only), ` +
    `${catalog.subscription.plugins.length} subscription plugins, ` +
    `v4=${(compactBytes / 1e6).toFixed(2)} MB, ` +
    `v5=${(shardedTotalBytes / 1e6).toFixed(2)} MB across ${sharded.chunks.length} chunks (max ${(maxChunkBytes / 1e6).toFixed(2)} MB), ` +
    `snapshot ${catalog.source_fetched_at}.`,
);
