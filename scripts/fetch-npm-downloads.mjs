#!/usr/bin/env node
// Collect weekly download counts from both npmjs.org and registry.npmmirror.com
// for all npm packages referenced in data/packages.json (and data/dsh-market-index.json).
// Output: data/npm-downloads.json — consumed by safe-market-catalog.mjs for V4 `dw`/`dm`.
import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { setTimeout as delay } from 'node:timers/promises'
import { npmRepositorySlug } from './catalog-mapping-rules.mjs'

const NPM_PACKAGE_PATTERN = /^(@[a-z0-9._-]+\/[a-z0-9._-]+|[a-z0-9][a-z0-9._-]*)(?:@[^\s]+)?$/
const REPO_SLUG_PATTERN = /^[a-z0-9._-]+\/[a-z0-9._-]+$/
const ISO_DAY_PATTERN = /^\d{4}-\d{2}-\d{2}$/
const DAY_MS = 86_400_000
const DEFAULT_CARRY_FORWARD_DAYS = 7
const DEFAULT_DENOISE_MIN_NPM = 5_000
const ANOMALY_MIN_VERSIONS = 10
const ANOMALY_MIN_MEDIAN = 100
const ANOMALY_MAX_TOP3_SHARE = 0.6
const DEEP_SWEEP_MIN_VERSIONS = 20
const DEEP_SWEEP_MIN_MEDIAN = 15
const DEEP_SWEEP_MAX_TOP3_SHARE = 0.35
const BACKGROUND_SWEEP_MIN_VERSIONS = 30
const BACKGROUND_SWEEP_MIN_MEDIAN = 10
const BACKGROUND_SWEEP_MIN_BG_SHARE = 0.4
const MIRROR_ANOMALY_MIN = 2_000
const MIRROR_TO_NPM_TRIGGER = 5
const MIRROR_TO_NPM_CAP = 3
const MIRROR_BASE_CAP = 500

function normalizeRepoSlug(value) {
  if (typeof value !== 'string') return ''
  const normalized = value.trim().toLowerCase()
  return REPO_SLUG_PATTERN.test(normalized) ? normalized : ''
}

/** Extract a normalized npm package name from a `packages.json` source or install spec, or null. */
export function extractNpmPackageName(spec) {
  if (typeof spec !== 'string') return null
  const trimmed = spec.trim()
  if (trimmed === '') return null
  const withoutPrefix = trimmed.startsWith('npm:') ? trimmed.slice(4).trim() : trimmed
  if (
    withoutPrefix.startsWith('http://') ||
    withoutPrefix.startsWith('https://') ||
    withoutPrefix.startsWith('github:') ||
    withoutPrefix.startsWith('git+') ||
    withoutPrefix.startsWith('file:')
  ) {
    return null
  }
  const match = NPM_PACKAGE_PATTERN.exec(withoutPrefix)
  return match ? match[1] : null
}

/** Extract all unique non-official npm package names for a single `packages.json` repository record. */
export function extractRepoNpmPackages(record) {
  if (!record || typeof record !== 'object') return []
  const list = Array.isArray(record.packages) ? record.packages : []
  const names = new Set()
  for (const pkg of list) {
    if (!pkg || typeof pkg !== 'object') continue
    const fromSource = typeof pkg.source === 'string' && pkg.source.startsWith('npm:')
      ? extractNpmPackageName(pkg.source)
      : null
    const fromInstall = fromSource ?? extractNpmPackageName(pkg.install)
    // Never attribute official @deepseek-ai/* host packages to community repositories.
    if (fromInstall !== null && !fromInstall.startsWith('@deepseek-ai/')) names.add(fromInstall)
  }
  return [...names]
}

