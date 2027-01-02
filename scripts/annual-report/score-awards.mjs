#!/usr/bin/env node
// Six-dimension DSH-Score objective scoring engine (85 pts objective + 15 pts reserved for README/source review)
// across 3 isolated tracks and 13 annual award categories.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { categoryForRepo } from '../market-pool.mjs'
import { catalogRepositories, loadState } from '../render.mjs'

const ROOT = process.cwd()
const DATA_DIR = path.join(ROOT, 'reports', '2026', 'data')
const OUT_JSON = path.join(DATA_DIR, 'awards-candidates.json')
const NATIVE_DSH_CUTOFF = '2026-08-01'
const PLACEHOLDER_RX = /^(your[-_]?profile|my[-_]?profile|profile|profile_name|your_web_profile|myprofile|my-dsh-profile|tmp|test|demo|scratch|any|add)$/i
const CREATIVE_RX = /\bpet\b|deskpet|桌宠|宠物|neko|whale|大肥鱼|tamagotchi|game|游戏|music|音乐|story|小说|wallpaper|壁纸|glass|玻璃|透明|skin|皮肤|theme|主题|synapse|画布|deck|幻灯片|running|slider|滑块/i
const ZH_SCENARIO_RX = /飞书|feishu|lark|微信|wechat|钉钉|dingtalk|\bqq\b|企业微信|华为|ensp|中文|翻译|通义|豆包|kimi|glm|minimax|deepseek|大肥鱼|小红书|抖音|bilibili|b站/i

const round2 = (v) => Number(v.toFixed(2))

function isPublisherRepo(fullName) {
  return String(fullName || '').toLowerCase().startsWith('bruc3van/')
}

function isStarAnomalyReason(reason) {
  const r = String(reason || '').toLowerCase()
  return r.includes('anomal') || r.includes('inflated') || r.includes('bot') || r.includes('farm') || r.includes('异常') || r.includes('刷')
}

function isEcosystemFormReason(reason) {
  const r = String(reason || '').toLowerCase()
  return r.includes('desktop') || r.includes('client') || r.includes('launcher') || r.includes('shell') || r.includes('standalone') || r.includes('mobile') || r.includes('tui') || r.includes('桌面')
}

