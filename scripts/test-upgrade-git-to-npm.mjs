import test from 'node:test'
import assert from 'node:assert/strict'
import {
  UPGRADE_VERIFIED_VIA,
  applyPackageUpgrades,
  buildUpgradedRecord,
  compareSemver,
  extractIndexedGitSlugs,
  hasDshBundlePatch,
  isGitUpgradeCandidate,
  normalizeSubpath,
  parseGithubUpgradeTarget,
  probeNpmUpgrade,
  selectGitUpgradeCandidates,
} from './upgrade-git-to-npm.mjs'

const SNAPSHOT_AT = '2026-12-08T00:00:00Z'

function makePackument(name, version, extra = {}) {
  return {
    name,
    'dist-tags': { latest: version },
    versions: {
      [version]: {
        name,
        version,
        dsh: { bundle: { patch: 'cordis.patch.yml' } },
        ...extra,
      },
    },
  }
}

test('normalizeSubpath and parseGithubUpgradeTarget validate monorepo paths safely', () => {
  assert.equal(normalizeSubpath(''), '')
  assert.equal(normalizeSubpath('/'), '')
  assert.equal(normalizeSubpath('./packages/dsh-plugin/'), 'packages/dsh-plugin')
  assert.equal(normalizeSubpath('/packages//dsh-plugin/'), 'packages/dsh-plugin')
  assert.equal(normalizeSubpath('../secret'), null)
  assert.equal(normalizeSubpath('packages/../../secret'), null)
  assert.equal(normalizeSubpath('%2e%2e/secret'), null)
  assert.equal(normalizeSubpath('packages\\dsh'), null)
  assert.equal(normalizeSubpath('C:/abs'), null)
  assert.equal(normalizeSubpath('packages/dsh?foo=1'), null)

  assert.deepEqual(parseGithubUpgradeTarget('acme/demo', 'github:Acme/Demo'), {
    slug: 'acme/demo',
    subpath: '',
  })
  assert.deepEqual(parseGithubUpgradeTarget('acme/demo', 'github:acme/demo#path:/packages/dsh-plugin/'), {
    slug: 'acme/demo',
    subpath: 'packages/dsh-plugin',
  })
  assert.equal(parseGithubUpgradeTarget('acme/demo', 'github:other/demo'), null)
  assert.equal(parseGithubUpgradeTarget('acme/demo', 'github:acme/demo#v1.0.0'), null)
  assert.equal(parseGithubUpgradeTarget('acme/demo', 'github:acme/demo#main&path:/pkg'), null)
  assert.equal(parseGithubUpgradeTarget('acme/demo', 'github:acme/demo#path:../escape'), null)
  assert.equal(parseGithubUpgradeTarget('acme/demo', 'npm:acme-demo'), null)

  assert.deepEqual(parseGithubUpgradeTarget('acme/demo', 'url:https://github.com/Acme/Demo'), {
    slug: 'acme/demo',
    subpath: '',
  })
  assert.deepEqual(parseGithubUpgradeTarget('acme/demo', 'url:git+https://github.com/acme/demo.git#path:/packages/dsh/'), {
    slug: 'acme/demo',
    subpath: 'packages/dsh',
  })
  assert.equal(parseGithubUpgradeTarget('acme/demo', 'url:https://github.com/other/demo'), null)
  assert.equal(parseGithubUpgradeTarget('acme/demo', 'url:git+https://github.com/acme/demo.git#v1.0.0'), null)
  assert.equal(parseGithubUpgradeTarget('acme/demo', 'url:git+https://github.com/acme/demo.git#main&path:/pkg'), null)
  assert.equal(parseGithubUpgradeTarget('acme/demo', 'url:https://github.com/acme/demo?tab=readme'), null)
  assert.equal(parseGithubUpgradeTarget('acme/demo', 'url:https://example.com/acme/demo.tgz'), null)
})