/** Collect sorted unique npm package names across packages.json and optional subscription index. */
export function extractAllNpmPackages(packagesData, subscriptionIndex = null) {
  const names = new Set()
  for (const record of Object.values(packagesData?.entries ?? {})) {
    for (const name of extractRepoNpmPackages(record)) names.add(name)
  }
  for (const plugin of subscriptionIndex?.plugins ?? []) {
    if (typeof plugin?.name !== 'string') continue
    const hasNpm = Array.isArray(plugin.versions) && plugin.versions.some((v) => v?.source?.type === 'npm')
    if (!hasNpm) continue
    const normalized = extractNpmPackageName(plugin.name)
    if (normalized !== null) names.add(normalized)
  }
  return [...names].sort((a, b) => a.localeCompare(b, 'en'))
}

/** Extract verified npm package -> lowercase `owner/repo` ownership from subscription index. */
export function extractSubscriptionNpmOwners(subscriptionIndex = null) {
  const owners = new Map()
  for (const plugin of subscriptionIndex?.plugins ?? []) {
    if (typeof plugin?.name !== 'string') continue
    const hasNpm = Array.isArray(plugin.versions) && plugin.versions.some((v) => v?.source?.type === 'npm')
    if (!hasNpm) continue
    const normalized = extractNpmPackageName(plugin.name)
    const slug = normalizeRepoSlug(npmRepositorySlug(plugin))
    if (normalized !== null && slug !== '' && !owners.has(normalized)) {
      owners.set(normalized, slug)
    }
  }
  return owners
}

/** Collect npm package names referenced by more than one repository across packages.json and subscription index. */
export function extractDuplicateNpmPackages(packagesData, subscriptionIndex = null) {
  const reposByPackage = new Map()
  const add = (pkgName, repoSlug) => {
    const slug = normalizeRepoSlug(repoSlug)
    if (!pkgName || slug === '') return
    let repos = reposByPackage.get(pkgName)
    if (!repos) {
      repos = new Set()
      reposByPackage.set(pkgName, repos)
    }
    repos.add(slug)
  }
  for (const [repoSlug, record] of Object.entries(packagesData?.entries ?? {})) {
    for (const name of extractRepoNpmPackages(record)) add(name, repoSlug)
  }
  for (const [pkgName, repoSlug] of extractSubscriptionNpmOwners(subscriptionIndex)) {
    add(pkgName, repoSlug)
  }
  const duplicates = new Set()
  for (const [pkgName, repos] of reposByPackage) {
    if (repos.size > 1) duplicates.add(pkgName)
  }
  return duplicates
}

/**
 * Resolve weekly download totals for a repository from `npm-downloads.json`.
 * For monorepos with multiple npm packages, selects the highest-total package
 * (consistent with client hydration) so `total === npm + mirror` stays exact.
 * When `repoSlug` is provided, skips packages whose verified owner belongs to
 * another repository, and skips ambiguous shared packages with no verified owner.
 */
export function resolveRepoNpmDownloads(
  packageNames,
  downloadsMap,
  { repoSlug = '', packageOwners = null, sharedPackages = null } = {},
) {
  if (!downloadsMap || typeof downloadsMap !== 'object' || !Array.isArray(packageNames) || packageNames.length === 0) {
    return undefined
  }
  const table = downloadsMap.packages && typeof downloadsMap.packages === 'object' ? downloadsMap.packages : downloadsMap
  const normalizedRepo = normalizeRepoSlug(repoSlug)
  let best
  for (const name of packageNames) {
    const entry = table[name]
    if (!entry || typeof entry !== 'object') continue
    if (normalizedRepo !== '') {
      const verifiedOwner = normalizeRepoSlug(packageOwners?.get?.(name) ?? '') || normalizeRepoSlug(entry.repo ?? '')
      if (verifiedOwner !== '' && verifiedOwner !== normalizedRepo) continue
      if (verifiedOwner === '' && sharedPackages?.has?.(name)) continue
    }
    const npm = Number.isSafeInteger(entry.npm) && entry.npm >= 0 ? entry.npm : 0
    const mirror = Number.isSafeInteger(entry.mirror) && entry.mirror >= 0 ? entry.mirror : 0
    const total = npm + mirror
    if (total <= 0) continue
    if (
      best === undefined ||
      total > best.total ||
      (total === best.total && npm > best.npm)
    ) {
      best = { total, npm, mirror }
    }
  }
  return best
}

