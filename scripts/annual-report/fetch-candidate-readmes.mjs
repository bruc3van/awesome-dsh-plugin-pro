#!/usr/bin/env node
// Fetch README snippets, package.json / plugin manifests, and recent commit summaries
// for shortlisted award candidates into Temp/annual-report-2026/candidate-dossiers/.
import { execSync } from 'node:child_process'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'

const ROOT = process.cwd()
const CANDIDATES_JSON = path.join(ROOT, 'reports', '2026', 'data', 'awards-candidates.json')
const OUT_DIR = path.join(ROOT, 'Temp', 'annual-report-2026', 'candidate-dossiers')

function getGhToken() {
  try {
    return execSync('gh auth token', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim()
  } catch {
    return process.env.GITHUB_TOKEN || process.env.GH_TOKEN || ''
  }
}

const GH_TOKEN = getGhToken()
const HEADERS = {
  'User-Agent': 'dsh-annual-report-2026-dossier',
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
  ...(GH_TOKEN ? { Authorization: `Bearer ${GH_TOKEN}` } : {}),
}

async function ghGet(apiPath) {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const res = await fetch(`https://api.github.com/${apiPath}`, {
      headers: HEADERS,
      signal: AbortSignal.timeout(20_000),
    })
    if (res.status === 404) {
      await res.body?.cancel?.()
      return null
    }
    if ((res.status === 403 || res.status === 429 || res.status >= 500) && attempt < 2) {
      await res.body?.cancel?.()
      await delay(2000 * (attempt + 1))
      continue
    }
    if (!res.ok) {
      await res.body?.cancel?.()
      return null
    }
    return res.json()
  }
  return null
}

function decodeB64Content(obj) {
  if (!obj?.content) return ''
  try {
    return Buffer.from(obj.content, 'base64').toString('utf8')
  } catch {
    return ''
  }
}

async function fetchOne(fullName) {
  const [readmeObj, pkgObj, commitsArr, treeArr] = await Promise.all([
    ghGet(`repos/${fullName}/readme`),
    ghGet(`repos/${fullName}/contents/package.json`),
    ghGet(`repos/${fullName}/commits?per_page=10`),
    ghGet(`repos/${fullName}/contents`),
  ])
  const readmeText = decodeB64Content(readmeObj).slice(0, 6000)
  let pkgSummary = null
  const pkgRaw = decodeB64Content(pkgObj)
  if (pkgRaw) {
    try {
      const p = JSON.parse(pkgRaw)
      pkgSummary = {
        name: p.name || null,
        version: p.version || null,
        description: p.description || null,
        engines: p.engines || null,
        dsh: p.dsh || p.cordis || null,
        keywords: Array.isArray(p.keywords) ? p.keywords.slice(0, 12) : [],
        dependencies_count: Object.keys(p.dependencies || {}).length,
        has_scripts: Object.keys(p.scripts || {}),
      }
    } catch {
      pkgSummary = { parse_error: true }
    }
  }
  const commits = Array.isArray(commitsArr)
    ? commitsArr.map((c) => ({
      date: (c.commit?.author?.date || '').slice(0, 10),
      message: (c.commit?.message || '').split('\n')[0].slice(0, 120),
    }))
    : []
  const topFiles = Array.isArray(treeArr) ? treeArr.map((f) => `${f.type === 'dir' ? 'd:' : ''}${f.name}`).slice(0, 35) : []

  return {
    full_name: fullName,
    fetched_at: new Date().toISOString(),
    top_files: topFiles,
    package_json: pkgSummary,
    recent_commits: commits,
    readme_excerpt: readmeText,
  }
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true })
  const data = JSON.parse(await readFile(CANDIDATES_JSON, 'utf8'))
  const shortlist = data.unique_shortlist_repos || []
  console.log(`Fetching README & source dossiers for ${shortlist.length} shortlisted candidates...`)

  let cursor = 0
  let ok = 0
  const index = []
  const workers = Array.from({ length: 6 }, async () => {
    while (cursor < shortlist.length) {
      const i = cursor
      cursor += 1
      const item = shortlist[i]
      const safeName = item.full_name.replace('/', '__') + '.json'
      const destPath = path.join(OUT_DIR, safeName)
      let dossier
      try {
        dossier = JSON.parse(await readFile(destPath, 'utf8'))
      } catch {
        dossier = await fetchOne(item.full_name)
        await writeFile(destPath, JSON.stringify(dossier, null, 2) + '\n', 'utf8')
      }
      ok += 1
      index.push({
        full_name: item.full_name,
        awards: item.awards,
        file: safeName,
        has_readme: dossier.readme_excerpt.length > 0,
        has_pkg: Boolean(dossier.package_json),
        pkg_name: dossier.package_json?.name || null,
        pkg_version: dossier.package_json?.version || null,
        engines: dossier.package_json?.engines || null,
        commits_count_sample: dossier.recent_commits.length,
        latest_commit_date: dossier.recent_commits[0]?.date || null,
      })
      if (ok % 15 === 0) console.log(`  Fetched ${ok}/${shortlist.length}...`)
    }
  })
  await Promise.all(workers)
  index.sort((a, b) => a.full_name.localeCompare(b.full_name))
  await writeFile(path.join(OUT_DIR, '_index.json'), JSON.stringify(index, null, 2) + '\n', 'utf8')
  console.log(`Done: ${ok} dossiers written to ${OUT_DIR}`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