test('hasDshBundlePatch and compareSemver follow strict bundle and SemVer 2.0 rules', () => {
  assert.equal(hasDshBundlePatch({ dsh: { bundle: { patch: 'cordis.patch.yml' } } }), true)
  assert.equal(hasDshBundlePatch({ dsh: { bundle: { patch: ['a.yml', 'b.yml'] } } }), true)
  assert.equal(hasDshBundlePatch({ dsh: { bundle: { patch: '' } } }), false)
  assert.equal(hasDshBundlePatch({ dsh: { bundle: { patch: [] } } }), false)
  assert.equal(hasDshBundlePatch({ dsh: { bundle: {} } }), false)
  assert.equal(hasDshBundlePatch({}), false)

  assert.equal(compareSemver('0.5.1', '0.5.0'), 1)
  assert.equal(compareSemver('0.1.1', '0.1.1-beta.9'), 1)
  assert.equal(compareSemver('0.1.1-beta.10', '0.1.1-beta.2'), 1)
  assert.equal(compareSemver('1.0.0+build.1', '1.0.0+build.2'), 0)
  assert.equal(compareSemver('0.1.1-alpha', '0.1.1-1'), 1)
  assert.equal(compareSemver('invalid', '1.0.0'), null)
})

test('isGitUpgradeCandidate accepts bare and #path: github entries and exempts indexed git repos from 90-day gate', () => {
  const activeRepo = { full_name: 'acme/demo', pushed_at: '2026-12-01T00:00:00Z', stargazers_count: 50 }
  const staleRepo = { full_name: 'acme/stale', pushed_at: '2025-01-01T00:00:00Z', stargazers_count: 50 }
  const gitRec = { packages: [{ profile: 'web', source: 'github:acme/demo', install: 'https://github.com/acme/demo' }] }
  const monoRec = { packages: [{ profile: 'web', source: 'github:acme/demo#path:/pkg', install: 'https://github.com/acme/demo#path:/pkg' }] }
  const npmRec = { packages: [{ profile: 'web', source: 'npm:acme-demo', install: 'acme-demo' }] }
  const manualRec = { install_mode: 'manual', packages: [] }

  assert.equal(isGitUpgradeCandidate('acme/demo', gitRec, activeRepo, SNAPSHOT_AT), true)
  assert.equal(isGitUpgradeCandidate('acme/demo', monoRec, activeRepo, SNAPSHOT_AT), true)
  assert.equal(isGitUpgradeCandidate('acme/stale', { packages: [{ source: 'github:acme/stale' }] }, staleRepo, SNAPSHOT_AT), false)
  assert.equal(
    isGitUpgradeCandidate(
      'acme/stale',
      { packages: [{ source: 'github:acme/stale#path:/pkg' }] },
      staleRepo,
      SNAPSHOT_AT,
      { indexedGitSlugs: new Set(['acme/stale']) },
    ),
    true,
  )
  assert.equal(isGitUpgradeCandidate('acme/demo', npmRec, activeRepo, SNAPSHOT_AT), false)
  assert.equal(isGitUpgradeCandidate('acme/demo', manualRec, activeRepo, SNAPSHOT_AT), false)
})

test('selectGitUpgradeCandidates prioritizes indexed git repos ahead of active repos and pushedSinceVerified', () => {
  const marketIndex = {
    plugins: [
      {
        name: 'stale-indexed',
        versions: [{ version: '1.0.0', source: { type: 'git', url: 'https://github.com/Acme/Stale-Indexed.git' } }],
      },
      {
        name: 'npm-indexed',
        versions: [{ version: '1.0.0', source: { type: 'npm' } }],
      },
    ],
  }
  assert.deepEqual([...extractIndexedGitSlugs(marketIndex)], ['acme/stale-indexed'])

  const packagesData = {
    entries: {
      'acme/old-verified': { verified_date: '2026-11-01', packages: [{ source: 'github:acme/old-verified' }] },
      'acme/already-fresh': { verified_date: '2026-12-05', packages: [{ source: 'github:acme/already-fresh' }] },
      'acme/stale-indexed': { verified_date: '2026-12-05', packages: [{ source: 'github:acme/stale-indexed#path:/pkg' }] },
      'acme/stale-unindexed': { verified_date: '2025-01-01', packages: [{ source: 'github:acme/stale-unindexed' }] },
    },
  }
  const snapshot = {
    fetched_at: SNAPSHOT_AT,
    repositories: [
      { full_name: 'acme/old-verified', pushed_at: '2026-12-02T00:00:00Z', stargazers_count: 10 },
      { full_name: 'acme/already-fresh', pushed_at: '2026-12-04T00:00:00Z', stargazers_count: 500 },
      { full_name: 'acme/stale-indexed', pushed_at: '2025-01-01T00:00:00Z', stargazers_count: 1 },
      { full_name: 'acme/stale-unindexed', pushed_at: '2025-01-01T00:00:00Z', stargazers_count: 999 },
    ],
  }
  const selected = selectGitUpgradeCandidates(packagesData, snapshot, { marketIndex })
  assert.deepEqual(selected.map((c) => c.slug), [
    'acme/stale-indexed',
    'acme/old-verified',
    'acme/already-fresh',
  ])
  assert.equal(selected[0].inMarketIndex, true)
  assert.equal(selected[0].targets[0].subpath, 'pkg')
})

