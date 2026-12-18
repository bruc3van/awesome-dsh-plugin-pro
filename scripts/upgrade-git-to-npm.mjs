#!/usr/bin/env node
// Upgrade single-package GitHub mappings in data/packages.json to npm targets
// when the repository later publishes a verified npm package whose registry
// `repository` field points back to the exact same GitHub repository.
//
// Dry-run by default; pass `--apply` to update data/packages.json in place.
// Safe by construction:
//   - Only inspects active (90-day push gate) command-mode entries with one
//     bare `github:owner/repo` target (no `#path:` monorepos).
//   - Requires root `package.json` to be non-private and the published npm
//     packument's `repository` field to match this exact slug.
//   - Records `status: 'repo-fallback'` + `verified_via: 'manifest@package.json (npm upgrade)'`
//     so Monday's reverify-packages.mjs validates registry existence without
//     false-failing if the author has not updated their README yet.
import { readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { canonicalNpmSpec, npmRepositorySlug } from './catalog-mapping-rules.mjs'
import { mappingGate } from './mapping-gate.mjs'
import { installRef } from './readme-install.mjs'

const NPM_PACKAGE_NAME = /^(?:@[a-z0-9._-]+\/[a-z0-9._-]+|[a-z0-9][a-z0-9._-]*)$/
const CONCURRENCY = 8

/** Whether a `packages.json` entry is eligible for 1-to-1 Git -> npm upgrade. */
export function isGitUpgradeCandidate(slug, record, repo, snapshotFetchedAt) {
  if (!record || typeof record !== 'object') return false
  if ((record.install_mode ?? 'command') !== 'command') return false
  if (!Array.isArray(record.packages) || record.packages.length !== 1) return false
  const source = String(record.packages[0]?.source ?? '')
  if (!source.startsWith('github:') || source.slice(7).toLowerCase() !== slug.toLowerCase()) return false
  if (!repo || repo.archived || repo.disabled) return false
  const gate = mappingGate(repo, snapshotFetchedAt)
  return gate.ok === true
}

/**
 * Select and prioritize upgrade candidates: repos pushed after their last
 * `verified_date` first, then by stars descending.
 */
export function selectGitUpgradeCandidates(packagesData, snapshot, { limit = 150, only = new Set() } = {}) {
  const snapshotFetchedAt = snapshot?.fetched_at ?? ''
  const repoBySlug = new Map(
    (snapshot?.repositories ?? []).map((repo) => [String(repo.full_name).toLowerCase(), repo]),
  )
  const candidates = []
  for (const [rawSlug, record] of Object.entries(packagesData?.entries ?? {})) {
    const slug = rawSlug.toLowerCase()
    if (only.size > 0 && !only.has(slug)) continue
    const repo = repoBySlug.get(slug)
    if (!isGitUpgradeCandidate(slug, record, repo, snapshotFetchedAt)) continue
    const pushedDay = typeof repo.pushed_at === 'string' ? repo.pushed_at.slice(0, 10) : ''
    const verifiedDay = typeof record.verified_date === 'string' ? record.verified_date.slice(0, 10) : ''
    const pushedSinceVerified = pushedDay !== '' && (verifiedDay === '' || pushedDay > verifiedDay)
    candidates.push({
      slug,
      key: rawSlug,
      record,
      stars: Number.isFinite(repo.stargazers_count) ? repo.stargazers_count : 0,
      defaultBranch: repo.default_branch || 'main',
      pushedSinceVerified,
    })
  }
  candidates.sort((a, b) =>
    Number(b.pushedSinceVerified) - Number(a.pushedSinceVerified) ||
    b.stars - a.stars ||
    a.slug.localeCompare(b.slug, 'en'),
  )
  return candidates.slice(0, limit)
}

/** Build the upgraded `packages.json` entry preserving profile and metadata. */
export function buildUpgradedRecord(record, packageName, today) {
  if (!Array.isArray(record.packages) || record.packages.length !== 1) {
    throw new Error('A GitHub-to-npm upgrade requires exactly one package mapping')
  }
  const canonical = canonicalNpmSpec(packageName)
  const existingProfile = String(record.packages?.[0]?.profile || 'web')
  const upgradedPkg = {
    profile: existingProfile,
    source: `npm:${canonical}`,
    command: `dsh plugin --profile ${existingProfile} add ${canonical}`,
    install: installRef(`npm:${canonical}`),
  }
  return {
    ...record,
    packages: [upgradedPkg],
    status: 'repo-fallback',
    verified_date: today,
    verified_via: 'manifest@package.json (npm upgrade)',
    verified_by: 'ci-auto',
  }
}

/** Check whether `slug`'s root `package.json` points to a published npm package owned by `slug`. */
export async function probeNpmUpgrade(candidate, fetcher = fetch, { timeoutMs = 12_000 } = {}) {
  const manifestUrl = `https://raw.githubusercontent.com/${candidate.slug}/${encodeURIComponent(candidate.defaultBranch)}/package.json`
  let manifest
  try {
    const res = await fetcher(manifestUrl, { signal: AbortSignal.timeout(timeoutMs) })
    if (!res.ok) return { upgraded: false, reason: `manifest HTTP ${res.status}` }
    manifest = await res.json()
  } catch (error) {
    return { upgraded: false, reason: `manifest fetch failed: ${error?.message ?? error}` }
  }
  if (!manifest || typeof manifest !== 'object' || manifest.private === true) {
    return { upgraded: false, reason: 'package.json is private or invalid' }
  }
  const rawName = typeof manifest.name === 'string' ? manifest.name.trim() : ''
  if (!NPM_PACKAGE_NAME.test(rawName)) {
    return { upgraded: false, reason: 'invalid or missing npm package name' }
  }

  const registryUrl = `https://registry.npmjs.org/${encodeURIComponent(rawName)}`
  let packument
  try {
    const res = await fetcher(registryUrl, {
      signal: AbortSignal.timeout(timeoutMs),
      headers: { accept: 'application/json' },
    })
    if (res.status === 404) return { upgraded: false, reason: 'not published on npm' }
    if (!res.ok) return { upgraded: false, reason: `registry HTTP ${res.status}` }
    packument = await res.json()
  } catch (error) {
    return { upgraded: false, reason: `registry fetch failed: ${error?.message ?? error}` }
  }

  const latestTag = packument?.['dist-tags']?.latest
  const latestManifest = typeof latestTag === 'string' ? packument?.versions?.[latestTag] : null
  if (!latestManifest || latestManifest.private === true) {
    return { upgraded: false, reason: 'no public latest version on npm' }
  }
  const ownerSlug = npmRepositorySlug(latestManifest) || npmRepositorySlug(packument)
  if (ownerSlug !== candidate.slug) {
    return { upgraded: false, reason: `registry repository ${JSON.stringify(ownerSlug || '(empty)')} does not match ${candidate.slug}` }
  }
  return { upgraded: true, packageName: rawName }
}

async function runPool(items, concurrency, worker) {
  const limit = Math.max(1, Math.min(concurrency, items.length || 1))
  let cursor = 0
  await Promise.all(Array.from({ length: limit }, async () => {
    while (cursor < items.length) {
      const idx = cursor
      cursor += 1
      await worker(items[idx], idx)
    }
  }))
}

async function main() {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
  const apply = process.argv.includes('--apply')
  const limitIdx = process.argv.indexOf('--limit')
  const limit = limitIdx >= 0 && process.argv[limitIdx + 1] ? Number(process.argv[limitIdx + 1]) : 150
  const onlyIdx = process.argv.indexOf('--only')
  const only = new Set(
    onlyIdx >= 0 && process.argv[onlyIdx + 1]
      ? process.argv[onlyIdx + 1].split(',').map((s) => s.trim().toLowerCase()).filter(Boolean)
      : [],
  )
  const today = new Date().toISOString().slice(0, 10)
  const packagesPath = resolve(root, 'data/packages.json')
  const [packagesData, snapshot] = await Promise.all([
    readFile(packagesPath, 'utf8').then(JSON.parse),
    readFile(resolve(root, 'data/repositories.json'), 'utf8').then(JSON.parse),
  ])

  const candidates = selectGitUpgradeCandidates(packagesData, snapshot, { limit, only })
  const upgraded = []
  await runPool(candidates, CONCURRENCY, async (candidate) => {
    const result = await probeNpmUpgrade(candidate)
    if (result.upgraded) {
      upgraded.push({ candidate, packageName: result.packageName })
    }
  })

  upgraded.sort((a, b) => a.candidate.slug.localeCompare(b.candidate.slug, 'en'))
  if (apply && upgraded.length > 0) {
    for (const { candidate, packageName } of upgraded) {
      packagesData.entries[candidate.key] = buildUpgradedRecord(candidate.record, packageName, today)
    }
    await writeFile(packagesPath, `${JSON.stringify(packagesData, null, 2)}\n`, 'utf8')
  }

  console.log(
    `Git -> npm upgrade scan: checked ${candidates.length} active Git-mapped repos, ` +
    `found ${upgraded.length} verified npm upgrades${apply ? ' (applied)' : ' (dry-run)'}.`,
  )
  for (const { candidate, packageName } of upgraded.slice(0, 20)) {
    console.log(`  ↑ ${candidate.slug} -> npm:${packageName}`)
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  await main()
}
