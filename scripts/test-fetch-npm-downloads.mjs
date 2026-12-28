import test from 'node:test'
import assert from 'node:assert/strict'
import {
  collectNpmDownloads,
  denoiseMirrorDownloads,
  denoiseVersionSweepDownloads,
  extractAllNpmPackages,
  extractDuplicateNpmPackages,
  extractNpmPackageName,
  extractRepoNpmPackages,
  extractSubscriptionNpmOwners,
  resolveRepoNpmDownloads,
} from './fetch-npm-downloads.mjs'

test('extractNpmPackageName normalizes npm specs and ignores git/url targets', () => {
  assert.equal(extractNpmPackageName('npm:dsh-market-pro'), 'dsh-market-pro')
  assert.equal(extractNpmPackageName('npm:@scope/pkg@1.2.3'), '@scope/pkg')
  assert.equal(extractNpmPackageName('@scope/pkg@latest'), '@scope/pkg')
  assert.equal(extractNpmPackageName('dsh-mole@0.5.0'), 'dsh-mole')
  assert.equal(extractNpmPackageName('https://github.com/a/b'), null)
  assert.equal(extractNpmPackageName('github:a/b'), null)
  assert.equal(extractNpmPackageName(''), null)
})

test('extractAllNpmPackages deduplicates packages.json and subscription npm entries', () => {
  const packagesData = {
    entries: {
      'a/b': {
        packages: [
          { source: 'npm:pkg-a', install: 'pkg-a' },
          { source: 'npm:@org/pkg-b', install: '@org/pkg-b@1.0.0' },
          { source: 'npm:@deepseek-ai/dsh-web-app', install: '@deepseek-ai/dsh-web-app' },
          { source: 'github:a/b', install: 'https://github.com/a/b' },
        ],
      },
    },
  }
  const subscription = {
    plugins: [
      { name: 'pkg-a', versions: [{ source: { type: 'npm' } }] },
      { name: 'pkg-sub-only', versions: [{ source: { type: 'npm' } }] },
      { name: 'git-only', versions: [{ source: { type: 'git' } }] },
    ],
  }
  assert.deepEqual(extractRepoNpmPackages(packagesData.entries['a/b']), ['pkg-a', '@org/pkg-b'])
  assert.deepEqual(extractAllNpmPackages(packagesData, subscription), ['@org/pkg-b', 'pkg-a', 'pkg-sub-only'])
})

test('collectNpmDownloads aligns npmmirror window, handles scoped/404, and carries forward transient failures', async () => {
  const seenUrls = []
  const fetcher = async (url) => {
    seenUrls.push(url)
    if (url.startsWith('https://api.npmjs.org/downloads/point/last-week/pkg-a,pkg-zero')) {
      return new Response(JSON.stringify({
        'pkg-a': { package: 'pkg-a', downloads: 3000, start: '2026-11-30', end: '2026-12-06' },
        'pkg-zero': null,
      }), { status: 200 })
    }
    if (url === 'https://api.npmjs.org/downloads/point/last-week/%40org%2Fscoped') {
      return new Response(JSON.stringify({
        package: '@org/scoped', downloads: 500, start: '2026-11-30', end: '2026-12-06',
      }), { status: 200 })
    }
    if (url === 'https://api.npmjs.org/downloads/point/last-week/%40org%2Fflaky') {
      return new Response('rate limited', { status: 429 })
    }
    if (url === 'https://registry.npmmirror.com/downloads/point/2026-11-30:2026-12-06/pkg-a') {
      return new Response(JSON.stringify({ downloads: 1200 }), { status: 200 })
    }
    if (url === 'https://registry.npmmirror.com/downloads/point/2026-11-30:2026-12-06/pkg-zero') {
      return new Response(JSON.stringify({ error: '[NOT_FOUND]' }), { status: 404 })
    }
    if (url === 'https://registry.npmmirror.com/downloads/point/2026-11-30:2026-12-06/%40org%2Fscoped') {
      return new Response(JSON.stringify({ downloads: 250 }), { status: 200 })
    }
    if (url === 'https://registry.npmmirror.com/downloads/point/2026-11-30:2026-12-06/%40org%2Fflaky') {
      return new Response('server error', { status: 503 })
    }
    throw new Error(`Unexpected URL: ${url}`)
  }

  const now = new Date('2026-12-08T00:00:00Z')
  const previous = {
    packages: {
      '@org/flaky': { npm: 400, mirror: 100, updated_at: '2026-12-06' },
    },
  }
  const { data, stats } = await collectNpmDownloads(
    ['pkg-a', 'pkg-zero', '@org/scoped', '@org/flaky'],
    { fetcher, previous, now, npmBatchDelayMs: 0, npmScopedDelayMs: 0, maxRetries: 0, retryBaseMs: 0 },
  )

  assert.deepEqual(data.window, { start: '2026-11-30', end: '2026-12-06' })
  assert.deepEqual(data.packages, {
    '@org/flaky': { npm: 400, mirror: 100, updated_at: '2026-12-06' },
    '@org/scoped': { npm: 500, mirror: 250, updated_at: '2026-12-08' },
    'pkg-a': { npm: 3000, mirror: 1200, updated_at: '2026-12-08' },
  })
  assert.equal(stats.withDownloads, 3)
  assert.equal(stats.carriedForward, 1)
  assert.ok(seenUrls.some((u) => u.includes('2026-11-30:2026-12-06/pkg-a')))
})

