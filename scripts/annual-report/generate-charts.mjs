#!/usr/bin/env node
// Pure data-driven SVG chart & diagram generator for the 2026 DSH Ecosystem Annual Report.
// Produces 14 publication-grade vector SVGs in reports/2026/assets/charts/ with zero external deps.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

const ROOT = process.cwd()
const DATA_DIR = path.join(ROOT, 'reports', '2026', 'data')
const OUT_DIR = path.join(ROOT, 'reports', '2026', 'assets', 'charts')
const OFFICIAL_DIR = path.join(ROOT, 'reports', '2026', 'assets', 'official')

const PALETTE = {
  bg: '#FFFFFF',
  card: '#F8FAFC',
  panel: '#F1F5F9',
  border: '#E2E8F0',
  grid: '#E2E8F0',
  ink: '#0F172A',
  body: '#334155',
  muted: '#64748B',
  blue: '#2563EB',
  blueDark: '#1D4ED8',
  blueLight: '#DBEAFE',
  blueMid: '#60A5FA',
  teal: '#0D9488',
  tealLight: '#CCFBF1',
  amber: '#D97706',
  amberLight: '#FEF3C7',
  red: '#DC2626',
  redLight: '#FEE2E2',
  violet: '#7C3AED',
  slate: '#475569',
  slateLight: '#CBD5E1',
}

const FONT_SANS = "'Noto Sans SC', 'Microsoft YaHei', Arial, sans-serif"
const FONT_SERIF = "'Noto Serif SC', Georgia, serif"
const FONT_MONO = "'Cascadia Mono', 'Consolas', monospace"

const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

const fmtInt = (n) => Math.round(Number(n || 0)).toLocaleString('en-US')
const fmtWan = (n, d = 1) => `${(Number(n || 0) / 10_000).toFixed(d)} 万`
const fmtShort = (n) => {
  const v = Number(n || 0)
  if (v >= 1_000_000) return `${(v / 1_000_000).toFixed(2)}M`
  if (v >= 10_000) return `${(v / 1_000).toFixed(1)}k`
  if (v >= 1_000) return v.toLocaleString('en-US')
  return String(Math.round(v))
}

function svgFrame({ id, w = 960, h = 480, eyebrow, title, subtitle, footerLeft = '数据来源：awesome-dsh-plugin-pro & deepseek-ai/deepseek-harness', footerRight = 'DSH Market Pro Research · 2026 年度报告', defs = '', body, dark = false }) {
  const bg = dark ? '#121418' : PALETTE.bg
  const topRule = dark ? '#D4A857' : PALETTE.ink
  const subRule = dark ? '#262B36' : PALETTE.border
  const eyebrowCol = dark ? '#D4A857' : PALETTE.blue
  const titleCol = dark ? '#F3EFE6' : PALETTE.ink
  const subCol = dark ? '#9CA3AF' : PALETTE.muted
  const bodyCol = dark ? '#D6D2C9' : PALETTE.body
  const inkCol = dark ? '#F3EFE6' : PALETTE.ink
  const footCol = dark ? '#7E8594' : PALETTE.muted
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(title)}">
  <defs>
    <style>
      .t-eyebrow { font-family: ${FONT_MONO}; font-size: 10.5px; font-weight: 700; letter-spacing: 0.1em; fill: ${eyebrowCol}; }
      .t-title { font-family: ${FONT_SERIF}; font-size: 19.5px; font-weight: 700; fill: ${titleCol}; }
      .t-sub { font-family: ${FONT_SANS}; font-size: 11.8px; fill: ${subCol}; }
      .t-axis { font-family: ${FONT_SANS}; font-size: 11px; fill: ${subCol}; }
      .t-label { font-family: ${FONT_SANS}; font-size: 12px; fill: ${bodyCol}; }
      .t-label-b { font-family: ${FONT_SANS}; font-size: 12px; font-weight: 700; fill: ${inkCol}; }
      .t-num { font-family: ${FONT_MONO}; font-size: 11px; fill: ${bodyCol}; font-variant-numeric: tabular-nums; }
      .t-num-b { font-family: ${FONT_MONO}; font-size: 11px; font-weight: 700; fill: ${inkCol}; font-variant-numeric: tabular-nums; }
      .t-foot { font-family: ${FONT_SANS}; font-size: 10px; fill: ${footCol}; }
    </style>
    ${defs}
  </defs>
  <rect x="0" y="0" width="${w}" height="${h}" fill="${bg}"/>
  <line x1="16" y1="6" x2="${w - 16}" y2="6" stroke="${topRule}" stroke-width="1.8"/>
  <text x="16" y="28" class="t-eyebrow">${esc(eyebrow)}</text>
  <text x="16" y="54" class="t-title">${esc(title)}</text>
  <text x="16" y="74" class="t-sub">${esc(subtitle)}</text>
  <line x1="16" y1="86" x2="${w - 16}" y2="86" stroke="${subRule}" stroke-width="0.9"/>
  <g id="${id}-content">${body}</g>
  <line x1="16" y1="${h - 28}" x2="${w - 16}" y2="${h - 28}" stroke="${subRule}" stroke-width="0.8"/>
  <text x="16" y="${h - 11}" class="t-foot">${esc(footerLeft)}</text>
  <text x="${w - 16}" y="${h - 11}" text-anchor="end" class="t-foot">${esc(footerRight)}</text>
