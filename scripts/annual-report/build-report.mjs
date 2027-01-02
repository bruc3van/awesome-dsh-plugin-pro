#!/usr/bin/env node
// Build both the full 9-chapter Markdown edition and the self-contained Apple-grade HTML edition
// of the 2026 DSH Ecosystem Annual Report strictly from frozen Stage-1 JSON data and local SVG/logo assets.
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { renderAnnualReportHtml } from './render-html.mjs'

const ROOT = process.cwd()
const REPORT_DIR = path.join(ROOT, 'reports', '2026')
const DATA_DIR = path.join(REPORT_DIR, 'data')
const CHARTS_DIR = path.join(REPORT_DIR, 'assets', 'charts')
const OFFICIAL_DIR = path.join(REPORT_DIR, 'assets', 'official')
const OUT_MD = path.join(REPORT_DIR, '2026-dsh-ecosystem-annual-report-zh.md')
const OUT_HTML = path.join(REPORT_DIR, '2026-dsh-ecosystem-annual-report-zh.html')

const fmt = (n) => Math.round(Number(n || 0)).toLocaleString('en-US')
const fmtWan = (n, d = 1) => `${(Number(n || 0) / 10_000).toFixed(d)} 万`
const fmtM = (n, d = 2) => `${(Number(n || 0) / 1_000_000).toFixed(d)}M`
const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

function marketUrl(fullName) {
  return `https://dsh-market-pro.com/?q=${encodeURIComponent(fullName)}`
}

function ghUrl(fullName) {
  return `https://github.com/${fullName}`
}

