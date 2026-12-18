// One delivery snapshot for the standalone market: the reviewed repository
// catalog after every market exclusion, and the exact published subscription
// plugin list. Each row states its install_status (command / manual / none)
// so a consumer can separate an installable plugin from a catalog-only
// repository without re-deriving it, and a repository that publishes a
// subscription plugin borrows that plugin's title and copy instead of its
// repository blurb.
import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { catalogRepositories, loadState } from './render.mjs'
import { buildEntry, categoryForRepo, cleanText, marketBlockedRepoNames, TEXT_LIMITS } from './market-pool.mjs'
import { packagesBlockFor } from './market-wire.mjs'
import {
  extractDuplicateNpmPackages,
  extractNpmPackageName,
  extractRepoNpmPackages,
  resolveRepoNpmDownloads,
} from './fetch-npm-downloads.mjs'

const localized = (value) => (typeof value === 'string' ? value : '')
const ADDED_DAY_PATTERN = /^\d{4}-\d{2}-\d{2}$/
const REPO_SLUG_PATTERN = /^[A-Za-z0-9._-]+\/[A-Za-z0-9._-]+$/
const ECOSYSTEM_CATEGORY_ID_PATTERN = /^[a-z0-9][a-z0-9-]{0,31}$/

function safeHttpsUrl(value) {
  if (typeof value !== 'string') return ''
  const trimmed = value.trim()
  if (!trimmed) return ''
  try {
    const parsed = new URL(trimmed)
    return parsed.protocol === 'https:' && parsed.hostname !== '' && !parsed.username && !parsed.password
      ? parsed.toString()
      : ''
  } catch {
    return ''
  }
}