</svg>
`
}

function assertCleanSvg(name, svg) {
  if (svg.includes('NaN') || svg.includes('undefined') || !svg.trim().endsWith('</svg>')) {
    throw new Error(`Invalid SVG output for ${name}`)
  }
}

// Fig 01: Dual-track official weekly commits & community daily creations + release milestones
function buildFig01(m) {
  const w = 960, h = 500
  const x0 = 64, x1 = 918
  const startMs = Date.parse('2026-06-07T00:00:00Z')
  const endMs = Date.parse('2026-12-31T00:00:00Z')
  const xOf = (dateStr) => x0 + ((Date.parse(`${dateStr}T00:00:00Z`) - startMs) / (endMs - startMs)) * (x1 - x0)

  const weekly = m.official_host.commits_summary.weekly_commit_activity
  const maxW = 4000
  const topY0 = 112, topY1 = 246
  const wy = (v) => topY1 - (Math.min(maxW, v) / maxW) * (topY1 - topY0)

  // Highlight pre-release internal sprint
  const launchX = xOf('2026-08-13')

  const wPoints = weekly.map((pt) => `${xOf(pt.week_start).toFixed(1)},${wy(pt.total).toFixed(1)}`)
  const wArea = `M${xOf(weekly[0].week_start).toFixed(1)},${topY1} L${wPoints.join(' L')} L${xOf(weekly.at(-1).week_start).toFixed(1)},${topY1} Z`

  // Bottom track: community daily creations (Aug 13 -> Dec 30)
  const daily = m.growth_timeline.daily_creations
  const botY0 = 290, botY1 = 424
  const maxD = 1700
  const dy = (v) => botY1 - (Math.min(maxD, v) / maxD) * (botY1 - botY0)
  const barW = Math.max(2.2, ((x1 - launchX) / Math.max(1, daily.length)) - 0.5)

  const bars = daily.map((pt) => {
    const cx = xOf(pt.date)
    const y = dy(pt.count)
    const col = pt.count >= 800 ? PALETTE.amber : PALETTE.teal
    return `<rect x="${cx.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${(botY1 - y).toFixed(1)}" fill="${col}" opacity="0.88"/>`
  }).join('')

  // Milestone dashed lines
  const milestones = [
    { tag: '0.1.0-rc.7', date: '2026-08-17', yOff: 28, dx: 48 },
    { tag: '0.2.1-rc.2', date: '2026-10-17', yOff: 12 },
    { tag: '0.2.2-rc.1', date: '2026-11-04', yOff: 26 },
    { tag: '0.3.0-rc.4', date: '2026-12-17', yOff: 12, dx: -16 },
    { tag: '0.4.0-rc.1', date: '2026-12-26', yOff: 26, dx: -8 },
  ]
  const msSvg = milestones.map((ms) => {
    const mx = xOf(ms.date)
    const tx = mx + (ms.dx || 0)
    return `<line x1="${mx.toFixed(1)}" y1="${botY0 - 6}" x2="${mx.toFixed(1)}" y2="${botY1}" stroke="${PALETTE.amber}" stroke-width="1.2" stroke-dasharray="3,3"/>` +
      `<rect x="${(tx - 31).toFixed(1)}" y="${botY0 - ms.yOff - 8}" width="62" height="12" rx="3" fill="#FFFBEB"/>` +
      `<text x="${tx.toFixed(1)}" y="${botY0 - ms.yOff + 1}" text-anchor="middle" font-family="${FONT_MONO}" font-size="9.2" font-weight="700" fill="${PALETTE.amber}">${esc(ms.tag)}</text>`
  }).join('')

  // Month ticks
  const months = ['2026-06-07', '2026-07-01', '2026-08-01', '2026-09-01', '2026-10-01', '2026-11-01', '2026-12-01', '2026-12-31']
  const monthLabels = ['6月', '7月', '8月', '9月', '10月', '11月', '12月', '年末']
  const mTicks = months.map((dt, i) => {
    const mx = xOf(dt)
    return `<line x1="${mx.toFixed(1)}" y1="${botY1}" x2="${mx.toFixed(1)}" y2="${botY1 + 5}" stroke="${PALETTE.slateLight}"/>` +
      `<text x="${mx.toFixed(1)}" y="${botY1 + 20}" text-anchor="middle" class="t-axis">${monthLabels[i]}</text>`
  }).join('')

  // Y gridlines
  const topGrid = [0, 1000, 2000, 3000, 4000].map((v) =>
    `<line x1="${x0}" y1="${wy(v).toFixed(1)}" x2="${x1}" y2="${wy(v).toFixed(1)}" stroke="${PALETTE.grid}" stroke-dasharray="${v === 0 ? '' : '3,3'}"/>` +
    `<text x="${x0 - 8}" y="${(wy(v) + 4).toFixed(1)}" text-anchor="end" class="t-num">${fmtShort(v)}</text>`
  ).join('')
  const botGrid = [0, 500, 1000, 1500].map((v) =>
    `<line x1="${x0}" y1="${dy(v).toFixed(1)}" x2="${x1}" y2="${dy(v).toFixed(1)}" stroke="${PALETTE.grid}" stroke-dasharray="${v === 0 ? '' : '3,3'}"/>` +
    `<text x="${x0 - 8}" y="${(dy(v) + 4).toFixed(1)}" text-anchor="end" class="t-num">${fmtShort(v)}</text>`
  ).join('')

  const peakW = m.official_host.commits_summary.peak_week
  const peakWX = xOf(peakW.week_start)
  const peakWY = wy(peakW.total)
  const aug14X = xOf('2026-08-14')
  const aug14Y = dy(1572)

  return svgFrame({
    id: 'fig01', w, h,
    eyebrow: 'FIGURE 01 · DUAL-TRACK TIMELINE',
    title: '从 64 天内部冲刺到 141 天生态爆发：官方提交与社区建仓双轨共振',
    subtitle: '上轨为 deepseek-ai/deepseek-harness 周度代码提交数；下轨为经核实的社区原生插件日新建仓库数（CST）',
    defs: `<linearGradient id="fig01-grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${PALETTE.blue}" stop-opacity="0.28"/><stop offset="100%" stop-color="${PALETTE.blue}" stop-opacity="0.02"/></linearGradient>`,
    body: `
      <rect x="${x0}" y="${topY0}" width="${(launchX - x0).toFixed(1)}" height="${(topY1 - topY0)}" fill="#F1F5F9" opacity="0.55"/>
      <rect x="${x0}" y="${botY0}" width="${(launchX - x0).toFixed(1)}" height="${(botY1 - botY0)}" fill="${PALETTE.panel}" opacity="0.5"/>
      ${topGrid}
      <path d="${wArea}" fill="url(#fig01-grad)"/>
      <polyline fill="none" stroke="${PALETTE.blue}" stroke-width="2.4" stroke-linejoin="round" points="${wPoints.join(' ')}"/>
      <circle cx="${peakWX.toFixed(1)}" cy="${peakWY.toFixed(1)}" r="4.5" fill="${PALETTE.blue}" stroke="#FFF" stroke-width="1.5"/>
      <text x="${(peakWX - 12).toFixed(1)}" y="${(peakWY - 8).toFixed(1)}" text-anchor="end" class="t-num-b" fill="${PALETTE.blueDark}">周峰值 ${fmtInt(peakW.total)} 次</text>
      <text x="${((x0 + launchX) / 2).toFixed(1)}" y="${topY0 + 18}" text-anchor="middle" font-family="${FONT_SANS}" font-size="10.5" font-weight="700" fill="${PALETTE.blueDark}">内部研发冲刺期</text>
      <text x="${((x0 + launchX) / 2).toFixed(1)}" y="${topY0 + 34}" text-anchor="middle" font-family="${FONT_MONO}" font-size="10" fill="${PALETTE.muted}">${fmtInt(m.official_host.commits_summary.pre_release_commits)} commits</text>
      <text x="${x1 - 4}" y="${topY0 + 18}" text-anchor="end" font-family="${FONT_SANS}" font-size="10.5" font-weight="700" fill="${PALETTE.body}">上轨 · 官方仓库周提交（累计 ${fmtInt(m.headline.official_commits)} 次）</text>

      <line x1="${launchX.toFixed(1)}" y1="${topY0 - 6}" x2="${launchX.toFixed(1)}" y2="${botY1}" stroke="${PALETTE.ink}" stroke-width="1.5" stroke-dasharray="4,3"/>
      <rect x="${(launchX - 48).toFixed(1)}" y="${topY1 + 5}" width="96" height="19" rx="4" fill="${PALETTE.ink}"/>
      <text x="${launchX.toFixed(1)}" y="${topY1 + 18}" text-anchor="middle" font-family="${FONT_SANS}" font-size="10" font-weight="700" fill="#FFFFFF">8/13 公开发布</text>

      ${botGrid}
      <text x="${((x0 + launchX) / 2).toFixed(1)}" y="${(botY0 + botY1) / 2 + 4}" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" fill="${PALETTE.muted}">尚未公开发布</text>
      ${bars}
      ${msSvg}
      <circle cx="${(aug14X + barW / 2).toFixed(1)}" cy="${aug14Y.toFixed(1)}" r="4" fill="${PALETTE.amber}" stroke="#FFF" stroke-width="1.2"/>
      <text x="${(aug14X + 12).toFixed(1)}" y="${(aug14Y + 4).toFixed(1)}" class="t-num-b" fill="${PALETTE.amber}">8/14 次日峰值 ${fmtInt(m.growth_timeline.top_creation_days[0].count)} 仓</text>
      <text x="${x1 - 4}" y="${botY0 + 38}" text-anchor="end" font-family="${FONT_SANS}" font-size="10.2" font-weight="700" fill="${PALETTE.teal}">下轨 · 社区插件日新建（141 天累计 ${fmtInt(m.growth_timeline.native_2026_repos)} 仓）</text>
      ${mTicks}
    `,
  })
}

// Fig 02: Official host @deepseek-ai/dsh monthly downloads + contributor concentration
function buildFig02(m) {
  const w = 960, h = 420
  const md = m.official_host.npm_package.monthly_downloads
  const months = Object.keys(md).sort()
  const maxVal = 4_800_000
  const lx0 = 78, lx1 = 490, ly0 = 132, ly1 = 338
  const bw = 54
  const gap = (lx1 - lx0 - bw * months.length) / (months.length + 1)
  const yOf = (v) => ly1 - (v / maxVal) * (ly1 - ly0)

  const grid = [0, 1_000_000, 2_000_000, 3_000_000, 4_000_000].map((v) =>
    `<line x1="${lx0}" y1="${yOf(v).toFixed(1)}" x2="${lx1}" y2="${yOf(v).toFixed(1)}" stroke="${PALETTE.grid}" stroke-dasharray="${v === 0 ? '' : '3,3'}"/>` +
    `<text x="${lx0 - 8}" y="${(yOf(v) + 4).toFixed(1)}" text-anchor="end" class="t-num">${v === 0 ? '0' : `${v / 1_000_000}M`}</text>`
  ).join('')

  const cols = months.map((mo, i) => {
    const d = md[mo]
    const x = lx0 + gap + i * (bw + gap)
    const yNpmTop = yOf(d.npm)
    const hNpm = ly1 - yNpmTop
    const yTotTop = yOf(d.total)
    const hMir = yNpmTop - yTotTop
    return `
      <rect x="${x.toFixed(1)}" y="${yNpmTop.toFixed(1)}" width="${bw}" height="${hNpm.toFixed(1)}" rx="3" fill="${PALETTE.blue}"/>
      <rect x="${x.toFixed(1)}" y="${yTotTop.toFixed(1)}" width="${bw}" height="${hMir.toFixed(1)}" rx="3" fill="${PALETTE.teal}"/>
      <text x="${(x + bw / 2).toFixed(1)}" y="${(yTotTop - 6).toFixed(1)}" text-anchor="middle" class="t-num-b">${(d.total / 1_000_000).toFixed(2)}M</text>
      <text x="${(x + bw / 2).toFixed(1)}" y="${ly1 + 18}" text-anchor="middle" class="t-axis">${mo.slice(5)} 月</text>
    `
  }).join('')

  // Right panel: Contributor concentration + release cadence KPI cards
  const rx = 538
  const top3 = m.official_host.contributors.top3_share_pct
  const top10 = m.official_host.contributors.top10_share_pct
  const top4to10 = Number((top10 - top3).toFixed(1))
  const rest = Number((100 - top10).toFixed(1))
  const cBars = [
    { label: 'Top 3 核心贡献者', pct: top3, color: PALETTE.blueDark },
    { label: '第 4–10 名贡献者', pct: top4to10, color: PALETTE.blue },
    { label: '其余 54 名贡献者', pct: rest, color: PALETTE.teal },
  ]
  const cBarW = 350
  const cSvg = cBars.map((cb, idx) => {
    const yy = 166 + idx * 46
    const fw = (cb.pct / 100) * cBarW
    return `
      <text x="${rx}" y="${yy}" class="t-label">${esc(cb.label)}</text>
      <text x="${rx + cBarW}" y="${yy}" text-anchor="end" class="t-num-b">${cb.pct}%</text>
      <rect x="${rx}" y="${yy + 8}" width="${cBarW}" height="18" rx="4" fill="${PALETTE.panel}"/>
      <rect x="${rx}" y="${yy + 8}" width="${fw.toFixed(1)}" height="18" rx="4" fill="${cb.color}"/>
    `
  }).join('')

  const kpis = [
    { k: 'GitHub Releases', v: `${m.official_host.releases_summary.total_count} 个`, sub: `平均 ${m.official_host.releases_summary.avg_interval_days} 天/版` },
    { k: 'npm 版本总数', v: `${m.official_host.npm_package.version_count} 版`, sub: `最新 ${m.official_host.npm_package.dist_tags.latest}` },
    { k: '镜像下载占比', v: `${m.official_host.npm_package.mirror_share_pct}%`, sub: `npmmirror ${fmtWan(m.official_host.npm_package.mirror_total)}` },
  ]
  const kpiSvg = kpis.map((kp, i) => {
    const kx = rx + i * 124
    return `
      <rect x="${kx}" y="308" width="114" height="58" rx="8" fill="${PALETTE.card}" stroke="${PALETTE.border}"/>
      <text x="${kx + 12}" y="328" font-family="${FONT_SANS}" font-size="10" fill="${PALETTE.muted}">${esc(kp.k)}</text>
      <text x="${kx + 12}" y="347" font-family="${FONT_MONO}" font-size="14" font-weight="700" fill="${PALETTE.ink}">${esc(kp.v)}</text>
      <text x="${kx + 12}" y="360" font-family="${FONT_SANS}" font-size="9.5" fill="${PALETTE.blue}">${esc(kp.sub)}</text>
    `
  }).join('')

  const dlWin = m.official_host.npm_package.download_window || { start: '2026-08-13', end: '2026-12-31' }
  const dlTotalWan = fmtWan(m.official_host.npm_package.combined_total)
  return svgFrame({
    id: 'fig02', w, h,
    eyebrow: 'FIGURE 02 · HOST ADOPTION & CORE TEAM',
    title: `官方宿主累计下载 ${dlTotalWan} 次，核心团队前 10 人贡献 ${m.official_host.contributors.top10_share_pct}% 提交`,
    subtitle: `左：@deepseek-ai/dsh 月度 npm 主站与 npmmirror 双通道下载量；右：${m.official_host.contributors.total_count} 名贡献者提交集中度与发版节奏`,
    footerLeft: `数据来源：api.npmjs.org、registry.npmmirror.com 及 GitHub Contributors API（${dlWin.start} 至 ${dlWin.end}）`,
    body: `
      <text x="${lx0}" y="112" class="t-label-b">月度双通道下载量（合计 ${dlTotalWan}）</text>
      <rect x="330" y="102" width="10" height="10" rx="2" fill="${PALETTE.blue}"/>
      <text x="345" y="111" class="t-axis">npm 主站</text>
      <rect x="405" y="102" width="10" height="10" rx="2" fill="${PALETTE.teal}"/>
      <text x="420" y="111" class="t-axis">npmmirror</text>
      ${grid}
      ${cols}

      <line x1="514" y1="104" x2="514" y2="370" stroke="${PALETTE.border}"/>
      <text x="${rx}" y="112" class="t-label-b">官方仓库贡献集中度（共 ${m.official_host.contributors.total_count} 名贡献者）</text>
      <text x="${rx}" y="132" class="t-sub">以高频小团队迭代支撑平均每 ${m.official_host.releases_summary.avg_interval_days} 天发布一个预发行版本</text>
      ${cSvg}
      ${kpiSvg}
    `,
  })
}

// Fig 03: DSH Four-Layer Ecosystem Architecture Diagram (embeds official dsh-icon.svg)
function buildFig03(m, dshIconDataUri) {
  const w = 960, h = 500
  const hl = m.headline
  const mExcl = Object.fromEntries(m.governance_and_exclusions.market_exclusions_breakdown.map((x) => [x.bucket, x.count]))
  const cats = m.taxonomy_and_multiform.overall
  const catShort = {
    'ui-experience': '界面与体验',
    'agents-workflows': 'Agent 工作流',
    'developer-tools': '开发者工具',
    'utilities': '实用工具',
    'knowledge-research': '知识与研究',
    'media-vision': '媒体视觉',
    'integrations-sharing': '集成与分享',
    'ecosystem-resources': '生态资源',
    'multi-agent': '多 Agent',
    'web-browser': '网页浏览器',
  }
  const catChips = cats.slice(0, 10).map((c) => `${catShort[c.key] || c.zh} ${fmtInt(c.count)}`)
  const jsTsPct = Math.round((m.engineering_and_compatibility.top_languages.find((l) => l.language === 'JavaScript')?.share_pct || 0) + (m.engineering_and_compatibility.top_languages.find((l) => l.language === 'TypeScript')?.share_pct || 0))
  const layers = [
    {
      y: 108, h: 72, fill: '#EFF6FF', stroke: '#BFDBFE', tag: 'L0', tagBg: PALETTE.blue,
      title: '官方宿主内核 · deepseek-ai/deepseek-harness',
      meta: `${fmtInt(hl.official_stars)}★ · ${fmtInt(hl.official_commits)} Commits · ${hl.official_releases} Releases · ${fmtWan(hl.official_combined_downloads)}官方下载 · ${m.engineering_and_compatibility.host_baseline_versions.length} 个基线宿主版本 (0.2.1-rc.2 → 0.4.0-rc.2)`,
      chips: ['Cordis 插件体系', 'Web / Desktop / Headless Profile', 'format-1 发现页订阅协议', '原生凭据库模板'],
      withIcon: true,
    },
    {
      y: 196, h: 86, fill: '#F0FDFA', stroke: '#99F6E4', tag: 'L1', tagBg: PALETTE.teal,
      title: `原生可安装插件生态（主竞赛核心层 · ${fmtInt(hl.verified_catalog_repos)} 核实仓库 / ${fmtInt(hl.unique_authors)} 独立作者）`,
      meta: `JS/TS 占 ${jsTsPct}% · MIT 主导 · ${hl.installable_pct}% 具备标准直装入口 · 年末净有效周下载 ${fmtWan(hl.clean_weekly_community_downloads)}次`,
      chips: catChips,
      wrapChips: true,
    },
    {
      y: 298, h: 72, fill: '#FFFBEB', stroke: '#FDE68A', tag: 'L2', tagBg: PALETTE.amber,
      title: `跨端载体与外延应用层（桌面壳 / 移动端 / TUI / IDE / 多 Bot 平台 · ${mExcl.desktop_shell_client || 0}+ 排除出纯插件市场）`,
      meta: '满足脱离浏览器标签页、移动端随时操控、终端流式操作与组织级权限管控需求',
      chips: ['移动端 dsh-Go (8.6 万★)', '桌面端 dsh-desktop (3.8 万★)', '终端 dsh-TUI (1.0 万★)', '多 Bot DS-Bot (1.1 万★)', 'VS Code 扩展'],
    },
    {
      y: 386, h: 64, fill: '#F8FAFC', stroke: '#CBD5E1', tag: 'L3', tagBg: PALETTE.slate,
      title: `跨生态桥接与社区治理分发层（${m.taxonomy_and_multiform.legacy_bridge_count || 191} 既有开源桥接项目 + ${fmtInt(hl.unique_excluded_or_decoupled_repos)} 排除/解耦治理池）`,
      meta: '将既有 CLI/视觉/浏览器工具接入 DSH，并通过多层审核、发现页精选索引与防刷榜清洗维持生态信噪比',
      chips: ['Mole / BrowserSkill / ModLens', `发现页订阅 ${fmtInt(hl.discovery_index_plugins)} 项`, `编辑精选 ${hl.featured_plugins} 项`, `${mExcl.nested_market_store || 0} 套娃市场`, '5 层防刷榜审计'],
    },
  ]

  const layerSvg = layers.map((ly) => {
    const iconX = ly.withIcon ? 42 : 0
    const titleX = ly.withIcon ? 128 : 88
    let chipsSvg = ''
    if (ly.wrapChips) {
      chipsSvg = ly.chips.map((ch, idx) => {
        const row = Math.floor(idx / 5)
        const col = idx % 5
        const cx = 88 + col * 164
        const cy = ly.y + 44 + row * 19
        return `<rect x="${cx}" y="${cy}" width="154" height="16" rx="4" fill="#FFFFFF" stroke="#99F6E4"/>` +
          `<text x="${cx + 77}" y="${cy + 11.5}" text-anchor="middle" font-family="${FONT_SANS}" font-size="9.5" font-weight="600" fill="#0F766E">${esc(ch)}</text>`
      }).join('')
    } else {
      const chipW = Math.floor((826 - (ly.chips.length - 1) * 8) / ly.chips.length)
      chipsSvg = ly.chips.map((ch, idx) => {
        const cx = titleX + idx * (chipW + 8)
        const maxW = ly.withIcon ? Math.floor((786 - (ly.chips.length - 1) * 8) / ly.chips.length) : chipW
        const actualX = ly.withIcon ? 128 + idx * (maxW + 8) : cx
        return `<rect x="${actualX}" y="${ly.y + 42}" width="${maxW}" height="18" rx="4" fill="#FFFFFF" stroke="${ly.stroke}"/>` +
          `<text x="${actualX + maxW / 2}" y="${ly.y + 54}" text-anchor="middle" font-family="${FONT_SANS}" font-size="9.5" font-weight="600" fill="${PALETTE.body}">${esc(ch)}</text>`
      }).join('')
    }

    const arrowSvg = ly.y < 380
      ? `<line x1="480" y1="${ly.y + ly.h}" x2="480" y2="${ly.y + ly.h + 15}" stroke="${PALETTE.slateLight}" stroke-width="1.8"/>` +
        `<polygon points="475,${ly.y + ly.h + 10} 485,${ly.y + ly.h + 10} 480,${ly.y + ly.h + 16}" fill="${PALETTE.slateLight}"/>`
      : ''

    return `
      <rect x="32" y="${ly.y}" width="896" height="${ly.h}" rx="10" fill="${ly.fill}" stroke="${ly.stroke}" stroke-width="1.4"/>
      <rect x="44" y="${ly.y + 12}" width="32" height="22" rx="5" fill="${ly.tagBg}"/>
      <text x="60" y="${ly.y + 27}" text-anchor="middle" font-family="${FONT_MONO}" font-size="11" font-weight="700" fill="#FFFFFF">${ly.tag}</text>
      ${ly.withIcon && dshIconDataUri ? `<image href="${dshIconDataUri}" x="86" y="${ly.y + 18}" width="34" height="34"/>` : ''}
      <text x="${titleX}" y="${ly.y + 23}" font-family="${FONT_SANS}" font-size="13" font-weight="700" fill="${PALETTE.ink}">${esc(ly.title)}</text>
      <text x="${titleX}" y="${ly.y + 36}" font-family="${FONT_SANS}" font-size="10.2" fill="${PALETTE.muted}">${esc(ly.meta)}</text>
      ${chipsSvg}
      ${arrowSvg}
    `
  }).join('')

  return svgFrame({
    id: 'fig03', w, h,
    eyebrow: 'FIGURE 03 · ECOSYSTEM ARCHITECTURE',
    title: `DSH 生态四层架构示意图：从官方内核到 ${fmtWan(hl.verified_catalog_repos, 2)} 插件与跨端载体`,
    subtitle: '以 DeepSeek Harness 宿主为核心，外延为原生插件、跨端独立载体及跨生态桥接与社区治理四层结构',
    footerLeft: '数据口径：awesome-dsh-plugin-pro 2026-12-31 全年完整快照 & deepseek-ai/deepseek-harness',
    body: layerSvg,
  })
}

// Fig 04: Four Growth Waves (Monthly creations) + 81-day cumulative snapshot curve
function buildFig04(m) {
  const w = 960, h = 430
  const mc = m.growth_timeline.monthly_creations
  const snaps = m.growth_timeline.git_snapshot_series
  const x0 = 72, x1 = 886, y0 = 128, y1 = 352
  const maxM = 12000
  const maxS = 44000
  const bw = 96
  const step = (x1 - x0) / mc.length

  const phaseColors = ['#EFF6FF', '#F1F5F9', '#F0FDFA', '#F0FDFA', '#FFFBEB']
  const phaseNames = ['首发爆发期', '回落消化期', '二次扩张期', '规模峰值期', '存量提质期']
  const bgBands = mc.map((_, i) => {
    const bx = x0 + i * step
    return `<rect x="${bx.toFixed(1)}" y="${y0 - 20}" width="${step.toFixed(1)}" height="${y1 - y0 + 20}" fill="${phaseColors[i]}" opacity="0.32"/>` +
      `<text x="${(bx + step / 2).toFixed(1)}" y="${y0 - 6}" text-anchor="middle" font-family="${FONT_SANS}" font-size="10" font-weight="700" fill="${PALETTE.body}">${phaseNames[i]}</text>`
  }).join('')

  const grid = [0, 3000, 6000, 9000, 12000].map((v) => {
    const yy = y1 - (v / maxM) * (y1 - y0)
    return `<line x1="${x0}" y1="${yy.toFixed(1)}" x2="${x1}" y2="${yy.toFixed(1)}" stroke="${PALETTE.grid}" stroke-dasharray="${v === 0 ? '' : '3,3'}"/>` +
      `<text x="${x0 - 8}" y="${(yy + 4).toFixed(1)}" text-anchor="end" class="t-num">${fmtShort(v)}</text>`
  }).join('')

  const rGrid = [0, 11000, 22000, 33000, 44000].map((v) => {
    const yy = y1 - (v / maxS) * (y1 - y0)
    return `<text x="${x1 + 8}" y="${(yy + 4).toFixed(1)}" text-anchor="start" class="t-num" fill="${PALETTE.blueDark}">${fmtShort(v)}</text>`
  }).join('')

  const bars = mc.map((item, i) => {
    const cx = x0 + i * step + (step - bw) / 2
    const hh = (item.count / maxM) * (y1 - y0)
    const yy = y1 - hh
    return `<rect x="${cx.toFixed(1)}" y="${yy.toFixed(1)}" width="${bw}" height="${hh.toFixed(1)}" rx="5" fill="${PALETTE.teal}" opacity="0.88"/>` +
      `<text x="${(cx + bw / 2).toFixed(1)}" y="${(yy - 7).toFixed(1)}" text-anchor="middle" class="t-num-b" fill="${PALETTE.ink}">${fmtInt(item.count)}</text>` +
      `<text x="${(cx + bw / 2).toFixed(1)}" y="${y1 + 20}" text-anchor="middle" class="t-label-b">${item.month}</text>`
  }).join('')

  // Map 81 git snapshots (Oct 7 -> Dec 30) across the Aug 1 -> Dec 31 X span
  const sStart = Date.parse('2026-08-01T00:00:00Z')
  const sEnd = Date.parse('2026-12-31T00:00:00Z')
  const sx = (ds) => x0 + ((Date.parse(`${ds}T00:00:00Z`) - sStart) / (sEnd - sStart)) * (x1 - x0)
  const sy = (v) => y1 - (v / maxS) * (y1 - y0)
  const sPts = snaps.filter((s) => s.repositories).map((s) => `${sx(s.snapshot_date).toFixed(1)},${sy(s.repositories).toFixed(1)}`)
  const firstS = snaps[0]
  const lastS = snaps.at(-1)

  const firstDateLbl = firstS.snapshot_date.slice(5).replace('-', '/')
  const lastDateLbl = lastS.snapshot_date.slice(5).replace('-', '/')
  return svgFrame({
    id: 'fig04', w, h,
    eyebrow: 'FIGURE 04 · GROWTH WAVES & CUMULATIVE SNAPSHOTS',
    title: `月度新建呈双峰波形，10 月以来核实总量从 ${fmtWan(firstS.repositories, 2)} 增至 ${fmtWan(lastS.repositories, 2)}`,
    subtitle: `柱图（左轴）：2026-08 至 12 月原生插件月新建量；折线（右轴）：${snaps.length} 个 Git 快照日记录的累计核实仓总量`,
    body: `
      ${bgBands}
      ${grid}
      ${rGrid}
      ${bars}
      <polyline fill="none" stroke="${PALETTE.blueDark}" stroke-width="2.6" stroke-linejoin="round" points="${sPts.join(' ')}"/>
      <circle cx="${sx(firstS.snapshot_date).toFixed(1)}" cy="${sy(firstS.repositories).toFixed(1)}" r="4" fill="${PALETTE.blueDark}" stroke="#FFF" stroke-width="1.2"/>
      <text x="${(sx(firstS.snapshot_date) - 6).toFixed(1)}" y="${(sy(firstS.repositories) - 10).toFixed(1)}" text-anchor="end" class="t-num-b" fill="${PALETTE.blueDark}">${firstDateLbl}: ${fmtInt(firstS.repositories)}</text>
      <circle cx="${sx(lastS.snapshot_date).toFixed(1)}" cy="${sy(lastS.repositories).toFixed(1)}" r="4.5" fill="${PALETTE.blueDark}" stroke="#FFF" stroke-width="1.5"/>
      <text x="${(sx(lastS.snapshot_date) - 6).toFixed(1)}" y="${(sy(lastS.repositories) - 10).toFixed(1)}" text-anchor="end" class="t-num-b" fill="${PALETTE.blueDark}">${lastDateLbl}: ${fmtInt(lastS.repositories)}</text>
      <text x="${x0}" y="390" class="t-axis">注：仓库最早 Git 快照建于 2026-08-13，10 月 7 日起每日持久化 data/stats.json（共 ${snaps.length} 个独立快照日）。</text>
    `,
  })
}

// Fig 05: Cohort Retention Heatmap Matrix
function buildFig05(m) {
  const w = 960, h = 420
  const cohorts = m.builders_and_cohorts.cohort_matrix
  const cols = [
    { key: 'total', label: '立项仓数', fmt: (v) => fmtInt(v), mode: 'neutral' },
    { key: 'lt_1h_pct', label: '<1h 结束', fmt: (v) => `${v}%`, mode: 'bad', max: 35 },
    { key: 'lt_24h_pct', label: '<24h 结束', fmt: (v) => `${v}%`, mode: 'bad', max: 50 },
    { key: 'gte_30d_pct', label: '≥30d 持续', fmt: (v, row) => row.month === '2026-12' ? '未满' : `${v}%`, mode: 'good', max: 50 },
    { key: 'gte_60d_pct', label: '≥60d 持续', fmt: (v, row) => row.month >= '2026-11' ? '未满' : `${v}%`, mode: 'good', max: 36 },
    { key: 'pushed_dec_pct', label: '12 月活跃', fmt: (v) => `${v}%`, mode: 'good', max: 100 },
    { key: 'stars_10_pct', label: '≥10★ 占比', fmt: (v) => `${v}%`, mode: 'amber', max: 12 },
  ]

  const mix = (hexA, hexB, t) => {
    const p = (hx) => [parseInt(hx.slice(1, 3), 16), parseInt(hx.slice(3, 5), 16), parseInt(hx.slice(5, 7), 16)]
    const a = p(hexA), b = p(hexB)
    const c = a.map((v, i) => Math.round(v + (b[i] - v) * Math.max(0, Math.min(1, t))))
    return `rgb(${c[0]},${c[1]},${c[2]})`
  }

  const startX = 148, startY = 138, cellW = 110, cellH = 44, gap = 6
  const headers = cols.map((c, j) => {
    const x = startX + j * (cellW + gap)
    return `<text x="${x + cellW / 2}" y="${startY - 14}" text-anchor="middle" class="t-label-b">${esc(c.label)}</text>`
  }).join('')

  const rows = cohorts.map((row, i) => {
    const y = startY + i * (cellH + gap)
    const highlightRow = row.month === '2026-09'
      ? `<rect x="38" y="${y - 3}" width="888" height="${cellH + 6}" rx="6" fill="none" stroke="${PALETTE.teal}" stroke-width="2" stroke-dasharray="5,3"/>`
      : ''
    const cells = cols.map((c, j) => {
      const x = startX + j * (cellW + gap)
      const val = row[c.key]
      const textVal = c.fmt(val, row)
      let bg = PALETTE.card
      let fg = PALETTE.ink
      if (textVal === '未满') {
        bg = PALETTE.panel
        fg = PALETTE.muted
      } else if (c.mode === 'bad') {
        bg = mix('#FEF2F2', '#DC2626', val / c.max * 0.72)
        if (val / c.max > 0.55) fg = '#FFFFFF'
      } else if (c.mode === 'good') {
        bg = mix('#F0FDFA', '#0D9488', val / c.max * 0.78)
        if (val / c.max > 0.52) fg = '#FFFFFF'
      } else if (c.mode === 'amber') {
        bg = mix('#FFFBEB', '#D97706', val / c.max * 0.75)
        if (val / c.max > 0.62) fg = '#FFFFFF'
      }
      return `<rect x="${x}" y="${y}" width="${cellW}" height="${cellH}" rx="6" fill="${bg}" stroke="${PALETTE.border}" stroke-width="0.6"/>` +
        `<text x="${x + cellW / 2}" y="${y + cellH / 2 + 4}" text-anchor="middle" font-family="${FONT_MONO}" font-size="13" font-weight="700" fill="${fg}">${esc(textVal)}</text>`
    }).join('')
    return highlightRow +
      `<text x="${startX - 16}" y="${y + cellH / 2 + 4}" text-anchor="end" class="t-label-b">${row.month} 分群</text>` +
      cells
  }).join('')

  const augC = cohorts.find((c) => c.month === '2026-08')
  const sepC = cohorts.find((c) => c.month === '2026-09')
  const diffC = (sepC.gte_30d_pct - augC.gte_30d_pct).toFixed(1)
  return svgFrame({
    id: 'fig05', w, h,
    eyebrow: 'FIGURE 05 · COHORT RETENTION MATRIX',
    title: `9 月回落期立项仓库的 30 天持续维护率达 ${sepC.gte_30d_pct}%，高于 8 月首波 ${diffC} 个百分点`,
    subtitle: '按立项月份划分的原生插件生命周期留存热力矩阵（红色越深表示短命占比越高，青绿越深表示持续维护率越高）',
    footerLeft: '口径：生命周期 = pushed_at - created_at；11 月分群未满 60 天、12 月分群未满 30 天标记为「未满」',
    body: `${headers}${rows}`,
  })
}

// Fig 06: Author Output Pyramid + Top Cross-Category Migrations
function buildFig06(m) {
  const w = 960, h = 420
  const tiers = m.builders_and_cohorts.author_tiers
  const totA = m.builders_and_cohorts.unique_authors
  const pyramid = [
    { label: '10+ 仓（头部建设者）', count: tiers['10_plus'], color: PALETTE.amber, barW: 36 },
    { label: '5–9 仓（高频作者）', count: tiers['5_to_9'], color: PALETTE.blueDark, barW: 90 },
    { label: '2–4 仓（多插件作者）', count: tiers['2_to_4'], color: PALETTE.blue, barW: 210 },
    { label: '1 仓（单项目开发者）', count: tiers['1'], color: PALETTE.slateLight, barW: 360 },
  ]
  const pxCenter = 228
  const pSvg = pyramid.map((lv, i) => {
    const yy = 152 + i * 52
    const x = pxCenter - lv.barW / 2
    const pct = ((lv.count / totA) * 100).toFixed(1)
    const fitsInside = lv.barW >= 120
    const labelHtml = fitsInside
      ? `<text x="${pxCenter}" y="${yy + 23}" text-anchor="middle" font-family="${FONT_MONO}" font-size="11.5" font-weight="700" fill="${i === 3 ? PALETTE.ink : '#FFFFFF'}">${fmtInt(lv.count)} (${pct}%)</text>`
      : `<text x="${(x + lv.barW + 8).toFixed(1)}" y="${yy + 23}" text-anchor="start" font-family="${FONT_MONO}" font-size="11.5" font-weight="700" fill="${PALETTE.ink}">${fmtInt(lv.count)} (${pct}%)</text>`
    return `
      <rect x="${x.toFixed(1)}" y="${yy}" width="${lv.barW}" height="38" rx="6" fill="${lv.color}"/>
      ${labelHtml}
      <text x="48" y="${yy - 4}" class="t-axis">${esc(lv.label)}</text>
    `
  }).join('')

  // Right: Cross-category migration flow diagram
  const catZh = {
    'ui-experience': '界面与体验',
    'agents-workflows': 'Agent 工作流',
    'developer-tools': '开发者工具',
    'utilities': '实用工具',
    'knowledge-research': '知识与研究',
    'media-vision': '媒体与视觉',
    'integrations-sharing': '集成与分享',
    'ecosystem-resources': '生态与资源',
    'multi-agents': '多 Agent 编排',
    'web-browser': '网页与浏览器',
  }
  const migs = m.builders_and_cohorts.top_category_migrations.slice(0, 6)
  const leftNodes = [...new Set(migs.map((x) => x.from))]
  const rightNodes = [...new Set(migs.map((x) => x.to))]
  const lx = 532, rx = 796, nw = 116, nh = 34
  const lyOf = (k) => 152 + leftNodes.indexOf(k) * 66
  const ryOf = (k) => 152 + rightNodes.indexOf(k) * 66
  const maxMig = Math.max(...migs.map((x) => x.authors))

  const paths = migs.map((mg, idx) => {
    const sy = lyOf(mg.from) + nh / 2
    const ty = ryOf(mg.to) + nh / 2
    const sw = 2 + (mg.authors / maxMig) * 14
    const mx = (lx + nw + rx) / 2
    const color = mg.from === 'ui-experience' ? PALETTE.blue : (mg.from === 'agents-workflows' ? PALETTE.teal : PALETTE.amber)
    const txRatio = sy === ty ? 0.5 : (idx % 2 === 0 ? 0.36 : 0.64)
    const lxPos = lx + nw + (rx - (lx + nw)) * txRatio
    const lyPos = sy + (ty - sy) * txRatio
    return `<path d="M${lx + nw},${sy} C${mx},${sy} ${mx},${ty} ${rx},${ty}" fill="none" stroke="${color}" stroke-opacity="0.32" stroke-width="${sw.toFixed(1)}"/>` +
      `<rect x="${(lxPos - 15).toFixed(1)}" y="${(lyPos - 8).toFixed(1)}" width="30" height="15" rx="4" fill="#FFFFFF" stroke="${color}" stroke-width="0.7" opacity="0.95"/>` +
      `<text x="${lxPos.toFixed(1)}" y="${(lyPos + 3.5).toFixed(1)}" text-anchor="middle" font-family="${FONT_MONO}" font-size="9.5" font-weight="700" fill="${PALETTE.ink}">${mg.authors}</text>`
  }).join('')

  const lNodeSvg = leftNodes.map((k) => {
    const y = lyOf(k)
    return `<rect x="${lx}" y="${y}" width="${nw}" height="${nh}" rx="6" fill="${PALETTE.card}" stroke="${PALETTE.blue}" stroke-width="1.2"/>` +
      `<text x="${lx + nw / 2}" y="${y + 21}" text-anchor="middle" class="t-label-b">${esc(catZh[k] || k)}</text>`
  }).join('')
  const rNodeSvg = rightNodes.map((k) => {
    const y = ryOf(k)
    return `<rect x="${rx}" y="${y}" width="${nw}" height="${nh}" rx="6" fill="${PALETTE.card}" stroke="${PALETTE.teal}" stroke-width="1.2"/>` +
      `<text x="${rx + nw / 2}" y="${y + 21}" text-anchor="middle" class="t-label-b">${esc(catZh[k] || k)}</text>`
  }).join('')

  return svgFrame({
    id: 'fig06', w, h,
    eyebrow: 'FIGURE 06 · BUILDER PYRAMID & CATEGORY MIGRATION',
    title: `${m.builders_and_cohorts.multi_plugin_authors_pct}% 作者持续产出多款插件，界面体验与工作流双向迁徙最活跃`,
    subtitle: `左：${fmtInt(m.headline.unique_authors)} 名独立作者产出分布金字塔；右：${fmtInt(m.builders_and_cohorts.multi_plugin_authors)} 名多插件作者从首仓品类向后续品类的前 6 条拓展路径（单位：作者数）`,
    body: `
      <text x="48" y="116" class="t-label-b">作者产出分层（人均 ${m.builders_and_cohorts.avg_repos_per_author} 仓）</text>
      ${pSvg}
      <line x1="480" y1="104" x2="480" y2="368" stroke="${PALETTE.border}"/>
      <text x="${lx}" y="116" class="t-label-b">多插件作者跨品类迁徙 Top 6 路径（跨品类占比 ${m.builders_and_cohorts.multi_category_among_multi_plugin_pct}%）</text>
      <text x="${lx + nw / 2}" y="138" text-anchor="middle" class="t-axis">首仓起点</text>
      <text x="${rx + nw / 2}" y="138" text-anchor="middle" class="t-axis">后续拓展品类</text>
      ${paths}
      ${lNodeSvg}
      ${rNodeSvg}
    `,
  })
}

// Fig 07: CST 24h Circadian Clock + Day-of-Week Rhythm
function buildFig07(m) {
  const w = 960, h = 420
  const comH = m.culture_and_unexpected.community_by_hour_cst
  const offH = m.culture_and_unexpected.official_by_hour_cst
  const comSum = comH.reduce((a, b) => a + b, 0) || 1
  const offSum = offH.reduce((a, b) => a + b, 0) || 1
  const comPct = comH.map((v) => (v / comSum) * 100)
  const offPct = offH.map((v) => (v / offSum) * 100)

  const lx0 = 64, lx1 = 560, ly0 = 132, ly1 = 338
  const maxP = Math.max(...comPct, ...offPct) * 1.15
  const hx = (hr) => lx0 + (hr / 23) * (lx1 - lx0)
  const hy = (p) => ly1 - (p / maxP) * (ly1 - ly0)

  const hGrid = [0, 2, 4, 6, 8, 10].filter((v) => v <= maxP).map((v) =>
    `<line x1="${lx0}" y1="${hy(v).toFixed(1)}" x2="${lx1}" y2="${hy(v).toFixed(1)}" stroke="${PALETTE.grid}" stroke-dasharray="${v === 0 ? '' : '3,3'}"/>` +
    `<text x="${lx0 - 8}" y="${(hy(v) + 4).toFixed(1)}" text-anchor="end" class="t-num">${v}%</text>`
  ).join('')
  const hTicks = [0, 3, 6, 9, 12, 15, 18, 21, 23].map((hr) =>
    `<text x="${hx(hr).toFixed(1)}" y="${ly1 + 18}" text-anchor="middle" class="t-num">${String(hr).padStart(2, '0')}:00</text>`
  ).join('')

  const comLine = comPct.map((p, hr) => `${hx(hr).toFixed(1)},${hy(p).toFixed(1)}`).join(' ')
  const offLine = offPct.map((p, hr) => `${hx(hr).toFixed(1)},${hy(p).toFixed(1)}`).join(' ')
  const comPeakHr = comH.indexOf(Math.max(...comH))
  const comLowHr = comH.indexOf(Math.min(...comH))

  // Right: Day-of-week bars (Community CST)
  const dow = m.culture_and_unexpected.community_by_dow_cst
  const dowLabels = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
  const rx0 = 608, rx1 = 918, ry0 = 132, ry1 = 338
  const maxDow = Math.max(...dow) * 1.18
  const dbw = 32
  const dgap = (rx1 - rx0 - dbw * 7) / 8
  const dy = (v) => ry1 - (v / maxDow) * (ry1 - ry0)
  const peakDow = dow.indexOf(Math.max(...dow))

  const dowBars = dow.map((v, i) => {
    const x = rx0 + dgap + i * (dbw + dgap)
    const y = dy(v)
    const isPeak = i === peakDow
    return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${dbw}" height="${(ry1 - y).toFixed(1)}" rx="4" fill="${isPeak ? PALETTE.amber : PALETTE.blue}"/>` +
      `<text x="${(x + dbw / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" class="t-num-b" fill="${isPeak ? PALETTE.amber : PALETTE.ink}">${(v / 1000).toFixed(1)}k</text>` +
      `<text x="${(x + dbw / 2).toFixed(1)}" y="${ry1 + 18}" text-anchor="middle" class="${isPeak ? 't-label-b' : 't-axis'}">${dowLabels[i]}</text>`
  }).join('')

  return svgFrame({
    id: 'fig07', w, h,
    eyebrow: 'FIGURE 07 · CIRCADIAN RHYTHM (UTC+8)',
    title: '北京时间 23 点与周五构成社区建仓高峰，呈现典型夜间业余创作节律',
    subtitle: '左：官方仓库提交与社区插件建仓的东八区 24 小时归一化分布；右：社区插件按星期建仓分布',
    body: `
      <text x="${lx0}" y="112" class="t-label-b">24 小时活跃占比（CST / UTC+8）</text>
      <line x1="370" y1="108" x2="392" y2="108" stroke="${PALETTE.teal}" stroke-width="2.5"/>
      <text x="398" y="112" class="t-axis">社区插件建仓</text>
      <line x1="478" y1="108" x2="500" y2="108" stroke="${PALETTE.blue}" stroke-width="2.5" stroke-dasharray="5,3"/>
      <text x="506" y="112" class="t-axis">官方提交</text>
      ${hGrid}
      <polyline fill="none" stroke="${PALETTE.blue}" stroke-width="2.2" stroke-dasharray="6,4" stroke-linejoin="round" points="${offLine}"/>
      <polyline fill="none" stroke="${PALETTE.teal}" stroke-width="2.6" stroke-linejoin="round" points="${comLine}"/>
      <circle cx="${hx(comPeakHr).toFixed(1)}" cy="${hy(comPct[comPeakHr]).toFixed(1)}" r="4.5" fill="${PALETTE.amber}" stroke="#FFF" stroke-width="1.4"/>
      <rect x="${(hx(comPeakHr) - 160).toFixed(1)}" y="${(hy(comPct[comPeakHr]) - 24).toFixed(1)}" width="152" height="17" rx="4" fill="#FFFBEB" opacity="0.95"/>
      <text x="${(hx(comPeakHr) - 12).toFixed(1)}" y="${(hy(comPct[comPeakHr]) - 11.5).toFixed(1)}" text-anchor="end" class="t-num-b" fill="${PALETTE.amber}">峰值 ${comPeakHr}:00 (${fmtInt(comH[comPeakHr])}仓)</text>
      <circle cx="${hx(comLowHr).toFixed(1)}" cy="${hy(comPct[comLowHr]).toFixed(1)}" r="4" fill="${PALETTE.teal}" stroke="#FFF" stroke-width="1.2"/>
      <rect x="${(hx(comLowHr) + 6).toFixed(1)}" y="${(hy(comPct[comLowHr]) + 6).toFixed(1)}" width="110" height="16" rx="4" fill="#FFFFFF" opacity="0.92"/>
      <text x="${(hx(comLowHr) + 10).toFixed(1)}" y="${(hy(comPct[comLowHr]) + 18).toFixed(1)}" class="t-num-b" fill="${PALETTE.teal}">谷底 ${comLowHr}:00 (${fmtInt(comH[comLowHr])})</text>
      ${hTicks}

      <line x1="584" y1="104" x2="584" y2="368" stroke="${PALETTE.border}"/>
      <text x="${rx0}" y="112" class="t-label-b">星期节律（社区建仓量）</text>
      <line x1="${rx0}" y1="${ry1}" x2="${rx1}" y2="${ry1}" stroke="${PALETTE.grid}"/>
      ${dowBars}
      <text x="${rx0}" y="370" class="t-axis">周五（${fmtInt(dow[5])} 仓）较周二低点高出 ${(((dow[5] - dow[2]) / dow[2]) * 100).toFixed(0)}%。</text>
    `,
  })
}