function isoDayUtc(date) {
  return date.toISOString().slice(0, 10)
}

function fallbackWindow(now) {
  const end = new Date(now.getTime() - DAY_MS)
  const start = new Date(now.getTime() - 7 * DAY_MS)
  return { start: isoDayUtc(start), end: isoDayUtc(end) }
}

function isFreshCarryForward(updatedAt, now, maxAgeDays) {
  if (typeof updatedAt !== 'string' || !ISO_DAY_PATTERN.test(updatedAt)) return false
  const ms = Date.parse(`${updatedAt}T00:00:00Z`)
  if (!Number.isFinite(ms)) return false
  return now.getTime() - ms <= maxAgeDays * DAY_MS
}

function retryAfterMs(response, attempt, baseMs) {
  const header = response?.headers?.get?.('retry-after')?.trim()
  if (header) {
    const seconds = Number(header)
    if (Number.isFinite(seconds) && seconds >= 0) return Math.min(30_000, Math.ceil(seconds * 1000))
    const dateMs = Date.parse(header) - Date.now()
    if (Number.isFinite(dateMs) && dateMs >= 0) return Math.min(30_000, dateMs)
  }
  return Math.min(30_000, Math.max(baseMs, 1_000) * attempt)
}

async function fetchJsonWithRetry(url, fetcher, { timeoutMs, maxRetries, retryBaseMs }) {
  for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
    try {
      const response = await fetcher(url, {
        signal: AbortSignal.timeout(timeoutMs),
        headers: { accept: 'application/json' },
      })
      if (response.status === 404) {
        await response.body?.cancel?.()
        return { kind: 'not-found' }
      }
      if ((response.status === 429 || response.status >= 500) && attempt < maxRetries) {
        const waitMs = retryAfterMs(response, attempt + 1, retryBaseMs)
        await response.body?.cancel?.()
        if (waitMs > 0) await delay(waitMs)
        continue
      }
      if (!response.ok) {
        await response.body?.cancel?.()
        return { kind: 'error', reason: `HTTP ${response.status}` }
      }
      const data = await response.json()
      return { kind: 'ok', data }
    } catch (error) {
      if (attempt < maxRetries) {
        const waitMs = Math.min(15_000, Math.max(retryBaseMs, 500) * (attempt + 1))
        if (waitMs > 0) await delay(waitMs)
        continue
      }
      return { kind: 'error', reason: error?.message ?? String(error) }
    }
  }
  return { kind: 'error', reason: 'exhausted retries' }
}

async function runPool(items, concurrency, worker) {
  const limit = Math.max(1, Math.min(concurrency, items.length || 1))
  let cursor = 0
  const workers = Array.from({ length: limit }, async () => {
    while (cursor < items.length) {
      const index = cursor
      cursor += 1
      await worker(items[index], index)
    }
  })
  await Promise.all(workers)
}

/**
 * Detect and denoise full-history version-sweep inflation on `api.npmjs.org`.
 * Normal packages concentrate downloads in their latest 1-3 versions with a low
 * per-version median across historical releases; automated sweeps download every
 * historical version hundreds or thousands of times per week.
 */
