#!/usr/bin/env node
// Extract and freeze local Logo assets for all 2026 DSH Annual Report award winners,
// nominees, and winning builders into reports/2026/assets/logos/ and logo-manifest.json.
import { execSync } from 'node:child_process'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

const ROOT = process.cwd()
const DATA_DIR = path.join(ROOT, 'reports', '2026', 'data')
const OUT_DIR = path.join(ROOT, 'reports', '2026', 'assets', 'logos')
const OUT_MANIFEST = path.join(DATA_DIR, 'logo-manifest.json')

const CATEGORY_COLORS = {
  'ui-experience': '#2563EB',
  'agents-workflows': '#0D9488',
  'developer-tools': '#334155',
  'media-vision': '#7C3AED',
  'integrations-sharing': '#0284C7',
  'knowledge-research': '#059669',
  'multi-agents': '#D97706',
  'ecosystem-resources': '#4F46E5',
  'web-browser': '#0891B2',
  'utilities': '#475569',
  builders: '#B45309',
}

function getGhToken() {
  try {
    return execSync('gh auth token', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim()
  } catch {
    return process.env.GITHUB_TOKEN || process.env.GH_TOKEN || ''
  }
}

const GH_TOKEN = getGhToken()
const HEADERS = {
  'User-Agent': 'dsh-annual-report-2026-logos',
  ...(GH_TOKEN ? { Authorization: `Bearer ${GH_TOKEN}` } : {}),
}

function extFromMime(mime) {
  if (mime.includes('svg')) return 'svg'
  if (mime.includes('webp')) return 'webp'
  if (mime.includes('png')) return 'png'
  if (mime.includes('jpeg') || mime.includes('jpg')) return 'jpg'
  return 'png'
}

function safeFileBase(key) {
  return key.toLowerCase().replace(/[^a-z0-9._-]+/g, '__')
}

function makeFallbackSvg(label, color) {
  const clean = String(label || 'D').replace(/[^A-Za-z0-9\u4e00-\u9fff]/g, '')
  const glyph = (clean.slice(0, 2) || 'D').toUpperCase()
  const fs = glyph.length === 1 ? 44 : 32
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96">` +
    `<rect width="96" height="96" rx="20" fill="${color}"/>` +
    `<text x="48" y="50" text-anchor="middle" dominant-baseline="central" font-family="Noto Sans SC, sans-serif" font-weight="700" font-size="${fs}" fill="#FFFFFF">${glyph}</text>` +
    `</svg>`,
    'utf8',
  )
}

function decodeDataUri(uri) {
  const m = /^data:([^;,]+);base64,(.+)$/i.exec(uri)
  if (!m) return null
  return { mime: m[1].toLowerCase(), buffer: Buffer.from(m[2], 'base64') }
}

async function tryFetchBuffer(url, headers = {}) {
  try {
    const res = await fetch(url, { headers, signal: AbortSignal.timeout(12_000), redirect: 'follow' })
    if (!res.ok) {
      await res.body?.cancel?.()
      return null
    }
    const ct = (res.headers.get('content-type') || '').toLowerCase()
    if (ct.includes('text/html') || ct.includes('application/json')) {
      await res.body?.cancel?.()
      return null
    }
    const buf = Buffer.from(await res.arrayBuffer())
    if (buf.length < 200) return null
    let mime = 'image/png'
    if (ct.includes('svg') || url.endsWith('.svg')) mime = 'image/svg+xml'
    else if (ct.includes('webp') || url.endsWith('.webp')) mime = 'image/webp'
    else if (ct.includes('jpeg') || ct.includes('jpg')) mime = 'image/jpeg'
    else if (ct.includes('png') || url.endsWith('.png')) mime = 'image/png'
    // Basic sanity check for SVG text
    if (mime === 'image/svg+xml' && !buf.toString('utf8', 0, 256).includes('<svg')) return null
    return { mime, buffer: buf }
  } catch {
    return null
  }
}

async function probeRepoIcon(fullName) {
  const candidates = [
    'icon.svg', 'icon.png', 'logo.svg', 'logo.png',
    'assets/icon.svg', 'assets/icon.png', 'assets/logo.svg', 'assets/logo.png',
    'docs/icon.png', 'docs/logo.png',
  ]
  for (const branch of ['main', 'master']) {
    for (const rel of candidates) {
      const url = `https://raw.githubusercontent.com/${fullName}/${branch}/${rel}`
      const hit = await tryFetchBuffer(url, HEADERS)
      if (hit) return { ...hit, source_type: `repo:${branch}/${rel}`, source_url: url }
    }
  }
  return null
}