function ecosystemBlockFor(ecosystem, snapshotRepos) {
  if (ecosystem === null || typeof ecosystem !== 'object' || Array.isArray(ecosystem)) return undefined
  if (!Array.isArray(ecosystem.categories) || ecosystem.categories.length === 0) return undefined
  if (!Array.isArray(ecosystem.entries) || ecosystem.entries.length === 0) return undefined
  const categoryIds = new Set()
  const categories = []
  for (const cat of ecosystem.categories) {
    const id = typeof cat?.id === 'string' ? cat.id.trim() : ''
    if (!ECOSYSTEM_CATEGORY_ID_PATTERN.test(id) || categoryIds.has(id)) {
      throw new Error(`ecosystem category ${JSON.stringify(id)} is invalid or duplicated`)
    }
    const zh = cleanText(cat?.zh, TEXT_LIMITS.title)
    const en = cleanText(cat?.en, TEXT_LIMITS.title)
    if (!zh || !en) throw new Error(`ecosystem category ${id} must have zh and en labels`)
    categoryIds.add(id)
    categories.push({ id, zh, en })
  }
  const repoByLower = new Map(
    (Array.isArray(snapshotRepos) ? snapshotRepos : [])
      .filter((repo) => typeof repo?.full_name === 'string')
      .map((repo) => [repo.full_name.toLowerCase(), repo]),
  )
  const seen = new Set()
  const entries = []
  for (const entry of ecosystem.entries) {
    const fullName = typeof entry?.full_name === 'string' ? entry.full_name.trim() : ''
    if (!REPO_SLUG_PATTERN.test(fullName) || seen.has(fullName.toLowerCase())) {
      throw new Error(`ecosystem entry ${JSON.stringify(fullName)} is invalid or duplicated`)
    }
    seen.add(fullName.toLowerCase())
    const category = typeof entry?.category === 'string' ? entry.category.trim() : ''
    if (!categoryIds.has(category)) {
      throw new Error(`ecosystem entry ${fullName} references unknown category ${JSON.stringify(category)}`)
    }
    const roleZh = cleanText(entry?.role_zh, TEXT_LIMITS.title)
    const roleEn = cleanText(entry?.role_en, TEXT_LIMITS.title)
    const summaryZh = cleanText(entry?.summary_zh, TEXT_LIMITS.description)
    const summaryEn = cleanText(entry?.summary_en, TEXT_LIMITS.description)
    if (!roleZh || !roleEn) throw new Error(`ecosystem entry ${fullName} must have role_zh and role_en`)
    if (!summaryZh || !summaryEn) throw new Error(`ecosystem entry ${fullName} must have summary_zh and summary_en`)
    const snapshot = repoByLower.get(fullName.toLowerCase())
    const name = cleanText(entry?.name, TEXT_LIMITS.title) || fullName.split('/')[1]
    const stars = Number.isSafeInteger(snapshot?.stargazers_count) && snapshot.stargazers_count >= 0
      ? snapshot.stargazers_count
      : (Number.isSafeInteger(entry?.stars) && entry.stars >= 0 ? entry.stars : 0)
    const license = cleanText(snapshot?.license, 40) || cleanText(entry?.license, 40)
    const language = cleanText(snapshot?.language, 40) || cleanText(entry?.language, 40)
    const pushedAt = approvedDayOf(snapshot?.pushed_at) || approvedDayOf(entry?.pushed_at)
    if (typeof entry.homepage === 'string' && entry.homepage.trim() !== '' && !safeHttpsUrl(entry.homepage)) {
      throw new Error(`ecosystem entry ${fullName} has invalid https homepage ${JSON.stringify(entry.homepage)}`)
    }
    const icon = safeHttpsUrl(entry.icon)
    if (entry.icon !== undefined && !icon) {
      throw new Error(`ecosystem entry ${fullName} has invalid https icon ${JSON.stringify(entry.icon)}`)
    }
    // Live repo stats come from the daily snapshot, while an explicit curated homepage wins so entries can deep-link product docs.
    const homepage = safeHttpsUrl(entry?.homepage) || safeHttpsUrl(snapshot?.homepage)
    const platforms = Array.isArray(entry?.platforms)
      ? [...new Set(entry.platforms.map((item) => cleanText(item, 24)).filter(Boolean))].slice(0, 8)
      : []
    const archived = Boolean(snapshot?.archived ?? entry?.archived)
    const disabled = Boolean(snapshot?.disabled ?? entry?.disabled)
    let notice
    if (entry?.notice !== undefined && entry?.notice !== null) {
      const level = entry.notice.level === 'warning' || entry.notice.level === 'info' ? entry.notice.level : ''
      const noticeZh = cleanText(entry.notice.zh, TEXT_LIMITS.description)
      const noticeEn = cleanText(entry.notice.en, TEXT_LIMITS.description)
      if (!level || !noticeZh || !noticeEn) {
        throw new Error(`ecosystem entry ${fullName} has invalid notice`)
      }
      notice = { level, zh: noticeZh, en: noticeEn }
    }
    entries.push({
      full_name: fullName,
      name,
      category,
      role_zh: roleZh,
      role_en: roleEn,
      summary_zh: summaryZh,
      summary_en: summaryEn,
      stars,
      ...(license ? { license } : {}),
      ...(language ? { language } : {}),
      ...(pushedAt ? { pushed_at: pushedAt } : {}),
      ...(homepage ? { homepage } : {}),
      ...(icon ? { icon } : {}),
      ...(platforms.length > 0 ? { platforms } : {}),
      ...(archived ? { archived: true } : {}),
      ...(disabled ? { disabled: true } : {}),
      ...(notice ? { notice } : {}),
    })
  }
  return {
    schema_version: 1,
    title_zh: cleanText(ecosystem.title_zh, TEXT_LIMITS.title),
    title_en: cleanText(ecosystem.title_en, TEXT_LIMITS.title),
    updated_at: cleanText(ecosystem.updated_at, 30),
    categories,
    entries,
  }
}

function approvedDayOf(value) {
  if (typeof value !== 'string') return ''
  const day = value.trim().slice(0, 10)
  return ADDED_DAY_PATTERN.test(day) ? day : ''
}

// The wire status of one row's install target: a paste-ready command target,
// a hand-written manual note, or nothing at all (catalog-only).
function installStatusOf(record) {
  if (record === undefined) return 'none'
  return record.install_mode === 'manual' ? 'manual' : 'command'
}

/**
 * The editorial shortlist data/featured.json stays hand-maintained; the
 * catalog carries it so the picks survive the schema-2 retirement and a future
 * client can render a real editor's-picks shelf (the subscription is the
 * published set, not a curated shortlist).
 */