export function denoiseVersionSweepDownloads(rawNpm, versionDownloads) {
  if (!Number.isSafeInteger(rawNpm) || rawNpm <= 0 || !versionDownloads || typeof versionDownloads !== 'object') {
    return { npm: Math.max(0, Number.isSafeInteger(rawNpm) ? rawNpm : 0), denoised: false }
  }
  const vals = Object.values(versionDownloads)
    .filter((v) => Number.isSafeInteger(v) && v >= 0)
    .sort((a, b) => b - a)
  if (vals.length < ANOMALY_MIN_VERSIONS) {
    return { npm: rawNpm, denoised: false }
  }
  const total = vals.reduce((acc, v) => acc + v, 0)
  if (total <= 0) {
    return { npm: rawNpm, denoised: false }
  }
  const median = vals[Math.floor(vals.length / 2)]
  const top3 = vals[0] + vals[1] + vals[2]
  const top3Share = top3 / total
  const isStandardSweep = vals.length >= ANOMALY_MIN_VERSIONS
    && median >= ANOMALY_MIN_MEDIAN
    && top3Share < ANOMALY_MAX_TOP3_SHARE
  const isDeepSweep = vals.length >= DEEP_SWEEP_MIN_VERSIONS
    && median >= DEEP_SWEEP_MIN_MEDIAN
    && top3Share < DEEP_SWEEP_MAX_TOP3_SHARE
  const isBackgroundSweep = vals.length >= BACKGROUND_SWEEP_MIN_VERSIONS
    && median >= BACKGROUND_SWEEP_MIN_MEDIAN
    && top3Share < ANOMALY_MAX_TOP3_SHARE
    && (median * vals.length) / total >= BACKGROUND_SWEEP_MIN_BG_SHARE
  if (!isStandardSweep && !isDeepSweep && !isBackgroundSweep) {
    return { npm: rawNpm, denoised: false }
  }
  const p75 = vals[Math.floor(vals.length * 0.25)]
  const top3Excess = vals.slice(0, 3).reduce((acc, v) => acc + Math.max(0, v - p75), 0)
  const denoisedNpm = Math.min(rawNpm, Math.max(0, Math.round(top3Excess)))
  return { npm: denoisedNpm, denoised: true, rawNpm }
}

/**
 * Detect and denoise inflated npmmirror downloads monotonically with respect to `npm`.
 * 1) Packages already flagged for npmjs full-history version sweeps are denoised only
 *    when rawMirror itself exceeds the healthy ceiling `ratioCap`, preserving healthy mirrors.
 * 2) Unflagged packages with extreme single-sided mirror spikes (`>= 2,000` and `> 5x npm`)
 *    are capped monotonically to `max(500, 3x npm)`.
 */
export function denoiseMirrorDownloads(npm, rawMirror, { npmRaw = 0, denoised = false } = {}) {
  const safeMirror = Number.isSafeInteger(rawMirror) && rawMirror > 0 ? rawMirror : 0
  if (safeMirror === 0) return { mirror: 0, denoised: false }
  const safeNpm = Number.isSafeInteger(npm) && npm > 0 ? npm : 0
  const ratioCap = Math.max(MIRROR_BASE_CAP, Math.round(safeNpm * MIRROR_TO_NPM_CAP))
  if (denoised && Number.isSafeInteger(npmRaw) && npmRaw > safeNpm) {
    if (safeMirror <= ratioCap) return { mirror: safeMirror, denoised: false }
    const scaled = Math.max(MIRROR_BASE_CAP, Math.round(safeMirror * (safeNpm / npmRaw)))
    const nextMirror = Math.min(safeMirror, scaled, ratioCap)
    if (nextMirror < safeMirror) return { mirror: nextMirror, denoised: true, rawMirror: safeMirror }
    return { mirror: safeMirror, denoised: false }
  }
  if (safeMirror >= MIRROR_ANOMALY_MIN && safeMirror > Math.max(MIRROR_BASE_CAP, safeNpm * MIRROR_TO_NPM_TRIGGER)) {
    return { mirror: ratioCap, denoised: true, rawMirror: safeMirror }
  }
  return { mirror: safeMirror, denoised: false }
}

/**
 * Query npm registry `/latest` manifests to resolve verified GitHub `owner/repo`
 * slugs for `packageNames`. Used to disambiguate packages referenced by multiple
 * repositories in `packages.json`.
 */