// Fig 08: 16-theme Wheel-Reinvention Index
function buildFig08(m) {
  const w = 960, h = 560
  const items = m.culture_and_unexpected.wheel_reinvention_index
  const cultureIds = new Set(['deskpet-whale', 'theme-skin', 'game-fun', 'notify-sound'])
  const labelX = 240, barX = 252, maxBarW = 590, maxVal = 9000
  const startY = 122, rowH = 24.5

  const rows = items.map((it, i) => {
    const yy = startY + i * rowH
    const bw = Math.max(4, (it.count / maxVal) * maxBarW)
    const isCulture = cultureIds.has(it.id)
    const color = isCulture ? PALETTE.amber : PALETTE.blue
    return `
      <text x="${labelX}" y="${yy + 13}" text-anchor="end" class="t-label">${esc(it.label_zh)}</text>
      <rect x="${barX}" y="${yy + 2}" width="${maxBarW}" height="15" rx="3" fill="${PALETTE.panel}"/>
      <rect x="${barX}" y="${yy + 2}" width="${bw.toFixed(1)}" height="15" rx="3" fill="${color}"/>
      <text x="${(barX + bw + 8).toFixed(1)}" y="${yy + 13}" class="t-num-b">${fmtInt(it.count)} (${it.share_pct}%)</text>
    `
  }).join('')

  return svgFrame({
    id: 'fig08', w, h,
    eyebrow: 'FIGURE 08 · WHEEL-REINVENTION INDEX',
    title: `上下文治理（${fmtInt(items[0].count)} 仓）居造轮子榜首，情感陪伴与主题亚文化合计超 4,500 仓`,
    subtitle: '基于仓库名与描述关键词聚类（允许单仓命中多主题），蓝色代表生产力痛点，琥珀金代表情感/亚文化表达',
    footerLeft: `注：同一仓库可同时涉及多个主题（如桌宠兼余额显示），各项占比以核实全集 ${fmtInt(m.headline.verified_catalog_repos)} 仓为分母`,
    body: `
      <rect x="252" y="98" width="12" height="10" rx="2" fill="${PALETTE.blue}"/>
      <text x="270" y="107" class="t-axis">生产力痛点与基础能力</text>
      <rect x="408" y="98" width="12" height="10" rx="2" fill="${PALETTE.amber}"/>
      <text x="426" y="107" class="t-axis">情感陪伴 / 视觉美化 / 娱乐亚文化</text>
      ${rows}
    `,
  })
}

