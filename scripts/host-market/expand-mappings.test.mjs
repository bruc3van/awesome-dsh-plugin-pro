import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { resolve } from 'node:path'
import {
  applyProposals,
  compactEvidenceRecord,
  evidenceProposals,
  evidenceRecords,
  githubSlugFromUrl,
  identityClear,
  planOutsidePool,
  proposeRecord,
  renderPendingMarkdown,
} from './expand-mappings.mjs'

const commit = 'b'.repeat(40)
const SNAPSHOT = '2026-11-18T21:54:53Z'
const FRESH = '2026-11-01T00:00:00Z' // 17 days before the snapshot
const STALE = '2026-08-01T00:00:00Z' // 109 days before the snapshot
const gitPlugin = (name = 'demo') => ({
  name,
  versions: [
    {
      version: '1.0.0',
      source: {
        type: 'git',
        url: 'https://github.com/Owner/Demo',
        commit,
      },
    },
  ],
})
const npmPlugin = (name, extra = {}, engines) => ({
  name,
  ...extra,
  versions: [{
    version: '1.2.3',
    source: { type: 'npm', registry: 'https://registry.npmjs.org/' },
    ...(engines ? { engines: { dsh: engines } } : {}),
  }],
})

test('github slug normalization ignores git suffix, plus and case', () => {
  assert.equal(
    githubSlugFromUrl('git+https://GitHub.com/Owner/Demo.git'),
    'owner/demo',
  )
  assert.equal(githubSlugFromUrl('https://example.com/Owner/Demo'), '')
})

test('identity accepts matching repository URL, package name or README target, and rejects conflicting repository/homepage URLs', () => {
  assert.equal(
    identityClear('Owner/Demo', npmPlugin('other', { repository: { url: 'https://github.com/Owner/Demo' } })).ok,
    true,
  )
  assert.equal(identityClear('Owner/Demo', npmPlugin('demo')).ok, true)
  assert.equal(
    identityClear('Owner/Demo', npmPlugin('@acme/tool'), ['@acme/tool']).ok,
    true,
  )
  assert.equal(identityClear('Owner/Demo', npmPlugin('@acme/tool')).ok, false)

  // Regression: when npm metadata explicitly points to another repository,
  // neither a matching README prerequisite command nor a same-name repository
  // may override ownership.
  const foreignByReadme = identityClear(
    'C163q/dsh-bili-upstream-proxy-patch',
    npmPlugin('billion-context', { repository: { url: 'git+https://github.com/ranxianglei/billion-context.git' } }),
    ['billion-context@0.1.219'],
  )
  assert.equal(foreignByReadme.ok, false)
  assert.match(foreignByReadme.basis, /ranxianglei\/billion-context/)

  const foreignByName = identityClear(
    'OtherOwner/demo',
    npmPlugin('demo', { repository: { url: 'https://github.com/Owner/demo' } }),
    ['demo'],
  )
  assert.equal(foreignByName.ok, false)

  const foreignByHomepage = identityClear(
    'OtherOwner/demo',
    npmPlugin('demo', { homepage: 'https://github.com/Owner/demo#readme' }),
    ['demo'],
  )
  assert.equal(foreignByHomepage.ok, false)
})