export async function fetchNpmPackageOwners(
  packageNames,
  { fetcher = fetch, concurrency = 8, timeoutMs = 15_000, maxRetries = 3, retryBaseMs = 2_000 } = {},
) {
  const uniqueNames = [...new Set(packageNames)].sort((a, b) => a.localeCompare(b, 'en'))
  const owners = new Map()
  await runPool(uniqueNames, concurrency, async (name) => {
    const url = `https://registry.npmjs.org/${encodeURIComponent(name)}/latest`
    const result = await fetchJsonWithRetry(url, fetcher, { timeoutMs, maxRetries, retryBaseMs })
    if (result.kind !== 'ok') return
    const slug = normalizeRepoSlug(npmRepositorySlug(result.data))
    if (slug !== '') owners.set(name, slug)
  })
  return owners
}

/**
 * Fetch 7-day download counts from npmjs.org and registry.npmmirror.com for `packageNames`.
 * Aligns npmmirror to the exact `{start}:{end}` window returned by npmjs.org, carries
 * forward fresh values from `previous` on transient network/429 failures, and resolves
 * verified GitHub repository ownership for `resolveOwnersFor` (duplicate packages).
 */
export async function collectNpmDownloads(
  packageNames,
  {
    fetcher = fetch,
    previous = null,
    subscriptionFallbackNpm = null,
    knownOwners = null,
    resolveOwnersFor = null,
    now = new Date(),
    npmConcurrency = 1,
    npmScopedDelayMs = 450,
    npmVersionsDelayMs = 450,
    mirrorConcurrency = 8,
    registryConcurrency = 8,
    npmBatchDelayMs = 200,
    denoiseMinNpm = DEFAULT_DENOISE_MIN_NPM,
    timeoutMs = 15_000,
    maxRetries = 3,
    retryBaseMs = 2_000,
    carryForwardDays = DEFAULT_CARRY_FORWARD_DAYS,
  } = {},
) {
  const uniqueNames = [...new Set(packageNames)].sort((a, b) => a.localeCompare(b, 'en'))
  const npmResults = new Map() // name -> { ok: boolean, downloads: number }
  const mirrorResults = new Map() // name -> { ok: boolean, downloads: number }
  let detectedWindow = null

  const unscoped = uniqueNames.filter((name) => !name.startsWith('@'))
  const scoped = uniqueNames.filter((name) => name.startsWith('@'))

  // 1a. npmjs.org bulk requests (up to 128 unscoped names per request).
  const unscopedBatches = []
  for (let offset = 0; offset < unscoped.length; offset += 128) {
    unscopedBatches.push(unscoped.slice(offset, offset + 128))
  }
  for (let i = 0; i < unscopedBatches.length; i += 1) {
    if (i > 0 && npmBatchDelayMs > 0) await delay(npmBatchDelayMs)
    const batch = unscopedBatches[i]
    const encoded = batch.map((name) => encodeURIComponent(name)).join(',')
    const url = `https://api.npmjs.org/downloads/point/last-week/${encoded}`
    const result = await fetchJsonWithRetry(url, fetcher, { timeoutMs, maxRetries, retryBaseMs })
    if (result.kind === 'not-found') {
      for (const name of batch) npmResults.set(name, { ok: true, downloads: 0 })
      continue
    }
    if (result.kind !== 'ok') {
      for (const name of batch) npmResults.set(name, { ok: false, downloads: 0 })
      continue
    }
    const payload = result.data
    for (const name of batch) {
      const entry = batch.length === 1 ? payload : payload?.[name]
      if (entry === null || entry === undefined) {
        npmResults.set(name, { ok: true, downloads: 0 })
        continue
      }
      if (
        entry.package === name &&
        Number.isSafeInteger(entry.downloads) &&
        entry.downloads >= 0 &&
        ISO_DAY_PATTERN.test(entry.start ?? '') &&
        ISO_DAY_PATTERN.test(entry.end ?? '') &&
        entry.start <= entry.end
      ) {
        if (detectedWindow === null) detectedWindow = { start: entry.start, end: entry.end }
        npmResults.set(name, { ok: true, downloads: entry.downloads })
      } else {
        npmResults.set(name, { ok: false, downloads: 0 })
      }
    }
  }

  // 1b. npmjs.org single requests for scoped packages (paced to avoid 429 rate limits).
  await runPool(scoped, npmConcurrency, async (name, index) => {
    if (index > 0 && npmScopedDelayMs > 0) await delay(npmScopedDelayMs)
    const url = `https://api.npmjs.org/downloads/point/last-week/${encodeURIComponent(name)}`
    const result = await fetchJsonWithRetry(url, fetcher, { timeoutMs, maxRetries, retryBaseMs })
    if (result.kind === 'not-found') {
      npmResults.set(name, { ok: true, downloads: 0 })
      return
    }
    if (result.kind !== 'ok') {
      npmResults.set(name, { ok: false, downloads: 0 })
      return
    }
    const entry = result.data
    if (
      entry?.package === name &&
      Number.isSafeInteger(entry.downloads) &&
      entry.downloads >= 0 &&
      ISO_DAY_PATTERN.test(entry.start ?? '') &&
      ISO_DAY_PATTERN.test(entry.end ?? '') &&
      entry.start <= entry.end
    ) {
      if (detectedWindow === null) detectedWindow = { start: entry.start, end: entry.end }
      npmResults.set(name, { ok: true, downloads: entry.downloads })
    } else {
      npmResults.set(name, { ok: false, downloads: 0 })
    }
  })

  const window = detectedWindow ?? fallbackWindow(now)

  // 2. npmmirror.com single requests aligned to the exact same `{start}:{end}` window.
  await runPool(uniqueNames, mirrorConcurrency, async (name) => {
    const url = `https://registry.npmmirror.com/downloads/point/${window.start}:${window.end}/${encodeURIComponent(name)}`
    const result = await fetchJsonWithRetry(url, fetcher, { timeoutMs, maxRetries, retryBaseMs })
    if (result.kind === 'not-found') {
      mirrorResults.set(name, { ok: true, downloads: 0 })
      return
    }
    if (result.kind !== 'ok') {
      mirrorResults.set(name, { ok: false, downloads: 0 })
      return
    }
    const downloads = Number(result.data?.downloads)
    if (Number.isSafeInteger(downloads) && downloads >= 0) {
      mirrorResults.set(name, { ok: true, downloads })
    } else {
      mirrorResults.set(name, { ok: false, downloads: 0 })
    }
  })

  // 3. Resolve verified GitHub repository owners for duplicate npm packages not already covered by knownOwners.
  const resolveOwnersSet = new Set(resolveOwnersFor ?? [])
  const ownerTargets = uniqueNames.filter(
    (name) => resolveOwnersSet.has(name) && normalizeRepoSlug(knownOwners?.get?.(name) ?? '') === '',
  )
  const registryOwners = ownerTargets.length > 0
    ? await fetchNpmPackageOwners(ownerTargets, {
      fetcher,
      concurrency: registryConcurrency,
      timeoutMs,
      maxRetries,
      retryBaseMs,
    })
    : new Map()

  // 4. Inspect per-version downloads on high-volume non-official packages to denoise full-history version sweeps.
  const versionCheckTargets = denoiseMinNpm > 0
    ? uniqueNames.filter((name) => {
      if (name.startsWith('@deepseek-ai/')) return false
      const res = npmResults.get(name)
      return res?.ok === true && res.downloads >= denoiseMinNpm
    })
    : []
  const versionDistributions = new Map() // name -> { ok: boolean, downloads: Record<string, number> | null }
  await runPool(versionCheckTargets, npmConcurrency, async (name, index) => {
    if (index > 0 && npmVersionsDelayMs > 0) await delay(npmVersionsDelayMs)
    const url = `https://api.npmjs.org/versions/${encodeURIComponent(name)}/last-week`
    const result = await fetchJsonWithRetry(url, fetcher, { timeoutMs, maxRetries, retryBaseMs })
    if (result.kind === 'ok' && result.data?.downloads && typeof result.data.downloads === 'object') {
      versionDistributions.set(name, { ok: true, downloads: result.data.downloads })
    } else {
      versionDistributions.set(name, { ok: false, downloads: null })
    }
  })

  const today = isoDayUtc(now)
  const prevPackages = previous?.packages && typeof previous.packages === 'object' ? previous.packages : {}
  const packages = {}
  const stats = {
    totalPackages: uniqueNames.length,
    withDownloads: 0,
    npmOk: 0,
    npmFailed: 0,
    mirrorOk: 0,
    mirrorFailed: 0,
    carriedForward: 0,
    ownersResolved: 0,
    denoised: 0,
    mirrorDenoised: 0,
  }

  for (const name of uniqueNames) {
    const npmRes = npmResults.get(name) ?? { ok: false, downloads: 0 }
    const mirrorRes = mirrorResults.get(name) ?? { ok: false, downloads: 0 }
    if (npmRes.ok) stats.npmOk += 1
    else stats.npmFailed += 1
    if (mirrorRes.ok) stats.mirrorOk += 1
    else stats.mirrorFailed += 1

    const prev = prevPackages[name]
    const canCarry = prev && isFreshCarryForward(prev.updated_at, now, carryForwardDays)
    const prevNpm = canCarry && Number.isSafeInteger(prev.npm) && prev.npm >= 0 ? prev.npm : 0
    const prevMirror = canCarry && Number.isSafeInteger(prev.mirror) && prev.mirror >= 0 ? prev.mirror : 0
    const prevNpmRaw = canCarry && Number.isSafeInteger(prev.npm_raw) && prev.npm_raw > prevNpm ? prev.npm_raw : 0
    const prevMirrorRaw = canCarry && Number.isSafeInteger(prev.mirror_raw) && prev.mirror_raw > prevMirror ? prev.mirror_raw : 0
    const subNpmRaw = subscriptionFallbackNpm?.get?.(name)
    const subNpm = Number.isSafeInteger(subNpmRaw) && subNpmRaw > 0 ? subNpmRaw : 0
    const hasCarriedNpm = canCarry && (prevNpm > 0 || prevNpmRaw > 0)

    let npm = npmRes.ok ? npmRes.downloads : (hasCarriedNpm ? prevNpm : subNpm)
    let npmRaw = 0
    if (npmRes.ok) {
      const verRes = versionDistributions.get(name)
      if (verRes?.ok) {
        const denoised = denoiseVersionSweepDownloads(npm, verRes.downloads)
        if (denoised.denoised) {
          npmRaw = denoised.rawNpm
          npm = denoised.npm
          stats.denoised += 1
        }
      } else if (verRes && !verRes.ok && prevNpmRaw > 0) {
        // Transient /versions/ failure on a previously denoised package: preserve denoised value.
        npmRaw = npm
        npm = Math.min(npm, prevNpm)
        stats.denoised += 1
      }
    } else if (hasCarriedNpm && prevNpmRaw > 0) {
      npmRaw = prevNpmRaw
    }

    let mirror = 0
    let mirrorRaw = 0
    if (mirrorRes.ok) {
      const mirrorCheck = denoiseMirrorDownloads(npm, mirrorRes.downloads, { npmRaw, denoised: npmRaw > npm })
      mirror = mirrorCheck.mirror
      mirrorRaw = mirrorCheck.denoised ? mirrorCheck.rawMirror : 0
      if (mirrorCheck.denoised) stats.mirrorDenoised += 1
    } else if (canCarry && (prevMirror > 0 || prevMirrorRaw > 0)) {
      if (!npmRes.ok) {
        // Both sources carried forward: preserve previously denoised mirror and audit raw without compounding.
        mirror = prevMirror
        mirrorRaw = prevMirrorRaw
        if (mirrorRaw > mirror) stats.mirrorDenoised += 1
      } else {
        const baselineRawMirror = prevMirrorRaw > 0 ? prevMirrorRaw : prevMirror
        const mirrorCheck = denoiseMirrorDownloads(npm, baselineRawMirror, { npmRaw, denoised: npmRaw > npm })
        mirror = mirrorCheck.mirror
        mirrorRaw = mirrorCheck.denoised ? mirrorCheck.rawMirror : 0
        if (mirrorCheck.denoised) stats.mirrorDenoised += 1
      }
    }
    const usedCarry = (!npmRes.ok && (hasCarriedNpm || subNpm > 0)) || (!mirrorRes.ok && canCarry && (prevMirror > 0 || prevMirrorRaw > 0))
    if (usedCarry) stats.carriedForward += 1

    if (npm + mirror > 0) {
      const updatedAt = npmRes.ok && mirrorRes.ok ? today : (canCarry ? prev.updated_at : today)
      const ownerRepo = resolveOwnersSet.has(name)
        ? (
          normalizeRepoSlug(knownOwners?.get?.(name) ?? '') ||
          normalizeRepoSlug(registryOwners.get(name) ?? '') ||
          normalizeRepoSlug(prev?.repo ?? '')
        )
        : ''
      if (ownerRepo !== '') stats.ownersResolved += 1
      packages[name] = {
        npm,
        mirror,
        ...(npmRaw > npm ? { npm_raw: npmRaw } : {}),
        ...(mirrorRaw > mirror ? { mirror_raw: mirrorRaw } : {}),
        ...(ownerRepo !== '' ? { repo: ownerRepo } : {}),
        updated_at: updatedAt,
      }
      stats.withDownloads += 1
    }
  }

  return {
    data: {
      schema_version: 1,
      fetched_at: now.toISOString(),
      window,
      packages,
    },
    stats,
  }
}

