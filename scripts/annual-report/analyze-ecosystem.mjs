#!/usr/bin/env node
// Zero-network reproducible analytics engine for the 2026 DSH Ecosystem Annual Report.
// Combines local snapshots, git history, official-dsh-2026.json, and npm-anti-gaming-audit.json
// into reports/2026/data/annual-metrics-2026.json.
import { execSync } from 'node:child_process'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { assignableCategories } from '../categories.mjs'
import { DISCOVERY_HOST_VERSIONS } from '../host-market/quality.mjs'
import { categoryForRepo } from '../market-pool.mjs'
import { catalogRepositories, loadState } from '../render.mjs'

const ROOT = process.cwd()
const DATA_DIR = path.join(ROOT, 'reports', '2026', 'data')
const OUT_JSON = path.join(DATA_DIR, 'annual-metrics-2026.json')
const LAUNCH_DATE = '2026-08-13'
const CUTOFF_DATE = '2026-12-31'

function gitCmd(args) {
  return execSync(`git ${args}`, { cwd: ROOT, encoding: 'utf8', maxBuffer: 50 * 1024 * 1024 }).trim()
}

function pct(part, total, digits = 1) {
  if (!total) return 0
  return Number(((part / total) * 100).toFixed(digits))
}

function quantile(sortedAsc, q) {
  if (sortedAsc.length === 0) return 0
  const idx = Math.min(sortedAsc.length - 1, Math.max(0, Math.floor((sortedAsc.length - 1) * q)))
  return sortedAsc[idx]
}

function giniCoefficient(values) {
  if (values.length === 0) return 0
  const sorted = [...values].sort((a, b) => a - b)
  const n = sorted.length
  const total = sorted.reduce((a, b) => a + b, 0)
  if (total === 0) return 0
  let weighted = 0
  for (let i = 0; i < n; i += 1) {
    weighted += (i + 1) * sorted[i]
  }
  return Number(((2 * weighted) / (n * total) - (n + 1) / n).toFixed(4))
}

function bucketExclusionReason(reason) {
  const r = String(reason || '').toLowerCase()
  if (r.includes('desktop') || r.includes('client') || r.includes('launcher') || r.includes('shell') || r.includes('standalone') || r.includes('桌面')) return 'desktop_shell_client'
  if (r.includes('market') || r.includes('store') || r.includes('directory') || r.includes('registry') || r.includes('市场') || r.includes('商店')) return 'nested_market_store'
  if (r.includes('free model') || r.includes('免费') || r.includes('proxy') || r.includes('relay') || r.includes('中转') || r.includes('引流') || r.includes('channel')) return 'free_model_proxy_funnel'
  if (r.includes('anomal') || r.includes('star') || r.includes('inflated') || r.includes('bot') || r.includes('farm') || r.includes('异常') || r.includes('刷')) return 'star_anomaly_or_legacy_high_star'
  if (r.includes('empty') || r.includes('template') || r.includes('stub') || r.includes('test') || r.includes('no readme') || r.includes('placeholder') || r.includes('空') || r.includes('模板')) return 'empty_test_placeholder'
  if (r.includes('not a dsh') || r.includes('unrelated') || r.includes('topic') || r.includes('non-dsh') || r.includes('非') || r.includes('蹭')) return 'unrelated_topic_spam'
  if (r.includes('broken') || r.includes('dead') || r.includes('deprecated') || r.includes('archived') || r.includes('discontinued') || r.includes('停更')) return 'dead_broken_archived'
  if (r.includes('skill') || r.includes('mcp') || r.includes('doc') || r.includes('guide') || r.includes('tutorial') || r.includes('awesome')) return 'docs_awesome_skills_only'
  return 'other'
}

const WHEEL_THEMES = [
  ['context-session', '上下文压缩/回退/会话管理', /context|compact|session|rewind|handoff|branch|上下文|压缩|会话|回退|分支/i],
  ['model-router-proxy', '多模型/路由/中转/免费模型', /router|provider|gateway|proxy|relay|openai|claude|gemini|codex|模型|路由|中转|免费/i],
  ['usage-billing', '用量/余额/计费统计', /usage|token|balance|cost|billing|quota|用量|余额|计费|账本|ledger|统计/i],
  ['browser-search', '浏览器/联网搜索', /browser|playwright|chrome|search|fetch|crawl|浏览器|搜索|联网/i],
  ['deskpet-whale', '桌面宠物/大肥鱼挂件', /\bpet\b|deskpet|桌宠|宠物|neko|whale|大肥鱼|tamagotchi|挂件/i],
  ['memory-kb', '记忆/知识库', /\bmem\b|memory|mnemon|记忆|\brag\b|knowledge|知识库|obsidian|notion/i],
  ['vision-image', '视觉/看图/OCR/生图', /vision|image|ocr|screenshot|draw|paint|生图|看图|视觉|截图/i],
  ['market-manager', '插件市场/商店/管家', /market|store|plugin[-_]?manager|hub|市场|商店|管家/i],
  ['theme-skin', '主题/皮肤/玻璃 UI', /theme|skin|皮肤|主题|透明|glass|\bcss\b|美化|wallpaper|壁纸/i],
  ['automation-cron', '自动化/定时/自动继续/审批', /auto[-_]?continue|cron|schedule|automation|approval|loop|定时|自动继续|审批|无人值守/i],
  ['multi-agent', '多 Agent/子代理/团队编排', /subagent|multi[-_]?agent|swarm|fleet|council|orchestr|子代理|编排|舰队|协作/i],
  ['remote-mobile', '远程/手机遥控', /remote|mobile|pocket|phone|android|\bios\b|远程|手机|移动/i],
  ['im-bridge', 'IM 机器人/桥接', /feishu|lark|wechat|weixin|dingtalk|\bqq\b|telegram|discord|slack|飞书|微信|钉钉|企业微信|\bim\b/i],
  ['game-fun', '游戏/娱乐/创作', /game|music|radio|moyu|游戏|音乐|摸鱼|娱乐|小说|story/i],
  ['voice-audio', '语音/TTS/ASR', /voice|\btts\b|\basr\b|speech|audio|whisper|语音|朗读|播报/i],
  ['notify-sound', '通知/音效/状态提示', /notif|sound|bell|alert|toast|通知|提示音|音效/i],
]

