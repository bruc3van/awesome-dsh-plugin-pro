#!/usr/bin/env node
// Upgrade GitHub mappings in data/packages.json (bare repos, monorepo `#path:`
// subpackages, unpinned same-repo GitHub `url:` targets, and individual items
// inside multi-package records) to npm targets when the target manifest points
// to a verified published npm DSH bundle owned by the exact same GitHub
// repository (and directory when declared).
//
// Dry-run by default; pass `--apply` to update data/packages.json in place.
// Safe by construction:
//   - Prioritizes repositories currently served as `source.type === 'git'` in
//     data/dsh-market-index.json (exempt from the 90-day push gate), followed
//     by active (90-day push gate) command-mode catalog repositories.
//   - Requires the target `package.json` and npm `latest` manifest to be public,
//     declare `dsh.bundle.patch`, not be deprecated, match this exact GitHub
//     slug (and `repository.directory` when present), and pass version/freshness
//     checks (rejecting npm < GitHub semver, and npm > GitHub semver when the
//     latest npm publish predates the repo's last push by more than 24 hours).
//   - Records `manifest@package.json (npm upgrade)` at entry level for full
//     upgrades (preserving existing `status: 'repo-fallback'` behavior) or on
//     individual upgraded items for partial multi-package upgrades so
//     reverify-packages.mjs exempts only the upgraded npm targets from README
//     drift checks while still verifying npm registry existence.
//   - Validates every mutated entry through `validatePackageEntryForAdmission`
//     before writing data/packages.json.
import { readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { canonicalNpmSpec, npmRepositorySlug } from './catalog-mapping-rules.mjs'
import { mappingGate } from './mapping-gate.mjs'
import { validatePackageEntryForAdmission } from './market-wire.mjs'
import { installRef, npmBase } from './readme-install.mjs'

const NPM_PACKAGE_NAME = /^(?:@[a-z0-9._-]+\/[a-z0-9._-]+|[a-z0-9][a-z0-9._-]*)$/
const SEMVER_RE = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?(?:\+([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?$/
const NUMERIC_ID_RE = /^(?:0|[1-9]\d*)$/
const CONTROL_CHAR_RE = /[\u0000-\u001f\u007f]/
const GITHUB_URL_RE = /^(?:git\+)?https:\/\/github\.com\/([A-Za-z0-9._-]+\/[A-Za-z0-9._-]+?)(?:\.git)?\/?(?:#(.*))?$/i
const CONCURRENCY = 8
export const STALE_NPM_LAG_MS = 24 * 60 * 60 * 1000
export const UPGRADE_VERIFIED_VIA = 'manifest@package.json (npm upgrade)'

/**
 * Normalize a relative POSIX subpath and reject traversal/absolute forms.
 * Returns `''` for repository root, a normalized path such as
 * `'packages/dsh-plugin'`, or `null` when invalid/unsafe.
 */
export function normalizeSubpath(raw) {
  if (typeof raw !== 'string') return null
  if (CONTROL_CHAR_RE.test(raw) || raw.includes('\\') || raw.includes('?') || raw.includes('#')) {
    return null
  }
  let decoded
  try {
    decoded = decodeURIComponent(raw)
  } catch {
    return null
  }
  if (CONTROL_CHAR_RE.test(decoded) || decoded.includes('\\') || decoded.includes('?') || decoded.includes('#')) {
    return null
  }
  const trimmed = decoded.trim()
  if (trimmed === '' || trimmed === '/' || trimmed === '.') return ''
  if (/^[A-Za-z]:/.test(trimmed)) return null
  const parts = trimmed.split('/')
  const kept = []
  for (const part of parts) {
    if (part === '' || part === '.') continue
    if (part === '..') return null
    kept.push(part)
  }
  return kept.join('/')
}

/**
 * Parse a `github:owner/repo[#path:...]` or unpinned same-repo
 * `url:[git+]https://github.com/owner/repo[.git][#path:...]` source string.
 * Rejects cross-repo references, branch/tag/SHA pins, query strings,
 * duplicate `path:` selectors, and unsafe subpaths.
 */
export function parseGithubUpgradeTarget(slug, source) {
  const text = String(source ?? '')
  let repoPart
  let fragment
  if (text.startsWith('github:')) {
    const rest = text.slice(7)
    const hashIndex = rest.indexOf('#')
    repoPart = hashIndex === -1 ? rest : rest.slice(0, hashIndex)
    fragment = hashIndex === -1 ? undefined : rest.slice(hashIndex + 1)
  } else if (text.startsWith('url:')) {
    const urlText = text.slice(4)
    if (urlText.includes('?')) return null
    const match = GITHUB_URL_RE.exec(urlText)
    if (!match) return null
    repoPart = match[1]
    fragment = match[2]
  } else {
    return null
  }
  if (repoPart.toLowerCase() !== String(slug ?? '').toLowerCase()) return null
  if (fragment === undefined) return { slug: repoPart.toLowerCase(), subpath: '' }
  if (fragment === '' || fragment.includes('#')) return null
  const parts = fragment.split('&')
  let rawPath
  for (const part of parts) {
    if (!part || !/^path:/i.test(part)) return null
    if (rawPath !== undefined) return null
    rawPath = part.slice(5)
  }
  if (rawPath === undefined) return null
  const subpath = normalizeSubpath(rawPath)
  if (subpath === null) return null
  return { slug: repoPart.toLowerCase(), subpath }
}

/** Whether a manifest declares a non-empty `dsh.bundle.patch`. */
export function hasDshBundlePatch(manifest) {
  const patch = manifest?.dsh?.bundle?.patch
  if (typeof patch === 'string') return patch.trim() !== ''
  return Array.isArray(patch) && patch.length > 0 && patch.every((item) => typeof item === 'string' && item.trim() !== '')
}

/** Parse a strict SemVer 2.0.0 version string, or return `null`. */
export function parseSemver(value) {
  if (typeof value !== 'string') return null
  const match = SEMVER_RE.exec(value.trim())
  if (!match) return null
  const major = Number(match[1])
  const minor = Number(match[2])
  const patch = Number(match[3])
  if (!Number.isSafeInteger(major) || !Number.isSafeInteger(minor) || !Number.isSafeInteger(patch)) return null
  return {
    major,
    minor,
    patch,
    prerelease: match[4] ? match[4].split('.') : [],
  }
}

/** Compare two valid SemVer 2.0.0 strings; returns -1, 0, 1, or `null` if either is invalid. */
export function compareSemver(left, right) {
  const a = parseSemver(left)
  const b = parseSemver(right)
  if (!a || !b) return null
  if (a.major !== b.major) return a.major < b.major ? -1 : 1
  if (a.minor !== b.minor) return a.minor < b.minor ? -1 : 1
  if (a.patch !== b.patch) return a.patch < b.patch ? -1 : 1
  if (a.prerelease.length === 0 && b.prerelease.length === 0) return 0
  if (a.prerelease.length === 0) return 1
  if (b.prerelease.length === 0) return -1
  const len = Math.min(a.prerelease.length, b.prerelease.length)
  for (let i = 0; i < len; i += 1) {
    const idA = a.prerelease[i]
    const idB = b.prerelease[i]
    if (idA === idB) continue
    const numA = NUMERIC_ID_RE.test(idA)
    const numB = NUMERIC_ID_RE.test(idB)
    if (numA && numB) {
      const bigA = BigInt(idA)
      const bigB = BigInt(idB)
      return bigA < bigB ? -1 : 1
    }
    if (numA) return -1
    if (numB) return 1
    return idA < idB ? -1 : 1
  }
  return a.prerelease.length === b.prerelease.length ? 0 : (a.prerelease.length < b.prerelease.length ? -1 : 1)
}

/** Extract lowercase GitHub `owner/repo` slugs served via Git in `dsh-market-index.json`. */
export function extractIndexedGitSlugs(marketIndex) {
  const slugs = new Set()
  for (const plugin of marketIndex?.plugins ?? []) {
    for (const version of plugin?.versions ?? []) {
      const source = version?.source
      if (source?.type !== 'git' || typeof source.url !== 'string') continue
      const match = source.url.match(/github\.com[/:]([A-Za-z0-9._-]+\/[A-Za-z0-9._-]+)/i)
      if (!match) continue
      slugs.add(match[1].replace(/\.git$/i, '').toLowerCase())
    }
  }
  return slugs
}

function eligibleTargetsForRecord(slug, record) {
  if (!record || typeof record !== 'object') return []
  if ((record.install_mode ?? 'command') !== 'command') return []
  if (!Array.isArray(record.packages) || record.packages.length === 0) return []
  const targets = []
  for (const [index, pkg] of record.packages.entries()) {
    const parsed = parseGithubUpgradeTarget(slug, pkg?.source)
    if (!parsed) continue
    targets.push({
      index,
      profile: String(pkg?.profile || 'web'),
      source: String(pkg.source),
      subpath: parsed.subpath,
      pkg,
    })
  }
  return targets
}

/** Whether a `packages.json` entry has at least one Git target eligible for npm upgrade. */
export function isGitUpgradeCandidate(slug, record, repo, snapshotFetchedAt, { indexedGitSlugs = new Set() } = {}) {
  const targets = eligibleTargetsForRecord(slug, record)
  if (targets.length === 0) return false
  if (!repo || repo.archived || repo.disabled) return false
  if (indexedGitSlugs.has(String(slug ?? '').toLowerCase())) return true
  const gate = mappingGate(repo, snapshotFetchedAt)
  return gate.ok === true
}

/**
 * Select and prioritize upgrade candidates: repositories currently served as
 * Git in `marketIndex` first (exempt from the 90-day push gate), then repos
 * pushed after their last `verified_date`, then by stars descending.
 */
export function selectGitUpgradeCandidates(
  packagesData,
  snapshot,
  { limit = 150, only = new Set(), marketIndex = null } = {},
) {
  const snapshotFetchedAt = snapshot?.fetched_at ?? ''
  const indexedGitSlugs = extractIndexedGitSlugs(marketIndex)
  const repoBySlug = new Map(
    (snapshot?.repositories ?? []).map((repo) => [String(repo.full_name).toLowerCase(), repo]),
  )
  const candidates = []
  for (const [rawSlug, record] of Object.entries(packagesData?.entries ?? {})) {
    const slug = rawSlug.toLowerCase()
    if (only.size > 0 && !only.has(slug)) continue
    const repo = repoBySlug.get(slug)
    if (!isGitUpgradeCandidate(slug, record, repo, snapshotFetchedAt, { indexedGitSlugs })) continue
    const targets = eligibleTargetsForRecord(slug, record)
    const pushedDay = typeof repo.pushed_at === 'string' ? repo.pushed_at.slice(0, 10) : ''
    const verifiedDay = typeof record.verified_date === 'string' ? record.verified_date.slice(0, 10) : ''
    const pushedSinceVerified = pushedDay !== '' && (verifiedDay === '' || pushedDay > verifiedDay)
    candidates.push({
      slug,
      key: rawSlug,
      record,
      targets,
      inMarketIndex: indexedGitSlugs.has(slug),
      stars: Number.isFinite(repo.stargazers_count) ? repo.stargazers_count : 0,
      defaultBranch: repo.default_branch || 'main',
      pushedAt: typeof repo.pushed_at === 'string' ? repo.pushed_at : '',
      pushedSinceVerified,
    })
  }
  candidates.sort((a, b) =>
    Number(b.inMarketIndex) - Number(a.inMarketIndex) ||
    Number(b.pushedSinceVerified) - Number(a.pushedSinceVerified) ||
    b.stars - a.stars ||
    a.slug.localeCompare(b.slug, 'en'),
  )
  return candidates.slice(0, limit)
}

function npmDedupeKey(profile, packageSpec) {
  const canonical = canonicalNpmSpec(packageSpec)
  return `${profile}\0${npmBase(canonical).toLowerCase()}`
}

function buildUpgradedPackage(existingPkg, packageName) {
  const canonical = canonicalNpmSpec(packageName)
  const existingProfile = String(existingPkg?.profile || 'web')
  return {
    ...existingPkg,
    profile: existingProfile,
    source: `npm:${canonical}`,
    command: `dsh plugin --profile ${existingProfile} add ${canonical}`,
    install: installRef(`npm:${canonical}`),
  }
}

/**
 * Apply verified upgrades to selected indices of a `packages.json` entry.
 * Preserves un-upgraded items, per-package metadata (e.g. `profile`, `note`),
 * and skips creating duplicate `(profile, npmBase)` targets when the record
 * already carries that npm package. Full upgrades set `status: 'repo-fallback'`
 * at record level; partial multi-package upgrades preserve top-level metadata
 * and mark only the upgraded items with `verified_via`.
 */
export function applyPackageUpgrades(record, upgradesByIndex, today) {
  const packages = Array.isArray(record?.packages) ? record.packages : []
  const upgradeMap = upgradesByIndex instanceof Map
    ? upgradesByIndex
    : new Map(Object.entries(upgradesByIndex ?? {}).map(([k, v]) => [Number(k), v]))

  const existingNpmKeys = new Set()
  for (const [index, pkg] of packages.entries()) {
    if (upgradeMap.has(index)) continue
    const source = String(pkg?.source ?? '')
    if (!source.startsWith('npm:')) continue
    existingNpmKeys.add(npmDedupeKey(String(pkg?.profile || 'web'), source.slice(4)))
  }

  const nextPackages = []
  const upgradedIndices = []
  const skippedDuplicates = []
  for (const [index, pkg] of packages.entries()) {
    const upgrade = upgradeMap.get(index)
    if (!upgrade) {
      nextPackages.push({ ...pkg })
      continue
    }
    const packageName = typeof upgrade === 'string' ? upgrade : upgrade.packageName
    const profile = String(pkg?.profile || 'web')
    const key = npmDedupeKey(profile, packageName)
    if (existingNpmKeys.has(key)) {
      skippedDuplicates.push({ index, profile, source: pkg.source, packageName: canonicalNpmSpec(packageName) })
      nextPackages.push({ ...pkg })
      continue
    }
    existingNpmKeys.add(key)
    upgradedIndices.push(index)
    nextPackages.push(buildUpgradedPackage(pkg, packageName))
  }

  if (upgradedIndices.length === 0) {
    return { record, upgradedCount: 0, partial: false, upgradedIndices, skippedDuplicates }
  }

  const partial = upgradedIndices.length < packages.length
  if (!partial) {
    return {
      record: {
        ...record,
        packages: nextPackages,
        status: 'repo-fallback',
        verified_date: today,
        verified_via: UPGRADE_VERIFIED_VIA,
        verified_by: 'ci-auto',
      },
      upgradedCount: upgradedIndices.length,
      partial: false,
      upgradedIndices,
      skippedDuplicates,
    }
  }

  for (const index of upgradedIndices) {
    nextPackages[index] = {
      ...nextPackages[index],
      verified_date: today,
      verified_via: UPGRADE_VERIFIED_VIA,
      verified_by: 'ci-auto',
    }
  }
  return {
    record: {
      ...record,
      packages: nextPackages,
    },
    upgradedCount: upgradedIndices.length,
    partial: true,
    upgradedIndices,
    skippedDuplicates,
  }
}

/** Build the upgraded `packages.json` entry for a single-package mapping. */
export function buildUpgradedRecord(record, packageName, today) {
  if (!Array.isArray(record.packages) || record.packages.length !== 1) {
    throw new Error('A GitHub-to-npm upgrade requires exactly one package mapping')
  }
  return applyPackageUpgrades(record, new Map([[0, { packageName }]]), today).record
}

function encodePathSegments(value) {
  return value.split('/').map(encodeURIComponent).join('/')
}

const sleep = (ms) => new Promise((done) => setTimeout(done, ms))

function retryDelayMs(res) {
  const raw = res?.headers?.get?.('retry-after')?.trim()
  if (raw) {
    const seconds = Number(raw)
    if (Number.isFinite(seconds)) return Math.min(Math.max(seconds * 1000, 500), 5000)
    const targetMs = Date.parse(raw)
    if (Number.isFinite(targetMs)) return Math.min(Math.max(targetMs - Date.now(), 500), 5000)
  }
  return 1000
}

async function fetchWithRetry(fetcher, url, makeOptions, { retries = 1 } = {}) {
  let lastError
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      const res = await fetcher(url, makeOptions())
      if ((res.status === 429 || res.status >= 500) && attempt < retries) {
        await sleep(retryDelayMs(res))
        continue
      }
      return res
    } catch (error) {
      lastError = error
      if (attempt < retries) await sleep(500)
    }
  }
  throw lastError
}

/** Check whether `candidate`'s target `package.json` maps to a verified npm DSH bundle. */
export async function probeNpmUpgrade(candidate, fetcher = fetch, { timeoutMs = 12_000, retries = 1 } = {}) {
  const slug = String(candidate?.slug ?? '').toLowerCase()
  const subpath = normalizeSubpath(candidate?.subpath ?? '')
  if (subpath === null) {
    return { upgraded: false, category: 'invalid-path', reason: `unsafe subpath ${JSON.stringify(candidate?.subpath)}` }
  }
  const branch = encodePathSegments(String(candidate?.defaultBranch || 'main'))
  const dirPrefix = subpath ? `${encodePathSegments(subpath)}/` : ''
  const manifestUrl = `https://raw.githubusercontent.com/${slug}/${branch}/${dirPrefix}package.json`
  let manifest
  try {
    const res = await fetchWithRetry(fetcher, manifestUrl, () => ({ signal: AbortSignal.timeout(timeoutMs) }), { retries })
    if (!res.ok) return { upgraded: false, category: 'manifest-http', reason: `manifest HTTP ${res.status}` }
    const text = await res.text()
    manifest = JSON.parse(text.replace(/^\uFEFF/, ''))
  } catch (error) {
    return { upgraded: false, category: 'manifest-error', reason: `manifest fetch failed: ${error?.message ?? error}` }
  }
  if (!manifest || typeof manifest !== 'object' || Array.isArray(manifest) || manifest.private === true) {
    return { upgraded: false, category: 'manifest-private', reason: 'package.json is private or invalid' }
  }
  const rawName = typeof manifest.name === 'string' ? manifest.name.trim() : ''
  if (!NPM_PACKAGE_NAME.test(rawName)) {
    return { upgraded: false, category: 'invalid-name', reason: 'invalid or missing npm package name' }
  }
  const githubVersion = typeof manifest.version === 'string' ? manifest.version.trim() : ''

  const registryUrl = `https://registry.npmjs.org/${encodeURIComponent(rawName)}`
  let packument
  try {
    const res = await fetchWithRetry(fetcher, registryUrl, () => ({
      signal: AbortSignal.timeout(timeoutMs),
      headers: { accept: 'application/json' },
    }), { retries })
    if (res.status === 404) {
      return { upgraded: false, category: 'not-published', packageName: rawName, githubVersion, reason: 'not published on npm' }
    }
    if (!res.ok) {
      return { upgraded: false, category: 'registry-http', packageName: rawName, githubVersion, reason: `registry HTTP ${res.status}` }
    }
    packument = await res.json()
  } catch (error) {
    return {
      upgraded: false,
      category: 'registry-error',
      packageName: rawName,
      githubVersion,
      reason: `registry fetch failed: ${error?.message ?? error}`,
    }
  }

  const latestTag = packument?.['dist-tags']?.latest
  const latestManifest = typeof latestTag === 'string' ? packument?.versions?.[latestTag] : null
  if (!latestManifest || typeof latestManifest !== 'object' || latestManifest.private === true) {
    return { upgraded: false, category: 'no-public-latest', packageName: rawName, githubVersion, reason: 'no public latest version on npm' }
  }
  const npmVersion = typeof latestManifest.version === 'string' ? latestManifest.version.trim() : latestTag.trim()
  if ((latestManifest.name !== undefined && latestManifest.name !== rawName) ||
      (latestManifest.version !== undefined && latestManifest.version !== latestTag)) {
    return {
      upgraded: false,
      category: 'invalid-npm-manifest',
      packageName: rawName,
      githubVersion,
      npmVersion,
      reason: 'npm latest manifest name or version mismatches registry entry',
    }
  }
  if (typeof latestManifest.deprecated === 'string' && latestManifest.deprecated.trim()) {
    return {
      upgraded: false,
      category: 'npm-deprecated',
      packageName: rawName,
      githubVersion,
      npmVersion,
      reason: `npm latest version ${npmVersion} is deprecated`,
    }
  }
  if (!hasDshBundlePatch(latestManifest)) {
    return {
      upgraded: false,
      category: 'missing-dsh-bundle',
      packageName: rawName,
      githubVersion,
      npmVersion,
      reason: 'npm latest version does not declare dsh.bundle.patch',
    }
  }
  const ownerSlug = npmRepositorySlug(latestManifest) || npmRepositorySlug(packument)
  if (ownerSlug !== slug) {
    return {
      upgraded: false,
      category: 'repo-mismatch',
      packageName: rawName,
      ownerSlug: ownerSlug || '(empty)',
      githubVersion,
      npmVersion,
      reason: `registry repository ${JSON.stringify(ownerSlug || '(empty)')} does not match ${slug}`,
    }
  }
  const repoField = latestManifest.repository !== undefined ? latestManifest.repository : packument?.repository
  const declaredDir = typeof repoField === 'object' && repoField !== null ? repoField.directory : undefined
  if (declaredDir !== undefined && declaredDir !== '') {
    const normalizedDir = normalizeSubpath(declaredDir)
    if (normalizedDir === null || normalizedDir !== subpath) {
      return {
        upgraded: false,
        category: 'directory-mismatch',
        packageName: rawName,
        npmDirectory: declaredDir,
        expectedDirectory: subpath,
        githubVersion,
        npmVersion,
        reason: `registry repository.directory ${JSON.stringify(declaredDir)} does not match ${JSON.stringify(subpath)}`,
      }
    }
  }
  const versionOrder = compareSemver(githubVersion, npmVersion)
  if (versionOrder !== null && versionOrder > 0) {
    return {
      upgraded: false,
      category: 'npm-behind',
      packageName: rawName,
      githubVersion,
      npmVersion,
      reason: `npm latest ${npmVersion} is behind GitHub ${githubVersion}`,
    }
  }
  // Guard against stale higher/test publishes (e.g. an old 9.9.9 or final
  // release left on npm while GitHub moved on with a lower or prerelease version).
  if (versionOrder !== null && versionOrder < 0) {
    const publishedMs = Date.parse(packument?.time?.[latestTag] ?? '')
    const pushedMs = Date.parse(candidate?.pushedAt ?? '')
    if (Number.isFinite(publishedMs) && Number.isFinite(pushedMs) && pushedMs - publishedMs > STALE_NPM_LAG_MS) {
      const lagDays = Math.round((pushedMs - publishedMs) / (24 * 60 * 60 * 1000))
      return {
        upgraded: false,
        category: 'npm-behind',
        packageName: rawName,
        githubVersion,
        npmVersion,
        reason: `npm latest ${npmVersion} (published ${String(packument.time[latestTag]).slice(0, 10)}) predates last push (${String(candidate.pushedAt).slice(0, 10)}) by ${lagDays}d while differing from GitHub ${githubVersion}`,
      }
    }
  }
  return { upgraded: true, packageName: rawName, githubVersion, npmVersion }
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

async function readOptionalJson(filePath) {
  try {
    return JSON.parse(await readFile(filePath, 'utf8'))
  } catch (error) {
    if (error?.code === 'ENOENT') return null
    throw error
  }
}

function targetLabel(slug, subpath) {
  return subpath ? `${slug}#path:${subpath}` : slug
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
  const [packagesData, snapshot, marketIndex, curated] = await Promise.all([
    readFile(packagesPath, 'utf8').then(JSON.parse),
    readFile(resolve(root, 'data/repositories.json'), 'utf8').then(JSON.parse),
    readOptionalJson(resolve(root, 'data/dsh-market-index.json')),
    readOptionalJson(resolve(root, 'data/curated.json')),
  ])
  const excludedNames = new Set(
    Object.keys(curated?.excluded_repos ?? {}).map((name) => name.toLowerCase()),
  )

  const candidates = selectGitUpgradeCandidates(packagesData, snapshot, { limit, only, marketIndex })
  const probeTasks = new Map()
  for (const candidate of candidates) {
    for (const target of candidate.targets) {
      const taskKey = `${candidate.slug}\0${target.subpath}`
      if (!probeTasks.has(taskKey)) {
        probeTasks.set(taskKey, {
          key: taskKey,
          slug: candidate.slug,
          defaultBranch: candidate.defaultBranch,
          pushedAt: candidate.pushedAt,
          subpath: target.subpath,
          inMarketIndex: candidate.inMarketIndex,
        })
      }
    }
  }

  const probeResults = new Map()
  await runPool([...probeTasks.values()], CONCURRENCY, async (task) => {
    probeResults.set(task.key, await probeNpmUpgrade(task))
  })

  const upgradedRecords = []
  const upgradedItems = []
  const skippedDuplicates = []
  const admissionRejected = []
  const categoryCounts = new Map()
  const notableByCategory = {
    'npm-behind': [],
    'repo-mismatch': [],
    'directory-mismatch': [],
    'missing-dsh-bundle': [],
    'npm-deprecated': [],
    'invalid-path': [],
    'invalid-npm-manifest': [],
  }

  for (const task of probeTasks.values()) {
    const result = probeResults.get(task.key)
    if (result.upgraded) continue
    categoryCounts.set(result.category, (categoryCounts.get(result.category) ?? 0) + 1)
    if (notableByCategory[result.category]) {
      notableByCategory[result.category].push({
        label: targetLabel(task.slug, task.subpath),
        inMarketIndex: task.inMarketIndex,
        ...result,
      })
    }
  }

  for (const candidate of candidates) {
    const upgradesByIndex = new Map()
    for (const target of candidate.targets) {
      const result = probeResults.get(`${candidate.slug}\0${target.subpath}`)
      if (!result?.upgraded) continue
      upgradesByIndex.set(target.index, result)
    }
    if (upgradesByIndex.size === 0) continue
    const applied = applyPackageUpgrades(candidate.record, upgradesByIndex, today)
    for (const dup of applied.skippedDuplicates) {
      skippedDuplicates.push({
        label: `${candidate.slug} [${dup.profile}]`,
        source: dup.source,
        packageName: dup.packageName,
      })
    }
    if (applied.upgradedCount === 0) continue
    const admission = validatePackageEntryForAdmission(candidate.key, applied.record, { today, excludedNames })
    if (!admission.ok) {
      admissionRejected.push({ label: candidate.slug, reason: admission.reason })
      continue
    }
    upgradedRecords.push({ candidate, nextRecord: applied.record, partial: applied.partial })
    for (const index of applied.upgradedIndices) {
      const target = candidate.targets.find((item) => item.index === index)
      const result = upgradesByIndex.get(index)
      upgradedItems.push({
        label: targetLabel(candidate.slug, target.subpath),
        profile: target.profile,
        packageName: result.packageName,
        githubVersion: result.githubVersion || '?',
        npmVersion: result.npmVersion || '?',
        partial: applied.partial,
        inMarketIndex: candidate.inMarketIndex,
      })
    }
  }

  upgradedItems.sort((a, b) => a.label.localeCompare(b.label, 'en') || a.profile.localeCompare(b.profile, 'en'))
  if (apply && upgradedRecords.length > 0) {
    for (const { candidate, nextRecord } of upgradedRecords) {
      packagesData.entries[candidate.key] = nextRecord
    }
    packagesData.updated_at = today
    await writeFile(packagesPath, `${JSON.stringify(packagesData, null, 2)}\n`, 'utf8')
  }

  const indexedRepos = candidates.filter((candidate) => candidate.inMarketIndex).length
  const fullRecords = upgradedRecords.filter((item) => !item.partial).length
  const partialRecords = upgradedRecords.filter((item) => item.partial).length
  console.log(
    `Git -> npm upgrade scan: checked ${candidates.length} repos (${indexedRepos} in market index, ` +
    `${probeTasks.size} unique targets), found ${upgradedItems.length} verified npm upgrade(s) ` +
    `across ${upgradedRecords.length} repo(s) (${fullRecords} full, ${partialRecords} partial)` +
    `${skippedDuplicates.length ? `, skipped ${skippedDuplicates.length} already-mapped duplicate(s)` : ''}` +
    `${admissionRejected.length ? `, rejected ${admissionRejected.length} by admission gate` : ''}` +
    `${apply ? ' (applied)' : ' (dry-run)'}.`,
  )
  for (const item of upgradedItems) {
    const scope = item.partial ? 'partial' : 'full'
    const tag = item.inMarketIndex ? 'index' : 'active'
    console.log(`  ↑ [${scope}/${tag}] ${item.label} (${item.profile}) -> npm:${item.packageName} (gh:${item.githubVersion} / npm:${item.npmVersion})`)
  }
  if (skippedDuplicates.length > 0) {
    console.log(`\nAlready mapped as npm (skipped duplicate): ${skippedDuplicates.length}`)
    for (const dup of skippedDuplicates) {
      console.log(`  = ${dup.label} ${dup.source} -> npm:${dup.packageName}`)
    }
  }
  if (admissionRejected.length > 0) {
    console.log(`\nRejected by admission gate: ${admissionRejected.length}`)
    for (const item of admissionRejected) {
      console.log(`  ✗ ${item.label}: ${item.reason}`)
    }
  }
  const summary = [...categoryCounts.entries()].sort(([a], [b]) => a.localeCompare(b, 'en'))
  if (summary.length > 0) {
    console.log(`\nSkipped target breakdown: ${summary.map(([key, count]) => `${key}=${count}`).join(', ')}`)
  }
  for (const [category, items] of Object.entries(notableByCategory)) {
    if (items.length === 0) continue
    items.sort((a, b) => a.label.localeCompare(b.label, 'en'))
    console.log(`\n[${category}] (${items.length}):`)
    for (const item of items) {
      const idxTag = item.inMarketIndex ? 'index' : 'active'
      console.log(`  - [${idxTag}] ${item.label} (${item.packageName ?? '-'}): ${item.reason}`)
    }
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await main()
}
