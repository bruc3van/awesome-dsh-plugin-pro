import test from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { parseMarketIndex } from '@deepseek-ai/dsh-plugin-market-index'
import { applyDownloadMetrics } from './metrics.mjs'

test('optional npm download reads retain zero, omit failed counts and skip Git and custom registries', async () => {
  const requests = [], batches = []
  const server = createServer((req, res) => {
    const names = req.url.slice(1).split(',').map(decodeURIComponent)
    requests.push(...names)
    batches.push(names.length)
    res.setHeader('Content-Type', 'application/json')
    if (names[0] === '@owner/unavailable') { res.writeHead(503); res.end(); return }
    const values = names.map(name => ({ package: name, downloads: name === 'invalid' ? -1 : name === 'zero' ? 0 : 123,
      start: '2026-11-07', end: '2026-11-13' }))
    res.end(JSON.stringify(names.length === 1 ? values[0] : Object.fromEntries(values.map(value => [value.package, value]))))
  })
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  try {
    const plugin = (name, source = { type: 'npm' }) => ({
      name, metadata: { sortKeys: { npm_weekly_downloads: 999 } },
      versions: [{ version: '1.0.0', publishTimestamp: 1, source }],
    })
    const index = { format: 1, title: 'Test', metadata: { sortKeys: { npm_weekly_downloads: { title: 'Old metric', order: 'desc' } } }, plugins: [
      plugin('zero'), plugin('@owner/scoped', { type: 'npm', registry: 'https://registry.npmjs.org/' }), plugin('@owner/unavailable'), plugin('invalid'),
      { ...plugin('git-only', { type: 'git', url: 'https://github.com/owner/plugin', commit: 'a'.repeat(40) }), metadata: { sortKeys: {} } },
      { ...plugin('custom', { type: 'npm', registry: 'https://registry.example.com/' }), metadata: { sortKeys: {} } },
    ] }
    const fetcher = (url, options) => fetch(`http://127.0.0.1:${server.address().port}/${new URL(url).pathname.split('/').at(-1)}`, options)
    const result = await applyDownloadMetrics(index, fetcher, { intervalMs: 0 })
    assert.deepEqual(requests.sort(), ['@owner/scoped', '@owner/unavailable', 'invalid', 'zero'])
    const parsed = parseMarketIndex(index, 'https://example.com/index.json')
    assert.equal(parsed.plugins[0].metadata.sortKeys.npm_weekly_downloads, 0)
    assert.equal(parsed.plugins[1].metadata.sortKeys.npm_weekly_downloads, 123)
    assert.equal(parsed.plugins[2].metadata.sortKeys.npm_weekly_downloads, undefined)
    assert.equal(parsed.plugins[3].metadata.sortKeys.npm_weekly_downloads, undefined)
    assert.equal(result.evidence.length, 2)
    assert.equal(result.diagnostics.length, 2)
    assert.equal(parsed.metadata.sortKeys.npm_weekly_downloads.order, 'desc')
    index.plugins = index.plugins.slice(2, 4)
    await applyDownloadMetrics(index, fetcher, { intervalMs: 0 })
    assert.equal(index.metadata.sortKeys.npm_weekly_downloads, undefined)
    batches.length = 0
    index.plugins = Array.from({ length: 130 }, (_, n) => plugin(`bulk-${n}`))
    assert.equal((await applyDownloadMetrics(index, fetcher, { intervalMs: 0 })).evidence.length, 130)
    assert.deepEqual(batches, [128, 2])
  } finally {
    server.closeAllConnections()
    await new Promise(resolve => server.close(resolve))
  }
})

test('npm download reads retry HTTP 429 and degrade gracefully once retries are exhausted', async () => {
  const attempts = new Map()
  const fetcher = async (url) => {
    const name = decodeURIComponent(new URL(url).pathname.split('/').at(-1))
    const count = (attempts.get(name) ?? 0) + 1
    attempts.set(name, count)
    if (name === '@owner/flaky' && count === 1) {
      return new Response('', { status: 429, headers: { 'retry-after': '0' } })
    }
    if (name === '@owner/throttled') {
      return new Response('', { status: 429, headers: { 'retry-after': '0' } })
    }
    return new Response(JSON.stringify({
      package: name, downloads: 42, start: '2026-11-07', end: '2026-11-13',
    }), { status: 200, headers: { 'content-type': 'application/json' } })
  }
  const plugin = (name) => ({
    name,
    metadata: { sortKeys: {} },
    versions: [{ version: '1.0.0', publishTimestamp: 1, source: { type: 'npm', registry: 'https://registry.npmjs.org/' } }],
  })
  const index = {
    format: 1,
    title: 'Test',
    metadata: { sortKeys: {} },
    plugins: [plugin('@owner/flaky'), plugin('@owner/throttled')],
  }
  const result = await applyDownloadMetrics(index, fetcher, { intervalMs: 0, maxRateLimitRetries: 2 })
  assert.equal(attempts.get('@owner/flaky'), 2)
  assert.equal(attempts.get('@owner/throttled'), 3)
  assert.equal(index.plugins[0].metadata.sortKeys.npm_weekly_downloads, 42)
  assert.equal(index.plugins[1].metadata.sortKeys.npm_weekly_downloads, undefined)
  assert.equal(result.evidence.length, 1)
  assert.equal(result.diagnostics.length, 1)
  assert.match(result.diagnostics[0].reason, /HTTP 429/)
})

