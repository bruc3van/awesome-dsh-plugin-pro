#!/usr/bin/env node
// Fetch and freeze official DeepSeek Harness (deepseek-ai/deepseek-harness) GitHub telemetry,
// @deepseek-ai/dsh npm/npmmirror download history, and official/publisher logo assets.
import { execSync } from 'node:child_process'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'

const ROOT = process.cwd()
const OUT_DATA_DIR = path.join(ROOT, 'reports', '2026', 'data')
const OUT_ASSETS_DIR = path.join(ROOT, 'reports', '2026', 'assets', 'official')
const OUT_JSON = path.join(OUT_DATA_DIR, 'official-dsh-2026.json')

const REPO = 'deepseek-ai/deepseek-harness'
const NPM_PKG = '@deepseek-ai/dsh'
const WINDOW_START = '2026-08-13'
const WINDOW_END = '2026-12-31'

function getGhToken() {
  try {
    return execSync('gh auth token', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim()
  } catch {
    return process.env.GITHUB_TOKEN || process.env.GH_TOKEN || ''
  }
}

const GH_TOKEN = getGhToken()
const GH_HEADERS = {
  'User-Agent': 'awesome-dsh-plugin-pro-annual-report-2026',
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
  ...(GH_TOKEN ? { Authorization: `Bearer ${GH_TOKEN}` } : {}),
}

async function fetchJson(url, headers = {}, { retries = 4, retry202 = false, delayMs = 2000 } = {}) {
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    const res = await fetch(url, { headers, signal: AbortSignal.timeout(30_000) })
    if (retry202 && res.status === 202 && attempt < retries) {
      await res.body?.cancel?.()
      await delay(3000)
      continue
    }
    if ((res.status === 429 || res.status >= 500) && attempt < retries) {
      const ra = Number(res.headers.get('retry-after'))
      await res.body?.cancel?.()
      await delay(Number.isFinite(ra) && ra > 0 ? Math.min(30_000, ra * 1000) : delayMs * (attempt + 1))
      continue
    }
    if (!res.ok) {
      const txt = await res.text().catch(() => '')
      throw new Error(`HTTP ${res.status} for ${url}: ${txt.slice(0, 200)}`)
    }
    const data = await res.json()
    return { data, headers: res.headers }
  }
  throw new Error(`Exhausted retries for ${url}`)
}

async function fetchBuffer(url, headers = {}) {
  const res = await fetch(url, { headers, signal: AbortSignal.timeout(30_000) })
  if (!res.ok) throw new Error(`HTTP ${res.status} downloading ${url}`)
  return Buffer.from(await res.arrayBuffer())
}

function parseLastPage(linkHeader) {
  if (!linkHeader) return null
  const m = /[?&]page=(\d+)>;\s*rel="last"/.exec(linkHeader)
  return m ? Number(m[1]) : null
}

async function fetchAllPages(baseUrl) {
  const items = []
  let page = 1
  while (true) {
    const sep = baseUrl.includes('?') ? '&' : '?'
    const { data } = await fetchJson(`${baseUrl}${sep}per_page=100&page=${page}`, GH_HEADERS)
    if (!Array.isArray(data) || data.length === 0) break
    items.push(...data)
    if (data.length < 100) break
    page += 1
  }
  return items
}

function shiftPunchCardToCst(utcCards) {
  const cstMap = new Map()
  const byHourCst = Array(24).fill(0)
  const byDowCst = Array(7).fill(0)
  for (const [dow, hour, count] of utcCards) {
    const shiftedHour = hour + 8
    const cstDow = (dow + Math.floor(shiftedHour / 24)) % 7
    const cstHour = shiftedHour % 24
    const key = `${cstDow}:${cstHour}`
    cstMap.set(key, (cstMap.get(key) || 0) + count)
    byHourCst[cstHour] += count
    byDowCst[cstDow] += count
  }
  const punchCardCst = []
  for (let d = 0; d < 7; d += 1) {
    for (let h = 0; h < 24; h += 1) {
      punchCardCst.push([d, h, cstMap.get(`${d}:${h}`) || 0])
    }
  }
  return { punchCardCst, byHourCst, byDowCst }
}

function extractHighlights(body) {
  if (!body) return []
  return body
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => /^[-*]\s+/.test(l))
    .slice(0, 8)
    .map((l) => l.replace(/^[-*]\s+/, '').slice(0, 180))
}