// Fig 09: 10-Category Taxonomy Overall + Unified-Rule Monthly Trend
function buildFig09(m) {
  const w = 960, h = 440
  const cats = m.taxonomy_and_multiform.overall
  const maxC = 11000
  const startY = 136, rowH = 26, lx = 166, bx = 176, maxBW = 250
  const leftBars = cats.map((c, i) => {
    const yy = startY + i * rowH
    const bw = (c.count / maxC) * maxBW
    const col = i < 3 ? PALETTE.blue : PALETTE.slateLight
    return `
      <text x="${lx}" y="${yy + 13}" text-anchor="end" class="t-label">${esc(c.zh)}</text>
      <rect x="${bx}" y="${yy + 2}" width="${bw.toFixed(1)}" height="16" rx="3" fill="${col}"/>
      <text x="${(bx + bw + 6).toFixed(1)}" y="${yy + 14}" class="t-num-b">${fmtInt(c.count)} (${c.share_pct}%)</text>
    `
  }).join('')

  // Right: Top 6 categories share % evolution (Aug -> Dec unified rules)
  const monthly = m.taxonomy_and_multiform.by_month_unified_rules
  const top6 = [
    { key: 'ui-experience', zh: '界面与体验', color: PALETTE.blue },
    { key: 'agents-workflows', zh: 'Agent 工作流', color: PALETTE.teal },
    { key: 'developer-tools', zh: '开发者工具', color: PALETTE.amber },
    { key: 'utilities', zh: '实用工具', color: '#64748B' },
    { key: 'knowledge-research', zh: '知识与研究', color: PALETTE.violet },
    { key: 'media-vision', zh: '媒体与视觉', color: PALETTE.red },
  ]
  const rx0 = 540, rx1 = 836, ry0 = 136, ry1 = 368
  const maxS = 32
  const mx = (i) => rx0 + (i / (monthly.length - 1)) * (rx1 - rx0)
  const my = (s) => ry1 - (s / maxS) * (ry1 - ry0)

  const rGrid = [0, 8, 16, 24, 32].map((v) =>
    `<line x1="${rx0}" y1="${my(v).toFixed(1)}" x2="${rx1}" y2="${my(v).toFixed(1)}" stroke="${PALETTE.grid}" stroke-dasharray="${v === 0 ? '' : '3,3'}"/>` +
    `<text x="${rx0 - 8}" y="${(my(v) + 4).toFixed(1)}" text-anchor="end" class="t-num">${v}%</text>`
  ).join('')
  const mTicks = monthly.map((mo, i) =>
    `<text x="${mx(i).toFixed(1)}" y="${ry1 + 18}" text-anchor="middle" class="t-axis">${mo.month.slice(5)} 月</text>`
  ).join('')

  const endLabels = []
  const lines = top6.map((t) => {
    const pts = monthly.map((mo, i) => `${mx(i).toFixed(1)},${my(mo.shares[t.key] || 0).toFixed(1)}`)
    const lastVal = monthly.at(-1).shares[t.key] || 0
    endLabels.push({ zh: t.zh, val: lastVal, y: my(lastVal), color: t.color })
    return `<polyline fill="none" stroke="${t.color}" stroke-width="2.2" points="${pts.join(' ')}"/>` +
      monthly.map((mo, i) => `<circle cx="${mx(i).toFixed(1)}" cy="${my(mo.shares[t.key] || 0).toFixed(1)}" r="3" fill="${t.color}"/>`).join('')
  }).join('')

  // Simple vertical collision resolution for right-side legend labels
  endLabels.sort((a, b) => a.y - b.y)
  for (let i = 1; i < endLabels.length; i += 1) {
    if (endLabels[i].y - endLabels[i - 1].y < 14) endLabels[i].y = endLabels[i - 1].y + 14
  }
  const legendSvg = endLabels.map((lb) =>
    `<text x="${rx1 + 8}" y="${(lb.y + 4).toFixed(1)}" font-family="${FONT_SANS}" font-size="10.5" font-weight="700" fill="${lb.color}">${esc(lb.zh)} ${lb.val}%</text>`
  ).join('')

  const top3Pct = cats.slice(0, 3).reduce((a, b) => a + b.share_pct, 0).toFixed(1)
  return svgFrame({
    id: 'fig09', w, h,
    eyebrow: 'FIGURE 09 · UNIFIED TAXONOMY EVOLUTION',
    title: `前三大品类合计占 ${top3Pct}%，统一口径下各赛道结构趋于稳态`,
    subtitle: `左：年末全量 ${fmtInt(m.headline.verified_catalog_repos)} 仓十大分类规模；右：按 11-19 重校后统一规则回溯的 8–12 月前六大类月度占比迁移`,
    body: `
      <text x="38" y="116" class="t-label-b">十大功能分类全量分布（前三大类以蓝柱突出）</text>
      ${leftBars}
      <line x1="504" y1="104" x2="504" y2="390" stroke="${PALETTE.border}"/>
      <text x="${rx0}" y="116" class="t-label-b">前六大类占比月度演变（消除重校断层）</text>
      ${rGrid}
      ${lines}
      ${legendSvg}
      ${mTicks}
    `,
  })
}

