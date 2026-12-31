import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import {
  buildCompactMarketCatalog,
  buildSafeMarketCatalog,
  buildShardedMarketCatalog,
  decodeShardedMarketEntry,
  readSafeMarketCatalog,
  subscriptionBlockedViolations,
  V5_MAX_CHUNK_BYTES,
} from './safe-market-catalog.mjs'
import { marketBlockedRepoNames, SELF_EXCLUDED_REPOS, TEXT_LIMITS } from './market-pool.mjs'
import { catalogRepositories, loadState } from './render.mjs'

const root = new URL('../', import.meta.url)

test('delivery applies every market exclusion and preserves subscription order', async () => {
  const [catalog, state, raw] = await Promise.all([
    readSafeMarketCatalog(root), loadState(), readFile(new URL('data/dsh-market-index.json', root), 'utf8'),
  ])
  const index = JSON.parse(raw)
  const blocked = marketBlockedRepoNames(state.curated)
  const reviewed = catalogRepositories(state)
  const expected = reviewed.filter(repo => !blocked.has(repo.full_name.toLowerCase()))
  assert.deepEqual(catalog.entries.map(row => row.full_name), expected.map(repo => repo.full_name))
  assert.equal(catalog.repository_count, expected.length)
  assert.deepEqual(catalog.subscription, index)
  for (const flag of ['archived', 'disabled']) {
    assert.deepEqual(catalog.entries.filter(row => row[flag]).map(row => row.full_name),
      expected.filter(repo => repo[flag]).map(repo => repo.full_name))
  }

  const deliveredNames = new Set(catalog.entries.map(row => row.full_name))
  // Market-class, non-plugin shells, giveaway/broken repos and self-excluded
  // repositories never reach the market.
  for (const name of [
    'dsh-market/dsh-market',
    'dataelement/dsh-desktop',
    'CSlawyer1985/dsh-desktop',
    'shutongX/dsh-plugins-index',
    'Ebony-Vinyl/dsh-our-free-model',
    'yjh051108/dsh-routing-suite',
    'alchaincyf/nuwa-skill',
    ...SELF_EXCLUDED_REPOS,
  ]) {
    assert.ok(!deliveredNames.has(name), `${name} is excluded from the market`)
  }
  // leaderboard_exclusions only governs the Star board: genuine DSH plugins
  // kept off the board due to pre-existing/cross-host stars stay available in
  // the market catalog unless they are also in market_exclusions.
  for (const name of [
    'tw93/Mole',
    'reactive-resume/reactive-resume',
  ]) {
    assert.ok(deliveredNames.has(name), `${name} is board-only excluded and should remain available in the market`)
  }
  for (const [name, reason] of Object.entries(state.curated.market_exclusions)) {
    assert.ok(!deliveredNames.has(name), `${name} is in market_exclusions (${reason})`)
  }

  assert.ok(catalog.subscription.plugins.some(plugin => plugin.name === 'dsh-vision-bridge-zh'))
  const monorepo = index.plugins.find(plugin => index.plugins.some(other => other !== plugin && other.repository?.url && other.repository.url === plugin.repository?.url))
  assert.ok(monorepo, 'real data must exercise distinct packages from one repository')
  assert.ok(index.plugins.some(plugin => !plugin.repository), 'npm-only plugins are not dropped')
  // Schema 3 keeps the row shape released clients (dsh-market-pro <= 1.2.4) read.
  assert.ok(catalog.entries.some(row => row.keywords?.includes(monorepo.name)), 'subscription package names are searchable from the repository catalog')
  assert.ok(catalog.entries.some(row => row.icon), 'repository cards borrow their published plugin icon when available')
  assert.ok(catalog.entries.every(row => Number.isInteger(row.id)), 'schema-3 rows keep their repository id')

  const approvedByLower = new Map(
    Object.entries(state.approved).map(([slug, date]) => [slug.toLowerCase(), String(date).trim().slice(0, 10)]),
  )
  assert.ok(catalog.entries.every(row => /^\d{4}-\d{2}-\d{2}$/.test(row.added_at ?? '') && row.added_at === approvedByLower.get(row.full_name.toLowerCase())),
    'schema 3 carries validated added_at matching data/approved.json')

  // Verify schema-4 compact projection stays lossless and dramatically smaller.
  const compact = buildCompactMarketCatalog(catalog)
  assert.equal(compact.schema_version, 4)
  assert.equal(compact.entries.length, catalog.entries.length)
  assert.ok(compact.category_table.length > 0)
  assert.equal(compact.entries[0].n, catalog.entries[0].full_name)
  assert.ok(compact.entries.every((row, i) => row.a === catalog.entries[i].added_at), 'schema 4 preserves added_at as compact key a')
  assert.ok(compact.entries.every(row => row.icon === undefined && row.keywords === undefined), 'schema 4 leaves icons/keywords on subscription.plugins only')
  assert.ok(Buffer.byteLength(JSON.stringify(compact)) < Buffer.byteLength(JSON.stringify(catalog)) * 0.8)
})