async function main() {
  await mkdir(OUT_DATA_DIR, { recursive: true })
  await mkdir(OUT_ASSETS_DIR, { recursive: true })

  console.log('[1/6] Fetching official repository metadata...')
  const { data: repo } = await fetchJson(`https://api.github.com/repos/${REPO}`, GH_HEADERS)

  console.log('[2/6] Fetching commit counts, first/latest commit, weekly activity & punch card...')
  const { data: latestCommits, headers: commitsHeaders } = await fetchJson(
    `https://api.github.com/repos/${REPO}/commits?per_page=1&until=2026-12-31T23:59:59Z`,
    GH_HEADERS,
  )
  const totalCommits = parseLastPage(commitsHeaders.get('link')) ?? latestCommits.length
  const { data: firstCommits } = await fetchJson(
    `https://api.github.com/repos/${REPO}/commits?per_page=1&until=2026-12-31T23:59:59Z&page=${totalCommits}`,
    GH_HEADERS,
  )
  const { data: rawWeekly } = await fetchJson(
    `https://api.github.com/repos/${REPO}/stats/commit_activity`,
    GH_HEADERS,
    { retries: 6, retry202: true },
  )
  const { data: rawPunch } = await fetchJson(
    `https://api.github.com/repos/${REPO}/stats/punch_card`,
    GH_HEADERS,
    { retries: 6, retry202: true },
  )

  const weeklyActivity = (Array.isArray(rawWeekly) ? rawWeekly : [])
    .filter((w) => w.total > 0)
    .map((w) => ({
      week_start: new Date(w.week * 1000).toISOString().slice(0, 10),
      total: w.total,
      days: w.days,
    }))

  // Exact split by daily buckets inside weeklyActivity (day 0 = Sunday of that week).
  let preReleaseCommits = 0
  let postReleaseCommits = 0
  const dailyCommits = []
  for (const w of weeklyActivity) {
    const baseMs = Date.parse(`${w.week_start}T00:00:00Z`)
    for (let i = 0; i < 7; i += 1) {
      const day = new Date(baseMs + i * 86_400_000).toISOString().slice(0, 10)
      const c = w.days[i] || 0
      if (c > 0) dailyCommits.push({ date: day, commits: c })
      if (day < WINDOW_START) preReleaseCommits += c
      else if (day <= '2026-12-31') postReleaseCommits += c
    }
  }
  const peakWeek = weeklyActivity.reduce((a, b) => (b.total > (a?.total ?? -1) ? b : a), null)
  const { punchCardCst, byHourCst, byDowCst } = shiftPunchCardToCst(Array.isArray(rawPunch) ? rawPunch : [])

  console.log('[3/6] Fetching contributors & releases...')
  const rawContributors = await fetchAllPages(`https://api.github.com/repos/${REPO}/contributors?anon=false`)
  const totalContribCommits = rawContributors.reduce((acc, c) => acc + (c.contributions || 0), 0)
  const top3Share = totalContribCommits > 0
    ? rawContributors.slice(0, 3).reduce((a, c) => a + c.contributions, 0) / totalContribCommits
    : 0
  const top10Share = totalContribCommits > 0
    ? rawContributors.slice(0, 10).reduce((a, c) => a + c.contributions, 0) / totalContribCommits
    : 0

  const rawReleases = await fetchAllPages(`https://api.github.com/repos/${REPO}/releases`)
  const releasesSorted = [...rawReleases]
    .filter((r) => (r.published_at || r.created_at || '').slice(0, 10) <= WINDOW_END)
    .sort((a, b) => Date.parse(a.published_at || a.created_at) - Date.parse(b.published_at || b.created_at))
  const releasesByMonth = {}
  const intervalsDays = []
  for (let i = 0; i < releasesSorted.length; i += 1) {
    const rel = releasesSorted[i]
    const pub = rel.published_at || rel.created_at
    const m = (pub || '').slice(0, 7)
    releasesByMonth[m] = (releasesByMonth[m] || 0) + 1
    if (i > 0) {
      const prevPub = releasesSorted[i - 1].published_at || releasesSorted[i - 1].created_at
      const diff = (Date.parse(pub) - Date.parse(prevPub)) / 86_400_000
      if (Number.isFinite(diff) && diff >= 0) intervalsDays.push(diff)
    }
  }
  const avgReleaseIntervalDays = intervalsDays.length > 0
    ? Number((intervalsDays.reduce((a, b) => a + b, 0) / intervalsDays.length).toFixed(2))
    : 0

  console.log('[4/6] Fetching @deepseek-ai/dsh npm registry & dual-channel download series...')
  const { data: npmReg } = await fetchJson(`https://registry.npmjs.org/${encodeURIComponent(NPM_PKG)}`)
  const npmTimes = npmReg.time || {}
  const npmVersions = Object.entries(npmTimes)
    .filter(([k, published_at]) => k !== 'created' && k !== 'modified' && String(published_at || '').slice(0, 10) <= WINDOW_END)
    .map(([version, published_at]) => ({ version, published_at }))
    .sort((a, b) => Date.parse(a.published_at) - Date.parse(b.published_at))

  const { data: npmDl } = await fetchJson(
    `https://api.npmjs.org/downloads/range/${WINDOW_START}:${WINDOW_END}/${encodeURIComponent(NPM_PKG)}`,
  )
  const { data: mirrorDl } = await fetchJson(
    `https://registry.npmmirror.com/downloads/range/${WINDOW_START}:${WINDOW_END}/${encodeURIComponent(NPM_PKG)}`,
  )

  const dailyMap = new Map()
  for (const row of npmDl.downloads || []) {
    dailyMap.set(row.day, { date: row.day, npm: row.downloads || 0, mirror: 0 })
  }
  for (const row of mirrorDl.downloads || []) {
    const cur = dailyMap.get(row.day) || { date: row.day, npm: 0, mirror: 0 }
    cur.mirror = row.downloads || 0
    dailyMap.set(row.day, cur)
  }
  const dailyDownloads = [...dailyMap.values()]
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((d) => ({ ...d, total: d.npm + d.mirror }))

  const monthlyDownloads = {}
  let npmTotal = 0
  let mirrorTotal = 0
  for (const d of dailyDownloads) {
    npmTotal += d.npm
    mirrorTotal += d.mirror
    const m = d.date.slice(0, 7)
    monthlyDownloads[m] ||= { npm: 0, mirror: 0, total: 0 }
    monthlyDownloads[m].npm += d.npm
    monthlyDownloads[m].mirror += d.mirror
    monthlyDownloads[m].total += d.total
  }
  const combinedTotal = npmTotal + mirrorTotal

  console.log('[5/6] Downloading official DSH brand assets & extracting publisher logo...')
  const officialFiles = [
    { remote: 'apps/desktop/resources/icon.svg', local: 'dsh-icon.svg' },
    { remote: 'apps/web/public/favicon.svg', local: 'dsh-favicon.svg' },
    { remote: 'apps/desktop/renderer/assets/welcome-brand.svg', local: 'dsh-welcome-brand.svg' },
    { remote: 'packages/client/ui-chat/src/client/assets/running-whale@2x.png', local: 'running-whale.png' },
  ]
  const downloadedAssets = []
  for (const item of officialFiles) {
    const rawUrl = `https://raw.githubusercontent.com/${REPO}/${repo.default_branch || 'master'}/${item.remote}`
    const buf = await fetchBuffer(rawUrl, GH_TOKEN ? { Authorization: `Bearer ${GH_TOKEN}` } : {})
    const dest = path.join(OUT_ASSETS_DIR, item.local)
    await writeFile(dest, buf)
    downloadedAssets.push({ file: item.local, bytes: buf.length, source: rawUrl })
  }

  // Extract dsh-market-pro SVG logo from data/dsh-market-index.json
  const marketIndex = JSON.parse(await readFile(path.join(ROOT, 'data', 'dsh-market-index.json'), 'utf8'))
  const marketProEntry = (marketIndex.plugins || []).find((p) => p.name === 'dsh-market-pro')
  if (!marketProEntry?.icon) throw new Error('dsh-market-pro icon not found in data/dsh-market-index.json')
  const b64Match = /^data:image\/svg\+xml;base64,(.+)$/.exec(marketProEntry.icon)
  if (!b64Match) throw new Error(`Unexpected dsh-market-pro icon format: ${marketProEntry.icon.slice(0, 40)}`)
  const marketProSvg = Buffer.from(b64Match[1], 'base64')
  await writeFile(path.join(OUT_ASSETS_DIR, 'dsh-market-pro.svg'), marketProSvg)
  downloadedAssets.push({ file: 'dsh-market-pro.svg', bytes: marketProSvg.length, source: 'data/dsh-market-index.json' })

  console.log('[6/6] Writing official-dsh-2026.json...')
  const payload = {
    schema_version: 1,
    fetched_at: new Date().toISOString(),
    cutoff_date: '2026-12-31',
    download_window: { start: WINDOW_START, end: WINDOW_END },
    repository: {
      full_name: repo.full_name,
      html_url: repo.html_url,
      description: repo.description,
      created_at: repo.created_at,
      pushed_at: repo.pushed_at,
      stargazers_count: repo.stargazers_count,
      forks_count: repo.forks_count,
      subscribers_count: repo.subscribers_count,
      language: repo.language,
      license: repo.license?.spdx_id || null,
      topics: repo.topics || [],
      has_issues: repo.has_issues,
      has_discussions: repo.has_discussions,
      default_branch: repo.default_branch,
      size_kb: repo.size,
    },
    commits_summary: {
      total_commits: totalCommits,
      first_commit: firstCommits[0]
        ? {
          sha: firstCommits[0].sha,
          date: firstCommits[0].commit?.author?.date,
          message: (firstCommits[0].commit?.message || '').split('\n')[0],
        }
        : null,
      latest_commit: latestCommits[0]
        ? {
          sha: latestCommits[0].sha,
          date: latestCommits[0].commit?.author?.date,
          message: (latestCommits[0].commit?.message || '').split('\n')[0],
        }
        : null,
      pre_release_commits_from_activity: preReleaseCommits,
      post_release_commits_from_activity: postReleaseCommits,
      peak_week: peakWeek ? { week_start: peakWeek.week_start, total: peakWeek.total } : null,
      weekly_commit_activity: weeklyActivity,
      daily_commits: dailyCommits,
      punch_card_utc: Array.isArray(rawPunch) ? rawPunch : [],
      punch_card_cst: punchCardCst,
      by_hour_cst: byHourCst,
      by_dow_cst: byDowCst,
    },
    contributors: {
      total_count: rawContributors.length,
      total_attributed_commits: totalContribCommits,
      top3_share_pct: Number((top3Share * 100).toFixed(1)),
      top10_share_pct: Number((top10Share * 100).toFixed(1)),
      top15: rawContributors.slice(0, 15).map((c) => ({
        login: c.login,
        contributions: c.contributions,
        share_pct: totalContribCommits > 0 ? Number(((c.contributions / totalContribCommits) * 100).toFixed(2)) : 0,
      })),
    },
    releases: {
      total_count: releasesSorted.length,
      by_month: releasesByMonth,
      avg_interval_days: avgReleaseIntervalDays,
      items: releasesSorted.map((r) => ({
        tag_name: r.tag_name,
        name: r.name,
        published_at: r.published_at || r.created_at,
        prerelease: Boolean(r.prerelease),
        highlights: extractHighlights(r.body),
        body_excerpt: (r.body || '').slice(0, 1500),
      })),
    },
    npm_package: {
      name: NPM_PKG,
      created_at: npmTimes.created || null,
      modified_at: npmTimes.modified || null,
      dist_tags: npmReg['dist-tags'] || {},
      version_count: npmVersions.length,
      versions: npmVersions,
      npm_total: npmTotal,
      mirror_total: mirrorTotal,
      combined_total: combinedTotal,
      mirror_share_pct: combinedTotal > 0 ? Number(((mirrorTotal / combinedTotal) * 100).toFixed(2)) : 0,
      monthly_downloads: monthlyDownloads,
      daily_downloads: dailyDownloads,
    },
    assets: downloadedAssets,
  }

  await writeFile(OUT_JSON, JSON.stringify(payload, null, 2) + '\n', 'utf8')
  console.log('Done:', {
    totalCommits,
    weeklyCount: weeklyActivity.length,
    punchCardCstLen: punchCardCst.length,
    contributors: rawContributors.length,
    releases: releasesSorted.length,
    npmVersions: npmVersions.length,
    combinedTotal,
    assets: downloadedAssets.map((a) => `${a.file}(${a.bytes}B)`),
  })
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
