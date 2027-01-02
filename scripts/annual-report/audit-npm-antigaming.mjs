#!/usr/bin/env node
// Multi-layer NPM download anti-spoofing and canonical ownership audit for the 2026 DSH Annual Report.
// Reuses battle-tested ownership/denoising helpers from scripts/fetch-npm-downloads.mjs and adds
// live 60-day daily curve, per-version distribution, cross-signal engagement, and author-farm checks.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'
import {
  denoiseMirrorDownloads,
  denoiseVersionSweepDownloads,
  extractDuplicateNpmPackages,
  extractRepoNpmPackages,
  extractSubscriptionNpmOwners,
  fetchNpmPackageOwners,
} from '../fetch-npm-downloads.mjs'
import { catalogRepositories, loadState } from '../render.mjs'

const ROOT = process.cwd()
const OUT_JSON = path.join(ROOT, 'reports', '2026', 'data', 'npm-anti-gaming-audit.json')
const RANGE_START = '2026-11-01'
const RANGE_END = '2026-12-31'

async function fetchJsonRetry(url, { timeoutMs = 15_000, maxRetries = 4, retryBaseMs = 1_500 } = {}) {
  for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
    try {
      const res = await fetch(url, {
        signal: AbortSignal.timeout(timeoutMs),
        headers: { accept: 'application/json', 'user-agent': 'dsh-annual-report-2026-audit' },
      })
      if (res.status === 404) {
        await res.body?.cancel?.()
        return { kind: 'not-found' }
      }
      if ((res.status === 429 || res.status >= 500) && attempt < maxRetries) {
        const ra = Number(res.headers.get('retry-after'))
        await res.body?.cancel?.()
        const waitMs = Number.isFinite(ra) && ra > 0
          ? Math.min(30_000, Math.ceil(ra * 1000))
          : Math.min(20_000, retryBaseMs * (attempt + 1))
        await delay(waitMs)
        continue
      }
      if (!res.ok) {
        await res.body?.cancel?.()
        return { kind: 'error', status: res.status }
      }
      return { kind: 'ok', data: await res.json() }
    } catch (err) {
      if (attempt < maxRetries) {
        await delay(Math.min(15_000, retryBaseMs * (attempt + 1)))
        continue
      }
      return { kind: 'error', reason: err?.message ?? String(err) }
    }
  }
  return { kind: 'error', reason: 'exhausted' }
}

async function runPool(items, concurrency, paceMs, worker) {
  let cursor = 0
  const workers = Array.from({ length: Math.max(1, Math.min(concurrency, items.length || 1)) }, async () => {
    while (cursor < items.length) {
      const idx = cursor
      cursor += 1
      if (idx > 0 && paceMs > 0) await delay(paceMs)
      await worker(items[idx], idx)
    }
  })
  await Promise.all(workers)
}