test('applyDownloadMetrics reuses same-day cached counts and invalidates on a new UTC day', async () => {
  const { VerificationCache } = await import('./verify-cache.mjs')
  const cache = new VerificationCache()
  let calls = 0
  const fetcher = async (url) => {
    calls += 1
    const name = decodeURIComponent(new URL(url).pathname.split('/').at(-1))
    return new Response(JSON.stringify({
      package: name, downloads: calls * 100, start: '2026-12-18', end: '2026-12-24',
    }), { status: 200, headers: { 'content-type': 'application/json' } })
  }
  const makeIndex = () => ({
    format: 1,
    title: 'Test',
    metadata: { sortKeys: {} },
    plugins: [{
      name: '@acme/cached-pkg',
      metadata: { sortKeys: {} },
      versions: [{ version: '1.0.0', publishTimestamp: 1, source: { type: 'npm', registry: 'https://registry.npmjs.org/' } }],
    }],
  })
  const first = makeIndex()
  await applyDownloadMetrics(first, fetcher, { intervalMs: 0, cache, today: '2026-12-25' })
  assert.equal(calls, 1)
  assert.equal(first.plugins[0].metadata.sortKeys.npm_weekly_downloads, 100)

  const second = makeIndex()
  await applyDownloadMetrics(second, fetcher, { intervalMs: 0, cache, today: '2026-12-25' })
  assert.equal(calls, 1)
  assert.equal(second.plugins[0].metadata.sortKeys.npm_weekly_downloads, 100)
  assert.equal(cache.stats.metricHits, 1)

  const nextDay = makeIndex()
  await applyDownloadMetrics(nextDay, fetcher, { intervalMs: 0, cache, today: '2026-12-26' })
  assert.equal(calls, 2)
  assert.equal(nextDay.plugins[0].metadata.sortKeys.npm_weekly_downloads, 200)
})

test('applyDownloadMetrics caps flagged version-sweep packages using fresh denoisedDownloads across cache misses and hits', async () => {
  const { VerificationCache } = await import('./verify-cache.mjs')
  const cache = new VerificationCache()
  const fetcher = async () => new Response(JSON.stringify({
    'swept-pkg': { package: 'swept-pkg', downloads: 114962, start: '2026-12-20', end: '2026-12-26' },
    'stale-swept': { package: 'stale-swept', downloads: 90000, start: '2026-12-20', end: '2026-12-26' },
    'normal-pkg': { package: 'normal-pkg', downloads: 53000, start: '2026-12-20', end: '2026-12-26' },
  }), { status: 200, headers: { 'content-type': 'application/json' } })
  const makeIndex = () => ({
    format: 1,
    title: 'Test',
    metadata: { sortKeys: {} },
    plugins: [
      { name: 'swept-pkg', metadata: { sortKeys: {} }, versions: [{ version: '1.0.0', publishTimestamp: 1, source: { type: 'npm', registry: 'https://registry.npmjs.org/' } }] },
      { name: 'stale-swept', metadata: { sortKeys: {} }, versions: [{ version: '1.0.0', publishTimestamp: 1, source: { type: 'npm', registry: 'https://registry.npmjs.org/' } }] },
      { name: 'normal-pkg', metadata: { sortKeys: {} }, versions: [{ version: '1.0.0', publishTimestamp: 1, source: { type: 'npm', registry: 'https://registry.npmjs.org/' } }] },
    ],
  })
  const denoisedDownloads = {
    packages: {
      'swept-pkg': { npm: 15502, npm_raw: 114962, mirror: 46506, updated_at: '2026-12-26' },
      'stale-swept': { npm: 1000, npm_raw: 90000, mirror: 0, updated_at: '2026-12-01' },
      'normal-pkg': { npm: 50000, mirror: 12000, updated_at: '2026-12-26' },
    },
  }
  const first = makeIndex()
  await applyDownloadMetrics(first, fetcher, { intervalMs: 0, cache, today: '2026-12-27', denoisedDownloads })
  assert.equal(first.plugins[0].metadata.sortKeys.npm_weekly_downloads, 15502)
  assert.equal(first.plugins[1].metadata.sortKeys.npm_weekly_downloads, 90000, 'expired denoised record is ignored')
  assert.equal(first.plugins[2].metadata.sortKeys.npm_weekly_downloads, 53000)
  // Cache retains raw value so cache hits re-apply current denoised cap without compounding.
  assert.equal(cache.getMetric('2026-12-27', 'swept-pkg')?.downloads, 114962)

  const second = makeIndex()
  await applyDownloadMetrics(second, fetcher, { intervalMs: 0, cache, today: '2026-12-27', denoisedDownloads })
  assert.equal(second.plugins[0].metadata.sortKeys.npm_weekly_downloads, 15502)
  assert.equal(cache.stats.metricHits, 4)
})
