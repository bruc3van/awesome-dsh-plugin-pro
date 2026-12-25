import assert from 'node:assert/strict'
import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import {
  VerificationCache,
  gitVerifyCacheKey,
  loadVerificationCache,
  npmVerifyCacheKey,
  saveVerificationCache,
} from './verify-cache.mjs'
import { verifyNpmPlugin } from './npm.mjs'
import { readGitTarget } from './git.mjs'
import { serializeReportJson } from './generate.mjs'

test('npmVerifyCacheKey invalidates on version, dsh range, tarball, or integrity change', () => {
  const plugin = {
    name: 'demo-plugin',
    versions: [{ version: '1.0.0', engines: { dsh: '>=0.2.2-rc.1' } }],
  }
  const packument = {
    versions: {
      '1.0.0': {
        dist: {
          tarball: 'https://registry.npmjs.org/demo-plugin/-/demo-plugin-1.0.0.tgz',
          integrity: 'sha512-aaa',
        },
      },
    },
  }
  const k1 = npmVerifyCacheKey(plugin, packument)
  assert.ok(k1)
  const k2 = npmVerifyCacheKey(plugin, {
    versions: {
      '1.0.0': {
        dist: { ...packument.versions['1.0.0'].dist, integrity: 'sha512-bbb' },
      },
    },
  })
  assert.notEqual(k1, k2)
  const k3 = npmVerifyCacheKey(
    { name: 'demo-plugin', versions: [{ version: '1.0.0', engines: { dsh: '>=0.3.0-rc.4' } }] },
    packument,
  )
  assert.notEqual(k1, k3)
  assert.equal(npmVerifyCacheKey(plugin, { versions: { '1.0.0': { dist: {} } } }), null)
})

test('VerificationCache persists touched entries, prunes stale entries, and degrades on corrupt JSON', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'host-market-vcache-'))
  try {
    const file = join(dir, 'verify-cache.json')
    const cache1 = new VerificationCache()
    cache1.setNpm('keep-npm', { plugin: { name: 'a' }, diagnostics: [], evidence: [] })
    cache1.setNpm('drop-npm', { plugin: { name: 'b' }, diagnostics: [], evidence: [] })
    cache1.setGit('keep-git', { plugins: [{ name: 'g' }], diagnostics: [], evidence: [] })
    await saveVerificationCache(file, cache1)

    const cache2 = await loadVerificationCache(file)
    const hit = cache2.getNpm('keep-npm')
    assert.equal(hit.plugin.name, 'a')
    // Mutating the returned object must not mutate the cache slot.
    hit.plugin.name = 'mutated'
    assert.equal(cache2.getNpm('keep-npm').plugin.name, 'a')
    assert.equal(cache2.getGit('keep-git').plugins[0].name, 'g')
    await saveVerificationCache(file, cache2)

    const cache3 = await loadVerificationCache(file)
    assert.ok(cache3.getNpm('keep-npm'))
    assert.equal(cache3.getNpm('drop-npm'), undefined)

    await writeFile(file, '{not valid json', 'utf8')
    const recovered = await loadVerificationCache(file)
    assert.equal(recovered.getNpm('keep-npm'), undefined)
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
})

test('verifyNpmPlugin and readGitTarget skip remote extraction on cache hits', async () => {
  const cache = new VerificationCache()
  const plugin = {
    name: 'cached-npm',
    versions: [{ version: '1.2.3', publishTimestamp: 1700000000, source: { type: 'npm' }, engines: { dsh: '>=0.2.2-rc.1' } }],
  }
  const packument = {
    versions: {
      '1.2.3': {
        dist: {
          tarball: 'https://registry.npmjs.org/cached-npm/-/cached-npm-1.2.3.tgz',
          integrity: 'sha512-fixed',
        },
      },
    },
  }
  const npmKey = npmVerifyCacheKey(plugin, packument)
  cache.setNpm(npmKey, {
    plugin: { ...plugin, title: 'Cached Title' },
    diagnostics: [],
    evidence: [{ name: 'cached-npm', version: '1.2.3', tarball: packument.versions['1.2.3'].dist.tarball, integrity: 'sha512-fixed' }],
  })
  // Tarball download is never invoked when the cache hits.
  const npmResult = await verifyNpmPlugin(plugin, packument, undefined, { cache })
  assert.equal(npmResult.plugin.title, 'Cached Title')
  assert.equal(cache.stats.npmHits, 1)

  const commit = 'a'.repeat(40)
  const target = { kind: 'git', url: 'https://github.com/acme/demo', ref: '', path: undefined }
  const gitKey = gitVerifyCacheKey(target, commit)
  cache.setGit(gitKey, {
    plugins: [{ name: 'cached-git', versions: [{ version: '0.1.0', publishTimestamp: 1700000000, source: { type: 'git', url: target.url, commit } }] }],
    diagnostics: [],
    evidence: [{ url: target.url, commit }],
  })
  let openObjectsCalled = false
  const gitResult = await readGitTarget(target, {
    resolve: async () => ({ head: commit, tags: new Map() }),
    openObjects: async () => { openObjectsCalled = true },
    cache,
  })
  assert.equal(openObjectsCalled, false)
  assert.equal(gitResult.plugins[0].name, 'cached-git')
  assert.equal(cache.stats.gitHits, 1)
})

test('serializeReportJson preserves JSON semantics while placing array items on individual lines', () => {
  const sample = {
    schema: 1,
    diagnostics: [{ name: 'a', code: 'x' }, { name: 'b', code: 'y' }],
    empty: [],
    summary: { included: 2 },
  }
  const text = serializeReportJson(sample)
  assert.deepEqual(JSON.parse(text), sample)
  assert.ok(text.split('\n').length >= 8)
})