test('every row carries an install_status consistent with its packages block', async () => {
  const catalog = await readSafeMarketCatalog(root)
  const byName = new Map(catalog.entries.map(row => [row.full_name.toLowerCase(), row]))
  const counts = { command: 0, manual: 0, none: 0 }
  for (const row of catalog.entries) {
    assert.ok(row.install_status === 'command' || row.install_status === 'manual' || row.install_status === 'none',
      `${row.full_name}: install_status ${JSON.stringify(row.install_status)}`)
    counts[row.install_status] += 1
    if (row.packages === undefined) assert.equal(row.install_status, 'none', `${row.full_name}: packages missing but status is ${row.install_status}`)
    else {
      assert.equal(row.packages.mode, row.install_status, `${row.full_name}: packages.mode ${row.packages.mode} vs ${row.install_status}`)
      assert.equal(row.packages.verification, undefined, `${row.full_name}: verification evidence belongs in packages.json, not catalog rows`)
      if (row.install_status === 'command') {
        assert.ok(row.packages.targets.length > 0, `${row.full_name}: command mode without targets`)
        for (const target of row.packages.targets) {
          assert.equal(target.source, undefined, `${row.full_name}: target source belongs in packages.json, not catalog rows`)
          assert.equal(target.command, undefined, `${row.full_name}: target command belongs in packages.json, not catalog rows`)
          assert.equal(typeof target.install, 'string', `${row.full_name}: target install must survive slimming`)
          assert.equal(typeof target.profile, 'string', `${row.full_name}: target profile must survive slimming`)
        }
      }
    }
    for (const field of ['title_zh', 'title_en', 'description_en']) {
      if (row[field] === undefined) continue
      assert.equal(typeof row[field], 'string', `${row.full_name}: ${field} must be a string`)
      assert.equal(row[field], row[field].replace(/\s+/g, ' ').trim(), `${row.full_name}: ${field} must be folded`)
      const limit = field === 'description_en' ? TEXT_LIMITS.description : TEXT_LIMITS.title
      assert.ok([...row[field]].length <= limit, `${row.full_name}: ${field} exceeds ${limit} code points`)
    }
  }
  assert.ok(counts.command > 1000, `expected a real installable set, got ${counts.command} command rows`)
  assert.ok(counts.none > 0, 'the catalog keeps its unmapped tail (marked, not hidden)')
  // A repository that publishes a subscription plugin reaches the market with
  // that plugin's title and copy, not with its own repository blurb.
  const sample = catalog.entries.find(row => row.title_zh && row.install_status === 'command')
  assert.ok(sample, 'at least one installable row carries the subscription plugin title')
  assert.ok(byName.size === catalog.entries.length, 'full_name is the row identity')
})

test('mismatched or incomplete subscription publication is never packaged', async () => {
  const [state, packages, indexRaw, report] = await Promise.all([
    loadState(), readFile(new URL('data/packages.json', root), 'utf8').then(JSON.parse),
    readFile(new URL('data/dsh-market-index.json', root), 'utf8'),
    readFile(new URL('data/dsh-market-index.report.json', root), 'utf8').then(JSON.parse),
  ])
  const index = JSON.parse(indexRaw)
  for (const broken of [{ ...report, indexSha256: 'wrong' }, { ...report, included: 1 }, { ...report, fetchFailures: 1 }])
    assert.throws(() => buildSafeMarketCatalog(state, packages, index, broken, indexRaw), /do not match/)
})

test('V4 compact catalog projects npm + npmmirror weekly downloads as dw and dm', async () => {
  const [state, packages, indexRaw, report] = await Promise.all([
    loadState(), readFile(new URL('data/packages.json', root), 'utf8').then(JSON.parse),
    readFile(new URL('data/dsh-market-index.json', root), 'utf8'),
    readFile(new URL('data/dsh-market-index.report.json', root), 'utf8').then(JSON.parse),
  ])
  const index = JSON.parse(indexRaw)
  const sampleDownloads = {
    schema_version: 1,
    window: { start: '2026-11-30', end: '2026-12-06' },
    packages: {
      'dsh-mole': { npm: 3200, mirror: 950, updated_at: '2026-12-08' },
      'ds-bot': { npm: 1500, mirror: 0, updated_at: '2026-12-08' },
    },
  }
  const catalog3 = buildSafeMarketCatalog(state, packages, index, report, indexRaw, null, sampleDownloads)
  const compact = buildCompactMarketCatalog(catalog3)
  const moleRow = compact.entries.find(row => row.n.toLowerCase() === 'tw93/mole')
  assert.ok(moleRow, 'expected tw93/Mole in catalog')
  assert.equal(moleRow.dw, 4150)
  assert.equal(moleRow.dm, 950)
  const zeroMirrorRow = compact.entries.find(row => row.dw === 1500)
  assert.ok(zeroMirrorRow, 'expected npm-only row with dw=1500')
  assert.equal(zeroMirrorRow.dm, undefined, 'dm is omitted on the wire when mirror count is 0')
})