test('selectGitUpgradeCandidates includes multi-package records and applyPackageUpgrades performs partial upgrades', () => {
  const repo = { full_name: 'acme/mono', pushed_at: '2026-12-01T00:00:00Z', stargazers_count: 20 }
  const record = {
    status: 'readme-verified',
    verified_date: '2026-11-01',
    verified_via: 'README@main',
    note: 'suite note',
    packages: [
      {
        profile: 'web',
        note: 'published pkg',
        source: 'github:acme/mono#path:/packages/a',
        install: 'https://github.com/acme/mono#path:/packages/a',
        command: 'dsh plugin --profile web add github:acme/mono#path:/packages/a',
      },
      {
        profile: 'desktop',
        note: 'git only pkg',
        source: 'github:acme/mono#path:/packages/b',
        install: 'https://github.com/acme/mono#path:/packages/b',
        command: 'dsh plugin --profile desktop add github:acme/mono#path:/packages/b',
      },
    ],
  }
  const candidates = selectGitUpgradeCandidates(
    { entries: { 'acme/mono': record } },
    { fetched_at: SNAPSHOT_AT, repositories: [repo] },
  )
  assert.equal(candidates.length, 1)
  assert.deepEqual(candidates[0].targets.map((t) => [t.index, t.subpath]), [[0, 'packages/a'], [1, 'packages/b']])

  const partial = applyPackageUpgrades(record, new Map([[0, { packageName: '@acme/a' }]]), '2026-12-08')
  assert.equal(partial.partial, true)
  assert.equal(partial.upgradedCount, 1)
  assert.equal(partial.record.status, 'readme-verified')
  assert.equal(partial.record.verified_date, '2026-11-01')
  assert.equal(partial.record.verified_via, 'README@main')
  assert.equal(partial.record.note, 'suite note')
  assert.deepEqual(partial.record.packages[0], {
    profile: 'web',
    note: 'published pkg',
    source: 'npm:@acme/a',
    command: 'dsh plugin --profile web add @acme/a',
    install: '@acme/a',
    verified_date: '2026-12-08',
    verified_via: UPGRADE_VERIFIED_VIA,
    verified_by: 'ci-auto',
  })
  assert.deepEqual(partial.record.packages[1], record.packages[1])

  // Existing npm entry with same profile + base name prevents duplicate generation.
  const withExistingNpm = {
    status: 'readme-verified',
    verified_date: '2026-11-01',
    verified_via: 'README@main',
    packages: [
      { profile: 'web', source: 'npm:@acme/a', install: '@acme/a', command: 'dsh plugin --profile web add @acme/a' },
      { profile: 'web', source: 'github:acme/mono#path:/packages/a', install: 'https://github.com/acme/mono#path:/packages/a', command: 'dsh plugin --profile web add github:acme/mono#path:/packages/a' },
    ],
  }
  const deduped = applyPackageUpgrades(withExistingNpm, new Map([[1, { packageName: '@acme/a' }]]), '2026-12-08')
  assert.equal(deduped.upgradedCount, 0)
  assert.equal(deduped.skippedDuplicates.length, 1)

  assert.throws(() => buildUpgradedRecord(record, '@acme/a', '2026-12-08'), /exactly one package mapping/)
})