function loadGitStatsHistory() {
  const logOut = gitCmd('log --format="%H %ad" --date=short -- data/stats.json')
  const byDay = new Map()
  for (const line of logOut.split(/\r?\n/)) {
    const [sha, day] = line.trim().split(/\s+/)
    if (!sha || !day) continue
    // git log is newest-first; keep the latest commit of each calendar day.
    if (!byDay.has(day)) byDay.set(day, sha)
  }
  const days = [...byDay.keys()].sort()
  const bySnapDay = new Map()
  for (const day of days) {
    const sha = byDay.get(day)
    try {
      const raw = gitCmd(`show ${sha}:data/stats.json`)
      const obj = JSON.parse(raw)
      const snapDay = obj.snapshot_date || day
      if (snapDay > CUTOFF_DATE) continue
      bySnapDay.set(snapDay, {
        commit_date: day,
        sha: sha.slice(0, 8),
        snapshot_date: snapDay,
        repositories: obj.repositories ?? null,
        active: obj.active ?? null,
        licenses: obj.licenses ?? null,
        languages: obj.languages ?? null,
      })
    } catch {
      // Skip malformed early snapshot if any
    }
  }
  return [...bySnapDay.keys()].sort().map((k) => bySnapDay.get(k))
}

async function readJsonlSummary(filePath) {
  try {
    const text = await readFile(filePath, 'utf8')
    const outcomes = {}
    let total = 0
    for (const line of text.split(/\r?\n/)) {
      const trimmed = line.trim()
      if (!trimmed) continue
      total += 1
      try {
        const obj = JSON.parse(trimmed)
        const outcome = obj.outcome || 'unknown'
        outcomes[outcome] = (outcomes[outcome] || 0) + 1
      } catch {
        outcomes.parse_error = (outcomes.parse_error || 0) + 1
      }
    }
    return { total, outcomes }
  } catch {
    return null
  }
}