test('V4 compact catalog attributes shared npm package downloads only to the verified owner repository', async () => {
  const catalog = await readSafeMarketCatalog(root)
  const compact = buildCompactMarketCatalog(catalog)
  const bySlug = new Map(compact.entries.map((row) => [row.n.toLowerCase(), row]))

  // Companion/fork repositories referencing another repo's npm package must not inherit its downloads.
  assert.ok((bySlug.get('omdsh-dev/dsh-better-sidebar')?.dw ?? 0) > 0, 'owner keeps dsh-better-sidebar downloads')
  assert.equal(bySlug.get('rison114514/dsh-endfield-ui')?.dw, undefined, 'companion repo must not inherit dsh-better-sidebar downloads')
  assert.ok((bySlug.get('shanliuling/dsh-image-gen')?.dw ?? 0) > 0, 'owner keeps dsh-image-gen downloads')
  assert.equal(bySlug.get('leemancheung/dsh-image-gen')?.dw, undefined, 'non-owner repo must not inherit dsh-image-gen downloads')

  const bili = catalog.entries.find((row) => row.full_name.toLowerCase() === 'ranxianglei/billion-context')
  assert.ok(bili, 'expected ranxianglei/billion-context in catalog')
  assert.ok(!bili.keywords?.includes('b'), 'string plugin.title must not be split into single-character keywords')
})

test('ecosystem block is hydrated from snapshot metadata and preserved in schema 4', async () => {
  const catalog = await readSafeMarketCatalog(root)
  const compact = buildCompactMarketCatalog(catalog)
  assert.ok(catalog.ecosystem, 'expected ecosystem block in catalog')
  assert.deepEqual(compact.ecosystem, catalog.ecosystem)
  assert.ok(compact.ecosystem.categories.length >= 4)
  assert.ok(compact.ecosystem.entries.length >= 5)
  const bySlug = new Map(compact.ecosystem.entries.map((entry) => [entry.full_name.toLowerCase(), entry]))
  const dshGo = bySlug.get('ccch1mneyyy/dsh-go')
  assert.ok(dshGo, 'expected ccch1mneyyy/dsh-Go')
  assert.equal(dshGo.license, 'AGPL-3.0')
  assert.ok(dshGo.stars > 0)
  const dshTui = bySlug.get('ccch1mneyyy/dsh-tui')
  assert.ok(dshTui, 'expected ccch1mneyyy/dsh-TUI')
  assert.equal(dshTui.license, 'MIT')
  const dsmatrix = bySlug.get('bruc3van/dsmatrix')
  assert.ok(dsmatrix)
  assert.equal(dsmatrix.name, 'DSMatrix')
  assert.equal(dsmatrix.homepage, 'https://dsmatrix.app/')
  assert.equal(dsmatrix.icon, 'https://cdn.jsdelivr.net/gh/bruc3van/dsmatrix@v2.0.0/resources/icon-app.png')
  assert.ok(bySlug.has('anywhere-labs/dsh-desktop'))
  assert.ok(bySlug.has('skymecode/deepseek-harness-for-vscode'))
})