async function fetchOwnerAvatar(owner) {
  const url = `https://avatars.githubusercontent.com/${owner}?s=160`
  const hit = await tryFetchBuffer(url, { 'User-Agent': HEADERS['User-Agent'] })
  if (hit) return { ...hit, source_type: 'github-avatar', source_url: url }
  return null
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true })
  const [slate, marketIndex, ecoData] = await Promise.all([
    readFile(path.join(DATA_DIR, 'awards-slate.json'), 'utf8').then(JSON.parse),
    readFile(path.join(ROOT, 'data', 'dsh-market-index.json'), 'utf8').then(JSON.parse),
    readFile(path.join(ROOT, 'data', 'ecosystem.json'), 'utf8').then(JSON.parse),
  ])

  const indexIconByRepo = new Map()
  for (const p of marketIndex.plugins || []) {
    const m = /github\.com\/([^/\s]+\/[^/\s#?]+)/i.exec(p.repository?.url || '')
    if (!m || !p.icon) continue
    const slug = m[1].replace(/\.git$/i, '').toLowerCase()
    if (!indexIconByRepo.has(slug)) indexIconByRepo.set(slug, p.icon)
  }

  const ecoIconByRepo = new Map()
  for (const e of ecoData.entries || []) {
    if (e.icon) ecoIconByRepo.set(e.full_name.toLowerCase(), e.icon)
  }

  // Gather unique targets (repos + builders)
  const repoTargets = new Map()
  const builderTargets = new Set()
  for (const aw of slate.awards) {
    if (aw.track === 'builders') {
      for (const b of [...aw.winners, ...aw.nominees]) builderTargets.add(b.owner)
      continue
    }
    for (const item of [...aw.winners, ...aw.nominees]) {
      const lower = item.full_name.toLowerCase()
      if (!repoTargets.has(lower)) {
        repoTargets.set(lower, {
          full_name: item.full_name,
          owner: item.owner,
          category: item.category,
          is_winner: item.role === 'winner',
        })
      } else if (item.role === 'winner') {
        repoTargets.get(lower).is_winner = true
      }
    }
  }

  const manifest = {
    schema_version: 1,
    generated_at: new Date().toISOString(),
    repos: {},
    builders: {},
  }

  const ownerAvatarCache = new Map()
  async function getAvatarCached(owner) {
    const k = owner.toLowerCase()
    if (!ownerAvatarCache.has(k)) {
      ownerAvatarCache.set(k, await fetchOwnerAvatar(owner))
    }
    return ownerAvatarCache.get(k)
  }

  // Process repos with bounded concurrency
  const repoList = [...repoTargets.values()]
  let cursor = 0
  let stats = { index: 0, eco: 0, probed: 0, avatar: 0, fallback: 0 }
  await Promise.all(Array.from({ length: 6 }, async () => {
    while (cursor < repoList.length) {
      const t = repoList[cursor]
      cursor += 1
      const lower = t.full_name.toLowerCase()
      let asset = null

      const idxUri = indexIconByRepo.get(lower)
      if (idxUri) {
        const decoded = decodeDataUri(idxUri)
        if (decoded && decoded.buffer.length >= 200) {
          asset = { ...decoded, source_type: 'market-index-embedded' }
          stats.index += 1
        }
      }
      if (!asset && ecoIconByRepo.has(lower)) {
        const hit = await tryFetchBuffer(ecoIconByRepo.get(lower), HEADERS)
        if (hit) {
          asset = { ...hit, source_type: 'ecosystem-icon-url' }
          stats.eco += 1
        }
      }
      if (!asset && t.is_winner) {
        const probed = await probeRepoIcon(t.full_name)
        if (probed) {
          asset = probed
          stats.probed += 1
        }
      }
      if (!asset) {
        const av = await getAvatarCached(t.owner)
        if (av) {
          asset = av
          stats.avatar += 1
        }
      }
      if (!asset) {
        const repoPart = t.full_name.split('/')[1] || t.full_name
        asset = {
          mime: 'image/svg+xml',
          buffer: makeFallbackSvg(repoPart.replace(/^dsh-/i, ''), CATEGORY_COLORS[t.category] || '#2563EB'),
          source_type: 'generated-fallback-svg',
        }
        stats.fallback += 1
      }

      const ext = extFromMime(asset.mime)
      const fileName = `${safeFileBase(lower)}.${ext}`
      await writeFile(path.join(OUT_DIR, fileName), asset.buffer)
      manifest.repos[lower] = {
        full_name: t.full_name,
        relative_path: `assets/logos/${fileName}`,
        mime: asset.mime,
        bytes: asset.buffer.length,
        source_type: asset.source_type,
        data_uri: `data:${asset.mime};base64,${asset.buffer.toString('base64')}`,
      }
    }
  }))

  // Process builders
  for (const owner of builderTargets) {
    const lower = owner.toLowerCase()
    let asset = await getAvatarCached(owner)
    if (!asset) {
      asset = {
        mime: 'image/svg+xml',
        buffer: makeFallbackSvg(owner, CATEGORY_COLORS.builders),
        source_type: 'generated-fallback-svg',
      }
    }
    const ext = extFromMime(asset.mime)
    const fileName = `builder__${safeFileBase(lower)}.${ext}`
    await writeFile(path.join(OUT_DIR, fileName), asset.buffer)
    manifest.builders[lower] = {
      owner,
      relative_path: `assets/logos/${fileName}`,
      mime: asset.mime,
      bytes: asset.buffer.length,
      source_type: asset.source_type,
      data_uri: `data:${asset.mime};base64,${asset.buffer.toString('base64')}`,
    }
  }

  await writeFile(OUT_MANIFEST, JSON.stringify(manifest, null, 2) + '\n', 'utf8')
  console.log('logo-manifest.json written:', {
    repos: Object.keys(manifest.repos).length,
    builders: Object.keys(manifest.builders).length,
    stats,
  })
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