async function main() {
  await mkdir(DATA_DIR, { recursive: true })

  const [
    state,
    packagesData,
    marketIndex,
    indexReport,
    ecosystemData,
    featuredData,
    selectionMeta,
    npmAudit,
  ] = await Promise.all([
    loadState(),
    readFile(path.join(ROOT, 'data', 'packages.json'), 'utf8').then(JSON.parse),
    readFile(path.join(ROOT, 'data', 'dsh-market-index.json'), 'utf8').then(JSON.parse),
    readFile(path.join(ROOT, 'data', 'dsh-market-index.report.json'), 'utf8').then(JSON.parse),
    readFile(path.join(ROOT, 'data', 'ecosystem.json'), 'utf8').then(JSON.parse),
    readFile(path.join(ROOT, 'data', 'featured.json'), 'utf8').then(JSON.parse),
    readFile(path.join(ROOT, 'data', 'plugin-selection-meta.json'), 'utf8').then(JSON.parse),
    readFile(path.join(DATA_DIR, 'npm-anti-gaming-audit.json'), 'utf8').then(JSON.parse),
  ])

  const curated = state.curated
  const catalog = catalogRepositories(state)
  const repoByLower = new Map(state.snapshot.repositories.map((r) => [r.full_name.toLowerCase(), r]))
  const pkgEntries = packagesData.entries || {}
  const cleanDlMap = npmAudit.canonical_repo_downloads || {}
  const featuredSet = new Set((featuredData.entries || []).map((e) => e.full_name.toLowerCase()))
  const marketExcl = new Map(Object.entries(curated.market_exclusions || {}).map(([k, v]) => [k.toLowerCase(), v]))
  const boardExcl = new Map(Object.entries(curated.leaderboard_exclusions || {}).map(([k, v]) => [k.toLowerCase(), v]))

  // Index lookup by repo slug (owner/repo) from dsh-market-index.json
  const indexByRepo = new Map()
  for (const p of marketIndex.plugins || []) {
    const url = p.repository?.url || ''
    const m = /github\.com\/([^/\s]+\/[^/\s#?]+)/i.exec(url)
    if (!m) continue
    const slug = m[1].replace(/\.git$/i, '').toLowerCase()
    const cur = indexByRepo.get(slug)
    const entry = {
      name: p.name,
      has_icon: Boolean(p.icon),
      icon_preview_type: p.icon ? p.icon.slice(0, 32) : null,
      has_zh_desc: Boolean(p.description?.zh && /[\u4e00-\u9fff]/.test(p.description.zh)),
      version_count: Array.isArray(p.versions) ? p.versions.length : 0,
      has_npm_source: Array.isArray(p.versions) && p.versions.some((v) => v.source?.type === 'npm'),
    }
    if (!cur || entry.version_count > cur.version_count || (entry.has_icon && !cur.has_icon)) {
      indexByRepo.set(slug, entry)
    }
  }

  // Severe diagnostic set by plugin name from dsh-market-index.report.json
  const severeDiagNames = new Set()
  for (const d of indexReport.diagnostics || []) {
    if (['invalid_manifest', 'not_dsh_bundle', 'invalid_index_entry', 'private_package'].includes(d.code)) {
      if (d.plugin) severeDiagNames.add(d.plugin)
    }
  }

  const publisherRecusalLog = []
  const disqualifiedLog = []

  function buildScoredRecord(r, track) {
    const lower = r.full_name.toLowerCase()
    const owner = lower.split('/')[0]
    const stars = r.stargazers_count || 0
    const forks = r.forks_count || 0
    const pe = pkgEntries[lower]
    const idx = indexByRepo.get(lower) || null
    const dl = cleanDlMap[lower] || null
    const cat = categoryForRepo(curated, r)
    const sel = selectionMeta.meta?.[lower] || null
    const inFeatured = featuredSet.has(lower)

    const cTs = Date.parse(r.created_at)
    const pTs = Date.parse(r.pushed_at)
    const lifespanDays = Number.isFinite(cTs) && Number.isFinite(pTs)
      ? Math.max(0, Math.round((pTs - cTs) / 86_400_000))
      : 0

    const hasCleanNpmDl = Boolean(dl && dl.verdict !== 'suspected_spoof' && (dl.effective_total ?? dl.total) > 0)
    const weeklyDl = hasCleanNpmDl ? (dl.effective_total ?? dl.total) : 0
    const mirrorSharePct = hasCleanNpmDl ? dl.mirror_share_pct : 0

    // 1. Real Adoption (25 pts)
    let adoptionScore = 0
    let adoptionMode = 'none'
    if (hasCleanNpmDl) {
      adoptionScore = Math.min(25, (Math.log1p(weeklyDl) / Math.log1p(300_000)) * 25)
      adoptionMode = 'canonical-npm'
    } else if (track === 'main' || track === 'legacy') {
      adoptionScore = Math.min(
        18,
        9 * Math.min(1, Math.log1p(forks) / Math.log1p(400)) + (idx ? 4.5 : 0) + (inFeatured ? 4.5 : 0),
      )
      adoptionMode = 'git-proxy'
    } else {
      // Ecosystem track (desktop/mobile/TUI/IDE): adoption proxied by stars+forks+multi-platform reach
      adoptionScore = Math.min(
        25,
        15 * Math.min(1, Math.log1p(stars) / Math.log1p(40_000)) + 10 * Math.min(1, Math.log1p(forks) / Math.log1p(2_500)),
      )
      adoptionMode = 'ecosystem-proxy'
    }

    // 2. Community Consensus (20 pts)
    const consensusScore =
      13 * Math.min(1, Math.log1p(stars) / Math.log1p(6_000)) +
      7 * Math.min(1, Math.log1p(forks) / Math.log1p(500))

    // 3. Engineering Maturity (20 pts)
    let engScore = 0
    const status = pe?.status || 'unmapped'
    if (status === 'install-verified' || status === 'readme-verified') engScore += 5.0
    else if (status === 'repo-fallback') engScore += 2.5
    if (hasCleanNpmDl || idx?.has_npm_source) engScore += 4.0
    if (idx && !severeDiagNames.has(idx.name)) {
      engScore += 4.5
      if (idx.has_icon) engScore += 1.0
      if (idx.has_zh_desc) engScore += 0.5
    }
    if (r.license && r.license !== 'NOASSERTION' && r.license !== 'None') engScore += 2.5
    const profiles = new Set((pe?.packages || []).map((p) => String(p.profile || 'default').trim()))
    const hasDirtyProfile = [...profiles].some((p) => PLACEHOLDER_RX.test(p))
    if (profiles.size > 0 && !hasDirtyProfile) engScore += 1.5
    if (profiles.size > 1 && !hasDirtyProfile) engScore += 1.0
    engScore = Math.min(20, engScore)

    // 4. Maintenance Health (15 pts)
    const lifespanPts = Math.min(7, (lifespanDays / 90) * 7)
    const pushedStr = r.pushed_at || ''
    const recencyPts = pushedStr >= '2026-12-01' ? 4.0 : (pushedStr >= '2026-11-01' ? 2.0 : 0)
    const verCount = Math.max(dl?.versions_published || 0, idx?.version_count || 0)
    let versionPts = 0
    if (verCount > 0) {
      versionPts = Math.min(4, (Math.log1p(verCount) / Math.log1p(25)) * 4)
    } else if (lifespanDays >= 45 && pushedStr >= '2026-12-01') {
      versionPts = 2.0
    } else if (lifespanDays >= 14) {
      versionPts = 1.0
    }
    const maintScore = Math.min(15, lifespanPts + recencyPts + versionPts)

    // 5. Documentation & UX Baseline (5 pts)
    let docScore = 0
    if ((r.description || '').trim().length >= 20) docScore += 1.5
    if ((r.homepage && r.homepage.trim()) || idx?.has_icon) docScore += 2.0
    if (pe && !hasDirtyProfile && (status === 'readme-verified' || status === 'install-verified')) docScore += 1.5
    docScore = Math.min(5, docScore)

    const objectiveScore = round2(adoptionScore + consensusScore + engScore + maintScore + docScore)

    const ageDays = Math.max(1, Math.round((Date.parse('2027-01-01T00:00:00Z') - cTs) / 86_400_000))
    const dailyStarVel = stars / ageDays
    const velocityScore = round2(
      Math.min(100, 60 * Math.min(1, Math.log1p(dailyStarVel * 10) / Math.log1p(400)) + 40 * Math.min(1, Math.log1p(weeklyDl) / Math.log1p(100_000))),
    )

    return {
      full_name: r.full_name,
      lower,
      owner,
      track,
      category: cat[0],
      category_zh: cat[1],
      description: sel?.s || r.description || '',
      homepage: r.homepage || '',
      language: r.language || null,
      license: r.license || null,
      created_at: r.created_at.slice(0, 10),
      pushed_at: r.pushed_at.slice(0, 10),
      lifespan_days: lifespanDays,
      stars,
      forks,
      in_featured: inFeatured,
      in_discovery_index: Boolean(idx),
      has_icon: Boolean(idx?.has_icon),
      install_status: status,
      npm_pkg: hasCleanNpmDl ? dl.pkg : null,
      weekly_dl: weeklyDl,
      npm_dl: hasCleanNpmDl ? dl.npm : 0,
      mirror_dl: hasCleanNpmDl ? dl.mirror : 0,
      mirror_share_pct: mirrorSharePct,
      dl_verdict: dl?.verdict || 'no_npm',
      versions_published: verCount,
      scores: {
        adoption_25: round2(adoptionScore),
        consensus_20: round2(consensusScore),
        engineering_20: round2(engScore),
        maintenance_15: round2(maintScore),
        docs_5: round2(docScore),
        objective_85: objectiveScore,
        adoption_mode: adoptionMode,
      },
      velocity_score: velocityScore,
    }
  }

  const mainPlugins = []
  const legacyBridges = []
  const ecosystemCandidates = []

  const syncFarmAuthors = new Set(npmAudit.summary?.sync_farm_authors || [])

  // Process catalog repos into Main Plugin Track & Legacy Bridge Track
  for (const r of catalog) {
    const lower = r.full_name.toLowerCase()
    const ownerLower = lower.split('/')[0]
    if (isPublisherRepo(r.full_name)) {
      publisherRecusalLog.push({ full_name: r.full_name, reason: 'publisher_conflict_of_interest_recusal' })
      continue
    }
    if (r.archived || r.disabled) continue
    if (syncFarmAuthors.has(ownerLower)) {
      disqualifiedLog.push({ full_name: r.full_name, stars: r.stargazers_count, reason: 'sync_farm_author_recusal' })
      continue
    }
    const bReason = boardExcl.get(lower)
    if (bReason && isStarAnomalyReason(bReason)) {
      disqualifiedLog.push({ full_name: r.full_name, stars: r.stargazers_count, reason: 'star_anomaly_exclusion', detail: bReason })
      continue
    }
    const dl = cleanDlMap[lower]
    if (dl?.verdict === 'suspected_spoof') {
      disqualifiedLog.push({
        full_name: r.full_name,
        stars: r.stargazers_count,
        pkg: dl.pkg,
        weekly_dl: dl.total,
        reason: 'npm_suspected_spoof',
        signals: dl.signals,
      })
      continue
    }

    const pe = pkgEntries[lower]
    const idx = indexByRepo.get(lower)
    const isInstallable = Boolean((pe && Array.isArray(pe.packages) && pe.packages.length > 0) || idx)
    const mReason = marketExcl.get(lower)

    if (mReason) {
      // Desktop shells / clients / TUI / mobile apps go to Ecosystem Track if notable
      if (isEcosystemFormReason(mReason) && (r.stargazers_count || 0) >= 300) {
        ecosystemCandidates.push(buildScoredRecord(r, 'ecosystem'))
      }
      continue
    }

    if (!isInstallable) continue

    const createdDay = (r.created_at || '').slice(0, 10)
    if (createdDay < NATIVE_DSH_CUTOFF) {
      legacyBridges.push(buildScoredRecord(r, 'legacy'))
    } else {
      mainPlugins.push(buildScoredRecord(r, 'main'))
    }
  }

  // Ensure all non-publisher ecosystem.json entries are included in ecosystemCandidates
  const ecoSeen = new Set(ecosystemCandidates.map((x) => x.lower))
  for (const entry of ecosystemData.entries || []) {
    const lower = entry.full_name.toLowerCase()
    if (isPublisherRepo(entry.full_name)) {
      publisherRecusalLog.push({ full_name: entry.full_name, reason: 'publisher_conflict_of_interest_recusal' })
      continue
    }
    if (ecoSeen.has(lower)) continue
    const snap = repoByLower.get(lower)
    if (snap) {
      const rec = buildScoredRecord(snap, 'ecosystem')
      rec.ecosystem_role = entry.role_zh
      rec.platforms = entry.platforms || []
      rec.has_icon = Boolean(rec.has_icon || entry.icon)
      ecosystemCandidates.push(rec)
      ecoSeen.add(lower)
    }
  }
  // Attach ecosystem.json metadata onto any matching ecosystemCandidates
  const ecoMetaByLower = new Map((ecosystemData.entries || []).map((e) => [e.full_name.toLowerCase(), e]))
  for (const c of ecosystemCandidates) {
    const em = ecoMetaByLower.get(c.lower)
    if (em) {
      c.ecosystem_role = em.role_zh
      c.platforms = em.platforms || []
      c.description = em.summary_zh || c.description
      c.has_icon = Boolean(c.has_icon || em.icon)
    }
  }

  // Sort tracks
  const byObj = (a, b) => b.scores.objective_85 - a.scores.objective_85 || b.stars - a.stars
  mainPlugins.sort(byObj)
  ecosystemCandidates.sort((a, b) => b.scores.objective_85 - a.scores.objective_85 || b.stars - a.stars)
  legacyBridges.sort((a, b) => {
    // Legacy bridge prioritizes DSH-specific adoption & engineering rather than raw historical stars
    const sa = a.scores.adoption_25 * 1.4 + a.scores.engineering_20 * 1.3 + a.scores.maintenance_15 + a.scores.docs_5 + a.scores.consensus_20 * 0.4
    const sb = b.scores.adoption_25 * 1.4 + b.scores.engineering_20 * 1.3 + b.scores.maintenance_15 + b.scores.docs_5 + b.scores.consensus_20 * 0.4
    return sb - sa
  })

  // Build 13 category shortlists
  const awards = {
    '01_top10_overall': {
      title_zh: '年度最佳插件（Top 10）',
      track: 'main',
      candidates: mainPlugins.slice(0, 35),
    },
    '02_best_architecture': {
      title_zh: '年度最佳工程架构奖',
      track: 'main',
      candidates: mainPlugins
        .filter((p) => ['developer-tools', 'agents-workflows', 'multi-agents', 'knowledge-research'].includes(p.category) && p.scores.engineering_20 >= 13)
        .sort((a, b) => (b.scores.engineering_20 * 1.5 + b.scores.objective_85) - (a.scores.engineering_20 * 1.5 + a.scores.objective_85))
        .slice(0, 18),
    },
    '03_best_ui_ux': {
      title_zh: '年度最佳交互与工作台奖',
      track: 'main',
      candidates: mainPlugins.filter((p) => p.category === 'ui-experience').slice(0, 18),
    },
    '04_best_workflow_automation': {
      title_zh: '年度最佳工作流与自动化奖',
      track: 'main',
      candidates: mainPlugins.filter((p) => ['agents-workflows', 'multi-agents', 'knowledge-research'].includes(p.category)).slice(0, 18),
    },
    '05_best_multimodal_connect': {
      title_zh: '年度最佳多模态与连接奖',
      track: 'main',
      candidates: mainPlugins.filter((p) => ['media-vision', 'web-browser', 'integrations-sharing'].includes(p.category)).slice(0, 18),
    },
    '06_best_rising_star': {
      title_zh: '年度最佳新锐 / 黑马奖',
      track: 'main',
      candidates: mainPlugins
        .filter((p) => p.created_at >= '2026-10-01' && (p.stars >= 80 || p.weekly_dl >= 5_000))
        .sort((a, b) => (b.scores.objective_85 * 0.65 + b.velocity_score * 0.35) - (a.scores.objective_85 * 0.65 + a.velocity_score * 0.35))
        .slice(0, 18),
    },
    '07_best_hidden_infra': {
      title_zh: '年度幕后基础设施奖（低星高实用）',
      track: 'main',
      candidates: mainPlugins
        .filter((p) => p.stars >= 5 && p.stars < 150 && p.weekly_dl >= 2_000 && p.scores.engineering_20 >= 11)
        .sort((a, b) => b.weekly_dl - a.weekly_dl)
        .slice(0, 18),
    },
    '08_best_evergreen': {
      title_zh: '年度常青维护奖',
      track: 'main',
      candidates: mainPlugins
        .filter((p) => p.created_at >= '2026-08-01' && p.created_at <= '2026-08-31' && p.pushed_at >= '2026-12-15' && p.lifespan_days >= 110)
        .sort((a, b) => (b.scores.maintenance_15 * 2 + b.scores.engineering_20 + b.scores.objective_85) - (a.scores.maintenance_15 * 2 + a.scores.engineering_20 + a.scores.objective_85))
        .slice(0, 18),
    },
    '09_best_creativity_culture': {
      title_zh: '年度创意与文化奖',
      track: 'main',
      candidates: mainPlugins
        .filter((p) => CREATIVE_RX.test(`${p.full_name} ${p.description}`))
        .slice(0, 18),
    },
    '10_best_zh_community': {
      title_zh: '年度中文生态人气奖',
      track: 'main',
      candidates: mainPlugins
        .filter((p) => (p.weekly_dl >= 3_000 && p.mirror_share_pct >= 20) || (ZH_SCENARIO_RX.test(`${p.full_name} ${p.description}`) && (p.stars >= 200 || p.weekly_dl >= 5_000)))
        .sort((a, b) => (b.scores.objective_85 + Math.min(10, b.mirror_share_pct * 0.25)) - (a.scores.objective_85 + Math.min(10, a.mirror_share_pct * 0.25)))
        .slice(0, 18),
    },
    '11_best_cross_form_ecosystem': {
      title_zh: '年度跨端生态基建奖',
      track: 'ecosystem',
      candidates: ecosystemCandidates.slice(0, 15),
    },
    '12_best_cross_ecosystem_bridge': {
      title_zh: '年度跨生态桥接奖',
      track: 'legacy',
      candidates: legacyBridges.slice(0, 15),
    },
  }

  // 13. Builders & Orgs (deduplicated across tracks, excluding sync_farm spoof authors)
  const builderMap = new Map()
  const builderSeenRepo = new Set()
  for (const p of [...mainPlugins, ...ecosystemCandidates]) {
    if (syncFarmAuthors.has(p.owner)) continue
    if (builderSeenRepo.has(p.lower)) continue
    builderSeenRepo.add(p.lower)
    if (!builderMap.has(p.owner)) builderMap.set(p.owner, [])
    builderMap.get(p.owner).push(p)
  }
  const builderCandidates = []
  for (const [owner, items] of builderMap) {
    if (items.length < 2) continue
    const sorted = [...items].sort(byObj)
    const top5ScoreSum = sorted.slice(0, 5).reduce((a, b) => a + b.scores.objective_85, 0)
    const totalStars = items.reduce((a, b) => a + b.stars, 0)
    const totalWeeklyDl = items.reduce((a, b) => a + b.weekly_dl, 0)
    const decActivePct = Number(((items.filter((x) => x.pushed_at >= '2026-12-01').length / items.length) * 100).toFixed(1))
    const builderScore = round2(top5ScoreSum * 0.5 + Math.min(100, Math.log1p(totalStars) * 8) + Math.min(80, Math.log1p(totalWeeklyDl) * 5) + decActivePct * 0.3)
    builderCandidates.push({
      owner,
      eligible_repos: items.length,
      total_stars: totalStars,
      total_weekly_dl: totalWeeklyDl,
      dec_active_pct: decActivePct,
      builder_score: builderScore,
      top_repos: sorted.slice(0, 5).map((x) => ({
        full_name: x.full_name,
        stars: x.stars,
        weekly_dl: x.weekly_dl,
        objective_85: x.scores.objective_85,
        category_zh: x.category_zh,
      })),
    })
  }
  builderCandidates.sort((a, b) => b.builder_score - a.builder_score)
  awards['13_best_builders_orgs'] = {
    title_zh: '年度建设者 / 开源组织奖',
    track: 'builders',
    candidates: builderCandidates.slice(0, 40),
  }

  // Unique candidate repos for README/source inspection (top 8-10 per award, up to ~95 unique repos)
  const uniqueRepos = new Map()
  for (const [awardId, cfg] of Object.entries(awards)) {
    if (cfg.track === 'builders') {
      for (const b of cfg.candidates.slice(0, 8)) {
        for (const r of b.top_repos.slice(0, 2)) {
          const lower = r.full_name.toLowerCase()
          if (!uniqueRepos.has(lower)) uniqueRepos.set(lower, { full_name: r.full_name, awards: [] })
          uniqueRepos.get(lower).awards.push(awardId)
        }
      }
      continue
    }
    const limit = awardId === '01_top10_overall' ? 25 : 8
    for (const c of cfg.candidates.slice(0, limit)) {
      if (!uniqueRepos.has(c.lower)) uniqueRepos.set(c.lower, { full_name: c.full_name, awards: [], track: c.track })
      uniqueRepos.get(c.lower).awards.push(awardId)
    }
  }

  const out = {
    schema_version: 1,
    generated_at: new Date().toISOString(),
    pool_summary: {
      main_plugin_track_count: mainPlugins.length,
      ecosystem_track_count: ecosystemCandidates.length,
      legacy_bridge_track_count: legacyBridges.length,
      publisher_recused_count: publisherRecusalLog.length,
      disqualified_count: disqualifiedLog.length,
      unique_shortlist_for_readme_review: uniqueRepos.size,
    },
    publisher_recusal_log: publisherRecusalLog,
    disqualified_log: disqualifiedLog,
    awards,
    main_top400: mainPlugins.slice(0, 400),
    unique_shortlist_repos: [...uniqueRepos.values()],
  }

  await writeFile(OUT_JSON, JSON.stringify(out, null, 2) + '\n', 'utf8')
  console.log('awards-candidates.json written:', JSON.stringify(out.pool_summary, null, 2))
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