async function main() {
  const root = new URL('../', import.meta.url)
  const packagesData = JSON.parse(await readFile(new URL('data/packages.json', root), 'utf8'))
  let subscriptionIndex = null
  try {
    subscriptionIndex = JSON.parse(await readFile(new URL('data/dsh-market-index.json', root), 'utf8'))
  } catch (error) {
    if (error?.code !== 'ENOENT') throw error
  }
  let previous = null
  try {
    previous = JSON.parse(await readFile(new URL('data/npm-downloads.json', root), 'utf8'))
  } catch (error) {
    if (error?.code !== 'ENOENT') throw error
  }

  const subscriptionFallbackNpm = new Map()
  for (const plugin of subscriptionIndex?.plugins ?? []) {
    const dl = plugin?.metadata?.sortKeys?.npm_weekly_downloads
    if (typeof plugin?.name === 'string' && Number.isSafeInteger(dl) && dl > 0) {
      subscriptionFallbackNpm.set(plugin.name, dl)
    }
  }

  const allNames = extractAllNpmPackages(packagesData, subscriptionIndex)
  const knownOwners = extractSubscriptionNpmOwners(subscriptionIndex)
  const duplicateNames = extractDuplicateNpmPackages(packagesData, subscriptionIndex)
  console.log(
    `Collecting weekly npm + npmmirror downloads for ${allNames.length} packages ` +
    `(${duplicateNames.size} shared across multiple repos)...`,
  )
  const { data, stats } = await collectNpmDownloads(allNames, {
    previous,
    subscriptionFallbackNpm,
    knownOwners,
    resolveOwnersFor: duplicateNames,
  })
  await writeFile(new URL('data/npm-downloads.json', root), `${JSON.stringify(data, null, 2)}\n`, 'utf8')
  console.log(
    `Wrote data/npm-downloads.json — window ${data.window.start}..${data.window.end}, ` +
    `${stats.withDownloads}/${stats.totalPackages} with downloads ` +
    `(npm ok=${stats.npmOk} fail=${stats.npmFailed}, mirror ok=${stats.mirrorOk} fail=${stats.mirrorFailed}, ` +
    `carried=${stats.carriedForward}, owners=${stats.ownersResolved}/${duplicateNames.size}, denoised=${stats.denoised}, mirrorDenoised=${stats.mirrorDenoised}).`,
  )
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  await main()
}