test('unconstrained Git and matching npm become applyable mappings; incompatible ranges do not', () => {
  const git = proposeRecord({
    full_name: 'Owner/Demo',
    errors: [],
    readmes: [],
    candidates: [
      {
        origin: 'repository_discovery',
        name: 'demo',
        status: 'eligible_metadata',
        compatibilityUnconstrained: true,
        declaredCompatibleWithHost: null,
        plugin: gitPlugin(),
      },
    ],
    repository: { commit },
    outcome: 'mapping_can_be_added',
  })
  assert.equal(git.decision, 'apply')
  assert.equal(git.status, 'repo-fallback')
  // Tracked form: the repository pointer without the evidence commit; daily
  // regeneration re-resolves HEAD and pins that exact commit in the index.
  assert.equal(git.packages[0].source, 'github:Owner/Demo')
  assert.equal(git.packages[0].install, 'https://github.com/Owner/Demo')
  assert.match(git.verified_via, new RegExp(`manifest@${commit.slice(0, 12)}`))

  const npm = proposeRecord({
    full_name: 'Owner/Demo',
    errors: [],
    readmes: [{ targets: [{ install: 'demo' }] }],
    candidates: [
      {
        origin: 'npm',
        name: 'demo',
        status: 'eligible_metadata',
        compatibilityUnconstrained: true,
        declaredCompatibleWithHost: null,
        plugin: npmPlugin('demo', { repository: { url: 'https://github.com/Owner/Demo' } }),
      },
    ],
    outcome: 'mapping_can_be_added',
  })
  assert.equal(npm.decision, 'apply')
  assert.equal(npm.status, 'readme-verified')
  // Tracked form: unversioned npm so the daily regeneration resolves the
  // newest verified exact version into the published index.
  assert.equal(npm.packages[0].source, 'npm:demo')
  assert.equal(npm.packages[0].install, 'demo')

  const pinned = proposeRecord({
    full_name: 'Owner/Demo',
    errors: [],
    readmes: [{ targets: [{ install: 'demo@1.2.3' }] }],
    candidates: [
      {
        origin: 'npm',
        name: 'demo',
        status: 'eligible_metadata',
        compatibilityUnconstrained: true,
        declaredCompatibleWithHost: null,
        plugin: npmPlugin('demo', { repository: { url: 'https://github.com/Owner/Demo' } }),
      },
    ],
    outcome: 'mapping_can_be_added',
  })
  assert.equal(pinned.decision, 'apply')
  // Even when the README pins a version, packages.json records the release
  // line: numeric pins normalize to the bare package and the published index
  // pins the verified exact version downstream.
  assert.equal(pinned.packages[0].source, 'npm:demo')
  assert.equal(pinned.packages[0].install, 'demo')

  const channel = proposeRecord({
    full_name: 'Owner/Demo',
    errors: [],
    readmes: [{ targets: [{ install: 'demo@next' }] }],
    candidates: [
      {
        origin: 'npm',
        name: 'demo',
        status: 'eligible_metadata',
        compatibilityUnconstrained: true,
        declaredCompatibleWithHost: null,
        plugin: npmPlugin('demo', { repository: { url: 'https://github.com/Owner/Demo' } }),
      },
    ],
    outcome: 'mapping_can_be_added',
  })
  assert.equal(channel.decision, 'apply')
  assert.equal(channel.packages[0].source, 'npm:demo@next')
  assert.equal(channel.packages[0].install, 'demo@next')

  const documentedGit = proposeRecord({
    full_name: 'Owner/Demo',
    errors: [],
    readmes: [{ targets: [{ install: 'https://github.com/Owner/Demo#main' }] }],
    candidates: [
      {
        origin: 'repository_discovery',
        name: 'demo',
        status: 'eligible_metadata',
        compatibilityUnconstrained: true,
        declaredCompatibleWithHost: null,
        plugin: gitPlugin(),
      },
    ],
    repository: { commit },
    outcome: 'mapping_can_be_added',
  })
  assert.equal(documentedGit.decision, 'apply')
  // A README-documented branch/tag/SHA ref is normalized to the bare
  // repository; only monorepo path selectors survive in packages.json.
  assert.equal(documentedGit.packages[0].source, 'github:Owner/Demo')
  assert.equal(documentedGit.status, 'readme-verified')

  const unpinned = proposeRecord({
    full_name: 'Owner/Demo',
    errors: [],
    readmes: [],
    candidates: [
      {
        origin: 'repository_discovery',
        name: 'demo',
        status: 'eligible_metadata',
        plugin: { name: 'demo', versions: [{ version: '1.0.0', source: { type: 'git', url: 'https://github.com/Owner/Demo' } }] },
      },
    ],
    outcome: 'mapping_can_be_added',
  })
  assert.equal(unpinned.decision, 'skip')

  const blocked = proposeRecord({
    full_name: 'Owner/Demo',
    errors: [],
    readmes: [],
    candidates: [
      {
        origin: 'npm',
        name: 'demo',
        status: 'eligible_metadata',
        declaredCompatibleWithHost: false,
        plugin: npmPlugin('demo', { repository: { url: 'https://github.com/Owner/Demo' } }, '>=99.0.0'),
      },
    ],
    outcome: 'mapping_can_be_added',
  })
  assert.equal(blocked.decision, 'skip', 'a range no supported host satisfies stays unmapped')

  // Regression: evidence audited against a retired host version froze
  // `declaredCompatibleWithHost: false`; the proposal re-derives compatibility
  // from the declared range, so ranges the current hosts satisfy map again.
  const staleAudit = proposeRecord({
    full_name: 'Owner/Demo',
    errors: [],
    readmes: [{ targets: [{ install: 'demo' }] }],
    candidates: [
      {
        origin: 'npm',
        name: 'demo',
        status: 'eligible_metadata',
        declaredCompatibleWithHost: false,
        plugin: npmPlugin('demo', { repository: { url: 'https://github.com/Owner/Demo' } }, '>=0.2.1-rc.2 <0.3.0'),
      },
    ],
    outcome: 'mapping_can_be_added',
  })
  assert.equal(staleAudit.decision, 'apply')
})