test('probeNpmUpgrade enforces bundle declaration, repo/directory match, and semver freshness', async () => {
  const manifestMap = {
    'https://raw.githubusercontent.com/acme/good/main/package.json': { name: '@acme/dsh-good', version: '1.0.0' },
    'https://raw.githubusercontent.com/acme/mono/main/packages/dsh/package.json': { name: '@acme/dsh-mono', version: '0.1.2' },
    'https://raw.githubusercontent.com/acme/nobundle/main/package.json': { name: 'no-bundle-pkg', version: '1.0.0' },
    'https://raw.githubusercontent.com/acme/squatted/main/package.json': { name: 'squatted-pkg', version: '1.0.0' },
    'https://raw.githubusercontent.com/acme/dirbad/main/packages/dsh/package.json': { name: 'dir-bad-pkg', version: '1.0.0' },
    'https://raw.githubusercontent.com/acme/behind/main/package.json': { name: 'behind-pkg', version: '0.5.1' },
    'https://raw.githubusercontent.com/acme/deprecated/main/package.json': { name: 'dep-pkg', version: '1.0.0' },
  }
  const registryMap = {
    'https://registry.npmjs.org/%40acme%2Fdsh-good': makePackument('@acme/dsh-good', '1.0.0', {
      repository: { url: 'git+https://github.com/acme/good.git' },
    }),
    'https://registry.npmjs.org/%40acme%2Fdsh-mono': makePackument('@acme/dsh-mono', '0.1.2', {
      repository: { url: 'https://github.com/acme/mono.git', directory: './packages/dsh/' },
    }),
    'https://registry.npmjs.org/no-bundle-pkg': {
      name: 'no-bundle-pkg',
      'dist-tags': { latest: '1.0.0' },
      versions: {
        '1.0.0': {
          name: 'no-bundle-pkg',
          version: '1.0.0',
          repository: { url: 'https://github.com/acme/nobundle' },
        },
      },
    },
    'https://registry.npmjs.org/squatted-pkg': makePackument('squatted-pkg', '1.0.0', {
      repository: { url: 'https://github.com/other/repo' },
    }),
    'https://registry.npmjs.org/dir-bad-pkg': makePackument('dir-bad-pkg', '1.0.0', {
      repository: { url: 'https://github.com/acme/dirbad', directory: 'packages/other' },
    }),
    'https://registry.npmjs.org/behind-pkg': makePackument('behind-pkg', '0.5.0', {
      repository: { url: 'https://github.com/acme/behind' },
    }),
    'https://registry.npmjs.org/dep-pkg': makePackument('dep-pkg', '1.0.0', {
      deprecated: 'Use something else',
      repository: { url: 'https://github.com/acme/deprecated' },
    }),
  }

  const fetcher = async (url) => {
    if (url in manifestMap) return new Response(JSON.stringify(manifestMap[url]), { status: 200 })
    if (url in registryMap) return new Response(JSON.stringify(registryMap[url]), { status: 200 })
    return new Response('not found', { status: 404 })
  }

  assert.deepEqual(
    await probeNpmUpgrade({ slug: 'acme/good', defaultBranch: 'main' }, fetcher),
    { upgraded: true, packageName: '@acme/dsh-good', githubVersion: '1.0.0', npmVersion: '1.0.0' },
  )
  assert.deepEqual(
    await probeNpmUpgrade({ slug: 'acme/mono', defaultBranch: 'main', subpath: 'packages/dsh' }, fetcher),
    { upgraded: true, packageName: '@acme/dsh-mono', githubVersion: '0.1.2', npmVersion: '0.1.2' },
  )

  const noBundle = await probeNpmUpgrade({ slug: 'acme/nobundle', defaultBranch: 'main' }, fetcher)
  assert.equal(noBundle.upgraded, false)
  assert.equal(noBundle.category, 'missing-dsh-bundle')

  const squatted = await probeNpmUpgrade({ slug: 'acme/squatted', defaultBranch: 'main' }, fetcher)
  assert.equal(squatted.upgraded, false)
  assert.equal(squatted.category, 'repo-mismatch')

  const dirBad = await probeNpmUpgrade({ slug: 'acme/dirbad', defaultBranch: 'main', subpath: 'packages/dsh' }, fetcher)
  assert.equal(dirBad.upgraded, false)
  assert.equal(dirBad.category, 'directory-mismatch')

  const behind = await probeNpmUpgrade({ slug: 'acme/behind', defaultBranch: 'main' }, fetcher)
  assert.equal(behind.upgraded, false)
  assert.equal(behind.category, 'npm-behind')
  assert.equal(behind.githubVersion, '0.5.1')
  assert.equal(behind.npmVersion, '0.5.0')

  const deprecated = await probeNpmUpgrade({ slug: 'acme/deprecated', defaultBranch: 'main' }, fetcher)
  assert.equal(deprecated.upgraded, false)
  assert.equal(deprecated.category, 'npm-deprecated')

  const unsafePath = await probeNpmUpgrade({ slug: 'acme/mono', defaultBranch: 'main', subpath: '../escape' }, fetcher)
  assert.equal(unsafePath.upgraded, false)
  assert.equal(unsafePath.category, 'invalid-path')
})