test('resolveRepoNpmDownloads picks the highest-total package for monorepos', () => {
  const map = {
    packages: {
      'pkg-small': { npm: 100, mirror: 50 },
      'pkg-big': { npm: 800, mirror: 400 },
    },
  }
  assert.deepEqual(resolveRepoNpmDownloads(['pkg-small', 'pkg-big'], map), {
    total: 1200,
    npm: 800,
    mirror: 400,
  })
  assert.equal(resolveRepoNpmDownloads(['missing'], map), undefined)
})

test('resolveRepoNpmDownloads enforces verified package ownership and blocks ambiguous shared packages', () => {
  const map = {
    packages: {
      'pkg-owned': { npm: 5000, mirror: 1000, repo: 'alice/pkg-owned' },
      'pkg-sub': { npm: 3000, mirror: 500 },
      'pkg-ambiguous': { npm: 2000, mirror: 200 },
      'pkg-own-small': { npm: 120, mirror: 30 },
    },
  }
  const packageOwners = new Map([['pkg-sub', 'bob/pkg-sub']])
  const sharedPackages = new Set(['pkg-owned', 'pkg-sub', 'pkg-ambiguous'])

  // Verified owner gets its downloads.
  assert.deepEqual(
    resolveRepoNpmDownloads(['pkg-owned'], map, { repoSlug: 'Alice/Pkg-Owned', packageOwners, sharedPackages }),
    { total: 6000, npm: 5000, mirror: 1000 },
  )
  // Companion/fork referencing another repo's package skips it and falls back to its own package.
  assert.deepEqual(
    resolveRepoNpmDownloads(['pkg-owned', 'pkg-own-small'], map, { repoSlug: 'charlie/companion', packageOwners, sharedPackages }),
    { total: 150, npm: 120, mirror: 30 },
  )
  // Subscription ownership overrides even when entry.repo is absent.
  assert.equal(
    resolveRepoNpmDownloads(['pkg-sub'], map, { repoSlug: 'eve/fork', packageOwners, sharedPackages }),
    undefined,
  )
  assert.deepEqual(
    resolveRepoNpmDownloads(['pkg-sub'], map, { repoSlug: 'bob/pkg-sub', packageOwners, sharedPackages }),
    { total: 3500, npm: 3000, mirror: 500 },
  )
  // Shared package with no verified owner is skipped rather than double-counted.
  assert.equal(
    resolveRepoNpmDownloads(['pkg-ambiguous'], map, { repoSlug: 'someone/repo', packageOwners, sharedPackages }),
    undefined,
  )
})

