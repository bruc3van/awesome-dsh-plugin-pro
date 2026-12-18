import test from 'node:test'
import assert from 'node:assert/strict'
import {
  buildUpgradedRecord,
  isGitUpgradeCandidate,
  probeNpmUpgrade,
  selectGitUpgradeCandidates,
} from './upgrade-git-to-npm.mjs'

const SNAPSHOT_AT = '2026-12-08T00:00:00Z'

test('isGitUpgradeCandidate selects only active bare self-repo github entries', () => {
  const activeRepo = { full_name: 'acme/demo', pushed_at: '2026-12-01T00:00:00Z', stargazers_count: 50 }
  const staleRepo = { full_name: 'acme/stale', pushed_at: '2025-01-01T00:00:00Z', stargazers_count: 50 }
  const gitRec = { packages: [{ profile: 'web', source: 'github:acme/demo', install: 'https://github.com/acme/demo' }] }
  const monoRec = { packages: [{ profile: 'web', source: 'github:acme/demo#path:pkg', install: 'https://github.com/acme/demo#path:pkg' }] }
  const npmRec = { packages: [{ profile: 'web', source: 'npm:acme-demo', install: 'acme-demo' }] }
  const manualRec = { install_mode: 'manual', packages: [] }

  assert.equal(isGitUpgradeCandidate('acme/demo', gitRec, activeRepo, SNAPSHOT_AT), true)
  assert.equal(isGitUpgradeCandidate('acme/stale', { packages: [{ source: 'github:acme/stale' }] }, staleRepo, SNAPSHOT_AT), false)
  assert.equal(isGitUpgradeCandidate('acme/demo', monoRec, activeRepo, SNAPSHOT_AT), false)
  assert.equal(isGitUpgradeCandidate('acme/demo', npmRec, activeRepo, SNAPSHOT_AT), false)
  assert.equal(isGitUpgradeCandidate('acme/demo', manualRec, activeRepo, SNAPSHOT_AT), false)
})

test('selectGitUpgradeCandidates prioritizes repos pushed after verified_date', () => {
  const packagesData = {
    entries: {
      'acme/old-verified': { verified_date: '2026-11-01', packages: [{ source: 'github:acme/old-verified' }] },
      'acme/already-fresh': { verified_date: '2026-12-05', packages: [{ source: 'github:acme/already-fresh' }] },
    },
  }
  const snapshot = {
    fetched_at: SNAPSHOT_AT,
    repositories: [
      { full_name: 'acme/old-verified', pushed_at: '2026-12-02T00:00:00Z', stargazers_count: 10 },
      { full_name: 'acme/already-fresh', pushed_at: '2026-12-04T00:00:00Z', stargazers_count: 500 },
    ],
  }
  const selected = selectGitUpgradeCandidates(packagesData, snapshot)
  assert.deepEqual(selected.map((c) => c.slug), ['acme/old-verified', 'acme/already-fresh'])
})

test('GitHub-to-npm upgrades skip records with multiple package mappings', () => {
  const repo = { full_name: 'acme/demo', pushed_at: '2026-12-01T00:00:00Z' }
  const record = { packages: [
    { profile: 'web', source: 'github:acme/demo' },
    { profile: 'headless', source: 'github:acme/demo' },
  ] }
  const candidates = selectGitUpgradeCandidates(
    { entries: { 'acme/demo': record } },
    { fetched_at: SNAPSHOT_AT, repositories: [repo] },
  )
  assert.deepEqual(candidates, [])
  assert.throws(() => buildUpgradedRecord(record, 'acme-demo', '2026-12-08'), /exactly one package mapping/)
})

test('probeNpmUpgrade upgrades only when package.json is public and npm repository matches slug', async () => {
  const fetcher = async (url) => {
    if (url.endsWith('/acme/good/main/package.json')) {
      return new Response(JSON.stringify({ name: '@acme/dsh-good' }), { status: 200 })
    }
    if (url === 'https://registry.npmjs.org/%40acme%2Fdsh-good') {
      return new Response(JSON.stringify({
        'dist-tags': { latest: '1.0.0' },
        versions: { '1.0.0': { repository: { url: 'git+https://github.com/acme/good.git' } } },
      }), { status: 200 })
    }
    if (url.endsWith('/acme/squatted/main/package.json')) {
      return new Response(JSON.stringify({ name: 'squatted-pkg' }), { status: 200 })
    }
    if (url === 'https://registry.npmjs.org/squatted-pkg') {
      return new Response(JSON.stringify({
        'dist-tags': { latest: '1.0.0' },
        versions: { '1.0.0': { repository: { url: 'https://github.com/other/repo' } } },
      }), { status: 200 })
    }
    return new Response('not found', { status: 404 })
  }

  const ok = await probeNpmUpgrade({ slug: 'acme/good', defaultBranch: 'main' }, fetcher)
  assert.deepEqual(ok, { upgraded: true, packageName: '@acme/dsh-good' })

  const squatted = await probeNpmUpgrade({ slug: 'acme/squatted', defaultBranch: 'main' }, fetcher)
  assert.equal(squatted.upgraded, false)
  assert.match(squatted.reason, /does not match/)
})

test('buildUpgradedRecord preserves profile and writes manifest-backed repo-fallback', () => {
  const next = buildUpgradedRecord(
    { packages: [{ profile: 'desktop', source: 'github:acme/good', install: 'https://github.com/acme/good' }] },
    '@acme/dsh-good',
    '2026-12-08',
  )
  assert.equal(next.status, 'repo-fallback')
  assert.equal(next.verified_via, 'manifest@package.json (npm upgrade)')
  assert.equal(next.verified_by, 'ci-auto')
  assert.deepEqual(next.packages, [{
    profile: 'desktop',
    source: 'npm:@acme/dsh-good',
    command: 'dsh plugin --profile desktop add @acme/dsh-good',
    install: '@acme/dsh-good',
  }])
})