test('probeNpmUpgrade rejects stale higher npm versions and retries transient failures with fresh signals', async () => {
  let retryHits = 0
  const signals = []
  const fetcher = async (url, init) => {
    if (url.endsWith('/acme/stale-higher/main/package.json')) {
      return new Response(JSON.stringify({ name: 'stale-higher-pkg', version: '4.4.1' }), { status: 200 })
    }
    if (url === 'https://registry.npmjs.org/stale-higher-pkg') {
      return new Response(JSON.stringify({
        ...makePackument('stale-higher-pkg', '9.9.9', {
          repository: { url: 'https://github.com/acme/stale-higher' },
        }),
        time: { '9.9.9': '2026-10-21T11:00:00Z' },
      }), { status: 200 })
    }
    if (url.endsWith('/acme/fresh-higher/main/package.json')) {
      return new Response(JSON.stringify({ name: 'fresh-higher-pkg', version: '0.1.0' }), { status: 200 })
    }
    if (url === 'https://registry.npmjs.org/fresh-higher-pkg') {
      return new Response(JSON.stringify({
        ...makePackument('fresh-higher-pkg', '0.1.34', {
          repository: { url: 'https://github.com/acme/fresh-higher' },
        }),
        time: { '0.1.34': '2026-11-05T01:32:00Z' },
      }), { status: 200 })
    }
    if (url.endsWith('/acme/flaky/main/package.json')) {
      retryHits += 1
      signals.push(init?.signal)
      if (retryHits === 1) return new Response('busy', { status: 503, headers: { 'retry-after': '0' } })
      return new Response(JSON.stringify({ name: 'flaky-pkg', version: '1.0.0' }), { status: 200 })
    }
    if (url === 'https://registry.npmjs.org/flaky-pkg') {
      return new Response(JSON.stringify(makePackument('flaky-pkg', '1.0.0', {
        repository: { url: 'https://github.com/acme/flaky' },
      })), { status: 200 })
    }
    return new Response('not found', { status: 404 })
  }

  const stale = await probeNpmUpgrade({
    slug: 'acme/stale-higher',
    defaultBranch: 'main',
    pushedAt: '2026-11-02T00:00:00Z',
  }, fetcher)
  assert.equal(stale.upgraded, false)
  assert.equal(stale.category, 'npm-behind')
  assert.match(stale.reason, /predates last push/)

  const fresh = await probeNpmUpgrade({
    slug: 'acme/fresh-higher',
    defaultBranch: 'main',
    pushedAt: '2026-11-05T10:00:00Z',
  }, fetcher)
  assert.equal(fresh.upgraded, true)

  const flaky = await probeNpmUpgrade({ slug: 'acme/flaky', defaultBranch: 'main' }, fetcher)
  assert.equal(flaky.upgraded, true)
  assert.equal(retryHits, 2)
  assert.equal(signals.length, 2)
  assert.notEqual(signals[0], signals[1])
})

test('buildUpgradedRecord preserves profile and writes manifest-backed repo-fallback', () => {
  const next = buildUpgradedRecord(
    { packages: [{ profile: 'desktop', source: 'github:acme/good', install: 'https://github.com/acme/good', note: 'keep me' }] },
    '@acme/dsh-good',
    '2026-12-08',
  )
  assert.equal(next.status, 'repo-fallback')
  assert.equal(next.verified_via, UPGRADE_VERIFIED_VIA)
  assert.equal(next.verified_by, 'ci-auto')
  assert.deepEqual(next.packages, [{
    profile: 'desktop',
    note: 'keep me',
    source: 'npm:@acme/dsh-good',
    command: 'dsh plugin --profile desktop add @acme/dsh-good',
    install: '@acme/dsh-good',
  }])
})