test('opaque npm identity and templates wait for review; apply never overwrites', () => {
  const review = proposeRecord({
    full_name: 'Owner/Demo',
    errors: [],
    readmes: [],
    candidates: [
      {
        origin: 'npm',
        name: '@acme/other',
        status: 'eligible_metadata',
        plugin: npmPlugin('@acme/other'),
      },
    ],
    outcome: 'mapping_can_be_added',
  })
  assert.equal(review.decision, 'identity_review')
  const template = proposeRecord({
    full_name: 'Owner/Demo',
    errors: [],
    readmes: [],
    inputMode: 'unmapped',
    candidates: [
      {
        status: 'eligible_metadata',
        name: '@yourscope/your-plugin',
        path: 'examples/plugin',
        plugin: gitPlugin('@yourscope/your-plugin'),
      },
    ],
  })
  assert.equal(template.decision, 'identity_review')
  const applied = applyProposals(
    {
      schema_version: 1,
      entries: {
        'owner/existing': { packages: [{ profile: 'web', source: 'npm:old', install: 'old', command: 'dsh plugin add old' }], status: 'readme-verified', verified_date: '2026-10-01', verified_via: 'README' },
      },
    },
    [
      { repository: 'Owner/Existing', decision: 'apply', packages: [{ profile: 'web', source: 'npm:new@1.0.0', install: 'new@1.0.0', command: 'dsh plugin --profile web add new@1.0.0' }], status: 'readme-verified', verified_via: 'README' },
      { repository: 'Owner/Demo', decision: 'apply', packages: [{ profile: 'web', source: 'npm:demo@1.2.3', install: 'demo@1.2.3', command: 'dsh plugin --profile web add demo@1.2.3' }], status: 'readme-verified', verified_via: 'README' },
    ],
    '2026-10-22',
  )
  assert.equal(applied.packages.entries['owner/existing'].packages[0].source, 'npm:old')
  assert.ok(applied.packages.entries['owner/demo'])
  assert.deepEqual(applied.applied, ['Owner/Demo'])
  assert.deepEqual(applied.rejected, [])
})

test('admission gate isolates malformed, duplicate, or excluded proposals without aborting valid siblings', () => {
  const dupPkg = { profile: 'web', source: 'npm:dup-pkg', install: 'dup-pkg', command: 'dsh plugin --profile web add dup-pkg' }
  const result = applyProposals(
    { schema_version: 1, entries: {} },
    [
      {
        repository: 'Owner/Mismatched',
        decision: 'apply',
        packages: [{ profile: 'web', source: 'github:owner/mismatched', install: 'https://github.com/owner/mismatched', command: 'dsh plugin --profile web add github:other/repo' }],
        status: 'readme-verified',
        verified_via: 'README',
      },
      {
        repository: 'Owner/Duplicate',
        decision: 'apply',
        packages: [dupPkg, { ...dupPkg }],
        status: 'readme-verified',
        verified_via: 'README',
      },
      {
        repository: 'Owner/Excluded',
        decision: 'apply',
        packages: [{ profile: 'web', source: 'npm:excluded-pkg', install: 'excluded-pkg', command: 'dsh plugin --profile web add excluded-pkg' }],
        status: 'readme-verified',
        verified_via: 'README',
      },
      {
        repository: 'Owner/Valid',
        decision: 'apply',
        packages: [{ profile: 'web', source: 'npm:valid-pkg', install: 'valid-pkg', command: 'dsh plugin --profile web add valid-pkg' }],
        status: 'readme-verified',
        verified_via: 'README',
      },
    ],
    '2026-12-25',
    { excludedNames: new Set(['owner/excluded']) },
  )
  assert.deepEqual(result.applied, ['Owner/Valid'])
  assert.ok(result.packages.entries['owner/valid'])
  assert.equal(result.packages.entries['owner/mismatched'], undefined)
  assert.equal(result.packages.entries['owner/duplicate'], undefined)
  assert.equal(result.packages.entries['owner/excluded'], undefined)
  assert.deepEqual(result.rejected.map((item) => item.repository), ['Owner/Mismatched', 'Owner/Duplicate', 'Owner/Excluded'])

  const conflictResult = applyProposals(
    {
      schema_version: 1,
      entries: {
        'alice/demo': {
          packages: [{ profile: 'web', source: 'npm:demo', install: 'demo', command: 'dsh plugin --profile web add demo' }],
          status: 'readme-verified',
          verified_date: '2026-12-01',
          verified_via: 'README',
        },
      },
    },
    [
      {
        repository: 'Bob/demo-companion',
        decision: 'apply',
        packages: [{ profile: 'web', source: 'npm:demo@next', install: 'demo@next', command: 'dsh plugin --profile web add demo@next' }],
        status: 'readme-verified',
        verified_via: 'README',
      },
      {
        repository: 'Alice/demo-monorepo',
        decision: 'apply',
        packages: [{ profile: 'web', source: 'npm:demo', install: 'demo', command: 'dsh plugin --profile web add demo' }],
        status: 'readme-verified',
        verified_via: 'README',
      },
    ],
    '2026-12-31',
  )
  assert.deepEqual(conflictResult.applied, ['Alice/demo-monorepo'])
  assert.equal(conflictResult.packages.entries['bob/demo-companion'], undefined)
  assert.equal(conflictResult.rejected.length, 1)
  assert.equal(conflictResult.rejected[0].repository, 'Bob/demo-companion')
  assert.match(conflictResult.rejected[0].reason, /already mapped to another owner \(alice\/demo\)/)
})