test('extractDuplicateNpmPackages and collectNpmDownloads resolve registry owners for shared packages', async () => {
  const packagesData = {
    entries: {
      'alice/pkg-shared': { packages: [{ source: 'npm:pkg-shared', install: 'pkg-shared' }] },
      'bob/fork-shared': { packages: [{ source: 'npm:pkg-shared', install: 'pkg-shared' }] },
      'carol/pkg-sub': { packages: [{ source: 'npm:pkg-sub', install: 'pkg-sub' }] },
      'dave/fork-sub': { packages: [{ source: 'npm:pkg-sub', install: 'pkg-sub' }] },
      'erin/pkg-unique': { packages: [{ source: 'npm:pkg-unique', install: 'pkg-unique' }] },
    },
  }
  const subscription = {
    plugins: [
      {
        name: 'pkg-sub',
        repository: { url: 'https://github.com/Carol/Pkg-Sub' },
        versions: [{ source: { type: 'npm' } }],
      },
    ],
  }
  const knownOwners = extractSubscriptionNpmOwners(subscription)
  assert.deepEqual([...knownOwners.entries()], [['pkg-sub', 'carol/pkg-sub']])
  const duplicates = extractDuplicateNpmPackages(packagesData, subscription)
  assert.deepEqual([...duplicates].sort(), ['pkg-shared', 'pkg-sub'])

  const registryCalls = []
  const fetcher = async (url) => {
    if (url.startsWith('https://api.npmjs.org/downloads/point/last-week/')) {
      return new Response(JSON.stringify({
        'pkg-shared': { package: 'pkg-shared', downloads: 900, start: '2026-12-01', end: '2026-12-07' },
        'pkg-sub': { package: 'pkg-sub', downloads: 400, start: '2026-12-01', end: '2026-12-07' },
        'pkg-unique': { package: 'pkg-unique', downloads: 100, start: '2026-12-01', end: '2026-12-07' },
      }), { status: 200 })
    }
    if (url.startsWith('https://registry.npmmirror.com/downloads/point/')) {
      return new Response(JSON.stringify({ downloads: 50 }), { status: 200 })
    }
    if (url === 'https://registry.npmjs.org/pkg-shared/latest') {
      registryCalls.push(url)
      return new Response(JSON.stringify({
        name: 'pkg-shared',
        repository: { type: 'git', url: 'git+https://github.com/Alice/Pkg-Shared.git' },
      }), { status: 200 })
    }
    throw new Error(`Unexpected URL: ${url}`)
  }

  const { data, stats } = await collectNpmDownloads(
    ['pkg-shared', 'pkg-sub', 'pkg-unique'],
    {
      fetcher,
      knownOwners,
      resolveOwnersFor: duplicates,
      now: new Date('2026-12-08T00:00:00Z'),
      npmBatchDelayMs: 0,
      npmScopedDelayMs: 0,
      maxRetries: 0,
      retryBaseMs: 0,
    },
  )
  assert.deepEqual(registryCalls, ['https://registry.npmjs.org/pkg-shared/latest'])
  assert.equal(stats.ownersResolved, 2)
  assert.equal(data.packages['pkg-shared'].repo, 'alice/pkg-shared')
  assert.equal(data.packages['pkg-sub'].repo, 'carol/pkg-sub')
  assert.equal(data.packages['pkg-unique'].repo, undefined)
})

test('denoiseVersionSweepDownloads strips full-history sweeps while preserving normal concentrated packages', () => {
  // Normal package: 20 versions, latest 2 hold >90% of downloads, median = 10.
  const normalVersions = { '2.0.0': 40000, '1.9.0': 10000, '1.8.0': 1000 }
  for (let i = 1; i <= 17; i += 1) normalVersions[`1.0.${i}`] = 10
  assert.deepEqual(denoiseVersionSweepDownloads(51170, normalVersions), {
    npm: 51170,
    denoised: false,
  })

  // Sweep package: 14 versions all around ~3500 downloads (median = 3515, p75 = 3519).
  const flatSweep = {
    '0.4.12': 3755, '0.4.11': 3572, '0.4.10': 3533, '0.4.9': 3519,
    '0.4.8': 3519, '0.4.7': 3516, '0.4.6': 3515, '0.4.5': 3515,
    '0.4.4': 3514, '0.4.3': 3511, '0.4.2': 3509, '0.4.1': 3501,
    '0.4.0': 3455, '0.1.0': 2120,
  }
  assert.deepEqual(denoiseVersionSweepDownloads(48054, flatSweep), {
    npm: 303,
    denoised: true,
    rawNpm: 48054,
  })
})