test('ecosystem builder rejects invalid categories, duplicate slugs, bad homepages, unsafe icons, and invalid notices', async () => {
  const [state, packages, indexRaw, report] = await Promise.all([
    loadState(), readFile(new URL('data/packages.json', root), 'utf8').then(JSON.parse),
    readFile(new URL('data/dsh-market-index.json', root), 'utf8'),
    readFile(new URL('data/dsh-market-index.report.json', root), 'utf8').then(JSON.parse),
  ])
  const index = JSON.parse(indexRaw)
  const baseEntry = {
    full_name: 'example/app',
    category: 'mobile',
    role_zh: '移动端',
    role_en: 'Mobile',
    summary_zh: '简介',
    summary_en: 'Summary',
    stars: 10,
  }
  const baseEco = {
    updated_at: '2026-12-09',
    title_zh: '生态',
    title_en: 'Ecosystem',
    categories: [{ id: 'mobile', zh: '移动端', en: 'Mobile' }],
    entries: [baseEntry],
  }
  assert.throws(() => buildSafeMarketCatalog(state, packages, index, report, indexRaw, null, null, {
    ...baseEco,
    entries: [{ ...baseEntry, category: 'unknown' }],
  }), /unknown category/)
  assert.throws(() => buildSafeMarketCatalog(state, packages, index, report, indexRaw, null, null, {
    ...baseEco,
    entries: [baseEntry, { ...baseEntry, full_name: 'EXAMPLE/APP' }],
  }), /invalid or duplicated/)
  assert.throws(() => buildSafeMarketCatalog(state, packages, index, report, indexRaw, null, null, {
    ...baseEco,
    entries: [{ ...baseEntry, homepage: 'http://insecure.example.com' }],
  }), /invalid https homepage/)
  assert.throws(() => buildSafeMarketCatalog(state, packages, index, report, indexRaw, null, null, {
    ...baseEco,
    entries: [{ ...baseEntry, icon: 'https://user@example.com/icon.png' }],
  }), /invalid https icon/)
  assert.throws(() => buildSafeMarketCatalog(state, packages, index, report, indexRaw, null, null, {
    ...baseEco,
    entries: [{ ...baseEntry, notice: { level: 'danger', zh: 'x', en: 'y' } }],
  }), /invalid notice/)
})

test('V5 sharded catalog stays under 3 MB per chunk and round-trips every V4 entry losslessly', async () => {
  const catalog = await readSafeMarketCatalog(root)
  const compact = buildCompactMarketCatalog(catalog)
  const sharded = buildShardedMarketCatalog(catalog)
  assert.equal(sharded.manifest.schema_version, 5)
  assert.equal(sharded.manifest.repository_count, compact.entries.length)
  assert.equal(sharded.manifest.subscription_path, 'data/dsh-market-index.json')
  assert.ok(sharded.chunks.length >= 10)
  const decoded = new Map()
  for (const chunk of sharded.chunks) {
    assert.ok(chunk.bytes <= V5_MAX_CHUNK_BYTES, `${chunk.id} exceeds 3 MB chunk cap (${chunk.bytes} B)`)
    const parsed = JSON.parse(chunk.body)
    for (const entry of parsed.entries) {
      const restored = decodeShardedMarketEntry(entry, sharded.manifest)
      decoded.set(restored.n.toLowerCase(), restored)
    }
  }
  assert.equal(decoded.size, compact.entries.length)
  for (const row of compact.entries) {
    assert.deepEqual(decoded.get(row.n.toLowerCase()), row, `round-trip mismatch for ${row.n}`)
  }
})

test('subscriptionBlockedViolations catches market_exclusions, excluded_repos, unapproved, and package-linked plugins while respecting featured exemptions', async () => {
  const [state, indexRaw, packages] = await Promise.all([
    loadState(),
    readFile(new URL('data/dsh-market-index.json', root), 'utf8'),
    readFile(new URL('data/packages.json', root), 'utf8').then(JSON.parse),
  ])
  const index = JSON.parse(indexRaw)
  const sample = index.plugins.find((plugin) => plugin.repository?.url && !plugin.metadata?.labels?.includes('featured'))
  assert.ok(sample, 'expected a non-featured plugin with a repository URL')
  const slug = sample.repository.url.match(/^https:\/\/github\.com\/([^/]+\/[^/#?]+)/i)[1].replace(/\.git$/, '').toLowerCase()
  const curatedWithMarketBlock = {
    ...state.curated,
    market_exclusions: { ...state.curated.market_exclusions, [slug]: 'newly blocked test entry' },
  }
  assert.ok(subscriptionBlockedViolations(index, curatedWithMarketBlock, state.snapshot, null).some((v) => v.repo === slug && v.plugin === sample.name))
  const curatedWithExcludedRepo = {
    ...state.curated,
    excluded_repos: { ...state.curated.excluded_repos, [slug]: 'newly excluded repo test' },
  }
  assert.ok(subscriptionBlockedViolations(index, curatedWithExcludedRepo, state.snapshot, null).some((v) => v.repo === slug && v.reason === 'blocked'))
  const approvedWithoutSlug = Object.fromEntries(Object.entries(state.approved).filter(([key]) => key.toLowerCase() !== slug))
  assert.ok(
    subscriptionBlockedViolations(index, state.curated, state.snapshot, null, { approved: approvedWithoutSlug, packages })
      .some((v) => v.repo === slug && v.reason === 'unapproved'),
  )
  const exemptViolations = subscriptionBlockedViolations(
    index,
    curatedWithExcludedRepo,
    state.snapshot,
    { entries: [{ full_name: slug }] },
    { approved: approvedWithoutSlug, packages },
  )
  assert.ok(!exemptViolations.some((v) => v.repo === slug))
})