test('compactEvidenceRecord preserves all fields needed for host-upgrade offline replay', () => {
  const fullRecord = {
    full_name: 'Owner/Demo',
    inputMode: 'unmapped',
    outcome: 'mapping_can_be_added',
    errors: [],
    extraAuditNoise: 'x'.repeat(5000),
    repository: { commit: '0123456789abcdef0123456789abcdef01234567', branch: 'main', tree: ['a', 'b'] },
    readmes: [{ path: 'README.md', sha256: 'abc', targets: [{ install: 'demo@next', line: 'dsh plugin add demo@next' }] }],
    candidates: [
      {
        origin: 'npm',
        name: 'demo',
        status: 'eligible_metadata',
        declaredRange: '>=0.2.1-rc.2 <0.4.0',
        declaredCompatibleWithHost: false,
        plugin: {
          name: 'demo',
          description: 'verbose description dropped on compaction',
          repository: { url: 'https://github.com/Owner/Demo' },
          versions: [{ version: '1.2.3', source: { type: 'npm' }, engines: { dsh: '>=0.2.1-rc.2 <0.4.0' }, extra: 1 }],
        },
      },
    ],
  }
  const compacted = compactEvidenceRecord(fullRecord, '2026-12-25')
  assert.equal(compacted.audited_date, '2026-12-25')
  assert.equal(compacted.extraAuditNoise, undefined)
  assert.deepEqual(proposeRecord(compacted), proposeRecord(fullRecord))
})

test('evidenceRecords prioritizes newer monthly JSONL records over legacy per-batch directories', async (t) => {
  const dir = await mkdtemp(resolve(tmpdir(), 'evidence-order-test-'))
  t.after(() => rm(dir, { recursive: true, force: true }))
  await mkdir(resolve(dir, '28cd5ad09527/repos'), { recursive: true })
  await writeFile(
    resolve(dir, '28cd5ad09527/repos/001.json'),
    JSON.stringify({ full_name: 'Owner/Demo', outcome: 'needs_upstream_declaration', errors: [] }),
  )
  await writeFile(
    resolve(dir, 'evidence-2026-11.jsonl'),
    `${JSON.stringify({ full_name: 'Owner/Demo', audited_date: '2026-11-17', outcome: 'mapping_can_be_added', errors: [] })}\n`,
  )
  const records = await evidenceRecords(dir)
  assert.equal(records.length, 1)
  assert.equal(records[0].outcome, 'mapping_can_be_added')
  assert.equal(records[0].audited_date, '2026-11-17')
})

test('renderPendingMarkdown preserves top-level reason for admission-rejected proposals', () => {
  const md = renderPendingMarkdown(
    [{ repository: 'Owner/Bad', decision: 'identity_review', reason: 'admission gate rejected: bad install' }],
    '2026-12-25',
  )
  assert.match(md, /\| Owner\/Bad \| admission gate rejected: bad install \|/)
})