test('collectNpmDownloads denoises anomalous high-volume packages and preserves denoised state on /versions/ 429', async () => {
  const sweepVersions = {}
  for (let i = 1; i <= 20; i += 1) sweepVersions[`0.1.${i}`] = 500
  sweepVersions['0.2.0'] = 2500
  sweepVersions['0.2.1'] = 2000
  sweepVersions['0.2.2'] = 1500

  const normalVersions = { '1.0.0': 12000, '0.9.0': 3000 }
  for (let i = 1; i <= 15; i += 1) normalVersions[`0.1.${i}`] = 8

  const fetcher = async (url) => {
    if (url.startsWith('https://api.npmjs.org/downloads/point/last-week/')) {
      return new Response(JSON.stringify({
        'pkg-flaky-sweep': { package: 'pkg-flaky-sweep', downloads: 25000, start: '2026-12-01', end: '2026-12-07' },
        'pkg-normal': { package: 'pkg-normal', downloads: 15120, start: '2026-12-01', end: '2026-12-07' },
        'pkg-sweep': { package: 'pkg-sweep', downloads: 16000, start: '2026-12-01', end: '2026-12-07' },
      }), { status: 200 })
    }
    if (url.startsWith('https://registry.npmmirror.com/downloads/point/')) {
      return new Response(JSON.stringify({ downloads: 200 }), { status: 200 })
    }
    if (url === 'https://api.npmjs.org/versions/pkg-sweep/last-week') {
      return new Response(JSON.stringify({ downloads: sweepVersions }), { status: 200 })
    }
    if (url === 'https://api.npmjs.org/versions/pkg-normal/last-week') {
      return new Response(JSON.stringify({ downloads: normalVersions }), { status: 200 })
    }
    if (url === 'https://api.npmjs.org/versions/pkg-flaky-sweep/last-week') {
      return new Response('rate limited', { status: 429 })
    }
    throw new Error(`Unexpected URL: ${url}`)
  }

  const previous = {
    packages: {
      'pkg-flaky-sweep': { npm: 1200, mirror: 150, npm_raw: 24000, updated_at: '2026-12-07' },
    },
  }
  const { data, stats } = await collectNpmDownloads(
    ['pkg-sweep', 'pkg-normal', 'pkg-flaky-sweep'],
    {
      fetcher,
      previous,
      now: new Date('2026-12-08T00:00:00Z'),
      npmBatchDelayMs: 0,
      npmScopedDelayMs: 0,
      npmVersionsDelayMs: 0,
      maxRetries: 0,
      retryBaseMs: 0,
    },
  )
  assert.equal(stats.denoised, 2)
  assert.equal(stats.mirrorDenoised, 0)
  assert.deepEqual(data.packages['pkg-sweep'], {
    npm: 4500,
    mirror: 200,
    npm_raw: 16000,
    updated_at: '2026-12-08',
  })
  assert.deepEqual(data.packages['pkg-normal'], {
    npm: 15120,
    mirror: 200,
    updated_at: '2026-12-08',
  })
  assert.deepEqual(data.packages['pkg-flaky-sweep'], {
    npm: 1200,
    mirror: 200,
    npm_raw: 25000,
    updated_at: '2026-12-08',
  })
})

test('denoiseMirrorDownloads is monotonic, preserves healthy mirrors on npm-swept packages, and caps spikes', () => {
  // Normal high-star packages (mirror/npm <= 5) are untouched.
  assert.deepEqual(denoiseMirrorDownloads(325_668, 82_923), { mirror: 82_923, denoised: false })
  assert.deepEqual(denoiseMirrorDownloads(10_000, 35_000), { mirror: 35_000, denoised: false })

  // Healthy mirror on a package whose npmjs was swept is preserved without false scaling.
  assert.deepEqual(
    denoiseMirrorDownloads(732, 460, { npmRaw: 201_951, denoised: true }),
    { mirror: 460, denoised: false },
  )

  // Flagged npmjs sweep with inflated mirror scales down and caps at 3x denoised npm.
  assert.deepEqual(
    denoiseMirrorDownloads(15_502, 715_501, { npmRaw: 114_962, denoised: true }),
    { mirror: 46_506, denoised: true, rawMirror: 715_501 },
  )

  // Unflagged extreme mirror spike (>= 2k and > 5x npm) caps monotonically to max(500, 3x npm).
  assert.deepEqual(
    denoiseMirrorDownloads(184, 14_600),
    { mirror: 552, denoised: true, rawMirror: 14_600 },
  )
  assert.deepEqual(
    denoiseMirrorDownloads(29, 4_362),
    { mirror: 500, denoised: true, rawMirror: 4_362 },
  )
  // Monotonicity at npm=0 vs npm=1 vs npm=200.
  const atZero = denoiseMirrorDownloads(0, 60_000)
  const atOne = denoiseMirrorDownloads(1, 60_000)
  const at200 = denoiseMirrorDownloads(200, 60_000)
  assert.equal(atZero.mirror, 500)
  assert.ok(atZero.mirror <= atOne.mirror && atOne.mirror <= at200.mirror)
})