function analyzeDailyCurve(downloadsArr, versionDatesSet) {
  if (!Array.isArray(downloadsArr) || downloadsArr.length === 0) {
    return {
      days_count: 0,
      total_60d: 0,
      total_30d: 0,
      max_day: 0,
      max_day_date: null,
      max_day_share_30d: 0,
      flat_plateau_days: 0,
      flat_plateau_cv: null,
      burst_cliff: false,
      flat_robot_plateau: false,
      zero_to_huge_cliff: false,
    }
  }
  const sorted = [...downloadsArr].sort((a, b) => a.day.localeCompare(b.day))
  const total60 = sorted.reduce((a, b) => a + (b.downloads || 0), 0)
  const last30 = sorted.filter((d) => d.day >= '2026-12-01' && d.day <= RANGE_END)
  const total30 = last30.reduce((a, b) => a + (b.downloads || 0), 0)
  let maxDay = 0
  let maxDayDate = null
  for (const d of last30) {
    if ((d.downloads || 0) > maxDay) {
      maxDay = d.downloads || 0
      maxDayDate = d.day
    }
  }
  const maxDayShare30 = total30 > 0 ? maxDay / total30 : 0

  // Check if maxDayDate is within ±2 days of an npm version publish
  let nearPublish = false
  if (maxDayDate && versionDatesSet.size > 0) {
    const t = Date.parse(`${maxDayDate}T00:00:00Z`)
    for (const vd of versionDatesSet) {
      const vt = Date.parse(`${vd}T00:00:00Z`)
      if (Number.isFinite(vt) && Math.abs(t - vt) <= 2 * 86_400_000) {
        nearPublish = true
        break
      }
    }
  }
  const burstCliff = total30 >= 5_000 && maxDayShare30 > 0.45 && !nearPublish

  // Check longest contiguous streak of days >= 1,500 and CV across that streak
  let bestStreak = []
  let curStreak = []
  for (const d of sorted) {
    if ((d.downloads || 0) >= 1_500) {
      curStreak.push(d.downloads)
      if (curStreak.length > bestStreak.length) bestStreak = [...curStreak]
    } else {
      curStreak = []
    }
  }
  let flatCv = null
  let flatRobotPlateau = false
  if (bestStreak.length >= 10) {
    const mean = bestStreak.reduce((a, b) => a + b, 0) / bestStreak.length
    const variance = bestStreak.reduce((a, b) => a + (b - mean) ** 2, 0) / bestStreak.length
    flatCv = mean > 0 ? Math.sqrt(variance) / mean : null
    if (flatCv !== null && flatCv < 0.08) flatRobotPlateau = true
  }

  // Sudden cliff: early half median < 50/day jumping to last-14d median >= 3,000/day
  const earlyVals = sorted.slice(0, Math.max(1, sorted.length - 14)).map((d) => d.downloads || 0).sort((a, b) => a - b)
  const lateVals = sorted.slice(-14).map((d) => d.downloads || 0).sort((a, b) => a - b)
  const earlyMed = earlyVals[Math.floor(earlyVals.length / 2)] || 0
  const lateMed = lateVals[Math.floor(lateVals.length / 2)] || 0
  const zeroToHugeCliff = earlyVals.length >= 14 && earlyMed < 50 && lateMed >= 3_000

  return {
    days_count: sorted.length,
    total_60d: total60,
    total_30d: total30,
    max_day: maxDay,
    max_day_date: maxDayDate,
    max_day_share_30d: Number(maxDayShare30.toFixed(4)),
    flat_plateau_days: bestStreak.length,
    flat_plateau_cv: flatCv !== null ? Number(flatCv.toFixed(4)) : null,
    burst_cliff: burstCliff,
    flat_robot_plateau: flatRobotPlateau,
    zero_to_huge_cliff: zeroToHugeCliff,
  }
}