test('outside pool is star-ranked unmapped approved plugins', () => {
  const plan = planOutsidePool(
    {
      snapshot: {
        fetched_at: SNAPSHOT,
        repositories: [
          { id: 1, full_name: 'a/high', description: 'plugin', stargazers_count: 9, pushed_at: FRESH },
          { id: 2, full_name: 'a/mapped', description: 'plugin', stargazers_count: 90, pushed_at: FRESH },
          { id: 5, full_name: 'a/five', description: 'plugin', stargazers_count: 5, pushed_at: FRESH },
          { id: 3, full_name: 'a/low', description: 'plugin', stargazers_count: 2, pushed_at: FRESH },
          { id: 6, full_name: 'a/stale', description: 'plugin', stargazers_count: 70, pushed_at: STALE },
          { id: 4, full_name: 'a/archived', description: 'plugin', stargazers_count: 80, archived: true, pushed_at: FRESH },
        ],
      },
      curated: {},
      approved: { 'a/high': '2026-10-01', 'a/mapped': '2026-10-01', 'a/five': '2026-10-01', 'a/low': '2026-10-01', 'a/stale': '2026-10-01', 'a/archived': '2026-10-01' },
      packages: { entries: { 'a/mapped': {} } },
    },
    10,
  )
  // Stars only rank the backlog now; no push in the 90 days before the snapshot (a/stale) is what still blocks a new mapping.
  assert.deepEqual(plan.map((row) => row.full_name), ['a/high', 'a/five', 'a/low'])
})

test('same-day terminal skips leave the plan so batches dig into fresh repositories', () => {
  const plan = planOutsidePool(
    {
      snapshot: {
        fetched_at: SNAPSHOT,
        repositories: [
          { id: 1, full_name: 'a/high', description: 'plugin', stargazers_count: 9, pushed_at: FRESH },
          { id: 2, full_name: 'a/skipped-today', description: 'plugin', stargazers_count: 8, pushed_at: FRESH },
          { id: 3, full_name: 'a/next', description: 'plugin', stargazers_count: 6, pushed_at: FRESH },
        ],
      },
      curated: {},
      approved: { 'a/high': '2026-10-01', 'a/skipped-today': '2026-10-01', 'a/next': '2026-10-01' },
      packages: { entries: {} },
      skipNames: new Set(['a/skipped-today']),
    },
    10,
  )
  assert.deepEqual(plan.map((row) => row.full_name), ['a/high', 'a/next'])
})

test('fresh repositories outrank deferred evidence until the fresh backlog is exhausted', () => {
  const input = {
    snapshot: {
      fetched_at: SNAPSHOT,
      repositories: [
        { id: 1, full_name: 'a/deferred-high', description: 'plugin', stargazers_count: 100, pushed_at: FRESH },
        { id: 2, full_name: 'a/fresh-low', description: 'plugin', stargazers_count: 1, pushed_at: FRESH },
      ],
    },
    curated: {},
    approved: { 'a/deferred-high': '2026-10-01', 'a/fresh-low': '2026-10-01' },
    packages: { entries: {} },
    deferredNames: new Set(['a/deferred-high']),
  }
  assert.deepEqual(planOutsidePool(input, 10).map((row) => row.full_name), ['a/fresh-low', 'a/deferred-high'])
  assert.deepEqual(planOutsidePool(input, 1).map((row) => row.full_name), ['a/fresh-low'])
})

test('replaying stored evidence never re-adds a reviewed catalog-mapping skip', () => {
  const record = (fullName) => ({
    full_name: fullName,
    errors: [],
    readmes: [],
    candidates: [{
      origin: 'repository_discovery',
      name: 'demo',
      status: 'eligible_metadata',
      compatibilityUnconstrained: true,
      declaredCompatibleWithHost: null,
      plugin: gitPlugin(),
    }],
    repository: { commit },
    outcome: 'mapping_can_be_added',
  })
  const eligible = new Set(['owner/demo', 'owner/gone'])
  const mapped = new Set()
  const proposals = evidenceProposals([record('Owner/Demo'), record('Owner/Gone')], {
    mapped,
    eligible,
    skipNames: new Set(['owner/gone']),
  })
  assert.deepEqual(proposals.map((p) => p.repository), ['Owner/Demo'])
  assert.ok(mapped.has('owner/demo') && !mapped.has('owner/gone'))
  // Already-mapped and ineligible repositories stay out too.
  assert.equal(evidenceProposals([record('Owner/Demo')], { mapped, eligible }).length, 0)
  assert.equal(evidenceProposals([record('Other/Repo')], { mapped: new Set(), eligible }).length, 0)
})