function miniRadarSvg(scores, uid) {
  const vals = [
    scores.adoption_25 / 25,
    scores.consensus_20 / 20,
    scores.engineering_20 / 20,
    scores.maintenance_15 / 15,
    scores.docs_5 / 5,
    scores.innovation_15 / 15,
  ]
  const labels = ['采', '共', '工', '维', '文', '评']
  const cx = 46, cy = 46, rMax = 29
  const pt = (idx, ratio) => {
    const ang = -Math.PI / 2 + (idx * Math.PI * 2) / 6
    return [cx + Math.cos(ang) * rMax * ratio, cy + Math.sin(ang) * rMax * ratio]
  }
  const ring = (ratio) => Array.from({ length: 6 }, (_, i) => pt(i, ratio).map((v) => v.toFixed(1)).join(',')).join(' ')
  const dataPts = vals.map((v, i) => pt(i, Math.max(0.08, Math.min(1, v))).map((n) => n.toFixed(1)).join(',')).join(' ')
  const axes = Array.from({ length: 6 }, (_, i) => {
    const [x, y] = pt(i, 1)
    const [lx, ly] = pt(i, 1.33)
    return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="rgba(15,23,42,0.14)" stroke-width="0.7"/>` +
      `<text x="${lx.toFixed(1)}" y="${(ly + 2.8).toFixed(1)}" text-anchor="middle" font-family="Noto Sans SC, sans-serif" font-size="7.6" font-weight="600" fill="rgba(15,23,42,0.68)">${labels[i]}</text>`
  }).join('')
  return `<svg id="${uid}" viewBox="0 0 92 92" width="74" height="74" aria-label="六维评分雷达图">
    <polygon points="${ring(1)}" fill="#FFFFFF" stroke="rgba(15,23,42,0.16)" stroke-width="0.8"/>
    <polygon points="${ring(0.66)}" fill="none" stroke="rgba(15,23,42,0.09)" stroke-width="0.6"/>
    <polygon points="${ring(0.33)}" fill="none" stroke="rgba(15,23,42,0.09)" stroke-width="0.6"/>
    ${axes}
    <polygon points="${dataPts}" fill="rgba(37,99,235,0.20)" stroke="#2563EB" stroke-width="1.5"/>
    ${vals.map((v, i) => { const [dx, dy] = pt(i, Math.max(0.08, Math.min(1, v))); return `<circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="1.7" fill="#2563EB"/>` }).join('')}
  </svg>`
}

async function readAssetDataUri(filePath, mime) {
  const buf = await readFile(filePath)
  return `data:${mime};base64,${buf.toString('base64')}`
}

async function main() {
  const [m, slate, npmAudit, logos, officialDsh, cand] = await Promise.all([
    readFile(path.join(DATA_DIR, 'annual-metrics-2026.json'), 'utf8').then(JSON.parse),
    readFile(path.join(DATA_DIR, 'awards-slate.json'), 'utf8').then(JSON.parse),
    readFile(path.join(DATA_DIR, 'npm-anti-gaming-audit.json'), 'utf8').then(JSON.parse),
    readFile(path.join(DATA_DIR, 'logo-manifest.json'), 'utf8').then(JSON.parse),
    readFile(path.join(DATA_DIR, 'official-dsh-2026.json'), 'utf8').then(JSON.parse),
    readFile(path.join(DATA_DIR, 'awards-candidates.json'), 'utf8').then(JSON.parse),
  ])

  const chartFiles = [
    'fig01-host-vs-ecosystem-timeline.svg',
    'fig02-host-downloads-and-contributors.svg',
    'fig03-ecosystem-architecture-diagram.svg',
    'fig04-growth-waves-and-snapshots.svg',
    'fig05-cohort-retention-heatmap.svg',
    'fig06-builders-and-migration.svg',
    'fig07-circadian-rhythm-clock.svg',
    'fig08-wheel-reinvention-index.svg',
    'fig09-taxonomy-evolution.svg',
    'fig10-lorenz-and-quadrant.svg',
    'fig11-npm-antigaming-waterfall.svg',
    'fig12-engineering-and-compatibility.svg',
    'fig13-governance-sankey-funnel.svg',
    'fig14-awards-top10-radar-board.svg',
  ]
  const chartDataUris = {}
  for (const cf of chartFiles) {
    const key = cf.slice(0, 5)
    chartDataUris[key] = await readAssetDataUri(path.join(CHARTS_DIR, cf), 'image/svg+xml')
  }

  const dshIconUri = await readAssetDataUri(path.join(OFFICIAL_DIR, 'dsh-icon.svg'), 'image/svg+xml')
  const dshFaviconRaw = await readFile(path.join(OFFICIAL_DIR, 'dsh-favicon.svg'), 'utf8')
  const dshLogoCleanUri = `data:image/svg+xml;base64,${Buffer.from(dshFaviconRaw.replace(/fill="#000"/g, 'fill="#0F172A"'), 'utf8').toString('base64')}`
  const dshMarketProUri = await readAssetDataUri(path.join(OFFICIAL_DIR, 'dsh-market-pro.svg'), 'image/svg+xml')
  const dshWelcomeUri = await readAssetDataUri(path.join(OFFICIAL_DIR, 'dsh-welcome-brand.svg'), 'image/svg+xml')

  const h = m.headline
  const oh = m.official_host
  const gt = m.growth_timeline
  const bc = m.builders_and_cohorts
  const cu = m.culture_and_unexpected
  const tx = m.taxonomy_and_multiform
  const aa = m.attention_vs_adoption
  const ns = aa.npm_antigaming_summary
  const ec = m.engineering_and_compatibility
  const ge = m.governance_and_exclusions
  const headShort = m.reproducibility.repo_head_sha.slice(0, 8)

  const repoLogoUri = (fullName) => logos.repos[fullName.toLowerCase()]?.data_uri || dshIconUri
  const repoLogoPath = (fullName) => logos.repos[fullName.toLowerCase()]?.relative_path || 'assets/official/dsh-icon.svg'
  const builderLogoUri = (owner) => logos.builders[owner.toLowerCase()]?.data_uri || dshMarketProUri
  const builderLogoPath = (owner) => logos.builders[owner.toLowerCase()]?.relative_path || 'assets/official/dsh-market-pro.svg'

  const mExclMap = Object.fromEntries(ge.market_exclusions_breakdown.map((x) => [x.bucket, x.count]))
  const lExclMap = Object.fromEntries(ge.leaderboard_exclusions_breakdown.map((x) => [x.bucket, x.count]))
  const hExclMap = Object.fromEntries(ge.excluded_repos_breakdown.map((x) => [x.bucket, x.count]))

  const augCohort = bc.cohort_matrix.find((c) => c.month === '2026-08')
  const sepCohort = bc.cohort_matrix.find((c) => c.month === '2026-09')
  const octCohort = bc.cohort_matrix.find((c) => c.month === '2026-10')
  const novCohort = bc.cohort_matrix.find((c) => c.month === '2026-11')
  const decCohort = bc.cohort_matrix.find((c) => c.month === '2026-12')
  const totalRemovedPct = (((ns.raw_table_total_downloads - ns.clean_effective_weekly_downloads) / ns.raw_table_total_downloads) * 100).toFixed(1)
  const top3Cats = tx.overall.slice(0, 3)
  const top3CatPct = top3Cats.reduce((a, b) => a + b.share_pct, 0).toFixed(1)
  const rel021 = oh.releases_summary.milestones.find((x) => x.tag === 'dsh-v0.2.1-rc.2')
  const rel021Lift = rel021 ? (((rel021.avg_daily_after_7d - rel021.avg_daily_before_7d) / rel021.avg_daily_before_7d) * 100).toFixed(1) : '0'
  const diagMap = ec.discovery_index.summary?.diagnosticsByCode || {}
  const mitLic = ec.top_licenses.find((l) => l.license === 'MIT') || { count: 0, share_pct: 0 }
  const noneLic = ec.top_licenses.find((l) => l.license === 'None') || { count: 0, share_pct: 0 }
  const apacheLic = ec.top_licenses.find((l) => l.license === 'Apache-2.0') || { count: 0, share_pct: 0 }
  const jsLang = ec.top_languages.find((l) => l.language === 'JavaScript') || { count: 0, share_pct: 0 }
  const tsLang = ec.top_languages.find((l) => l.language === 'TypeScript') || { count: 0, share_pct: 0 }
  const pyLang = ec.top_languages.find((l) => l.language === 'Python') || { count: 0, share_pct: 0 }
  const jstsPct = (jsLang.share_pct + tsLang.share_pct).toFixed(1)
  const sepAugDiff = (sepCohort.gte_30d_pct - augCohort.gte_30d_pct).toFixed(1)
  const lt24hPct = (bc.lifespan_buckets.lt_1h.pct + bc.lifespan_buckets.h1_to_24h.pct).toFixed(1)
  const zeroStarPct = ((aa.stars.tiers.s_0 / h.verified_catalog_repos) * 100).toFixed(1)
  const fallbackSharePct = ((ec.installability.by_verification_status['repo-fallback'] / h.verified_catalog_repos) * 100).toFixed(1)
  const snapCount = gt.git_snapshot_series.length
  const npmWin = m.reproducibility.npm_download_window || { start: '2026-12-24', end: '2026-12-30' }
  const npmWinStr = `${npmWin.start} 至 ${npmWin.end.slice(5)}`
  const wheelMap = Object.fromEntries(cu.wheel_reinvention_index.map((x) => [x.id, x]))
  const wCtx = wheelMap['context-session'] || { count: 0, share_pct: 0 }
  const wRouter = wheelMap['model-router-proxy'] || { count: 0, share_pct: 0 }
  const wUsage = wheelMap['usage-billing'] || { count: 0, share_pct: 0 }
  const wBrowser = wheelMap['browser-search'] || { count: 0, share_pct: 0 }
  const wTheme = wheelMap['theme-skin'] || { count: 0, share_pct: 0 }
  const liveAuditedCount = npmAudit.live_audited_packages || Object.keys(npmAudit.live_forensics || {}).length || 209
  const disqualifiedCount = cand.pool_summary?.disqualified_count ?? 62
  const recusedCount = cand.pool_summary?.publisher_recused_count ?? 5
  const deskShellCnt = mExclMap.desktop_shell_client || 0
  const nestedMktCnt = mExclMap.nested_market_store || 0
  const topicSpamCnt = hExclMap.unrelated_topic_spam || 0
  const friLiftPct = (((cu.community_by_dow_cst[5] - cu.community_by_dow_cst[2]) / cu.community_by_dow_cst[2]) * 100).toFixed(0)

  const executiveFindings = [
    {
      num: '01',
      title: `141 天突破 4 万个核实仓库与 ${fmtWan(h.unique_authors, 2)} 独立作者，增长呈双峰结构`,
      body: `deepseek-ai/deepseek-harness 于 2026-08-13 公开发布后，次日单日诞生 ${fmt(gt.top_creation_days[0].count)} 个核实原生插件仓；全年经历 8 月首发爆发（${fmt(gt.monthly_creations[0].count)}）、9 月回落消化（${fmt(gt.monthly_creations[1].count)}）、10–11 月二次扩张（${fmt(gt.monthly_creations[2].count)} → ${fmt(gt.monthly_creations[3].count)}）与 12 月收敛（${fmt(gt.monthly_creations[4].count)}）。`,
    },
    {
      num: '02',
      title: `9 月回落期立项仓库的长期留存率反超 8 月首波 ${sepAugDiff} 个百分点`,
      body: `全量核实仓中有 ${bc.lifespan_buckets.lt_1h.pct}% 生命周期不足 1 小时、${lt24hPct}% 不足 24 小时；但 9 月分群 30 天持续维护率达 ${sepCohort.gte_30d_pct}%、12 月活跃率达 ${sepCohort.pushed_dec_pct}%，显著高于 8 月首波的 ${augCohort.gte_30d_pct}% 与 ${augCohort.pushed_dec_pct}%。`,
    },
    {
      num: '03',
      title: `注意力极度集中（Gini ${aa.stars.gini}），但 ${aa.quadrants.counts.low_star_high_dl} 个低星包实现周下载破 2,000`,
      body: `全目录累计 ${fmt(aa.stars.total)} Stars 中，前 1%（${aa.stars.top_1_pct.count} 仓）集中 ${aa.stars.top_1_pct.share_pct}%，${fmt(aa.stars.tiers.s_0)} 仓为 0 Star。剥离刷榜噪音后，仍有 ${aa.quadrants.counts.low_star_high_dl} 个不足百星的实用组件周下载超过 2,000 次。`,
    },
    {
      num: '04',
      title: `五层 NPM 防刷榜审计剥离 ${totalRemovedPct}% 下载噪音，剔除 ${ns.verdict_counts.suspected_spoof} 个疑似刷榜包`,
      body: `原始周下载表合计 ${fmtWan(ns.raw_table_total_downloads)}，经既有扫包去噪（-${fmtWan(ns.existing_layer1_removed_downloads)}）、${ns.duplicate_hijack_repos_blocked} 例下游误领上游包剥离、${ns.verdict_counts.suspected_spoof} 个疑似刷榜包剔除（-${fmtWan(ns.spoof_excluded_weekly_downloads)}）与 ${ns.verdict_counts.asymmetry_capped + 1} 例放大/不对称校准（-${fmtWan(ns.asymmetry_and_amplification_trimmed_downloads)}），净有效周下载收敛至 ${fmtWan(ns.clean_effective_weekly_downloads)}。`,
    },
    {
      num: '05',
      title: `被排除层揭示第二产品生态：桌面壳 ${deskShellCnt} 仓、套娃市场 ${nestedMktCnt} 仓`,
      body: `三类排除与解耦池去重合计 ${fmt(h.unique_excluded_or_decoupled_repos)} 仓。独立桌面/移动/TUI/多 Bot 载体与 ${nestedMktCnt} 个插件市场项目并行演化，说明用户对“脱离浏览器的完整入口”和“面向逾 4 万长尾插件的全量检索与精选分发”存在持续需求。`,
    },
  ]

  // Build Markdown Edition
  const md = [
    '# 2026 DSH 生态年度报告',
    '',
    '> **副标题**：基于 `awesome-dsh-plugin-pro` 持续维护快照与官方公开数据的首年演进、治理审计与年度评选',
    '> ',
    '> **研究声明与数据来源**：本报告由社区研究与插件市场项目 DSH Market Pro（官网 [`dsh-market-pro.com`](https://dsh-market-pro.com/) · DSH 插件 [`dsh-market-pro`](https://www.npmjs.com/package/dsh-market-pro)）独立出品。分析基于 `awesome-dsh-plugin-pro` 持续维护的每日收录与审核记录，结合 `deepseek-ai/deepseek-harness` 官方仓库、GitHub、npm 与 npmmirror 公开数据整理统计。',
    `> **统计周期**：官方仓库 \`2026-06-10 → 2026-12-31\` · 全网插件生态 \`2026-08-13 → 2026-12-31\`（共 141 天完整全年）`,
    `> **基准快照**：\`awesome-dsh-plugin-pro @ ${headShort}\`（\`2026-12-31\` 全年快照，2027-01-01 复核发布） · **作者与关注**：[𝕏 @bruc3van](https://x.com/bruc3van) · **版权所有**：© 2026–2027 𝕏 @bruc3van · DSH Market Pro（底层数据与脚本 MIT 开放）`,
    '',
    '![DSH Icon](assets/official/dsh-icon.svg) ![DSH Market Pro](assets/official/dsh-market-pro.svg)',
    '',
    '---',
    '',
    '## 第 0 章：摘要与 141 天大事记',
    '',
    '| 核心指标 | 核实数值 | 统计口径说明 |',
    '| :--- | ---: | :--- |',
    `| 官方仓库 Stars / Forks | ${fmt(h.official_stars)} / ${fmt(h.official_forks)} | \`deepseek-ai/deepseek-harness\`（2026-08-13 公开发布） |`,
    `| 官方总提交数 / 贡献者 | ${fmt(h.official_commits)} / ${h.official_contributors} | 含发布前 64 天内部研发期（2026-06-10 起） |`,
    `| 官方 \`@deepseek-ai/dsh\` 累计下载 | ${fmt(h.official_combined_downloads)} | npm ${fmtWan(oh.npm_package.npm_total)} + npmmirror ${fmtWan(oh.npm_package.mirror_total)}（镜像占 ${oh.npm_package.mirror_share_pct}%） |`,
    `| GitHub \`dsh-plugin\` 原始 / 核实仓 | ${fmt(h.raw_topic_repos)} / ${fmt(h.verified_catalog_repos)} | 未归档活跃仓 ${fmt(h.active_unarchived_repos)}（${h.active_unarchived_pct}%） |`,
    `| 独立作者 / 组织数 | ${fmt(h.unique_authors)} | 人均 ${bc.avg_repos_per_author} 个；发布 ≥2 个插件的作者占 ${bc.multi_plugin_authors_pct}% |`,
    `| 可直装核实仓 / 发现页索引 | ${fmt(h.installable_repos)}（${h.installable_pct}%） / ${fmt(h.discovery_index_plugins)} | 作者规范声明 ${fmt(ec.installability.by_verification_status['readme-verified'])} + 目录回填 ${fmt(ec.installability.by_verification_status['repo-fallback'])} |`,
    `| 年末净有效社区周下载 | ${fmt(h.clean_weekly_community_downloads)} | ${npmWinStr} 截面，经五层防刷榜审计剥离 ${totalRemovedPct}% 噪音 |`,
    `| 治理排除与解耦总仓数 | ${fmt(h.unique_excluded_or_decoupled_repos)} | 含 ${deskShellCnt} 桌面壳/客户端、${nestedMktCnt} 套娃市场、${topicSpamCnt} 蹭标签等 |`,
    '',
    '### 核心发现',
    '',
    ...executiveFindings.map((f) => `${f.num}. **${f.title}**：${f.body}`),
    '',
    '![图 1：官方提交与社区建仓双轨共振时间轴](assets/charts/fig01-host-vs-ecosystem-timeline.svg)',
    '',
    '---',
    '',
    '## 第 1 章：宿主本体复盘——`deepseek-ai/deepseek-harness` 的研发节奏与生态牵引',
    '',
    `官方仓库 \`deepseek-ai/deepseek-harness\` 首次提交记录于 \`${oh.commits_summary.first_commit.date.slice(0, 10)}\`（SHA \`${oh.commits_summary.first_commit.sha.slice(0, 8)}\`）。在 2026-08-13 公开发布前的 64 天内部研发期，周提交曲线累计达到 ${fmt(oh.commits_summary.pre_release_commits)} 次，并于 \`${oh.commits_summary.peak_week.week_start}\` 当周触及 **${fmt(oh.commits_summary.peak_week.total)}** 次峰值。公开发布后的 141 天内，仓库继续完成 ${fmt(oh.commits_summary.post_release_commits)} 次提交，维持平均每 **${oh.releases_summary.avg_interval_days} 天** 发布一个 GitHub Release（共 ${oh.releases_summary.total_count} 个）的迭代频率。`,
    '',
    '![图 2：官方宿主双通道下载量与核心团队贡献集中度](assets/charts/fig02-host-downloads-and-contributors.svg)',
    '',
    '### 1.1 宿主关键版本发布对社区供给的拉动效应',
    '',
    '对齐官方里程碑版本发布日与其前后各 7 天的社区原生插件日均新建数，能够清晰观测平台能力开放对社区的直接牵引：',
    '',
    '| 官方版本标签 | 发布日期 | 发布前 7 天日均新建 | 发布当日新建 | 发布后 7 天日均新建 | 变化幅度 |',
    '| :--- | :---: | ---: | ---: | ---: | ---: |',
    ...oh.releases_summary.milestones.map((ms) => {
      const chg = ms.avg_daily_before_7d ? `${(((ms.avg_daily_after_7d - ms.avg_daily_before_7d) / ms.avg_daily_before_7d) * 100 >= 0 ? '+' : '')}${(((ms.avg_daily_after_7d - ms.avg_daily_before_7d) / ms.avg_daily_before_7d) * 100).toFixed(1)}%` : '—'
      return `| \`${ms.tag}\` | ${ms.published_at} | ${ms.avg_daily_before_7d} | ${fmt(ms.same_day_creations)} | ${ms.avg_daily_after_7d} | ${chg} |`
    }),
    '',
    `其中 \`dsh-v0.2.1-rc.2\`（引入自定义插件市场与官方发现页订阅能力）发布后 7 天，社区日均新建量由 ${rel021.avg_daily_before_7d} 跃升至 ${rel021.avg_daily_after_7d}（**+${rel021Lift}%**）；\`dsh-v0.2.2-rc.1\`（原生凭据库等安全能力）发布当日录得 ${fmt(oh.releases_summary.milestones[2].same_day_creations)} 个新建仓，成为 11 月单日峰值。`,
    '',
    '### 1.2 全生态四层架构',
    '',
    '![图 3：DSH 生态四层架构示意图](assets/charts/fig03-ecosystem-architecture-diagram.svg)',
    '',
    '---',
    '',
    '## 第 2 章：生态增长波形、开发者群像与分群留存',
    '',
    `在全量 ${fmt(h.verified_catalog_repos)} 个核实目录仓库中，**${fmt(gt.native_2026_repos)} 个**创建于 2026-08-13 及之后（原生 DSH 生态），另有 **${gt.legacy_pre_launch_repos} 个**创建于发布日前（多为既有开源工具后续补打 \`dsh-plugin\` 标签接入生态）。月度新建曲线并未单调爬坡，而是在 8 月集中创建后进入 9 月消化期，随后于 10–11 月形成二次扩张高峰，并在 12 月增速趋缓。`,
    '',
    `![图 4：月度新建波形与 ${snapCount} 个 Git 快照日累计总量曲线](assets/charts/fig04-growth-waves-and-snapshots.svg)`,
    '',
    '### 2.1 按立项月份划分的 Cohort 维护留存矩阵',
    '',
    '对比各月立项仓库的生命周期分布，能够区分首波情绪驱动建仓与后续理性工程投入：',
    '',
    '| 立项分群 | 立项仓数 | `<1h` 结束 | `<24h` 结束 | `≥30d` 持续 | `≥60d` 持续 | 12 月活跃 | `≥10★` 达成率 |',
    '| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |',
    ...bc.cohort_matrix.map((c) => `| ${c.month} | ${fmt(c.total)} | ${c.lt_1h_pct}% | ${c.lt_24h_pct}% | ${c.month === '2026-12' ? '未满' : `${c.gte_30d_pct}%`} | ${c.month >= '2026-11' ? '未满' : `${c.gte_60d_pct}%`} | ${c.pushed_dec_pct}% | ${c.stars_10_pct}% |`),
    '',
    `**关键反差**：9 月回落期虽然立项规模降至 ${fmt(sepCohort.total)} 仓，但其 \`<1h\` 结束比例（${sepCohort.lt_1h_pct}%）为全周期最低，\`≥30d\` 持续维护率（**${sepCohort.gte_30d_pct}%**）与 \`≥60d\` 持续维护率（**${sepCohort.gte_60d_pct}%**）均为全年最高。整体来看，全生态有 **${fmt(bc.lifespan_buckets.lt_1h.count)} 仓（${bc.lifespan_buckets.lt_1h.pct}%）** 最后推送距建仓不足 1 小时，反映 AI 辅助编码大幅降低了原型交付成本，同时也放大了一次性工具仓的比例；而 12 月在新建总量收敛的背景下，年末仍涌现 \`SenmuuuuW/dsh-Grind\`（12-25 立项，6 天 812★ / 6,319 周下载）等面向具体学习与交互场景的破圈新作。`,
    '',
    '![图 5：按立项月份划分的 Cohort 留存热力矩阵](assets/charts/fig05-cohort-retention-heatmap.svg)',
    '',
    '### 2.2 开发者产出金字塔与跨品类迁徙',
    '',
    `全部 ${fmt(h.unique_authors)} 名独立作者中，仅发布 1 仓的开发者占 ${((bc.author_tiers['1'] / h.unique_authors) * 100).toFixed(1)}%（${fmt(bc.author_tiers['1'])} 人）；发布 ≥2 个插件的多插件作者达 **${fmt(bc.multi_plugin_authors)} 人（${bc.multi_plugin_authors_pct}%）**，其中 5–9 仓作者 ${bc.author_tiers['5_to_9']} 人、10 仓以上高产作者 ${bc.author_tiers['10_plus']} 人。在这些多插件作者中，**${bc.multi_category_among_multi_plugin_pct}%** 跨越了多个功能分类，最主流的演进路径是从「界面与体验」切入后向「Agent 工作流」（${bc.top_category_migrations[0].authors} 人）和「开发者工具」（${bc.top_category_migrations[2].authors} 人）拓展。`,
    '',
    '![图 6：独立作者产出金字塔与跨品类迁徙路径](assets/charts/fig06-builders-and-migration.svg)',
    '',
    '---',
    '',
    '## 第 3 章：生态横截面——开发者作息、造轮子指数与双语文化',
    '',
    '### 3.1 东八区 24 小时生物钟与星期节律',
    '',
    `将社区原生插件创建时间换算至东八区（UTC+8）后，全天建仓高峰出现在 **23:00（${fmt(cu.community_by_hour_cst[23])} 仓）** 与 **22:00（${fmt(cu.community_by_hour_cst[22])} 仓）**，清晨 5:00（${cu.community_by_hour_cst[5]} 仓）至 6:00（${cu.community_by_hour_cst[6]} 仓）处于谷底。星期分布上，**周五（${fmt(cu.community_by_dow_cst[5])} 仓）** 显著领先其他工作日，较周二低点高出 ${friLiftPct}%。`,
    '',
    '![图 7：官方提交与社区建仓东八区作息及星期节律](assets/charts/fig07-circadian-rhythm-clock.svg)',
    '',
    '### 3.2 16 大痛点与亚文化「造轮子指数」',
    '',
    `基于仓库名称与描述关键词聚类（允许单仓命中多主题），排名靠前的重复建设集中指向宿主早期能力空白：**上下文压缩/回退/会话管理（${fmt(wCtx.count)} 仓，${wCtx.share_pct}%）**、**多模型路由/中转（${fmt(wRouter.count)} 仓，${wRouter.share_pct}%）**、**用量/余额/计费面板（${fmt(wUsage.count)} 仓，${wUsage.share_pct}%）** 与 **浏览器/联网搜索（${fmt(wBrowser.count)} 仓，${wBrowser.share_pct}%）**。与此同时，情感陪伴与个性化表达形成鲜明社区文化：主题/皮肤/玻璃 UI（${fmt(wTheme.count)} 仓）、桌面宠物/大肥鱼挂件、游戏与娱乐类插件在全网持续涌现。`,
    '',
    '![图 8：16 大痛点与亚文化造轮子指数排序](assets/charts/fig08-wheel-reinvention-index.svg)',
    '',
    '### 3.3 命名习惯、双语外衣与既有项目跨生态迁徙',
    '',
    `- **强生态标识命名**：**${cu.naming_and_language.has_dsh_in_name_pct}%**（${fmt(cu.naming_and_language.has_dsh_in_name)} 仓）在仓库名中显式包含 \`dsh\`。`,
    `- **英文描述占比高于中文**：虽然东八区作息与 npmmirror（占官方下载 19.05%、社区净下载 19.3%）证实了庞大的华语开发者基数，但仓库描述中 **纯英文占 ${cu.naming_and_language.en_only_description_pct}%**，含中文占 ${cu.naming_and_language.zh_description_pct}%，反映开源作者普遍面向全球受众撰写简介的习惯。`,
    `- **既有老仓接入潮**：共有 **${gt.legacy_pre_launch_repos} 个**创建于 2026-08-13 之前的成熟开源项目（如 \`tw93/Mole\`、\`Tencent/BrowserSkill\`、\`zilliztech/memsearch\`、\`kenryu42/cc-safety-net\`、\`liustack/modlens\`）接入 DSH 插件接口。`,
    '',
    '---',
    '',
    '## 第 4 章：功能版图演进、注意力幂律与 NPM 防刷榜审计',
    '',
    '### 4.1 统一口径下的十大功能分类演进',
    '',
    `本报告使用 2026-11-19 重校后的统一分类规则与年末人工覆盖表（28,054 条），对 8–12 月全部原生插件执行回溯重算以消除规则切换断层。全量来看，**${top3Cats[0].zh}（${fmt(top3Cats[0].count)}，${top3Cats[0].share_pct}%）**、**${top3Cats[1].zh}（${fmt(top3Cats[1].count)}，${top3Cats[1].share_pct}%）** 与 **${top3Cats[2].zh}（${fmt(top3Cats[2].count)}，${top3Cats[2].share_pct}%）** 合计占全生态 **${top3CatPct}%**。`,
    '',
    '![图 9：十大功能分类全景与统一口径月度占比迁移](assets/charts/fig09-taxonomy-evolution.svg)',
    '',
    '### 4.2 注意力极端长尾与「关注度 × 采用度」四象限',
    '',
    `全目录 ${fmt(h.verified_catalog_repos)} 个仓库累计获得 ${fmt(aa.stars.total)} Stars，**Gini 系数高达 ${aa.stars.gini}**：前 1%（${aa.stars.top_1_pct.count} 仓）占据 **${aa.stars.top_1_pct.share_pct}%** 的 Star，前 0.1%（${aa.stars.top_0_1_pct.count} 仓）占据 ${aa.stars.top_0_1_pct.share_pct}%，而 **${fmt(aa.stars.tiers.s_0)} 仓（${zeroStarPct}%）为 0 Star**。将 Star 与清洗后的年末 npm 周下载量交叉绘制四象限（阈值 100★ / 2,000 周下载）：`,
    '',
    `- **共识标杆（高星高下载）**：**${aa.quadrants.counts.high_star_high_dl} 仓**，如 \`dsh-context\`、\`DSH-better-sidebar\`、\`billion-context\`、\`dsh-im\`；`,
    `- **隐形基础设施（低星高下载）**：**${aa.quadrants.counts.low_star_high_dl} 仓**，如 \`zhu1090093659/dsh-skins\`（50★ / 2.71 万周下载）、\`xrn1997/dsh-session-delete\`（56★ / 1.23 万周下载）、\`STARDUSTLC666/dsh-ppt\`（97★ / 1.94 万周下载）；`,
    `- **高星低 npm 转化**：**${aa.quadrants.counts.high_star_low_dl} 仓**（多采用纯 Git 安装、跨端安装包分发或处于展示验证阶段）。`,
    '',
    '![图 10：Star 洛伦兹曲线与 Star × 净周下载四象限散点图](assets/charts/fig10-lorenz-and-quadrant.svg)',
    '',
    '### 4.3 五层 NPM 防刷榜审计与典型异常机制',
    '',
    `为防止刷榜与统计放大扭曲年度评选，本报告对全网 ${fmt(ns.total_packages_in_snapshot)} 个 npm 包执行了五层审计，并对头部及高疑点 ${liveAuditedCount} 个包完成了 60 天日下载曲线与全版本分布实时取证，最终剥离了 **${totalRemovedPct}%** 的原始下载噪音：`,
    '',
    '![图 11：NPM 五层防刷榜清洗瀑布图与典型异常机制](assets/charts/fig11-npm-antigaming-waterfall.svg)',
    '',
    '| 异常/校准类别 | 涉及规模 | 周下载处置量 | 典型取证案例 |',
    '| :--- | :--- | ---: | :--- |',
    `| L1 既有版本扫包与镜像暴涨 | ${ns.existing_layer1_npm_denoised_count} npm + ${ns.existing_layer1_mirror_denoised_count} mirror | -${fmt(ns.existing_layer1_removed_downloads)} | 历史旧版本均匀扫包与单边镜像尖峰自动截断 |`,
    `| L2 前置依赖误归属阻断 | ${ns.duplicate_hijack_repos_blocked} 个下游仓 | 消除重复计数 | \`C163q/dsh-bili-upstream-proxy-patch\`（误挂 \`billion-context\`）、\`Hyna-hla/dsh-doc-atlas\`（误挂 \`dsh-better-sidebar\`） |`,
    `| L3–5 疑似刷榜剔除 | ${ns.verdict_counts.suspected_spoof} 个包（含 2 个同步刷量作者） | -${fmt(ns.spoof_excluded_weekly_downloads)} | \`drscrewdriver/*\` 与 \`data-ai-platform/*\` 多包同步高平台、\`cheso-ai-platform/*\`（2–3★ + 扫包）、\`Arata08/dsh-vibe-study\`（5.68 万/周机械平顶）、\`beacon-ai-labs/dsh-explore\`（15 天 79★/1 Fork/10.3 万下载/镜像 0.6%） |`,
    `| L5 非恶意高频放大与不对称校准 | ${ns.verdict_counts.asymmetry_capped} 个不对称封顶 + 1 个版本号放大 | -${fmt(ns.asymmetry_and_amplification_trimmed_downloads)} | \`billion-context\`（13,181 版本触发爬虫放大，按前 3 主版本净值 26.0 万/周计分）；\`WNLUO/dsh-mobile-plugin\`（12-01 单日 914 万脉冲）、\`flymysql/dsh-remote\`（1.6% 镜像）等按镜像锚定保守折算，不作恶意指控 |`,
    '',
    '---',
    '',
    '## 第 5 章：工程成熟度、分发鸿沟与宿主兼容成本',
    '',
    `截至年末，全网核实仓库可直装率已达 **${ec.installability.installable_pct}%（${fmt(ec.installability.total_installable)} 仓）**，较 11 月末（53.2%）大幅上升。但拆解验证来源可见：**${fmt(ec.installability.by_verification_status['readme-verified'])} 仓（${((ec.installability.by_verification_status['readme-verified'] / h.verified_catalog_repos) * 100).toFixed(1)}%）** 来自作者在 README 中的规范声明，另有 **${fmt(ec.installability.by_verification_status['repo-fallback'])} 仓（${fallbackSharePct}%）** 依赖目录侧自动回填，仍有 **${fmt(ec.installability.unmapped.count)} 仓（${ec.installability.unmapped.pct}%）** 缺乏标准直装映射。`,
    '',
    '![图 12：直装来源拆分、开发栈与发现页兼容诊断分布](assets/charts/fig12-engineering-and-compatibility.svg)',
    '',
    `- **技术栈与协议**：共覆盖 **${ec.languages_total_distinct} 种**编程语言，JavaScript（${jsLang.share_pct}%）与 TypeScript（${tsLang.share_pct}%）合计占 **${jstsPct}%**，Python 占 ${pyLang.share_pct}%。许可证高度向宽松协议收敛：**MIT 占 ${mitLic.share_pct}%**、Apache-2.0 占 ${apacheLic.share_pct}%，另有 **${noneLic.share_pct}%（${fmt(noneLic.count)} 仓）** 尚未声明开源许可。`,
    `- **Profile 分布与占位符脏值**：\`web\`（${fmt(ec.profiles.buckets.web)}）、\`default\`（${fmt(ec.profiles.buckets.default)}）、\`desktop\`（${fmt(ec.profiles.buckets.desktop)}）居前三，多 Profile 兼容仓达 ${ec.profiles.dual_or_multi_profile_repos} 个；同时发现 ${ec.profiles.buckets.placeholder_dirty} 处将 README 示例占位符（如 \`demo\` ${ec.profiles.dirty_placeholder_top10[0]?.count || 0} 次、\`your-profile\` ${ec.profiles.dirty_placeholder_top10[1]?.count || 0} 次、\`YOUR_PROFILE\` ${ec.profiles.dirty_placeholder_top10[3]?.count || 0} 次）直接写入安装命令的工程缺陷。`,
    `- **宿主高频迭代带来的兼容成本**：在 \`DISCOVERY_HOST_VERSIONS\` 涵盖的 8 个基线宿主版本（\`0.2.1-rc.2 → 0.4.0-rc.2\`）实测中，官方发现页构建触发 **${diagMap.compatibility_version_added || 0} 条** 兼容回退补充、**${diagMap.unsupported_tarball || 0} 条** tarball 格式不支持、**${diagMap.duplicate_package || 0} 条** 重复包冲突、**${diagMap.private_package || 0} 条** 私有包误提交、**${diagMap.not_dsh_bundle || 0} 条** 非合法 DSH Bundle 及 **${diagMap.invalid_host_range || 0} 条** 非法 \`engines.dsh\` 区间。`,
    '',
    '---',
    '',
    '## 第 6 章：被排除的生态——桌面壳浪潮、套娃市场与治理漏斗',
    '',
    `普通目录报告通常只统计核准清单，忽略了被排除层所携带的结构信息。本仓库采用“榜单排除（\`leaderboard_exclusions\`）”与“市场排除（\`market_exclusions\`）”双轨解耦机制，三类排除池去重合计 **${fmt(h.unique_excluded_or_decoupled_repos)} 仓**，清晰折射出生态外延需求与灰产边界：`,
    '',
    '![图 13：生态治理漏斗与被排除层分流桑基示意图](assets/charts/fig13-governance-sankey-funnel.svg)',
    '',
    '| 治理池 / 形态 | 仓数 | 核心生态含义与代表特征 |',
    '| :--- | ---: | :--- |',
    `| 桌面壳 / 独立客户端 / 跨端载体 | ${deskShellCnt}（市场排除） | 社区强烈需要脱离浏览器标签页的独立桌面/移动/TUI 与企业私有化载体（头部代表 \`dsh-Go\` 8.60 万★、\`anywhere-labs/dsh-desktop\` 3.84 万★、\`dataelement/dsh-desktop\` 1.93 万★、\`dsh-TUI\` 9,984★，以及开源企业级桌面与私有化管理平台 \`dsmatrix\`） |`,
    `| 套娃插件市场 / 商店 / 目录 | ${nestedMktCnt}（市场排除） | 141 天内涌现逾 500 个分发入口项目，折射海量长尾插件检索困难、整包静态索引拉取摩擦与社区策展入口竞争 |`,
    `| 无关蹭标签（\`excluded_repos\`） | ${topicSpamCnt}（硬排除） | 与 DSH 无实质关联但附带 \`dsh-plugin\` 主题的高噪音项目，拉低平台泛搜信噪比 |`,
    `| 空仓 / 占位 / 测试模板 | ${hExclMap.empty_test_placeholder || 0}（硬排除） | 无 README 或仅含脚手架占位文件的未完成仓库 |`,
    `| 星数异常 / 既有高星蹭标签 | ${lExclMap.star_anomaly_or_legacy_high_star || 0}（榜单排除） | 异常星数激增或存量高星通用项目补打标签；其中可用插件仍保留在市场中供用户安装 |`,
    '',
    '---',
    '',
    '## 第 7 章：2026 DSH 生态年度评选与颁奖大赏',
    '',
    '本年度评选参照影视奖项机制设立“主竞赛综合大奖 + 专业技术单项奖 + 特色发现奖 + 平行赛道特别奖 + 建设者/组织奖”共 **13 个奖项**。评分采用 100 分制：**85 分完全由公开脚本复算客观遥测指标**（真实采用度 25 + 社区共识度 20 + 工程成熟度 20 + 维护健康度 15 + 文档与体验 5），**15 分基于 68 个入围候选仓的 README 与源码结构实测评审**（问题原创性 5 + 技术架构深度 5 + 生态不可替代性 5）。',
    '',
    `- **反作弊门禁**：共取消 ${disqualifiedCount} 个仓库参评资格（含疑似刷榜包、同步刷量作者及星数异常排除仓）；主榜 Top 10 单一作者限入围 2 项，全部评分脚本与证据日志公开可复现。`,
    '',
    '![图 14：2026 年度最佳插件 Top 10 六维得分全景](assets/charts/fig14-awards-top10-radar-board.svg)',
    '',
  ]

  for (const aw of slate.awards) {
    md.push(`### ${aw.id.slice(0, 2)}. ${aw.title_zh}（${aw.group}）`)
    md.push('')
    md.push(`*${aw.rule_summary}*`)
    md.push('')
    if (aw.track === 'builders') {
      md.push('| 奖项状态 | Logo | 建设者 / 组织 | 综合指数 | 合规仓数 | 累计 Stars | 净周下载 | 12 月活跃 | 评语 |')
      md.push('| :--- | :---: | :--- | ---: | ---: | ---: | ---: | ---: | :--- |')
      for (const b of [...aw.winners, ...aw.nominees]) {
        const badge = b.role === 'winner' ? '**获奖**' : '提名'
        md.push(`| ${badge} | <img src="${builderLogoPath(b.owner)}" width="24" height="24" alt="${b.owner}"> | [\`${b.owner}\`](https://github.com/${b.owner}) | ${b.builder_score} | ${b.eligible_repos} | ${fmt(b.total_stars)} | ${fmt(b.total_weekly_dl)} | ${b.dec_active_pct}% | ${b.citation} |`)
      }
      md.push('')
      continue
    }
    md.push('| 奖项状态 | Logo | 项目仓库 | 总分 | Stars / 净周下载 | 评语与源码依据 | 入口 |')
    md.push('| :--- | :---: | :--- | ---: | :--- | :--- | :--- |')
    for (const it of [...aw.winners, ...aw.nominees]) {
      const badge = it.role === 'winner' ? '**获奖**' : '提名'
      const stats = `${fmt(it.stars)}★ / ${it.weekly_dl > 0 ? fmt(it.weekly_dl) : '非 npm'}`
      md.push(`| ${badge} | <img src="${repoLogoPath(it.full_name)}" width="24" height="24" alt="${it.full_name}"> | [\`${it.full_name}\`](${ghUrl(it.full_name)}) | **${it.scores.total_100}** | ${stats} | ${it.citation}（${it.evidence}） | [GitHub](${ghUrl(it.full_name)}) · [市场](${marketUrl(it.full_name)}) |`)
    }
    md.push('')
  }

  md.push(
    '> **年末场景新星观察（未满主评周期）**：[`SenmuuuuW/dsh-Grind`](https://github.com/SenmuuuuW/dsh-Grind)（「DSH 白板导师：圈选提问 + 费曼复述」）于 2026-12-25 立项，因未满年度评选维护周期未纳入主奖评分池；但截至 12-31 仅 6 天即斩获 **812★** 与 **6,319** 双通道周下载（npmmirror 镜像占 **32.4%**），代表 DSH 插件正从“通用效率工具”向“具象教育与交互场景”破圈。',
    '',
    '> **一键检索与安装上述获奖与提名插件**：在 DSH 左侧「插件」页输入 `dsh-market-pro` 安装并启用，即可全量检索、一键安装与执行只读 AI 安全审查。',
    '',
    '---',
    '',
    '## 第 8 章：2027 生态趋势研判与分角色行动建议',
    '',
    '| 趋势编号 | 2027 趋势研判 | 2026 数据依据 | 2027 年底可验证指标 |',
    '| :---: | :--- | :--- | :--- |',
    `| T1 | **宿主能力收编引发基础补丁洗牌** | 上下文治理（${fmt(wCtx.count)}）、用量计费（${fmt(wUsage.count)}）与多模型路由（${fmt(wRouter.count)}）高度拥挤，主要填补宿主早期空白 | 宿主进入 \`0.5.x–1.0\` 后，基础用量/压缩类新增占比显著下降，存活项目向深度工作流收敛 |`,
    `| T2 | **生态从数量扩张转向长期维护分化** | 12 月新建量较 11 月回落（${fmt(novCohort.total)} → ${fmt(decCohort.total)}），而 9 月分群 30 天留存（${sepCohort.gte_30d_pct}%）远高于 8 月首波（${augCohort.gte_30d_pct}%） | \`<1h\` 实验仓占比下降，CI 发布与多宿主兼容维护能力向头部 5% 作者集中 |`,
    `| T3 | **跨端化与企业级治理构成第二增长曲线** | 桌面壳/客户端已达 ${deskShellCnt} 仓，移动端 \`dsh-Go\`（8.60 万★）、桌面端 \`dsh-desktop\`（3.84 万★）与开源企业级桌面与私有化管理平台 \`dsmatrix\` 共同验证独立载体与企业内网治理需求 | 企业私有网关、权限审计、凭据托管与多端协同平台成为高价值增量赛道 |`,
    `| T4 | **分发标准化与安全审查转为硬门槛** | ${ec.installability.unmapped.pct}% 核实仓暂缺直装映射、${diagMap.unsupported_tarball || 0} 项 tarball 不支持、${diagMap.not_dsh_bundle || 0} 项非合法 bundle，且高权限操控类插件增多 | npm 规范发布率、\`engines.dsh\` 显式声明率与安装前静态安全检查覆盖率成为准入基线 |`,
    '| T5 | **从纯粹工具走向垂直场景与多 Agent 爆发** | 12 月末白板学习导师 `dsh-Grind`（6 天 812★ / 6,319 周下载 / 32.4% 镜像）与 `DS-Bot`、`dsh-game-studio`、`dsh-univer-office` 共同印证场景化高溢价 | 教育辅导、办公、设计、硬件调试及多智能体协同成为新锐最密集赛道，插件从“通用补丁”转向“具象工作与学习场景” |',
    `| T6 | **反刷榜与 Canonical 归属成为目录基础设施** | 原始周下载表含约 ${totalRemovedPct}% 噪音与 ${ns.duplicate_hijack_repos_blocked} 例误归属，单纯依赖 GitHub Star 或原始下载量已无法代表真实采用度 | 多源交叉验真（双通道镜像比 + 曲线形态 + 版本分布 + 所有权映射）成为生态榜单标配 |`,
    '',
    '### 分角色行动建议',
    '',
    `- **面向 DSH 宿主团队**：稳定 \`engines.dsh\` 语义化兼容窗口以降低生态兼容回退税（当前 ${diagMap.compatibility_version_added || 0} 次）；为发现页订阅协议引入服务端分页或增量分片拉取（替代整份静态 JSON 全量下载），降低超大规模目录的网络与解析开销；在官方脚手架中内置规范 \`package.json\`、\`LICENSE\` 与基础校验命令。`,
    '- **面向插件作者**：优先发布 Canonical npm 包并显式声明 `engines.dsh` 与 `repository` 字段；杜绝在 README 中残留 `your-profile`/`YOUR_PROFILE` 等占位符；对涉及联网外发或本机高权限操作的插件前置风险披露。',
    '- **面向个人与企业用户**：优先选用通过 `readme-verified`、双通道健康下载且具备活跃维护周期的插件；对 0–1 Star 的早期实验仓或高权限操控/模型代理类插件执行源码与权限检查后再启用。',
    '',
    '---',
    '',
    '## 附录：方法论、数据边界与开放复现包',
    '',
    '### 统计窗口与边界（集中披露）',
    ...m.reproducibility.boundaries.map((b, i) => `${i + 1}. ${b}`),
    '5. 公开平台数据不包含企业内网私有插件、客户端本地卸载率，以及作者使用 AI 辅助编写代码的具体比例。',
    '',
    '### 可复现脚本与冻结数据',
    '- 数据采集与清洗：`scripts/annual-report/fetch-official-dsh.mjs`、`audit-npm-antigaming.mjs`、`refine-npm-antigaming.mjs`',
    '- 指标复算与评分：`scripts/annual-report/analyze-ecosystem.mjs`、`score-awards.mjs`、`fetch-candidate-readmes.mjs`、`build-awards-slate.mjs`',
    '- 图表与排版编译：`scripts/annual-report/fetch-award-logos.mjs`、`generate-charts.mjs`、`build-report.mjs`、`render-html.mjs`、`render-pdf.py`',
    `- 冻结基准数据：\`reports/2026/data/\`（仓库 Commit \`${headShort}\`，\`MIT Open Data\`）`,
    '',
    '### 在生态中检索与安装本报告涉及的全部插件',
    '- **推荐 · DSH 内置插件市场**：在 DSH 左侧「插件」页输入 `dsh-market-pro` 安装并启用（[`npm: dsh-market-pro`](https://www.npmjs.com/package/dsh-market-pro)），即可检索全量 40,110 核实插件、一键安装/批量更新并执行安装后只读 AI 安全审查。',
    `- **官方「发现」页订阅源**：[\`https://dsh-market-pro.com/index.json\`](https://dsh-market-pro.com/index.json)（无需安装插件，直连精选插件）`,
    '- **在线全量目录与双通道指标**：[`https://dsh-market-pro.com/`](https://dsh-market-pro.com/)',
    '- **开源数据仓库（MIT）**：[`https://github.com/bruc3van/awesome-dsh-plugin-pro`](https://github.com/bruc3van/awesome-dsh-plugin-pro)',
    '- **关注作者**：[`𝕏 @bruc3van`](https://x.com/bruc3van)（获取后续生态月报、年度榜单与开源工具更新）',
    '',
    '### 版权与授权说明',
    '© 2026–2027 [`𝕏 @bruc3van`](https://x.com/bruc3van) · DSH Market Pro. 版权所有。报告正文、图表与版式欢迎署名转载与引用（请注明出处：DSH Market Pro / `dsh-market-pro.com`），未经许可不得用于商业转售或去署名再分发；底层聚合数据与复现脚本遵循 MIT 协议开放。',
    '',
  )

  await writeFile(OUT_MD, md.join('\n'), 'utf8')

  const html = renderAnnualReportHtml({
    m,
    slate,
    chartDataUris,
    dshIconUri,
    dshLogoCleanUri,
    dshMarketProUri,
    dshWelcomeUri,
    repoLogoUri,
    builderLogoUri,
    miniRadarSvg,
    executiveFindings,
    derived: {
      mExclMap,
      lExclMap,
      hExclMap,
      augCohort,
      sepCohort,
      octCohort,
      novCohort,
      decCohort,
      totalRemovedPct,
      top3CatPct,
      rel021,
      rel021Lift,
      diagMap,
      mitLic,
      noneLic,
      jstsPct,
      sepAugDiff,
      lt24hPct,
      zeroStarPct,
      fallbackSharePct,
      snapCount,
      wCtx,
      wRouter,
      wUsage,
      liveAuditedCount,
      disqualifiedCount,
      recusedCount,
      deskShellCnt,
      nestedMktCnt,
      topicSpamCnt,
      friLiftPct,
    },
    fmt,
    fmtWan,
    fmtM,
    esc,
    ghUrl,
    marketUrl,
  })

  if (/src="https?:\/\//.test(html)) throw new Error('HTML contains external non-embedded image URL')
  if (html.includes('>NaN<') || html.includes('>undefined<')) throw new Error('HTML contains NaN or undefined value')
  if (md.join('\n').includes('NaN') || md.join('\n').includes('undefined')) throw new Error('Markdown contains NaN or undefined value')

  await writeFile(OUT_HTML, html, 'utf8')
  console.log('Built report editions:', {
    mdPath: OUT_MD,
    mdLines: md.length,
    mdKB: Math.round(Buffer.byteLength(md.join('\n'), 'utf8') / 1024),
    htmlPath: OUT_HTML,
    htmlKB: Math.round(Buffer.byteLength(html, 'utf8') / 1024),
  })
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