async function main() {
  await mkdir(path.dirname(OUT_JSON), { recursive: true })

  console.log('[1/5] Loading local snapshot, packages, npm-downloads, and discovery index...')
  const state = await loadState()
  const catalog = catalogRepositories(state)
  const [packagesData, npmDownloadsData, subscriptionIndex] = await Promise.all([
    readFile(path.join(ROOT, 'data', 'packages.json'), 'utf8').then(JSON.parse),
    readFile(path.join(ROOT, 'data', 'npm-downloads.json'), 'utf8').then(JSON.parse),
    readFile(path.join(ROOT, 'data', 'dsh-market-index.json'), 'utf8').then(JSON.parse),
  ])

  const repoByLower = new Map(state.snapshot.repositories.map((r) => [r.full_name.toLowerCase(), r]))
  const catalogSet = new Set(catalog.map((r) => r.full_name.toLowerCase()))
  const dlTable = npmDownloadsData.packages || {}

  // Layer 1: Audit existing denoised records in npm-downloads.json (npm_raw / mirror_raw)
  const existingDenoisedNpm = []
  const existingDenoisedMirror = []
  let rawNpmTableTotal = 0
  let rawMirrorTableTotal = 0
  let storedNpmTableTotal = 0
  let storedMirrorTableTotal = 0
  for (const [pkg, v] of Object.entries(dlTable)) {
    const npm = Number.isSafeInteger(v.npm) ? v.npm : 0
    const mirror = Number.isSafeInteger(v.mirror) ? v.mirror : 0
    const npmRaw = Number.isSafeInteger(v.npm_raw) ? v.npm_raw : npm
    const mirrorRaw = Number.isSafeInteger(v.mirror_raw) ? v.mirror_raw : mirror
    storedNpmTableTotal += npm
    storedMirrorTableTotal += mirror
    rawNpmTableTotal += npmRaw
    rawMirrorTableTotal += mirrorRaw
    if (Number.isSafeInteger(v.npm_raw) && v.npm_raw > npm) {
      existingDenoisedNpm.push({ pkg, npm, npm_raw: v.npm_raw, removed: v.npm_raw - npm })
    }
    if (Number.isSafeInteger(v.mirror_raw) && v.mirror_raw > mirror) {
      existingDenoisedMirror.push({ pkg, mirror, mirror_raw: v.mirror_raw, removed: v.mirror_raw - mirror })
    }
  }
  console.log(`  Layer 1: existing npm_raw denoised=${existingDenoisedNpm.length}, mirror_raw denoised=${existingDenoisedMirror.length}`)

  // Layer 2: Canonical Ownership Enforcement
  console.log('[2/5] Resolving canonical npm package ownership...')
  const subOwners = extractSubscriptionNpmOwners(subscriptionIndex)
  const duplicatePkgs = extractDuplicateNpmPackages(packagesData, subscriptionIndex)

  const refsByPkg = new Map() // pkg -> Set(repoSlug)
  for (const [repoSlug, record] of Object.entries(packagesData.entries || {})) {
    const lower = repoSlug.toLowerCase()
    for (const pkg of extractRepoNpmPackages(record)) {
      if (!refsByPkg.has(pkg)) refsByPkg.set(pkg, new Set())
      refsByPkg.get(pkg).add(lower)
    }
  }

  // Initial canonical map: subscription owner > npm-downloads entry.repo > unique single referrer
  const canonicalOwner = new Map()
  const ownerSource = new Map()
  for (const [pkg, owner] of subOwners) {
    canonicalOwner.set(pkg, owner)
    ownerSource.set(pkg, 'subscription-index')
  }
  for (const [pkg, entry] of Object.entries(dlTable)) {
    if (!canonicalOwner.has(pkg) && typeof entry.repo === 'string' && entry.repo.trim()) {
      canonicalOwner.set(pkg, entry.repo.trim().toLowerCase())
      ownerSource.set(pkg, 'npm-downloads-meta')
    }
  }
  const unresolvedSharedHighDl = []
  for (const [pkg, repos] of refsByPkg) {
    if (canonicalOwner.has(pkg)) continue
    if (repos.size === 1) {
      canonicalOwner.set(pkg, [...repos][0])
      ownerSource.set(pkg, 'unique-packages-ref')
    } else {
      const e = dlTable[pkg]
      const tot = (e?.npm || 0) + (e?.mirror || 0)
      if (tot >= 1_000) unresolvedSharedHighDl.push(pkg)
    }
  }
  if (unresolvedSharedHighDl.length > 0) {
    console.log(`  Querying npm registry /latest for ${unresolvedSharedHighDl.length} unresolved shared packages...`)
    const resolved = await fetchNpmPackageOwners(unresolvedSharedHighDl, { concurrency: 6 })
    for (const [pkg, slug] of resolved) {
      canonicalOwner.set(pkg, slug)
      ownerSource.set(pkg, 'npm-registry-latest')
    }
  }
  // Fallback for remaining unresolved shared packages: pick highest-star repo among referrers only if unambiguous, else mark ambiguous
  const ambiguousShared = []
  for (const [pkg, repos] of refsByPkg) {
    if (canonicalOwner.has(pkg) || repos.size <= 1) continue
    ambiguousShared.push({ pkg, repos: [...repos], weekly_dl: (dlTable[pkg]?.npm || 0) + (dlTable[pkg]?.mirror || 0) })
  }

  // Record duplicate hijacks
  const duplicateHijacks = []
  for (const [pkg, repos] of refsByPkg) {
    const owner = canonicalOwner.get(pkg)
    const e = dlTable[pkg]
    const tot = (e?.npm || 0) + (e?.mirror || 0)
    if (!owner || repos.size <= 1) continue
    for (const slug of repos) {
      if (slug !== owner) {
        duplicateHijacks.push({
          repo: repoByLower.get(slug)?.full_name || slug,
          repo_lower: slug,
          repo_stars: repoByLower.get(slug)?.stargazers_count ?? 0,
          pkg,
          canonical_owner: repoByLower.get(owner)?.full_name || owner,
          canonical_owner_stars: repoByLower.get(owner)?.stargazers_count ?? 0,
          hijacked_weekly_dl: tot,
        })
      }
    }
  }
  duplicateHijacks.sort((a, b) => b.hijacked_weekly_dl - a.hijacked_weekly_dl)
  console.log(`  Layer 2: canonical owners=${canonicalOwner.size}, duplicate hijacks=${duplicateHijacks.length}, ambiguous=${ambiguousShared.length}`)

  // Build repo -> best canonical package record
  const repoBestPkg = new Map()
  for (const [pkg, owner] of canonicalOwner) {
    const e = dlTable[pkg]
    if (!e) continue
    const npm = Number.isSafeInteger(e.npm) ? e.npm : 0
    const mirror = Number.isSafeInteger(e.mirror) ? e.mirror : 0
    const total = npm + mirror
    if (total <= 0) continue
    const cur = repoBestPkg.get(owner)
    if (!cur || total > cur.total || (total === cur.total && npm > cur.npm)) {
      repoBestPkg.set(owner, {
        pkg,
        owner,
        owner_source: ownerSource.get(pkg),
        npm,
        mirror,
        total,
        npm_raw: Number.isSafeInteger(e.npm_raw) ? e.npm_raw : npm,
        mirror_raw: Number.isSafeInteger(e.mirror_raw) ? e.mirror_raw : mirror,
        had_existing_npm_denoise: Number.isSafeInteger(e.npm_raw) && e.npm_raw > npm,
        had_existing_mirror_denoise: Number.isSafeInteger(e.mirror_raw) && e.mirror_raw > mirror,
      })
    }
  }

  // Layer 3: Select top 150 canonical packages + all suspicious low-star high-dl packages for live forensics
  const allCanonicalList = [...repoBestPkg.values()]
    .filter((x) => !x.pkg.startsWith('@deepseek-ai/'))
    .sort((a, b) => b.total - a.total)

  const targetPkgSet = new Set()
  for (const item of allCanonicalList.slice(0, 150)) targetPkgSet.add(item.pkg)
  for (const item of allCanonicalList) {
    const repo = repoByLower.get(item.owner)
    const stars = repo?.stargazers_count ?? 0
    if (stars < 50 && item.total >= 5_000) targetPkgSet.add(item.pkg)
    if (item.had_existing_npm_denoise || item.had_existing_mirror_denoise) targetPkgSet.add(item.pkg)
  }
  const targetPkgs = [...targetPkgSet]
  console.log(`[3/5] Running live 60-day curve + version distribution forensics on ${targetPkgs.length} packages...`)

  const liveForensics = new Map()
  let okRange = 0
  let okVer = 0
  let okReg = 0
  await runPool(targetPkgs, 2, 380, async (pkg, idx) => {
    if (idx > 0 && idx % 30 === 0) {
      console.log(`  Forensics progress: ${idx}/${targetPkgs.length} (rangeOk=${okRange}, verOk=${okVer})`)
    }
    const enc = encodeURIComponent(pkg)
    const [rangeRes, verRes, regRes] = await Promise.all([
      fetchJsonRetry(`https://api.npmjs.org/downloads/range/${RANGE_START}:${RANGE_END}/${enc}`),
      fetchJsonRetry(`https://api.npmjs.org/versions/${enc}/last-week`),
      fetchJsonRetry(`https://registry.npmjs.org/${enc}`),
    ])
    if (rangeRes.kind === 'ok') okRange += 1
    if (verRes.kind === 'ok') okVer += 1
    if (regRes.kind === 'ok') okReg += 1

    const timeObj = regRes.kind === 'ok' && regRes.data?.time && typeof regRes.data.time === 'object'
      ? regRes.data.time
      : {}
    const versionEntries = Object.entries(timeObj).filter(([k]) => k !== 'created' && k !== 'modified')
    const versionDatesSet = new Set(versionEntries.map(([, ts]) => String(ts).slice(0, 10)))

    const curve = rangeRes.kind === 'ok'
      ? analyzeDailyCurve(rangeRes.data?.downloads, versionDatesSet)
      : null

    let verStats = null
    if (verRes.kind === 'ok' && verRes.data?.downloads && typeof verRes.data.downloads === 'object') {
      const vals = Object.values(verRes.data.downloads).filter((v) => Number.isSafeInteger(v) && v >= 0).sort((a, b) => b - a)
      const totalV = vals.reduce((a, b) => a + b, 0)
      const top3 = vals.slice(0, 3).reduce((a, b) => a + b, 0)
      const med = vals.length > 0 ? vals[Math.floor(vals.length / 2)] : 0
      const liveDenoise = denoiseVersionSweepDownloads(totalV, verRes.data.downloads)
      verStats = {
        versions_with_dl: vals.length,
        total_ver_dl: totalV,
        median_per_ver: med,
        top3_share: totalV > 0 ? Number((top3 / totalV).toFixed(4)) : 0,
        live_sweep_triggered: liveDenoise.denoised,
        live_denoised_npm: liveDenoise.npm,
      }
    }

    liveForensics.set(pkg, {
      versions_published: versionEntries.length,
      first_published: timeObj.created || null,
      last_published: timeObj.modified || null,
      curve,
      ver_stats: verStats,
    })
  })
  console.log(`  Live forensics finished: targets=${targetPkgs.length}, rangeOk=${okRange}, verOk=${okVer}, regOk=${okReg}`)

  // Layer 4: Multi-signal classification including S5_author_sync_farm
  console.log('[4/5] Evaluating 6 anti-spoofing signals & assigning verdicts...')
  const lowStarHighDlByAuthor = new Map() // ghOwner -> list of items
  for (const item of allCanonicalList) {
    const repo = repoByLower.get(item.owner)
    const stars = repo?.stargazers_count ?? 0
    const ghOwner = item.owner.split('/')[0]
    if (stars < 50 && item.total >= 10_000) {
      if (!lowStarHighDlByAuthor.has(ghOwner)) lowStarHighDlByAuthor.set(ghOwner, [])
      lowStarHighDlByAuthor.get(ghOwner).push(item)
    }
  }
  const syncFarmAuthors = new Set()
  for (const [ghOwner, items] of lowStarHighDlByAuthor) {
    if (items.length >= 3) syncFarmAuthors.add(ghOwner)
  }

  const canonicalRepoDownloads = {}
  const forensicTopPackages = []
  const flaggedPackages = []

  const verdictCounts = {
    clean: 0,
    high_velocity_verified: 0,
    denoised_sweep: 0,
    suspected_spoof: 0,
  }
  const verdictDownloads = {
    clean: 0,
    high_velocity_verified: 0,
    denoised_sweep: 0,
    suspected_spoof: 0,
  }
  const signalCounts = {}

  for (const item of allCanonicalList) {
    const repo = repoByLower.get(item.owner)
    const stars = repo?.stargazers_count ?? 0
    const forks = repo?.forks_count ?? 0
    const ghOwner = item.owner.split('/')[0]
    const f = liveForensics.get(item.pkg) || null
    const signals = []

    // S1: Version sweep
    const liveSweep = Boolean(f?.ver_stats?.live_sweep_triggered)
    if (item.had_existing_npm_denoise || liveSweep) signals.push('S1_version_sweep')

    // S2: Mirror spike
    const mirrorCheck = denoiseMirrorDownloads(item.npm, item.mirror, {
      npmRaw: item.npm_raw,
      denoised: item.had_existing_npm_denoise || liveSweep,
    })
    if (item.had_existing_mirror_denoise || mirrorCheck.denoised) signals.push('S2_mirror_spike')

    // S3: Synthetic daily curve
    if (f?.curve?.burst_cliff) signals.push('S3_burst_cliff')
    if (f?.curve?.flat_robot_plateau) signals.push('S3_flat_robot_plateau')
    if (f?.curve?.zero_to_huge_cliff && stars < 50 && forks < 5) signals.push('S3_zero_to_huge_cliff')

    // S4: Star/engagement mismatch
    const dlPerStar = stars > 0 ? Number((item.total / stars).toFixed(1)) : item.total
    if (item.total >= 10_000 && stars < 30 && forks < 5) signals.push('S4_star_engagement_mismatch')

    // S5: Author sync farm
    if (syncFarmAuthors.has(ghOwner) && stars < 50 && item.total >= 10_000) {
      signals.push('S5_author_sync_farm')
    }

    // Apply any additional live sweep denoising if not already denoised
    let adjNpm = item.npm
    let adjMirror = item.mirror
    if (liveSweep && !item.had_existing_npm_denoise && f?.ver_stats?.live_denoised_npm < adjNpm) {
      adjNpm = f.ver_stats.live_denoised_npm
      const mRe = denoiseMirrorDownloads(adjNpm, adjMirror, { npmRaw: item.npm, denoised: true })
      adjMirror = mRe.mirror
    } else if (mirrorCheck.denoised && !item.had_existing_mirror_denoise) {
      adjMirror = mirrorCheck.mirror
    }
    const adjTotal = adjNpm + adjMirror

    // S6 & Verdict determination
    let verdict = 'clean'
    const hasSyntheticCurve = signals.includes('S3_burst_cliff') || signals.includes('S3_flat_robot_plateau') || signals.includes('S3_zero_to_huge_cliff')
    const hasStrongCommunity = stars >= 300 || forks >= 30

    if (signals.includes('S5_author_sync_farm')) {
      verdict = 'suspected_spoof'
    } else if (stars <= 5 && forks <= 1 && item.total >= 15_000) {
      if (!signals.includes('S4_star_engagement_mismatch')) signals.push('S4_star_engagement_mismatch')
      verdict = 'suspected_spoof'
    } else if (signals.includes('S4_star_engagement_mismatch') && (hasSyntheticCurve || signals.includes('S1_version_sweep') || signals.includes('S2_mirror_spike') || dlPerStar >= 1_000)) {
      verdict = 'suspected_spoof'
    } else if (hasSyntheticCurve && stars < 100 && forks < 10) {
      verdict = 'suspected_spoof'
    } else if (signals.includes('S1_version_sweep') || signals.includes('S2_mirror_spike')) {
      verdict = 'denoised_sweep'
    } else if (hasStrongCommunity && (adjTotal >= 50_000 || dlPerStar >= 150)) {
      signals.push('S6_high_velocity_legit')
      verdict = 'high_velocity_verified'
    }

    verdictCounts[verdict] += 1
    verdictDownloads[verdict] += adjTotal
    for (const s of signals) signalCounts[s] = (signalCounts[s] || 0) + 1

    const rec = {
      repo: repo?.full_name || item.owner,
      in_catalog: catalogSet.has(item.owner),
      pkg: item.pkg,
      owner_source: item.owner_source,
      stars,
      forks,
      npm: adjNpm,
      mirror: adjMirror,
      total: adjTotal,
      raw_total: item.npm_raw + item.mirror_raw,
      mirror_share_pct: adjTotal > 0 ? Number(((adjMirror / adjTotal) * 100).toFixed(1)) : 0,
      dl_per_star: dlPerStar,
      verdict,
      signals,
      versions_published: f?.versions_published ?? null,
      downloads_60d: f?.curve?.total_60d ?? null,
      downloads_30d: f?.curve?.total_30d ?? null,
      curve_summary: f?.curve ?? null,
      ver_stats: f?.ver_stats ?? null,
    }
    canonicalRepoDownloads[item.owner] = rec
    if (f) forensicTopPackages.push(rec)
    if (verdict !== 'clean') flaggedPackages.push(rec)
  }

  flaggedPackages.sort((a, b) => b.raw_total - a.raw_total)
  forensicTopPackages.sort((a, b) => b.total - a.total)

  const canonicalTotalDl = allCanonicalList.reduce((a, b) => a + b.total, 0)
  const cleanEffectiveDl = verdictDownloads.clean + verdictDownloads.high_velocity_verified + verdictDownloads.denoised_sweep
  const spoofExcludedDl = verdictDownloads.suspected_spoof

  const out = {
    schema_version: 1,
    generated_at: new Date().toISOString(),
    npm_window: npmDownloadsData.window,
    forensic_range: { start: RANGE_START, end: RANGE_END },
    live_probe_coverage: {
      targets: targetPkgs.length,
      range_ok: okRange,
      versions_ok: okVer,
      registry_ok: okReg,
      range_coverage_pct: targetPkgs.length > 0 ? Number(((okRange / targetPkgs.length) * 100).toFixed(1)) : 0,
    },
    summary: {
      total_packages_in_snapshot: Object.keys(dlTable).length,
      raw_table_total_downloads: rawNpmTableTotal + rawMirrorTableTotal,
      stored_table_total_downloads: storedNpmTableTotal + storedMirrorTableTotal,
      existing_layer1_npm_denoised_count: existingDenoisedNpm.length,
      existing_layer1_mirror_denoised_count: existingDenoisedMirror.length,
      existing_layer1_removed_downloads: (rawNpmTableTotal - storedNpmTableTotal) + (rawMirrorTableTotal - storedMirrorTableTotal),
      canonical_packages_matched: allCanonicalList.length,
      canonical_total_downloads: canonicalTotalDl,
      duplicate_packages_detected: duplicatePkgs.size,
      duplicate_hijack_repos_blocked: duplicateHijacks.length,
      ambiguous_shared_packages: ambiguousShared.length,
      sync_farm_authors: [...syncFarmAuthors],
      verdict_counts: verdictCounts,
      verdict_downloads: verdictDownloads,
      signal_counts: signalCounts,
      clean_effective_weekly_downloads: cleanEffectiveDl,
      spoof_excluded_weekly_downloads: spoofExcludedDl,
      spoof_share_of_canonical_pct: canonicalTotalDl > 0 ? Number(((spoofExcludedDl / canonicalTotalDl) * 100).toFixed(2)) : 0,
    },
    duplicate_hijacks: duplicateHijacks.slice(0, 100),
    ambiguous_shared: ambiguousShared.slice(0, 50),
    flagged_packages: flaggedPackages,
    forensic_top_packages: forensicTopPackages,
    canonical_repo_downloads: canonicalRepoDownloads,
  }

  await writeFile(OUT_JSON, JSON.stringify(out, null, 2) + '\n', 'utf8')
  console.log('[5/5] Audit summary:', JSON.stringify(out.summary, null, 2))
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