// Fig 10: Star Lorenz Curve + Log-Log Star vs Clean Weekly Download Quadrant
function buildFig10(m) {
  const w = 960, h = 470
  // Left: Lorenz Curve
  const pts = m.attention_vs_adoption.stars.lorenz_points
  const lx0 = 70, lx1 = 390, ly0 = 132, ly1 = 390
  const lpx = (p) => lx0 + (p / 100) * (lx1 - lx0)
  const lpy = (p) => ly1 - (p / 100) * (ly1 - ly0)

  const lGrid = [0, 25, 50, 75, 100].map((v) =>
    `<line x1="${lx0}" y1="${lpy(v).toFixed(1)}" x2="${lx1}" y2="${lpy(v).toFixed(1)}" stroke="${PALETTE.grid}" stroke-dasharray="${v === 0 ? '' : '3,3'}"/>` +
    `<text x="${lx0 - 8}" y="${(lpy(v) + 4).toFixed(1)}" text-anchor="end" class="t-num">${v}%</text>` +
    `<text x="${lpx(v).toFixed(1)}" y="${ly1 + 17}" text-anchor="middle" class="t-num">${v}%</text>`
  ).join('')
  const curvePts = pts.map((p) => `${lpx(p.repo_cum_pct).toFixed(1)},${lpy(p.star_cum_pct).toFixed(1)}`).join(' ')
  const areaD = `M${lx0},${ly1} L${curvePts} L${lx1},${ly1} Z`

  // Right: Log-Log Quadrant Scatter (300 top clean packages)
  const scatter = m.attention_vs_adoption.quadrants.scatter_top300
  const rx0 = 492, rx1 = 916, ry0 = 132, ry1 = 390
  const sMin = 0, sMax = 4.6 // log10(stars+1): 0 -> ~40k
  const dMin = 2.8, dMax = 6.0 // log10(dl): ~630 -> 1M
  const qx = (s) => rx0 + ((Math.max(sMin, Math.min(sMax, Math.log10(s + 1))) - sMin) / (sMax - sMin)) * (rx1 - rx0)
  const qy = (d) => ry1 - ((Math.max(dMin, Math.min(dMax, Math.log10(Math.max(1, d)))) - dMin) / (dMax - dMin)) * (ry1 - ry0)

  const xCut = qx(100)
  const yCut = qy(2000)

  const sGridX = [1, 10, 100, 1000, 10000].map((v) =>
    `<line x1="${qx(v).toFixed(1)}" y1="${ry0}" x2="${qx(v).toFixed(1)}" y2="${ry1}" stroke="${PALETTE.grid}" stroke-dasharray="3,3"/>` +
    `<text x="${qx(v).toFixed(1)}" y="${ry1 + 17}" text-anchor="middle" class="t-num">${fmtShort(v)}</text>`
  ).join('')
  const sGridY = [1000, 10000, 100000, 1000000].map((v) =>
    `<line x1="${rx0}" y1="${qy(v).toFixed(1)}" x2="${rx1}" y2="${qy(v).toFixed(1)}" stroke="${PALETTE.grid}" stroke-dasharray="3,3"/>` +
    `<text x="${rx0 - 8}" y="${(qy(v) + 4).toFixed(1)}" text-anchor="end" class="t-num">${fmtShort(v)}</text>`
  ).join('')

  const dots = scatter.map((p) => {
    const col = p.stars >= 100 ? PALETTE.blue : (p.weekly_dl >= 2000 ? PALETTE.teal : PALETTE.slateLight)
    return `<circle cx="${qx(p.stars).toFixed(1)}" cy="${qy(p.weekly_dl).toFixed(1)}" r="3.6" fill="${col}" fill-opacity="0.62" stroke="#FFF" stroke-width="0.4"/>`
  }).join('')

  // Carefully placed deterministic labels (no collisions)
  const callouts = [
    { repo: 'bowenliang123/dsh-context', label: 'dsh-context', dx: -8, dy: -10, anchor: 'end' },
    { repo: 'ranxianglei/billion-context', label: 'billion-context', dx: -10, dy: 4, anchor: 'end' },
    { repo: 'omdsh-dev/DSH-better-sidebar', label: 'better-sidebar', dx: -10, dy: 14, anchor: 'end' },
    { repo: 'elysia395/dsh-wallpaper-engine', label: 'wallpaper-engine', dx: -8, dy: 14, anchor: 'end' },
    { repo: 'WNLUO/dsh-mobile-plugin', label: 'dsh-mobile-plugin*', dx: -8, dy: 4, anchor: 'end' },
    { repo: 'flymysql/dsh-remote', label: 'dsh-remote*', dx: -8, dy: -8, anchor: 'end' },
    { repo: 'zhu1090093659/dsh-skins', label: 'dsh-skins', dx: -8, dy: -9, anchor: 'end' },
    { repo: 'xrn1997/dsh-session-delete', label: 'session-delete', dx: -8, dy: -8, anchor: 'end' },
    { repo: 'songoao25/dsh-bottom-info-bar', label: 'bottom-info-bar', dx: 8, dy: 14, anchor: 'start' },
  ]
  const scByRepo = new Map(scatter.map((s) => [s.repo.toLowerCase(), s]))
  const calloutSvg = callouts.map((co) => {
    const pt = scByRepo.get(co.repo.toLowerCase())
    if (!pt) return ''
    const cx = qx(pt.stars), cy = qy(pt.weekly_dl)
    const tx = cx + co.dx, ty = cy + co.dy
    const bw = co.label.length * 5.8 + 8
    const bx = co.anchor === 'end' ? tx - bw + 3 : tx - 3
    return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="4.8" fill="none" stroke="${PALETTE.amber}" stroke-width="1.6"/>` +
      `<rect x="${bx.toFixed(1)}" y="${(ty - 9.5).toFixed(1)}" width="${bw.toFixed(1)}" height="12.5" rx="3" fill="#FFFFFF" fill-opacity="0.88"/>` +
      `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="${co.anchor}" font-family="${FONT_MONO}" font-size="9.2" font-weight="700" fill="${PALETTE.ink}">${esc(co.label)}</text>`
  }).join('')

  const qc = m.attention_vs_adoption.quadrants.counts
  const top1Share = m.attention_vs_adoption.stars.top_1_pct.share_pct
  const restShare = (100 - top1Share).toFixed(1)
  return svgFrame({
    id: 'fig10', w, h,
    eyebrow: 'FIGURE 10 · POWER LAW & ATTENTION VS ADOPTION',
    title: `前 1% 仓库集中 ${top1Share}% Star（Gini ${m.attention_vs_adoption.stars.gini}），${qc.low_star_high_dl} 款低星包周下载破 2,000`,
    subtitle: `左：全量 ${fmtInt(m.headline.verified_catalog_repos)} 仓 Star 洛伦兹曲线；右：头部 300 干净包对数坐标散点图（X: Stars，Y: 净周下载；带 * 为不对称校准值）`,
    body: `
      <text x="${lx0}" y="114" class="t-label-b">Star 洛伦兹曲线（Gini = ${m.attention_vs_adoption.stars.gini}）</text>
      ${lGrid}
      <line x1="${lx0}" y1="${ly1}" x2="${lx1}" y2="${ly0}" stroke="${PALETTE.slateLight}" stroke-dasharray="5,4" stroke-width="1.5"/>
      <path d="${areaD}" fill="${PALETTE.blue}" fill-opacity="0.12"/>
      <polyline fill="none" stroke="${PALETTE.blue}" stroke-width="2.5" points="${curvePts}"/>
      <circle cx="${lpx(99).toFixed(1)}" cy="${lpy(100 - top1Share).toFixed(1)}" r="4" fill="${PALETTE.red}"/>
      <text x="${(lpx(99) - 10).toFixed(1)}" y="${(lpy(100 - top1Share) - 8).toFixed(1)}" text-anchor="end" font-family="${FONT_SANS}" font-size="10.5" font-weight="700" fill="${PALETTE.red}">99% 仓库仅占 ${restShare}% Star</text>
      <text x="${(lx0 + lx1) / 2}" y="${ly1 + 36}" text-anchor="middle" class="t-axis">累计仓库占比（按星数升序）</text>

      <line x1="428" y1="104" x2="428" y2="416" stroke="${PALETTE.border}"/>
      <text x="${rx0}" y="114" class="t-label-b">Stars × 净有效周下载 四象限（阈值 100★ / 2,000 次）</text>
      ${sGridX}
      ${sGridY}
      <line x1="${xCut.toFixed(1)}" y1="${ry0}" x2="${xCut.toFixed(1)}" y2="${ry1}" stroke="${PALETTE.amber}" stroke-width="1.4" stroke-dasharray="5,4"/>
      <line x1="${rx0}" y1="${yCut.toFixed(1)}" x2="${rx1}" y2="${yCut.toFixed(1)}" stroke="${PALETTE.amber}" stroke-width="1.4" stroke-dasharray="5,4"/>
      ${dots}
      ${calloutSvg}
      <text x="${rx0 + 6}" y="${ry0 + 14}" font-family="${FONT_SANS}" font-size="10" font-weight="700" fill="${PALETTE.teal}">隐形基础设施：${qc.low_star_high_dl} 仓</text>
      <text x="${rx1 - 6}" y="${ry0 + 14}" text-anchor="end" font-family="${FONT_SANS}" font-size="10" font-weight="700" fill="${PALETTE.blueDark}">共识标杆：${qc.high_star_high_dl} 仓</text>
      <text x="${rx1 - 6}" y="${ry1 - 8}" text-anchor="end" font-family="${FONT_SANS}" font-size="10" fill="${PALETTE.muted}">高星低 npm 转化：${qc.high_star_low_dl} 仓</text>
      <text x="${(rx0 + rx1) / 2}" y="${ry1 + 36}" text-anchor="middle" class="t-axis">GitHub Stars（log10 刻度）</text>
    `,
  })
}

// Fig 11: NPM 5-Layer Anti-Gaming Waterfall Chart
function buildFig11(m) {
  const w = 960, h = 430
  const ns = m.attention_vs_adoption.npm_antigaming_summary
  const raw = ns.raw_table_total_downloads
  const l1 = ns.existing_layer1_removed_downloads
  const l2After = ns.canonical_total_downloads
  const canonGap = (raw - l1) - l2After
  const spoof = ns.spoof_excluded_weekly_downloads
  const asym = ns.asymmetry_and_amplification_trimmed_downloads
  const net = ns.clean_effective_weekly_downloads

  const steps = [
    { label: '原始下载表', start: 0, end: raw, color: PALETTE.slate, valText: fmtWan(raw) },
    { label: 'L1 扫包与镜像', start: raw - l1, end: raw, color: PALETTE.red, valText: `-${fmtWan(l1)}` },
    { label: 'L2 非主仓剥离', start: l2After, end: raw - l1, color: PALETTE.amber, valText: `-${fmtWan(canonGap)}` },
    { label: 'L3–5 疑似刷榜', start: l2After - spoof, end: l2After, color: PALETTE.red, valText: `-${fmtWan(spoof)}` },
    { label: 'L5 放大/不对称', start: l2After - spoof - asym, end: l2After - spoof, color: PALETTE.amber, valText: `-${fmtWan(asym)}` },
    { label: '净有效周下载', start: 0, end: net, color: PALETTE.teal, valText: fmtWan(net) },
  ]

  const x0 = 66, x1 = 626, y0 = 130, y1 = 352
  const maxV = 12_500_000
  const yOf = (v) => y1 - (v / maxV) * (y1 - y0)
  const bw = 64
  const stepX = (x1 - x0) / steps.length

  const grid = [0, 3_000_000, 6_000_000, 9_000_000, 12_000_000].map((v) =>
    `<line x1="${x0}" y1="${yOf(v).toFixed(1)}" x2="${x1}" y2="${yOf(v).toFixed(1)}" stroke="${PALETTE.grid}" stroke-dasharray="${v === 0 ? '' : '3,3'}"/>` +
    `<text x="${x0 - 8}" y="${(yOf(v) + 4).toFixed(1)}" text-anchor="end" class="t-num">${v === 0 ? '0' : `${v / 1_000_000}M`}</text>`
  ).join('')

  const bars = steps.map((st, i) => {
    const cx = x0 + i * stepX + (stepX - bw) / 2
    const yt = yOf(st.end)
    const yb = yOf(st.start)
    const conn = i < steps.length - 1
      ? `<line x1="${(cx + bw).toFixed(1)}" y1="${yOf(i === 0 ? st.end : st.start).toFixed(1)}" x2="${(cx + stepX).toFixed(1)}" y2="${yOf(i === 0 ? st.end : st.start).toFixed(1)}" stroke="${PALETTE.slateLight}" stroke-dasharray="3,2"/>`
      : ''
    return `
      <rect x="${cx.toFixed(1)}" y="${yt.toFixed(1)}" width="${bw}" height="${Math.max(4, yb - yt).toFixed(1)}" rx="4" fill="${st.color}"/>
      <text x="${(cx + bw / 2).toFixed(1)}" y="${(yt - 7).toFixed(1)}" text-anchor="middle" class="t-num-b" fill="${st.color === PALETTE.red ? PALETTE.red : PALETTE.ink}">${esc(st.valText)}</text>
      <text x="${(cx + bw / 2).toFixed(1)}" y="${y1 + 18}" text-anchor="middle" font-family="${FONT_SANS}" font-size="10.2" font-weight="600" fill="${PALETTE.body}">${esc(st.label)}</text>
      ${conn}
    `
  }).join('')

  // Right callout box: 4 key anti-gaming findings
  const removedPct = (((raw - net) / raw) * 100).toFixed(1)
  const npmWin = m.reproducibility.npm_download_window || { start: '2026-12-24', end: '2026-12-30' }
  const cards = [
    { tag: 'S1 / S2', title: '全历史版本扫包与单边镜像', desc: `L1 剔除 ${ns.existing_layer1_npm_denoised_count} 个 npm 扫包与 ${ns.existing_layer1_mirror_denoised_count} 个镜像暴涨包（-${fmtWan(l1)}）`, color: PALETTE.red },
    { tag: 'L2', title: `${ns.duplicate_hijack_repos_blocked} 例前置依赖误归属拦截`, desc: '阻止下游补丁仓继承上游包数十万下载量', color: PALETTE.amber },
    { tag: 'S3 / S5', title: `${(ns.sync_farm_authors || []).length} 个同步农场与机械平顶`, desc: 'drscrewdriver、data-ai-platform 多包同步；vibe-study CV<0.08', color: PALETTE.red },
    { tag: 'S7 / S8', title: '非恶意放大保守锚定', desc: 'billion-context (13,181 版本) 按前 3 主版本净值折算计分', color: PALETTE.blue },
  ]
  const cardSvg = cards.map((cd, i) => {
    const cy = 122 + i * 62
    return `
      <rect x="652" y="${cy}" width="276" height="52" rx="8" fill="${PALETTE.card}" stroke="${PALETTE.border}"/>
      <rect x="664" y="${cy + 10}" width="54" height="17" rx="4" fill="${cd.color}"/>
      <text x="691" y="${cy + 22}" text-anchor="middle" font-family="${FONT_MONO}" font-size="9.5" font-weight="700" fill="#FFFFFF">${cd.tag}</text>
      <text x="726" y="${cy + 22}" font-family="${FONT_SANS}" font-size="11.5" font-weight="700" fill="${PALETTE.ink}">${esc(cd.title)}</text>
      <text x="664" y="${cy + 41}" font-family="${FONT_SANS}" font-size="10" fill="${PALETTE.muted}">${esc(cd.desc)}</text>
    `
  }).join('')

  return svgFrame({
    id: 'fig11', w, h,
    eyebrow: 'FIGURE 11 · NPM ANTI-GAMING WATERFALL',
    title: `五层防刷榜审计剥离约 ${removedPct}% 噪音，净有效周下载收敛至 ${fmtWan(net)}次`,
    subtitle: `基于 ${npmWin.start} 至 ${npmWin.end.slice(5)} 周截面 + 头部/高疑点包 60 天日曲线与版本分布实测取证`,
    footerLeft: `数据来源：reports/2026/data/npm-anti-gaming-audit.json（含 ${ns.verdict_counts.suspected_spoof} 个 suspected_spoof 与 ${ns.verdict_counts.asymmetry_capped} 个不对称封顶）`,
    body: `${grid}${bars}${cardSvg}`,
  })
}

// Fig 12: Engineering Maturity (Installability split + Stack) & Host Compatibility Diagnostics
function buildFig12(m) {
  const w = 960, h = 440
  const inst = m.engineering_and_compatibility.installability
  const total = m.headline.verified_catalog_repos
  const vs = inst.by_verification_status

  const stackW = 396
  const segs = [
    { label: '作者规范声明 readme-verified', val: vs['readme-verified'] + (vs['install-verified'] || 0), color: PALETTE.teal },
    { label: '目录自动回填 repo-fallback', val: vs['repo-fallback'], color: PALETTE.amber },
    { label: '暂缺直装映射 unmapped', val: vs.unmapped, color: PALETTE.slateLight },
  ]
  let curX = 48
  const stackBar = segs.map((sg) => {
    const sw = (sg.val / total) * stackW
    const out = `<rect x="${curX.toFixed(1)}" y="148" width="${sw.toFixed(1)}" height="28" fill="${sg.color}"/>`
    curX += sw
    return out
  }).join('')
  const segLegend = segs.map((sg, i) => {
    const yy = 198 + i * 24
    const pct = ((sg.val / total) * 100).toFixed(1)
    return `<rect x="48" y="${yy}" width="12" height="12" rx="3" fill="${sg.color}"/>` +
      `<text x="68" y="${yy + 10}" class="t-label">${esc(sg.label)}</text>` +
      `<text x="444" y="${yy + 10}" text-anchor="end" class="t-num-b">${fmtInt(sg.val)} (${pct}%)</text>`
  }).join('')

  // Language & License mini bars
  const langs = m.engineering_and_compatibility.top_languages.slice(0, 4)
  const lMini = langs.map((lg, i) => {
    const yy = 298 + i * 22
    const bw = (lg.share_pct / 80) * 200
    return `<text x="48" y="${yy + 10}" class="t-axis">${esc(lg.language)}</text>` +
      `<rect x="136" y="${yy}" width="${Math.max(4, bw).toFixed(1)}" height="12" rx="2" fill="${PALETTE.blue}"/>` +
      `<text x="${(142 + Math.max(4, bw)).toFixed(1)}" y="${yy + 10}" class="t-num-b">${lg.share_pct}%</text>`
  }).join('')

  // Right: Discovery Index Diagnostics Pareto
  const diag = m.engineering_and_compatibility.discovery_index.summary?.diagnosticsByCode || {}
  const diagItems = [
    ['compatibility_version_added', '兼容版本回退补充'],
    ['icon_optimized', '图标尺寸压缩优化'],
    ['unsupported_tarball', 'Tarball 格式不支持'],
    ['npm_downloads_unavailable', 'npm 下载量不可用'],
    ['duplicate_package', '重复包冲突'],
    ['private_package', '私有包误提交'],
    ['not_dsh_bundle', '非合法 DSH Bundle'],
    ['package_size_limit', '超体积上限'],
    ['invalid_host_range', 'engines.dsh 非法区间'],
  ].map(([k, zh]) => ({ zh, code: k, count: diag[k] || 0 })).sort((a, b) => b.count - a.count)

  const maxD = Math.max(...diagItems.map((x) => x.count), 1)
  const dLabelX = 636, dBarX = 646, dMaxW = 224
  const diagSvg = diagItems.map((di, i) => {
    const yy = 144 + i * 27
    const bw = Math.max(3, (di.count / maxD) * dMaxW)
    const isWarn = ['unsupported_tarball', 'duplicate_package', 'private_package', 'not_dsh_bundle', 'invalid_host_range'].includes(di.code)
    const col = di.code === 'compatibility_version_added' ? PALETTE.amber : (isWarn ? PALETTE.red : PALETTE.blue)
    return `<text x="${dLabelX}" y="${yy + 12}" text-anchor="end" class="t-axis">${esc(di.zh)}</text>` +
      `<rect x="${dBarX}" y="${yy + 2}" width="${dMaxW}" height="14" rx="3" fill="${PALETTE.panel}"/>` +
      `<rect x="${dBarX}" y="${yy + 2}" width="${bw.toFixed(1)}" height="14" rx="3" fill="${col}"/>` +
      `<text x="${(dBarX + bw + 6).toFixed(1)}" y="${yy + 13}" class="t-num-b">${fmtInt(di.count)}</text>`
  }).join('')

  return svgFrame({
    id: 'fig12', w, h,
    eyebrow: 'FIGURE 12 · ENGINEERING & HOST COMPATIBILITY',
    title: `直装率升至 ${inst.installable_pct}% 但近四成依赖目录回填；兼容回退触发 ${fmtInt(diag.compatibility_version_added || 0)} 次`,
    subtitle: `左：${fmtInt(total)} 核实仓直装映射来源与主要开发语言；右：发现页构建实测高频诊断事件分布（可按版本多条记录）`,
    body: `
      <text x="48" y="116" class="t-label-b">直装来源结构（${fmtInt(inst.total_installable)} / ${fmtInt(total)} 可直装）</text>
      <text x="48" y="136" class="t-sub">npm 目标 ${fmtInt(inst.npm.count)} · Git 目标 ${fmtInt(inst.git.count)} · URL 目标 ${fmtInt(inst.url.count)}</text>
      <g clip-path="inset(0 round 6)">${stackBar}</g>
      ${segLegend}
      <line x1="48" y1="274" x2="444" y2="274" stroke="${PALETTE.border}"/>
      <text x="48" y="290" class="t-label-b">主要语言（共 ${m.engineering_and_compatibility.languages_total_distinct} 种） · MIT 占 ${m.engineering_and_compatibility.top_licenses[0].share_pct}%</text>
      ${lMini}

      <line x1="476" y1="104" x2="476" y2="390" stroke="${PALETTE.border}"/>
      <text x="504" y="116" class="t-label-b">官方发现页构建实测诊断 Top 9（跨 8 个基线宿主版本）</text>
      ${diagSvg}
    `,
  })
}

// Fig 13: Governance & Excluded Layer Sankey Flow Diagram
function buildFig13(m) {
  const w = 960, h = 470
  const f = m.governance_and_exclusions.funnel
  const mExcl = Object.fromEntries(m.governance_and_exclusions.market_exclusions_breakdown.map((x) => [x.bucket, x.count]))
  const lExcl = Object.fromEntries(m.governance_and_exclusions.leaderboard_exclusions_breakdown.map((x) => [x.bucket, x.count]))
  const hExcl = Object.fromEntries(m.governance_and_exclusions.excluded_repos_breakdown.map((x) => [x.bucket, x.count]))

  return svgFrame({
    id: 'fig13', w, h,
    eyebrow: 'FIGURE 13 · GOVERNANCE & EXCLUDED LAYER SANKEY',
    title: `从 ${fmtInt(f.raw_github_topic)} 个原始主题仓到 ${f.editorial_featured} 项编辑精选：治理漏斗与被排除层解剖`,
    subtitle: '解耦机制将“纯插件市场排除”与“Star 榜排除”分离，完整保留非插件跨端生态与噪音治理证据',
    body: `
      <!-- Stage 1: Raw GitHub -->
      <rect x="34" y="156" width="142" height="190" rx="10" fill="${PALETTE.panel}" stroke="${PALETTE.slate}" stroke-width="1.5"/>
      <text x="105" y="232" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="${PALETTE.muted}">GitHub 原始主题</text>
      <text x="105" y="256" text-anchor="middle" font-family="${FONT_MONO}" font-size="22" font-weight="700" fill="${PALETTE.ink}">${fmtInt(f.raw_github_topic)}</text>
      <text x="105" y="276" text-anchor="middle" font-family="${FONT_SANS}" font-size="10" fill="${PALETTE.muted}">topic:dsh-plugin</text>

      <!-- Main flow -> Verified -->
      <path d="M176,216 C235,216 235,204 294,204" fill="none" stroke="${PALETTE.blue}" stroke-opacity="0.28" stroke-width="76"/>
      <!-- Branch flow -> Hard Excluded -->
      <path d="M176,306 C235,306 235,356 294,356" fill="none" stroke="${PALETTE.red}" stroke-opacity="0.26" stroke-width="24"/>

      <!-- Stage 2: Verified Catalog -->
      <rect x="294" y="138" width="152" height="132" rx="4" fill="#EFF6FF" stroke="${PALETTE.blue}" stroke-width="1.4"/>
      <text x="370" y="188" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="${PALETTE.blueDark}">核实目录全集</text>
      <text x="370" y="214" text-anchor="middle" font-family="${FONT_MONO}" font-size="22" font-weight="700" fill="${PALETTE.ink}">${fmtInt(f.verified_catalog)}</text>
      <text x="370" y="234" text-anchor="middle" font-family="${FONT_SANS}" font-size="10" fill="${PALETTE.muted}">未归档活跃 98.6%</text>

      <!-- Stage 2b: Hard Excluded -->
      <rect x="294" y="308" width="256" height="96" rx="4" fill="#FEF2F2" stroke="${PALETTE.red}" stroke-width="1.2"/>
      <text x="308" y="330" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="${PALETTE.red}">硬排除非插件 / 噪音：${fmtInt(f.excluded_hard)} 仓</text>
      <text x="308" y="350" font-family="${FONT_SANS}" font-size="9.8" fill="${PALETTE.body}">• 无关蹭标签：${fmtInt(hExcl.unrelated_topic_spam || 0)} · 其他非插件：${fmtInt(hExcl.other || 0)}</text>
      <text x="308" y="368" font-family="${FONT_SANS}" font-size="9.8" fill="${PALETTE.body}">• 桌面壳/独立 App：${fmtInt(hExcl.desktop_shell_client || 0)} · 套娃市场：${fmtInt(hExcl.nested_market_store || 0)}</text>
      <text x="308" y="386" font-family="${FONT_SANS}" font-size="9.8" fill="${PALETTE.body}">• 空仓/占位测试：${fmtInt(hExcl.empty_test_placeholder || 0)} · 异常星数：${fmtInt(hExcl.star_anomaly_or_legacy_high_star || 0)}</text>

      <!-- Stage 2 -> Stage 3 -->
      <path d="M446,184 C510,184 510,162 568,162" fill="none" stroke="${PALETTE.teal}" stroke-opacity="0.32" stroke-width="40"/>
      <path d="M446,232 C510,232 510,290 568,290" fill="none" stroke="${PALETTE.amber}" stroke-opacity="0.28" stroke-width="26"/>

      <!-- Stage 3: Discovery Index -->
      <rect x="568" y="122" width="150" height="82" rx="4" fill="#F0FDFA" stroke="${PALETTE.teal}" stroke-width="1.4"/>
      <text x="643" y="152" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="${PALETTE.teal}">发现页精选订阅索引</text>
      <text x="643" y="176" text-anchor="middle" font-family="${FONT_MONO}" font-size="20" font-weight="700" fill="${PALETTE.ink}">${fmtInt(f.discovery_index_verified)}</text>
      <text x="643" y="193" text-anchor="middle" font-family="${FONT_SANS}" font-size="9.5" fill="${PALETTE.muted}">实测通过 manifest 校验</text>

      <!-- Stage 3b: Decoupled Exclusions -->
      <rect x="568" y="232" width="356" height="106" rx="4" fill="#FFFBEB" stroke="${PALETTE.amber}" stroke-width="1.2"/>
      <text x="584" y="255" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="${PALETTE.amber}">双轨解耦排除池（留在目录，按形态精准隔离）</text>
      <text x="584" y="276" class="t-label">• <tspan font-weight="700">market_exclusions</tspan>（${fmtInt(f.market_excluded)} 仓）：</text>
      <text x="596" y="294" class="t-axis">桌面壳/客户端 ${fmtInt(mExcl.desktop_shell_client || 0)} · 套娃市场/商店 ${fmtInt(mExcl.nested_market_store || 0)} · 其他 ${fmtInt((mExcl.other || 0) + (mExcl.dead_broken_archived || 0) + (mExcl.free_model_proxy_funnel || 0))}</text>
      <text x="584" y="313" class="t-label">• <tspan font-weight="700">leaderboard_exclusions</tspan>（${fmtInt(f.leaderboard_excluded)} 仓）：</text>
      <text x="596" y="329" class="t-axis">含星数异常/既有高星老仓 ${fmtInt(lExcl.star_anomaly_or_legacy_high_star || 0)} 仓（不上榜但允许可用插件进市场）</text>

      <!-- Stage 3 -> Stage 4 -->
      <path d="M718,162 L772,162" fill="none" stroke="${PALETTE.amber}" stroke-opacity="0.55" stroke-width="18"/>
      <!-- Stage 4: Editorial Featured -->
      <rect x="772" y="122" width="152" height="82" rx="4" fill="#FFFBEB" stroke="${PALETTE.amber}" stroke-width="1.6"/>
      <text x="848" y="152" text-anchor="middle" font-family="${FONT_SANS}" font-size="11" font-weight="700" fill="${PALETTE.amber}">编辑精选推荐</text>
      <text x="848" y="176" text-anchor="middle" font-family="${FONT_MONO}" font-size="20" font-weight="700" fill="${PALETTE.ink}">${fmtInt(f.editorial_featured)}</text>
      <text x="848" y="193" text-anchor="middle" font-family="${FONT_SANS}" font-size="9.5" fill="${PALETTE.muted}">全链路入选率 0.68%</text>

      <text x="568" y="370" font-family="${FONT_SANS}" font-size="9.8" fill="${PALETTE.muted}">注：另有 36 个仓库移除 dsh-plugin 主题后仍被人工保留</text>
      <text x="568" y="388" font-family="${FONT_SANS}" font-size="9.8" fill="${PALETTE.muted}">（retained_without_topic）；三类排除池去重共 ${fmtInt(m.headline.unique_excluded_or_decoupled_repos)} 仓。</text>
    `,
  })
}

// Fig 14: 2026 Top 10 Awards 6-Dimension Stacked Horizontal Bar Board (v1 Light Tech Palette)
function buildFig14(slate) {
  const w = 960, h = 452
  const top10 = slate.awards.find((a) => a.id === '01_top10_overall').winners
  const dims = [
    { key: 'adoption_25', label: '采用 25', color: '#0D9488' },
    { key: 'consensus_20', label: '共识 20', color: '#2563EB' },
    { key: 'engineering_20', label: '工程 20', color: '#1D4ED8' },
    { key: 'maintenance_15', label: '维护 15', color: '#0284C7' },
    { key: 'docs_5', label: '文档 5', color: '#64748B' },
    { key: 'innovation_15', label: '评审 15', color: '#D97706' },
  ]
  const labelX = 282, barX = 294, maxW = 566, startY = 124, rowH = 29

  const legend = dims.map((d, i) => {
    const lx = 294 + i * 94
    return `<rect x="${lx}" y="96" width="10" height="10" rx="1.5" fill="${d.color}"/>` +
      `<text x="${lx + 14}" y="105" class="t-axis">${esc(d.label)}</text>`
  }).join('')

  const rows = top10.map((it, idx) => {
    const yy = startY + idx * rowH
    let cx = barX
    const segs = dims.map((d) => {
      const val = it.scores[d.key]
      const sw = (val / 100) * maxW
      const r = `<rect x="${cx.toFixed(1)}" y="${yy}" width="${sw.toFixed(1)}" height="19" fill="${d.color}"/>`
      cx += sw
      return r
    }).join('')
    const shortName = it.full_name.length > 32 ? it.full_name.split('/')[1] : it.full_name
    return `
      <rect x="20" y="${yy + 1}" width="22" height="17" rx="3" fill="${idx < 3 ? '#D97706' : '#F1F5F9'}"/>
      <text x="31" y="${yy + 13}" text-anchor="middle" font-family="${FONT_MONO}" font-size="10" font-weight="700" fill="${idx < 3 ? '#FFFFFF' : '#0F172A'}">${idx + 1}</text>
      <text x="${labelX}" y="${yy + 13.5}" text-anchor="end" font-family="${FONT_MONO}" font-size="10.8" font-weight="700" fill="#0F172A">${esc(shortName)}</text>
      <g>${segs}</g>
      <text x="${(cx + 8).toFixed(1)}" y="${yy + 14}" font-family="${FONT_MONO}" font-size="11.5" font-weight="700" fill="${idx < 3 ? '#D97706' : '#1D4ED8'}">${it.scores.total_100.toFixed(2)}</text>
    `
  }).join('')

  return svgFrame({
    id: 'fig14', w, h,
    eyebrow: 'FIGURE 14 · 2026 TOP 10 AWARDS SCORECARD',
    title: '2026 年度最佳插件 Top 10：六维 DSH-Score 得分全景（满分 100 分）',
    subtitle: '85 分基于公开脚本可复算客观指标，15 分来自源码与 README 实测评审；单一作者限入围 2 项',
    footerLeft: '数据来源：reports/2026/data/awards-slate.json（经 Canonical 归属与五层防刷榜清洗）',
    body: `${legend}${rows}`,
  })
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true })
  const [m, slate, dshIconSvg] = await Promise.all([
    readFile(path.join(DATA_DIR, 'annual-metrics-2026.json'), 'utf8').then(JSON.parse),
    readFile(path.join(DATA_DIR, 'awards-slate.json'), 'utf8').then(JSON.parse),
    readFile(path.join(OFFICIAL_DIR, 'dsh-icon.svg')).catch(() => null),
  ])
  const dshIconUri = dshIconSvg ? `data:image/svg+xml;base64,${dshIconSvg.toString('base64')}` : ''

  const chartSpecs = [
    ['fig01-host-vs-ecosystem-timeline.svg', buildFig01(m)],
    ['fig02-host-downloads-and-contributors.svg', buildFig02(m)],
    ['fig03-ecosystem-architecture-diagram.svg', buildFig03(m, dshIconUri)],
    ['fig04-growth-waves-and-snapshots.svg', buildFig04(m)],
    ['fig05-cohort-retention-heatmap.svg', buildFig05(m)],
    ['fig06-builders-and-migration.svg', buildFig06(m)],
    ['fig07-circadian-rhythm-clock.svg', buildFig07(m)],
    ['fig08-wheel-reinvention-index.svg', buildFig08(m)],
    ['fig09-taxonomy-evolution.svg', buildFig09(m)],
    ['fig10-lorenz-and-quadrant.svg', buildFig10(m)],
    ['fig11-npm-antigaming-waterfall.svg', buildFig11(m)],
    ['fig12-engineering-and-compatibility.svg', buildFig12(m)],
    ['fig13-governance-sankey-funnel.svg', buildFig13(m)],
    ['fig14-awards-top10-radar-board.svg', buildFig14(slate)],
  ]

  for (const [name, svg] of chartSpecs) {
    assertCleanSvg(name, svg)
    await writeFile(path.join(OUT_DIR, name), svg, 'utf8')
  }
  console.log(`Generated & validated ${chartSpecs.length} SVG charts in ${OUT_DIR}`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