function featuredBlockFor(featured) {
  if (featured === null || typeof featured !== 'object' || Array.isArray(featured)) return undefined
  if (!Array.isArray(featured.entries) || featured.entries.length === 0) return undefined
  const seen = new Set()
  const entries = []
  for (const entry of featured.entries) {
    const fullName = typeof entry?.full_name === 'string' ? entry.full_name : ''
    if (!/^[A-Za-z0-9._-]+\/[A-Za-z0-9._-]+$/.test(fullName) || seen.has(fullName)) {
      throw new Error(`featured entry ${JSON.stringify(fullName)} is invalid or duplicated`)
    }
    seen.add(fullName)
    const description = cleanText(entry.description, TEXT_LIMITS.description)
    if (description === '') throw new Error(`featured entry ${fullName} has no description`)
    entries.push({ full_name: fullName, description })
  }
  return {
    schema_version: 1,
    title_zh: cleanText(featured.title_zh, TEXT_LIMITS.title),
    title_en: cleanText(featured.title_en, TEXT_LIMITS.title),
    updated_at: cleanText(featured.updated_at, 30),
    entries,
  }
}

export function buildSafeMarketCatalog(state, packages, index, report, indexRaw, featured = null, npmDownloads = null, ecosystem = null) {
  const subscriptionSha256 = createHash('sha256').update(indexRaw).digest('hex')
  if (index.format !== 1 || !index.plugins?.length || report.indexSha256 !== subscriptionSha256
    || report.included !== index.plugins.length || report.fetchFailures !== 0)
    throw new Error('Subscription index and its validated publication report do not match')
  const mappings = new Map(Object.entries(packages.entries).map(([name, record]) => [name.toLowerCase(), record]))
  const searchByRepo = new Map()
  const iconsByRepo = new Map()
  const pluginsByRepo = new Map()
  const subNpmPackagesByRepo = new Map()
  const subNpmOwnerByPackage = new Map()
  for (const plugin of index.plugins) {
    const match = plugin.repository?.url?.match(/^https:\/\/github\.com\/([^/]+\/[^/#?]+)/i)
    if (!match) continue
    const key = match[1].replace(/\.git$/, '').toLowerCase()
    const words = searchByRepo.get(key) ?? new Set()
    for (const word of [plugin.name, ...Object.values(plugin.title ?? {}), ...(plugin.metadata?.keywords ?? [])]) words.add(word)
    searchByRepo.set(key, words)
    if (plugin.icon && !iconsByRepo.has(key)) iconsByRepo.set(key, plugin.icon)
    if (Array.isArray(plugin.versions) && plugin.versions.some((v) => v?.source?.type === 'npm')) {
      const pkgName = extractNpmPackageName(plugin.name)
      if (pkgName !== null) {
        const set = subNpmPackagesByRepo.get(key) ?? new Set()
        set.add(pkgName)
        subNpmPackagesByRepo.set(key, set)
        if (!subNpmOwnerByPackage.has(pkgName)) subNpmOwnerByPackage.set(pkgName, key)
      }
    }
    // The first plugin of a repository is the one that names its card. A
    // monorepo publishing several plugins still has exactly one row here, and
    // picking in index order keeps the feed byte-stable.
    if (!pluginsByRepo.has(key)) {
      pluginsByRepo.set(key, {
        titleZh: cleanText(localized(plugin.title?.zh), TEXT_LIMITS.title),
        titleEn: cleanText(localized(plugin.title?.en), TEXT_LIMITS.title),
        descriptionZh: cleanText(localized(plugin.description?.zh), TEXT_LIMITS.description),
        descriptionEn: cleanText(localized(plugin.description?.en), TEXT_LIMITS.description),
      })
    }
  }
  const marketBlocked = marketBlockedRepoNames(state.curated)
  const sharedNpmPackages = npmDownloads ? extractDuplicateNpmPackages(packages, index) : null
  const approvedAtByRepo = new Map()
  for (const [slug, value] of Object.entries(state.approved ?? {})) {
    const day = approvedDayOf(value)
    if (day !== '') approvedAtByRepo.set(slug.toLowerCase(), day)
  }
  const entries = []
  const featuredNames = new Set((featured?.entries ?? []).map(entry => entry.full_name.toLowerCase()))
  const mismatches = new Set((report.diagnostics ?? []).filter(issue => issue.code === 'tarball_metadata_mismatch').map(issue => `${issue.name}@${issue.version}`))
  for (const repo of catalogRepositories(state)) {
    const key = repo.full_name.toLowerCase()
    if (marketBlocked.has(key)) continue
    const record = mappings.get(key)
    const block = record && packagesBlockFor(record)
    if (featuredNames.has(key) && block?.mode === 'command') {
      for (const target of block.targets) {
        const manifest = report.featuredManifests?.[target.install]
        if (!manifest) continue
        if (manifest.dshEngine) target.dshEngine = manifest.dshEngine
        if (mismatches.has(`${target.install}@${manifest.version}`)) {
          target.note = [target.note, 'npm 压缩包与注册表元数据不一致，请先核对来源与版本。'].filter(Boolean).join(' ')
        }
      }
    }
    const plugin = pluginsByRepo.get(key)
    const addedAt = approvedAtByRepo.get(key) ?? ''
    const row = buildEntry(repo, categoryForRepo(state.curated, repo))
    const categoryTitle = index.metadata?.categories?.[row.category]?.title
    const titleZh = plugin?.titleZh || plugin?.titleEn || ''
    const titleEn = plugin?.titleEn || plugin?.titleZh || ''
    const repoNpmNames = npmDownloads
      ? [...new Set([...extractRepoNpmPackages(record), ...(subNpmPackagesByRepo.get(key) ?? [])])]
      : []
    const repoDownloads = repoNpmNames.length > 0
      ? resolveRepoNpmDownloads(repoNpmNames, npmDownloads, {
        repoSlug: key,
        packageOwners: subNpmOwnerByPackage,
        sharedPackages: sharedNpmPackages,
      })
      : undefined
    // Schema 3 is the compatibility-shaped intermediate from which schema 4 is
    // projected: repository rows keep their icon/keywords here, while schema 4
    // deduplicates them into the subscription payload. Install mappings are
    // lean in both projections — the client only reads mode/targets.install/
    // profile/note plus prose, and the full evidence stays in packages.json.
    entries.push({
      ...row,
      // A repository that publishes a subscription plugin is a plugin first
      // and a repository second: its card should read "Mole · Computer
      // Cleanup", not "Open-source Mac and PC cleaner".
      ...(plugin?.descriptionZh ? { description: cleanText(plugin.descriptionZh, TEXT_LIMITS.description) } : {}),
      ...(titleZh ? { title_zh: titleZh } : {}),
      ...(titleEn ? { title_en: titleEn } : {}),
      ...(plugin?.descriptionEn ? { description_en: cleanText(plugin.descriptionEn, TEXT_LIMITS.description) } : {}),
      ...(addedAt !== '' ? { added_at: addedAt } : {}),
      ...(repoDownloads !== undefined ? {
        npm_weekly_downloads: repoDownloads.total,
        npm_weekly_downloads_mirror: repoDownloads.mirror,
      } : {}),
      install_status: installStatusOf(record),
      category_zh: categoryTitle?.zh || row.category_zh,
      category_en: categoryTitle?.en || row.category_en,
      ...(iconsByRepo.has(key) ? { icon: iconsByRepo.get(key) } : {}),
      ...(searchByRepo.has(key) ? { keywords: [...searchByRepo.get(key)] } : {}),
      ...(repo.archived ? { archived: true } : {}),
      ...(repo.disabled ? { disabled: true } : {}),
      ...(block ? { packages: block } : {}),
    })
  }
  if (!entries.length) throw new Error('The reviewed repository catalog is empty')
  const featuredBlock = featuredBlockFor(featured)
  const ecosystemBlock = ecosystemBlockFor(ecosystem, state.snapshot?.repositories)
  return {
    schema_version: 3,
    source_fetched_at: state.snapshot.fetched_at,
    source_repo_count: state.snapshot.total_count,
    repository_count: entries.length,
    subscription_sha256: subscriptionSha256,
    subscription_updated_at: report.generatedAt,
    entries,
    ...(featuredBlock === undefined ? {} : { featured: featuredBlock }),
    ...(ecosystemBlock === undefined ? {} : { ecosystem: ecosystemBlock }),
    subscription: index,
  }
}

/**
 * Schema 4 compact projection (`data/market-catalog-v4.json`): dictionary-indexes
 * categories, uses short row keys, omits default values (`install_status: none`,
 * `default_branch: main`, empty language/license), trims `pushed_at` to YYYY-MM-DD,
 * and relies on the embedded `subscription` for plugin icons & keywords. Cuts
 * uncompressed JSON size by >40% to keep plenty of headroom below CDN caps.
 */
export function buildCompactMarketCatalog(catalog) {
  if (catalog?.schema_version !== 3 || !Array.isArray(catalog.entries)) {
    throw new Error('buildCompactMarketCatalog requires a schema-3 catalog')
  }
  const categoryTable = []
  const categoryIndex = new Map()
  const entries = catalog.entries.map((row) => {
    let idx = categoryIndex.get(row.category)
    if (idx === undefined) {
      idx = categoryTable.length
      categoryIndex.set(row.category, idx)
      categoryTable.push([row.category, row.category_zh || row.category, row.category_en || row.category])
    }
    const compact = {
      n: row.full_name,
      d: row.description,
      s: row.stargazers_count,
      c: idx,
    }
    if (row.pushed_at) compact.p = row.pushed_at.slice(0, 10)
    const addedAt = approvedDayOf(row.added_at)
    if (addedAt !== '') compact.a = addedAt
    if (row.language) compact.l = row.language
    if (row.license) compact.lic = row.license
    if (row.default_branch && row.default_branch !== 'main') compact.b = row.default_branch
    if (row.install_status && row.install_status !== 'none') compact.is = row.install_status
    if (row.packages) compact.pkg = row.packages
    if (row.title_zh) compact.tz = row.title_zh
    if (row.title_en) compact.te = row.title_en
    if (row.description_en) compact.de = row.description_en
    if (row.archived) compact.ar = 1
    if (row.disabled) compact.di = 1
    if (Number.isSafeInteger(row.npm_weekly_downloads) && row.npm_weekly_downloads > 0) {
      compact.dw = row.npm_weekly_downloads
      if (
        Number.isSafeInteger(row.npm_weekly_downloads_mirror) &&
        row.npm_weekly_downloads_mirror > 0 &&
        row.npm_weekly_downloads_mirror <= row.npm_weekly_downloads
      ) {
        compact.dm = row.npm_weekly_downloads_mirror
      }
    }
    return compact
  })
  return {
    schema_version: 4,
    source_fetched_at: catalog.source_fetched_at,
    source_repo_count: catalog.source_repo_count,
    repository_count: entries.length,
    subscription_sha256: catalog.subscription_sha256,
    subscription_updated_at: catalog.subscription_updated_at,
    category_table: categoryTable,
    entries,
    ...(catalog.featured === undefined ? {} : { featured: catalog.featured }),
    ...(catalog.ecosystem === undefined ? {} : { ecosystem: catalog.ecosystem }),
    subscription: catalog.subscription,
  }
}

export async function readSafeMarketCatalog(root) {
  const readOptionalJson = async (relPath) => {
    try {
      return JSON.parse(await readFile(new URL(relPath, root), 'utf8'))
    } catch (error) {
      if (error?.code === 'ENOENT') return null
      throw error
    }
  }
  const [state, packages, indexRaw, report, featured, npmDownloads, ecosystem] = await Promise.all([
    loadState(),
    readFile(new URL('data/packages.json', root), 'utf8').then(JSON.parse),
    readFile(new URL('data/dsh-market-index.json', root), 'utf8'),
    readFile(new URL('data/dsh-market-index.report.json', root), 'utf8').then(JSON.parse),
    readOptionalJson('data/featured.json'),
    readOptionalJson('data/npm-downloads.json'),
    readOptionalJson('data/ecosystem.json'),
  ])
  return buildSafeMarketCatalog(state, packages, JSON.parse(indexRaw), report, indexRaw, featured, npmDownloads, ecosystem)
}