test('collectNpmDownloads carry-forward is idempotent on denoised mirror and preserves zero-npm denoised records', async () => {
  const fetcher = async (url) => {
    if (url.startsWith('https://api.npmjs.org/downloads/point/last-week/')) {
      return new Response('rate limited', { status: 429 })
    }
    if (url.startsWith('https://registry.npmmirror.com/downloads/point/')) {
      return new Response('service unavailable', { status: 503 })
    }
    throw new Error(`Unexpected URL: ${url}`)
  }
  const previous = {
    packages: {
      'pkg-swept-both': {
        npm: 15_502,
        mirror: 46_506,
        npm_raw: 114_962,
        mirror_raw: 715_501,
        updated_at: '2026-12-07',
      },
      'pkg-flat-zero': {
        npm: 0,
        mirror: 500,
        npm_raw: 50_000,
        mirror_raw: 30_000,
        updated_at: '2026-12-07',
      },
    },
  }
  const { data, stats } = await collectNpmDownloads(
    ['pkg-swept-both', 'pkg-flat-zero'],
    {
      fetcher,
      previous,
      subscriptionFallbackNpm: new Map([['pkg-flat-zero', 50_000]]),
      now: new Date('2026-12-08T00:00:00Z'),
      npmBatchDelayMs: 0,
      npmScopedDelayMs: 0,
      npmVersionsDelayMs: 0,
      maxRetries: 0,
      retryBaseMs: 0,
    },
  )
  assert.equal(stats.mirrorDenoised, 2)
  assert.deepEqual(data.packages['pkg-swept-both'], previous.packages['pkg-swept-both'])
  assert.deepEqual(data.packages['pkg-flat-zero'], previous.packages['pkg-flat-zero'])
})

test('denoiseVersionSweepDownloads catches deep and background multi-version sweeps without touching normal releases', () => {
  // 50 versions, median 22, top3 share ~8% (dsh-bnnqqbot pattern).
  const deepSweep = {}
  for (let i = 1; i <= 47; i += 1) deepSweep[`1.0.${i}`] = 22
  deepSweep['2.0.0'] = 80
  deepSweep['2.0.1'] = 75
  deepSweep['2.0.2'] = 90
  const result = denoiseVersionSweepDownloads(18_092, deepSweep)
  assert.equal(result.denoised, true)
  assert.equal(result.rawNpm, 18_092)
  assert.ok(result.npm < 500)

  // Mid-band sweep: 60 versions, median 99, top3 share 27% (previously fell between two rectangular rules).
  const midSweep = { '2.0.0': 700, '2.0.1': 700, '2.0.2': 700 }
  for (let i = 1; i <= 57; i += 1) midSweep[`1.0.${i}`] = 99
  const midResult = denoiseVersionSweepDownloads(7_743, midSweep)
  assert.equal(midResult.denoised, true)
  assert.ok(midResult.npm < 2_000)

  // Normal 25-version package with concentrated latest versions stays untouched.
  const normal = { '2.0.0': 4000, '1.9.0': 1000, '1.8.0': 500 }
  for (let i = 1; i <= 22; i += 1) normal[`1.0.${i}`] = 20
  const normalResult = denoiseVersionSweepDownloads(5_940, normal)
  assert.equal(normalResult.denoised, false)
  assert.equal(normalResult.npm, 5_940)
})
