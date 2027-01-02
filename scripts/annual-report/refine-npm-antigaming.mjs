#!/usr/bin/env node
// Fast offline refinement pass on reports/2026/data/npm-anti-gaming-audit.json applying
// Layer 5 dual-channel mirror asymmetry (S7) and extreme burst / version-count amplification (S8)
// without discarding or re-fetching the frozen 60-day live forensic records.
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

const ROOT = process.cwd()
const AUDIT_JSON = path.join(ROOT, 'reports', '2026', 'data', 'npm-anti-gaming-audit.json')

async function main() {
  const audit = JSON.parse(await readFile(AUDIT_JSON, 'utf8'))
  const map = audit.canonical_repo_downloads || {}
  const syncFarmAuthors = new Set(audit.summary?.sync_farm_authors || [])

  const verdictCounts = {
    clean: 0,
    high_velocity_verified: 0,
    denoised_sweep: 0,
    asymmetry_capped: 0,
    suspected_spoof: 0,
  }
  const verdictDownloads = {
    clean: 0,
    high_velocity_verified: 0,
    denoised_sweep: 0,
    asymmetry_capped: 0,
    suspected_spoof: 0,
  }
  const signalCounts = {}
  const flaggedPackages = []

  let canonicalRawEffectiveDiff = 0

  for (const [slug, rec] of Object.entries(map)) {
    const signals = new Set((rec.signals || []).filter((s) => !s.startsWith('S7_') && !s.startsWith('S8_')))
    const owner = slug.split('/')[0]
    let verdict = rec.verdict
    let effNpm = rec.npm
    let effMirror = rec.mirror
    let effTotal = rec.total

    // S7: npmjs-only extreme asymmetry (genuine DSH ecosystem mirror share is ~15-35%; <3% with huge npmjs volume indicates non-organic/CI/bot traffic)
    if (rec.npm >= 25_000 && rec.mirror_share_pct < 3.0 && rec.stars < 1_000) {
      signals.add('S7_npmjs_only_asymmetry')
      if (rec.stars < 100 && rec.forks < 5) {
        verdict = 'suspected_spoof'
      } else if (verdict !== 'suspected_spoof') {
        verdict = 'asymmetry_capped'
        // Mirror-anchored conservative organic upper bound (assuming >=20% organic mirror share)
        const anchoredTotal = Math.max(rec.mirror * 5, 5_000)
        if (anchoredTotal < effTotal) {
          effTotal = anchoredTotal
          effNpm = Math.max(0, effTotal - effMirror)
        }
      }
    }

    // S8a: Extreme single-day burst (>65% of 30d downloads on one day & >500k single day)
    if (rec.curve_summary && rec.curve_summary.max_day_share_30d > 0.65 && rec.curve_summary.max_day >= 500_000) {
      signals.add('S8_single_day_burst')
      if (verdict !== 'suspected_spoof') {
        verdict = 'asymmetry_capped'
        const anchoredTotal = Math.max(rec.mirror * 5, 15_000)
        if (anchoredTotal < effTotal) {
          effTotal = anchoredTotal
          effNpm = Math.max(0, effTotal - effMirror)
        }
      }
    }

    // S8b: Extreme version-count crawler amplification (>=1,000 published npm versions with low top3 version share)
    if ((rec.versions_published || 0) >= 1_000 && rec.ver_stats && rec.ver_stats.top3_share > 0 && rec.ver_stats.top3_share < 0.55) {
      signals.add('S8_version_count_amplification')
      const top3Npm = Math.round(rec.npm * rec.ver_stats.top3_share)
      if (top3Npm < effNpm) {
        effNpm = top3Npm
        effTotal = effNpm + effMirror
      }
    }

    // Sync-farm author tainting on secondary low-star / sweep packages
    if (syncFarmAuthors.has(owner) && (signals.has('S1_version_sweep') || (rec.stars < 120 && rec.total >= 5_000))) {
      signals.add('S5_author_sync_farm')
      verdict = 'suspected_spoof'
    }

    const sigArr = [...signals]
    rec.signals = sigArr
    rec.verdict = verdict
    rec.effective_npm = effNpm
    rec.effective_mirror = effMirror
    rec.effective_total = verdict === 'suspected_spoof' ? 0 : effTotal

    canonicalRawEffectiveDiff += Math.max(0, rec.total - rec.effective_total)
    verdictCounts[verdict] = (verdictCounts[verdict] || 0) + 1
    verdictDownloads[verdict] = (verdictDownloads[verdict] || 0) + (verdict === 'suspected_spoof' ? rec.total : rec.effective_total)
    for (const s of sigArr) signalCounts[s] = (signalCounts[s] || 0) + 1
    if (verdict !== 'clean') flaggedPackages.push(rec)
  }

  flaggedPackages.sort((a, b) => b.raw_total - a.raw_total)
  const cleanEffective = verdictDownloads.clean + verdictDownloads.high_velocity_verified + verdictDownloads.denoised_sweep + verdictDownloads.asymmetry_capped

  audit.schema_version = 2
  audit.refined_at = new Date().toISOString()
  audit.summary.verdict_counts = verdictCounts
  audit.summary.verdict_downloads = verdictDownloads
  audit.summary.signal_counts = signalCounts
  audit.summary.clean_effective_weekly_downloads = cleanEffective
  audit.summary.spoof_excluded_weekly_downloads = verdictDownloads.suspected_spoof
  audit.summary.asymmetry_and_amplification_trimmed_downloads = Math.max(0, canonicalRawEffectiveDiff - verdictDownloads.suspected_spoof)
  audit.summary.spoof_share_of_canonical_pct = audit.summary.canonical_total_downloads > 0
    ? Number(((verdictDownloads.suspected_spoof / audit.summary.canonical_total_downloads) * 100).toFixed(2))
    : 0
  audit.flagged_packages = flaggedPackages
  // Sync forensic_top_packages entries with refined fields
  audit.forensic_top_packages = (audit.forensic_top_packages || []).map((item) => {
    const slug = item.repo.toLowerCase()
    return map[slug] || item
  })

  await writeFile(AUDIT_JSON, JSON.stringify(audit, null, 2) + '\n', 'utf8')
  console.log('Refined audit summary:', JSON.stringify(audit.summary, null, 2))
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