async function main() {
  await mkdir(DATA_DIR, { recursive: true })
  const headSha = gitCmd('rev-parse HEAD')

  const [
    state,
    statsJson,
    packagesData,
    marketIndex,
    indexReport,
    ecosystemData,
    featuredData,
    selectionMeta,
    officialDsh,
    npmAudit,
    metadataAuditBaseline,
  ] = await Promise.all([
    loadState(),
    readFile(path.join(ROOT, 'data', 'stats.json'), 'utf8').then(JSON.parse),
    readFile(path.join(ROOT, 'data', 'packages.json'), 'utf8').then(JSON.parse),
    readFile(path.join(ROOT, 'data', 'dsh-market-index.json'), 'utf8').then(JSON.parse),
    readFile(path.join(ROOT, 'data', 'dsh-market-index.report.json'), 'utf8').then(JSON.parse),
    readFile(path.join(ROOT, 'data', 'ecosystem.json'), 'utf8').then(JSON.parse),
    readFile(path.join(ROOT, 'data', 'featured.json'), 'utf8').then(JSON.parse),
    readFile(path.join(ROOT, 'data', 'plugin-selection-meta.json'), 'utf8').then(JSON.parse),
    readFile(path.join(DATA_DIR, 'official-dsh-2026.json'), 'utf8').then(JSON.parse),
    readFile(path.join(DATA_DIR, 'npm-anti-gaming-audit.json'), 'utf8').then(JSON.parse),
    readFile(path.join(ROOT, 'data', 'review', 'metadata-audit', 'baseline-2026-11-26.json'), 'utf8').then(JSON.parse).catch(() => null),
  ])

  const allSnapshotRepos = state.snapshot.repositories
  const repoByLower = new Map(allSnapshotRepos.map((r) => [r.full_name.toLowerCase(), r]))
  const catalog = catalogRepositories(state)
  const catalogCount = catalog.length
  const curated = state.curated
  const pkgEntries = packagesData.entries || {}
  const cleanDlMap = npmAudit.canonical_repo_downloads || {}
  const spoofAuthors = new Set(npmAudit.summary?.sync_farm_authors || [])

  // 1. Timeline: Daily creation (CST), monthly split, legacy vs native
  const dailyCreations = {}
  const monthlyCreations = {}
  const legacyPreLaunch = []
  const byHourCst = Array(24).fill(0)
  const byDowCst = Array(7).fill(0)

  const lifespanBuckets = {
    lt_1h: 0,
    h1_to_24h: 0,
    d1_to_7d: 0,
    d7_to_30d: 0,
    d30_to_60d: 0,
    gte_60d: 0,
  }

  let hasDshInName = 0
  let zhDesc = 0
  let enOnlyDesc = 0

  const cohorts = {}
  const authorRepos = new Map()
  const catTotals = {}
  const catByMonth = {}
  for (const [k, zh, en] of assignableCategories) {
    catTotals[k] = { key: k, zh, en, count: 0, stars: 0, installable: 0 }
  }

  for (const r of catalog) {
    const lower = r.full_name.toLowerCase()
    const [ownerRaw, repoNameRaw = ''] = r.full_name.split('/')
    const owner = ownerRaw.toLowerCase()
    if (!authorRepos.has(owner)) authorRepos.set(owner, [])
    const cat = categoryForRepo(curated, r)
    const catKey = cat[0]

    const cTs = Date.parse(r.created_at)
    const pTs = Date.parse(r.pushed_at)
    const cstDate = new Date(cTs + 8 * 3_600_000)
    const dayCst = cstDate.toISOString().slice(0, 10)
    const monthCst = dayCst.slice(0, 7)

    const diffH = Number.isFinite(cTs) && Number.isFinite(pTs) ? Math.max(0, (pTs - cTs) / 3_600_000) : 0
    if (diffH < 1) lifespanBuckets.lt_1h += 1
    else if (diffH < 24) lifespanBuckets.h1_to_24h += 1
    else if (diffH < 24 * 7) lifespanBuckets.d1_to_7d += 1
    else if (diffH < 24 * 30) lifespanBuckets.d7_to_30d += 1
    else if (diffH < 24 * 60) lifespanBuckets.d30_to_60d += 1
    else lifespanBuckets.gte_60d += 1

    const pkgRec = pkgEntries[lower]
    const isInstallable = Boolean(pkgRec && Array.isArray(pkgRec.packages) && pkgRec.packages.length > 0)

    catTotals[catKey].count += 1
    catTotals[catKey].stars += r.stargazers_count || 0
    if (isInstallable) catTotals[catKey].installable += 1

    if (dayCst < LAUNCH_DATE) {
      legacyPreLaunch.push({
        full_name: r.full_name,
        created_at: r.created_at.slice(0, 10),
        stars: r.stargazers_count || 0,
        category: catKey,
        description: r.description,
      })
    } else if (dayCst <= CUTOFF_DATE) {
      dailyCreations[dayCst] = (dailyCreations[dayCst] || 0) + 1
      monthlyCreations[monthCst] = (monthlyCreations[monthCst] || 0) + 1
      byHourCst[cstDate.getUTCHours()] += 1
      byDowCst[cstDate.getUTCDay()] += 1

      catByMonth[monthCst] ||= {}
      catByMonth[monthCst][catKey] = (catByMonth[monthCst][catKey] || 0) + 1

      cohorts[monthCst] ||= {
        month: monthCst,
        total: 0,
        lt_1h: 0,
        lt_24h: 0,
        gte_30d: 0,
        gte_60d: 0,
        pushed_dec: 0,
        archived: 0,
        stars_10: 0,
        stars_100: 0,
      }
      const ch = cohorts[monthCst]
      ch.total += 1
      if (diffH < 1) ch.lt_1h += 1
      if (diffH < 24) ch.lt_24h += 1
      if (diffH >= 24 * 30) ch.gte_30d += 1
      if (diffH >= 24 * 60) ch.gte_60d += 1
      if ((r.pushed_at || '').startsWith('2026-12')) ch.pushed_dec += 1
      if (r.archived) ch.archived += 1
      if ((r.stargazers_count || 0) >= 10) ch.stars_10 += 1
      if ((r.stargazers_count || 0) >= 100) ch.stars_100 += 1
    }

    if (repoNameRaw.toLowerCase().includes('dsh')) hasDshInName += 1
    if (/[\u4e00-\u9fff]/.test(r.description || '')) zhDesc += 1
    else enOnlyDesc += 1

    authorRepos.get(owner).push({
      full_name: r.full_name,
      created_at: r.created_at,
      pushed_at: r.pushed_at,
      stars: r.stargazers_count || 0,
      forks: r.forks_count || 0,
      category: catKey,
      diffH,
      isInstallable,
    })
  }

  legacyPreLaunch.sort((a, b) => b.stars - a.stars)

  // Daily creation array & peak days
  const dailyCreationSeries = Object.entries(dailyCreations)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, count]) => ({ date, count }))
  const topCreationDays = [...dailyCreationSeries].sort((a, b) => b.count - a.count).slice(0, 15)

  // Host milestone release impact (7d before vs 7d after key tags)
  const milestoneTags = ['dsh-v0.1.0-rc.7', 'dsh-v0.2.1-rc.2', 'dsh-v0.2.2-rc.1', 'dsh-v0.3.0-rc.4', 'dsh-v0.4.0-rc.1']
  const releaseByTag = new Map((officialDsh.releases?.items || []).map((r) => [r.tag_name, r]))
  const hostReleaseImpacts = []
  for (const tag of milestoneTags) {
    const rel = releaseByTag.get(tag)
    if (!rel) continue
    const pubDay = rel.published_at.slice(0, 10)
    const pubMs = Date.parse(`${pubDay}T00:00:00Z`)
    let beforeSum = 0
    let afterSum = 0
    let beforeDays = 0
    let afterDays = 0
    for (let offset = -7; offset <= 7; offset += 1) {
      if (offset === 0) continue
      const d = new Date(pubMs + offset * 86_400_000).toISOString().slice(0, 10)
      if (d < LAUNCH_DATE || d > CUTOFF_DATE) continue
      const c = dailyCreations[d] || 0
      if (offset < 0) { beforeSum += c; beforeDays += 1 }
      else { afterSum += c; afterDays += 1 }
    }
    hostReleaseImpacts.push({
      tag,
      published_at: pubDay,
      avg_daily_before_7d: beforeDays > 0 ? Number((beforeSum / beforeDays).toFixed(1)) : null,
      avg_daily_after_7d: afterDays > 0 ? Number((afterSum / afterDays).toFixed(1)) : null,
      same_day_creations: dailyCreations[pubDay] || 0,
    })
  }

  // Git snapshot history
  const gitSnapshotSeries = loadGitStatsHistory()

  // 2. Builders & Cross-category migration
  const authorTiers = { '1': 0, '2_to_4': 0, '5_to_9': 0, '10_plus': 0 }
  const prolificList = []
  const migrationCounts = new Map()
  let multiCatAuthors = 0
  let multiPluginAuthorCount = 0

  for (const [owner, list] of authorRepos) {
    const n = list.length
    if (n === 1) authorTiers['1'] += 1
    else if (n <= 4) authorTiers['2_to_4'] += 1
    else if (n <= 9) authorTiers['5_to_9'] += 1
    else authorTiers['10_plus'] += 1

    if (n >= 2) {
      multiPluginAuthorCount += 1
      const sorted = [...list].sort((a, b) => Date.parse(a.created_at) - Date.parse(b.created_at))
      const firstCat = sorted[0].category
      const laterCats = new Set(sorted.slice(1).map((x) => x.category))
      if (laterCats.size > 1 || (laterCats.size === 1 && !laterCats.has(firstCat))) {
        multiCatAuthors += 1
      }
      for (const lc of laterCats) {
        if (lc !== firstCat) {
          const key = `${firstCat}->${lc}`
          migrationCounts.set(key, (migrationCounts.get(key) || 0) + 1)
        }
      }
    }

    if (n >= 5 && !spoofAuthors.has(owner)) {
      const totalStars = list.reduce((a, b) => a + b.stars, 0)
      const installable = list.filter((x) => x.isInstallable).length
      const retained30 = list.filter((x) => x.diffH >= 24 * 30).length
      prolificList.push({
        owner,
        repos: n,
        total_stars: totalStars,
        avg_stars: Number((totalStars / n).toFixed(1)),
        installable_pct: pct(installable, n),
        retained_30d_pct: pct(retained30, n),
        categories: [...new Set(list.map((x) => x.category))],
      })
    }
  }
  prolificList.sort((a, b) => b.total_stars - a.total_stars || b.repos - a.repos)
  const topProlificByCount = [...prolificList].sort((a, b) => b.repos - a.repos || b.total_stars - a.total_stars).slice(0, 20)
  const topProlificByImpact = prolificList.slice(0, 20)
  const topCategoryMigrations = [...migrationCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 20)
    .map(([pair, authors]) => {
      const [from, to] = pair.split('->')
      return { from, to, authors }
    })

  // Format cohorts with percentages
  const cohortMatrix = Object.values(cohorts)
    .sort((a, b) => a.month.localeCompare(b.month))
    .map((c) => ({
      ...c,
      lt_1h_pct: pct(c.lt_1h, c.total),
      lt_24h_pct: pct(c.lt_24h, c.total),
      gte_30d_pct: pct(c.gte_30d, c.total),
      gte_60d_pct: pct(c.gte_60d, c.total),
      pushed_dec_pct: pct(c.pushed_dec, c.total),
      archived_pct: pct(c.archived, c.total),
      stars_10_pct: pct(c.stars_10, c.total),
    }))

  // 3. Wheel-Reinvention Index (16 themes)
  const wheelReinvention = WHEEL_THEMES.map(([id, labelZh, rx]) => {
    const matched = catalog.filter((r) => rx.test(`${r.full_name} ${r.description || ''}`))
    const starsSorted = matched.map((r) => r.stargazers_count || 0).sort((a, b) => a - b)
    const topRepos = [...matched]
      .filter((r) => !state.leaderboardExclusions.has(r.full_name.toLowerCase()))
      .sort((a, b) => (b.stargazers_count || 0) - (a.stargazers_count || 0))
      .slice(0, 5)
      .map((r) => ({ full_name: r.full_name, stars: r.stargazers_count || 0 }))
    return {
      id,
      label_zh: labelZh,
      count: matched.length,
      share_pct: pct(matched.length, catalogCount),
      median_stars: quantile(starsSorted, 0.5),
      stars_100_plus: matched.filter((r) => (r.stargazers_count || 0) >= 100).length,
      top_repos: topRepos,
    }
  }).sort((a, b) => b.count - a.count)

  // 4. Taxonomy Evolution & Keyword Clusters
  const taxonomyOverall = Object.values(catTotals)
    .map((c) => ({ ...c, share_pct: pct(c.count, catalogCount), installable_pct: pct(c.installable, c.count) }))
    .sort((a, b) => b.count - a.count)

  const taxonomyByMonth = Object.keys(catByMonth).sort().map((month) => {
    const mTotal = monthlyCreations[month] || 1
    const shares = {}
    const counts = {}
    for (const [k] of assignableCategories) {
      const cnt = catByMonth[month][k] || 0
      counts[k] = cnt
      shares[k] = pct(cnt, mTotal)
    }
    return { month, total: mTotal, counts, shares }
  })

  const kwCounts = new Map()
  for (const meta of Object.values(selectionMeta.meta || {})) {
    for (const kw of meta?.k || []) {
      const norm = String(kw).trim().toLowerCase()
      if (!norm || norm === 'dsh' || norm === 'deepseek harness' || norm === 'plugin' || norm === '插件') continue
      kwCounts.set(norm, (kwCounts.get(norm) || 0) + 1)
    }
  }
  const topKeywords = [...kwCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 40)
    .map(([keyword, count]) => ({ keyword, count }))

  // 5. Star Power-Law & Lorenz Curve
  const starValues = catalog.map((r) => r.stargazers_count || 0)
  const starsDesc = [...starValues].sort((a, b) => b - a)
  const starsAsc = [...starValues].sort((a, b) => a - b)
  const totalStars = starValues.reduce((a, b) => a + b, 0)

  const lorenzPoints = []
  let cumStars = 0
  let pIdx = 0
  const percentiles = []
  for (let p = 0; p <= 100; p += 5) percentiles.push(p)
  percentiles.push(99, 99.9)
  const uniqueP = [...new Set(percentiles)].sort((a, b) => a - b)
  for (const p of uniqueP) {
    const targetIdx = Math.floor((p / 100) * starsAsc.length)
    while (pIdx < targetIdx) {
      cumStars += starsAsc[pIdx]
      pIdx += 1
    }
    lorenzPoints.push({
      repo_cum_pct: p,
      star_cum_pct: totalStars > 0 ? Number(((cumStars / totalStars) * 100).toFixed(2)) : 0,
    })
  }
  const topShare = (frac) => {
    const k = Math.max(1, Math.ceil(starsDesc.length * frac))
    const s = starsDesc.slice(0, k).reduce((a, b) => a + b, 0)
    return { count: k, stars: s, share_pct: pct(s, totalStars, 2) }
  }
  const starTiers = {
    s_0: starValues.filter((s) => s === 0).length,
    s_1_9: starValues.filter((s) => s >= 1 && s <= 9).length,
    s_10_49: starValues.filter((s) => s >= 10 && s <= 49).length,
    s_50_99: starValues.filter((s) => s >= 50 && s <= 99).length,
    s_100_999: starValues.filter((s) => s >= 100 && s <= 999).length,
    s_1000_plus: starValues.filter((s) => s >= 1000).length,
  }

  // 6. Clean Canonical Downloads & Star × Adoption Quadrant
  const cleanDlList = Object.values(cleanDlMap)
    .filter((x) => x.verdict !== 'suspected_spoof' && x.in_catalog && (x.effective_total ?? x.total) > 0)
    .map((x) => ({
      ...x,
      eff_npm: x.effective_npm ?? x.npm,
      eff_mirror: x.effective_mirror ?? x.mirror,
      eff_total: x.effective_total ?? x.total,
    }))
  const dlTotalsAsc = cleanDlList.map((x) => x.eff_total).sort((a, b) => a - b)
  const cleanTotalNpm = cleanDlList.reduce((a, b) => a + b.eff_npm, 0)
  const cleanTotalMirror = cleanDlList.reduce((a, b) => a + b.eff_mirror, 0)
  const cleanTotalAll = cleanTotalNpm + cleanTotalMirror

  const mirrorHeavy = cleanDlList
    .filter((x) => x.eff_total >= 1_000)
    .sort((a, b) => b.mirror_share_pct - a.mirror_share_pct || b.eff_total - a.eff_total)
    .slice(0, 15)
    .map((x) => ({ repo: x.repo, pkg: x.pkg, stars: x.stars, total: x.eff_total, mirror: x.eff_mirror, mirror_share_pct: x.mirror_share_pct }))

  const npmGlobalHeavy = cleanDlList
    .filter((x) => x.eff_total >= 5_000)
    .sort((a, b) => a.mirror_share_pct - b.mirror_share_pct || b.eff_total - a.eff_total)
    .slice(0, 15)
    .map((x) => ({ repo: x.repo, pkg: x.pkg, stars: x.stars, total: x.eff_total, npm: x.eff_npm, mirror_share_pct: x.mirror_share_pct }))

  // Quadrant thresholds: stars >= 100 vs < 100, clean weekly dl >= 2000 vs < 2000
  const quadrants = {
    high_star_high_dl: [],
    low_star_high_dl: [],
    high_star_low_dl: [],
    low_star_low_dl_count: 0,
  }
  for (const x of cleanDlList) {
    const r = repoByLower.get(x.repo.toLowerCase())
    const cat = r ? categoryForRepo(curated, r)[0] : 'utilities'
    const pt = { repo: x.repo, pkg: x.pkg, stars: x.stars, weekly_dl: x.eff_total, raw_weekly_dl: x.total, mirror_share_pct: x.mirror_share_pct, category: cat, verdict: x.verdict }
    if (x.stars >= 100 && x.eff_total >= 2_000) quadrants.high_star_high_dl.push(pt)
    else if (x.stars < 100 && x.eff_total >= 2_000) quadrants.low_star_high_dl.push(pt)
    else if (x.stars >= 100 && x.eff_total < 2_000) quadrants.high_star_low_dl.push(pt)
    else quadrants.low_star_low_dl_count += 1
  }
  quadrants.high_star_high_dl.sort((a, b) => b.weekly_dl - a.weekly_dl)
  quadrants.low_star_high_dl.sort((a, b) => b.weekly_dl - a.weekly_dl)
  quadrants.high_star_low_dl.sort((a, b) => b.stars - a.stars)

  const scatterTop300 = [...cleanDlList]
    .sort((a, b) => b.eff_total - a.eff_total)
    .slice(0, 300)
    .map((x) => {
      const r = repoByLower.get(x.repo.toLowerCase())
      return {
        repo: x.repo,
        pkg: x.pkg,
        stars: x.stars,
        weekly_dl: x.eff_total,
        raw_weekly_dl: x.total,
        mirror_share_pct: x.mirror_share_pct,
        category: r ? categoryForRepo(curated, r)[0] : 'utilities',
        verdict: x.verdict,
      }
    })

  // 7. Engineering Maturity, Languages, Licenses, Profiles & Host Compatibility
  let installNpm = 0
  let installGit = 0
  let installUrl = 0
  let installUnmapped = 0
  const statusCounts = { 'readme-verified': 0, 'repo-fallback': 0, 'install-verified': 0, unmapped: 0 }
  const profileBuckets = { web: 0, desktop: 0, default: 0, headless: 0, tui: 0, placeholder_dirty: 0, custom_other: 0 }
  const dirtyPlaceholderExamples = {}
  let dualProfileCount = 0

  const STANDARD_PROFILES = new Set(['web', 'desktop', 'default', 'headless', 'tui', 'dsh-tui'])
  const PLACEHOLDER_RX = /^(your[-_]?profile|my[-_]?profile|profile|profile_name|your_web_profile|myprofile|my-dsh-profile|tmp|test|demo|scratch|any|add)$/i

  const langCounts = {}
  const licCounts = {}
  let archivedCount = 0

  for (const r of catalog) {
    const lower = r.full_name.toLowerCase()
    if (r.archived) archivedCount += 1
    const lang = r.language || 'Unknown'
    langCounts[lang] = (langCounts[lang] || 0) + 1
    const lic = r.license || 'None'
    licCounts[lic] = (licCounts[lic] || 0) + 1

    const pe = pkgEntries[lower]
    if (!pe || !Array.isArray(pe.packages) || pe.packages.length === 0) {
      installUnmapped += 1
      statusCounts.unmapped += 1
      continue
    }
    const st = pe.status || 'repo-fallback'
    statusCounts[st] = (statusCounts[st] || 0) + 1
    const srcs = pe.packages.map((p) => p.source || '')
    if (srcs.some((s) => s.startsWith('npm:'))) installNpm += 1
    else if (srcs.some((s) => s.startsWith('github:') || s.startsWith('git:'))) installGit += 1
    else installUrl += 1

    const ps = new Set(pe.packages.map((p) => String(p.profile || 'default').trim()))
    if (ps.size > 1) dualProfileCount += 1
    for (const p of ps) {
      const pl = p.toLowerCase()
      if (pl === 'web') profileBuckets.web += 1
      else if (pl === 'desktop') profileBuckets.desktop += 1
      else if (pl === 'default') profileBuckets.default += 1
      else if (pl === 'headless') profileBuckets.headless += 1
      else if (pl === 'tui' || pl === 'dsh-tui') profileBuckets.tui += 1
      else if (PLACEHOLDER_RX.test(p)) {
        profileBuckets.placeholder_dirty += 1
        dirtyPlaceholderExamples[p] = (dirtyPlaceholderExamples[p] || 0) + 1
      } else {
        profileBuckets.custom_other += 1
      }
    }
  }

  const topLanguages = Object.entries(langCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 15)
    .map(([language, count]) => ({ language, count, share_pct: pct(count, catalogCount) }))
  const topLicenses = Object.entries(licCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([license, count]) => ({ license, count, share_pct: pct(count, catalogCount) }))

  const [evOct, evNov, evDec] = await Promise.all([
    readJsonlSummary(path.join(ROOT, 'data', 'review', 'subscription', 'evidence-2026-10.jsonl')),
    readJsonlSummary(path.join(ROOT, 'data', 'review', 'subscription', 'evidence-2026-11.jsonl')),
    readJsonlSummary(path.join(ROOT, 'data', 'review', 'subscription', 'evidence-2026-12.jsonl')),
  ])

  // 8. Excluded Layer & Governance Funnel
  function summarizeExclusionMap(mapObj) {
    const byBucket = {}
    for (const [slug, reason] of Object.entries(mapObj || {})) {
      const b = bucketExclusionReason(reason)
      byBucket[b] ||= { bucket: b, count: 0, examples: [] }
      byBucket[b].count += 1
      const r = repoByLower.get(slug.toLowerCase())
      byBucket[b].examples.push({
        full_name: r?.full_name || slug,
        stars: r?.stargazers_count ?? 0,
        reason: String(reason).slice(0, 140),
      })
    }
    return Object.values(byBucket)
      .map((item) => ({
        bucket: item.bucket,
        count: item.count,
        examples: item.examples.sort((a, b) => b.stars - a.stars).slice(0, 8),
      }))
      .sort((a, b) => b.count - a.count)
  }

  // Unique union across all exclusion pools
  const unionExcluded = new Set([
    ...Object.keys(curated.excluded_repos || {}),
    ...Object.keys(curated.leaderboard_exclusions || {}),
    ...Object.keys(curated.market_exclusions || {}),
  ].map((s) => s.toLowerCase()))

  const out = {
    schema_version: 1,
    generated_at: new Date().toISOString(),
    reproducibility: {
      repo_head_sha: headSha,
      stats_snapshot_date: statsJson.snapshot_date,
      last_review_merge: statsJson.last_review_merge,
      official_repo_cutoff: officialDsh.cutoff_date,
      npm_download_window: npmAudit.npm_window,
      boundaries: [
        '2026 生态完整观测窗口为 2026-08-13（DeepSeek Harness 发布日）至 2026-12-31（共 141 天）；官方仓库含发布前 64 天内部研发期（2026-06-10 起）。',
        `社区 npm 下载量主表来自 ${npmAudit.npm_window.start} 至 ${npmAudit.npm_window.end} 年末 7 天截面，并经五层防刷榜与 Canonical 归属清洗；头部 ${npmAudit.live_audited_packages || 200} 个高疑点/重点包额外具备 60 天日下载曲线与版本分布取证。`,
        '10 大功能分类月度演进统一采用年末重校口径回溯计算，消除 2026-11-19 分类规则迁移断层。',
        '直装率同时拆解作者规范声明（readme-verified）与目录侧自动回填（repo-fallback），不混同治理回填与原生增长。',
      ],
    },
    headline: {
      official_stars: officialDsh.repository.stargazers_count,
      official_forks: officialDsh.repository.forks_count,
      official_commits: officialDsh.commits_summary.total_commits,
      official_contributors: officialDsh.contributors.total_count,
      official_releases: officialDsh.releases.total_count,
      official_npm_versions: officialDsh.npm_package.version_count,
      official_combined_downloads: officialDsh.npm_package.combined_total,
      raw_topic_repos: allSnapshotRepos.length,
      verified_catalog_repos: catalogCount,
      active_unarchived_repos: catalogCount - archivedCount,
      active_unarchived_pct: pct(catalogCount - archivedCount, catalogCount),
      unique_authors: authorRepos.size,
      total_catalog_stars: totalStars,
      installable_repos: catalogCount - installUnmapped,
      installable_pct: pct(catalogCount - installUnmapped, catalogCount),
      discovery_index_plugins: (marketIndex.plugins || []).length,
      featured_plugins: (featuredData.entries || []).length,
      clean_weekly_community_downloads: cleanTotalAll,
      spoof_excluded_weekly_downloads: npmAudit.summary.spoof_excluded_weekly_downloads,
      unique_excluded_or_decoupled_repos: unionExcluded.size,
    },
    official_host: {
      repository: officialDsh.repository,
      commits_summary: {
        total_commits: officialDsh.commits_summary.total_commits,
        first_commit: officialDsh.commits_summary.first_commit,
        latest_commit: officialDsh.commits_summary.latest_commit,
        pre_release_commits: officialDsh.commits_summary.pre_release_commits_from_activity,
        post_release_commits: officialDsh.commits_summary.post_release_commits_from_activity,
        peak_week: officialDsh.commits_summary.peak_week,
        weekly_commit_activity: officialDsh.commits_summary.weekly_commit_activity.map((w) => ({
          week_start: w.week_start,
          total: w.total,
        })),
        by_hour_cst: officialDsh.commits_summary.by_hour_cst,
        by_dow_cst: officialDsh.commits_summary.by_dow_cst,
      },
      contributors: officialDsh.contributors,
      releases_summary: {
        total_count: officialDsh.releases.total_count,
        by_month: officialDsh.releases.by_month,
        avg_interval_days: officialDsh.releases.avg_interval_days,
        milestones: hostReleaseImpacts,
      },
      npm_package: {
        name: officialDsh.npm_package.name,
        version_count: officialDsh.npm_package.version_count,
        dist_tags: officialDsh.npm_package.dist_tags,
        npm_total: officialDsh.npm_package.npm_total,
        mirror_total: officialDsh.npm_package.mirror_total,
        combined_total: officialDsh.npm_package.combined_total,
        mirror_share_pct: officialDsh.npm_package.mirror_share_pct,
        monthly_downloads: officialDsh.npm_package.monthly_downloads,
        daily_downloads: officialDsh.npm_package.daily_downloads,
      },
    },
    growth_timeline: {
      native_2026_repos: catalogCount - legacyPreLaunch.length,
      legacy_pre_launch_repos: legacyPreLaunch.length,
      legacy_top15: legacyPreLaunch.slice(0, 15),
      monthly_creations: Object.entries(monthlyCreations).sort(([a], [b]) => a.localeCompare(b)).map(([month, count]) => ({ month, count })),
      daily_creations: dailyCreationSeries,
      top_creation_days: topCreationDays,
      git_snapshot_series: gitSnapshotSeries,
    },
    builders_and_cohorts: {
      unique_authors: authorRepos.size,
      avg_repos_per_author: Number((catalogCount / authorRepos.size).toFixed(2)),
      author_tiers: authorTiers,
      multi_plugin_authors: multiPluginAuthorCount,
      multi_plugin_authors_pct: pct(multiPluginAuthorCount, authorRepos.size),
      multi_category_authors: multiCatAuthors,
      multi_category_among_multi_plugin_pct: pct(multiCatAuthors, multiPluginAuthorCount),
      top_category_migrations: topCategoryMigrations,
      top_prolific_by_count: topProlificByCount,
      top_prolific_by_impact: topProlificByImpact,
      cohort_matrix: cohortMatrix,
      lifespan_buckets: Object.fromEntries(
        Object.entries(lifespanBuckets).map(([k, v]) => [k, { count: v, pct: pct(v, catalogCount) }]),
      ),
    },
    culture_and_unexpected: {
      community_by_hour_cst: byHourCst,
      community_by_dow_cst: byDowCst,
      official_by_hour_cst: officialDsh.commits_summary.by_hour_cst,
      official_by_dow_cst: officialDsh.commits_summary.by_dow_cst,
      wheel_reinvention_index: wheelReinvention,
      naming_and_language: {
        has_dsh_in_name: hasDshInName,
        has_dsh_in_name_pct: pct(hasDshInName, catalogCount),
        zh_description: zhDesc,
        zh_description_pct: pct(zhDesc, catalogCount),
        en_only_description: enOnlyDesc,
        en_only_description_pct: pct(enOnlyDesc, catalogCount),
      },
    },
    taxonomy_and_multiform: {
      overall: taxonomyOverall,
      by_month_unified_rules: taxonomyByMonth,
      top_keywords: topKeywords,
      ecosystem_projects: {
        categories: ecosystemData.categories,
        entries: ecosystemData.entries,
      },
    },
    attention_vs_adoption: {
      stars: {
        total: totalStars,
        gini: giniCoefficient(starValues),
        tiers: starTiers,
        top_0_1_pct: topShare(0.001),
        top_1_pct: topShare(0.01),
        top_5_pct: topShare(0.05),
        top_10_pct: topShare(0.1),
        lorenz_points: lorenzPoints,
      },
      clean_downloads: {
        matched_catalog_repos: cleanDlList.length,
        total_weekly: cleanTotalAll,
        npm_weekly: cleanTotalNpm,
        mirror_weekly: cleanTotalMirror,
        mirror_share_pct: pct(cleanTotalMirror, cleanTotalAll),
        median: quantile(dlTotalsAsc, 0.5),
        p75: quantile(dlTotalsAsc, 0.75),
        p90: quantile(dlTotalsAsc, 0.9),
        p99: quantile(dlTotalsAsc, 0.99),
        mirror_heavy_top15: mirrorHeavy,
        npm_global_heavy_top15: npmGlobalHeavy,
      },
      npm_antigaming_summary: npmAudit.summary,
      quadrants: {
        thresholds: { stars: 100, weekly_dl: 2_000 },
        counts: {
          high_star_high_dl: quadrants.high_star_high_dl.length,
          low_star_high_dl: quadrants.low_star_high_dl.length,
          high_star_low_dl: quadrants.high_star_low_dl.length,
          low_star_low_dl: quadrants.low_star_low_dl_count,
        },
        high_star_high_dl_top15: quadrants.high_star_high_dl.slice(0, 15),
        low_star_high_dl_top15: quadrants.low_star_high_dl.slice(0, 15),
        high_star_low_dl_top15: quadrants.high_star_low_dl.slice(0, 15),
        scatter_top300: scatterTop300,
      },
    },
    engineering_and_compatibility: {
      installability: {
        total_installable: catalogCount - installUnmapped,
        installable_pct: pct(catalogCount - installUnmapped, catalogCount),
        npm: { count: installNpm, pct: pct(installNpm, catalogCount) },
        git: { count: installGit, pct: pct(installGit, catalogCount) },
        url: { count: installUrl, pct: pct(installUrl, catalogCount) },
        unmapped: { count: installUnmapped, pct: pct(installUnmapped, catalogCount) },
        by_verification_status: statusCounts,
      },
      profiles: {
        buckets: profileBuckets,
        dual_or_multi_profile_repos: dualProfileCount,
        dirty_placeholder_top10: Object.entries(dirtyPlaceholderExamples)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 10)
          .map(([profile, count]) => ({ profile, count })),
      },
      languages_total_distinct: Object.keys(langCounts).filter((k) => k !== 'Unknown').length,
      top_languages: topLanguages,
      top_licenses: topLicenses,
      host_baseline_versions: DISCOVERY_HOST_VERSIONS,
      discovery_index: {
        total_plugins: (marketIndex.plugins || []).length,
        with_icon: (marketIndex.plugins || []).filter((p) => Boolean(p.icon)).length,
        presentation_quality: indexReport.presentationQuality || null,
        summary: indexReport.summary || null,
      },
      subscription_audit_evidence: {
        '2026-10': evOct,
        '2026-11': evNov,
        '2026-12': evDec,
      },
    },
    governance_and_exclusions: {
      funnel: {
        raw_github_topic: allSnapshotRepos.length,
        excluded_hard: Object.keys(curated.excluded_repos || {}).length,
        verified_catalog: catalogCount,
        leaderboard_excluded: Object.keys(curated.leaderboard_exclusions || {}).length,
        market_excluded: Object.keys(curated.market_exclusions || {}).length,
        retained_without_topic: Object.keys(curated.retained_without_topic || {}).length,
        discovery_index_verified: (marketIndex.plugins || []).length,
        editorial_featured: (featuredData.entries || []).length,
      },
      excluded_repos_breakdown: summarizeExclusionMap(curated.excluded_repos),
      leaderboard_exclusions_breakdown: summarizeExclusionMap(curated.leaderboard_exclusions),
      market_exclusions_breakdown: summarizeExclusionMap(curated.market_exclusions),
      metadata_audit_baseline: metadataAuditBaseline,
    },
  }

  // Self-consistency assertions
  const catSum = taxonomyOverall.reduce((a, b) => a + b.count, 0)
  if (catSum !== catalogCount) throw new Error(`Category sum mismatch: ${catSum} !== ${catalogCount}`)
  const instSum = installNpm + installGit + installUrl + installUnmapped
  if (instSum !== catalogCount) throw new Error(`Installability sum mismatch: ${instSum} !== ${catalogCount}`)
  const lifeSum = Object.values(lifespanBuckets).reduce((a, b) => a + b, 0)
  if (lifeSum !== catalogCount) throw new Error(`Lifespan sum mismatch: ${lifeSum} !== ${catalogCount}`)
  const starTierSum = Object.values(starTiers).reduce((a, b) => a + b, 0)
  if (starTierSum !== catalogCount) throw new Error(`Star tier sum mismatch: ${starTierSum} !== ${catalogCount}`)

  await writeFile(OUT_JSON, JSON.stringify(out, null, 2) + '\n', 'utf8')
  console.log('annual-metrics-2026.json written & verified. Headline:', JSON.stringify(out.headline, null, 2))
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
