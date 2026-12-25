import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import YAML from 'yaml'

const dir = new URL('../../.github/workflows/', import.meta.url)
const workflows = new Map(readdirSync(dir).filter(n => n.endsWith('.yml')).map(n => [n, YAML.parse(readFileSync(new URL(n, dir), 'utf8'))]))

test('workflow_run publication graph has no cycles, unknown parents, or chains over three levels', () => {
  const byName = new Map([...workflows.values()].map(w => [w.name, w]))
  function visit(w, path = []) {
    assert.ok(!path.includes(w.name), `cycle: ${[...path, w.name].join(' -> ')}`)
    assert.ok(path.length <= 3, `workflow_run depth exceeds GitHub limit: ${[...path, w.name].join(' -> ')}`)
    for (const parent of w.on.workflow_run?.workflows ?? []) {
      assert.ok(byName.has(parent), `unknown upstream: ${parent}`)
      visit(byName.get(parent), [...path, w.name])
    }
  }
  for (const w of workflows.values()) visit(w)
})

test('one daily mapping job feeds the host index once, then the npm feed', () => {
  assert.ok(!workflows.has('expand-subscription-mappings.yml'), 'expansion is folded into the daily mapping job')
  const fill = workflows.get('fill-catalog-mappings.yml')
  const host = workflows.get('refresh-host-market.yml')
  const publish = workflows.get('publish-npm-feed.yml')
  assert.ok(host.on.workflow_run.workflows.includes(fill.name), 'the daily mapping job refreshes the index')
  assert.ok(publish.on.workflow_run.workflows.includes(host.name), 'the published index triggers the feed build')
  assert.ok(!fill.on.workflow_run, 'the mapping job must not form a publication feedback loop')
  assert.deepEqual(fill.on.schedule.map((entry) => entry.cron), ['40 15 * * *'], 'mapping runs once a day, after the snapshot')
  const runs = fill.jobs.fill.steps.map((step) => step.run ?? '').join('\n')
  assert.match(runs, /catalog-mappings\.mjs [^\n]*--limit 600[^\n]*--max-new-review 50/)
  assert.match(runs, /expand-mappings\.mjs --fill --size 200/)
  assert.doesNotMatch(runs, /for batch in/, 'one expansion batch per day')
  assert.match(runs, /git add [^\n]*data\/review\/subscription/, 'the subscription review queue is committed with the mappings')
})

test('reviewed source changes reach host index first, then cascade to npm feed and R2', () => {
  assert.ok(!workflows.has('refresh-market.yml'))
  assert.ok(!workflows.has('refresh-market-v2.yml'), 'the schema-2 feed was retired')
  const host = workflows.get('refresh-host-market.yml')
  assert.ok(host.on.workflow_run.workflows.includes(workflows.get('update-catalog.yml').name), 'snapshots refresh the index')
  for (const path of [
    'data/approved.json', 'data/curated.json', 'data/packages.json', 'data/featured.json',
    'scripts/market-pool.mjs', 'scripts/market-shadow.mjs', 'scripts/market-wire.mjs',
  ]) {
    assert.ok(host.on.push.paths.includes(path), `${path} must regenerate the official host index`)
  }
  assert.ok(host.jobs['publish-r2'], 'Plan A R2 mirror job must exist on host publication')
  assert.match(host.jobs['publish-r2']['continue-on-error'], /!startsWith\(inputs\.repair_key, 'r2:'\)/)
  const publish = workflows.get('publish-npm-feed.yml')
  assert.ok(publish.on.workflow_run.workflows.includes(host.name))
  assert.ok(publish.on.workflow_run.workflows.includes(workflows.get('update-catalog.yml').name))
  assert.ok(publish.on.workflow_run.workflows.includes(workflows.get('fill-catalog-mappings.yml').name))
  assert.match(publish.jobs.publish.if, /conclusion == 'success'/)
  assert.doesNotMatch(publish.jobs.publish.if, /failure|cancelled|skipped/)
  const gate = publish.jobs.publish.steps.find((step) => step.id === 'release')
  assert.match(gate.run, /git diff --quiet FETCH_HEAD HEAD/)
  assert.match(gate.run, /source-inputs\.mjs/)
  assert.match(gate.run, /feedPublishable/)
  assert.equal(publish.jobs.publish.steps.find((step) => step.id === 'publish').if, "steps.release.outputs.ready == 'true'")
  for (const path of ['data/approved.json', 'data/curated.json', 'data/packages.json', 'data/featured.json', 'scripts/safe-market-catalog.mjs']) {
    assert.ok(publish.on.push.paths.includes(path), `${path} must trigger decoupled npm feed publication`)
  }
})

test('publishers follow main and npm publication is not cancelled midway', () => {
  for (const w of workflows.values()) {
    for (const job of Object.values(w.jobs)) {
      if (w.on.workflow_run && !job.needs) assert.match(job.if, /head_branch/)
    }
  }
  for (const name of ['fill-catalog-mappings', 'refresh-host-market', 'refresh-showcase', 'update-catalog', 'publish-npm-feed']) {
    const job = Object.values(workflows.get(`${name}.yml`).jobs)[0]
    assert.equal(job.steps[0].with.ref, 'main')
  }
  assert.equal(workflows.get('publish-npm-feed.yml').concurrency['cancel-in-progress'], false)
})

test('cap literals stay in lockstep with policy.mjs across CI gates', async () => {
  const { readFileSync } = await import('node:fs')
  const { MAX_PLUGINS } = await import('../host-market/policy.mjs')
  const mapping = readFileSync(new URL('../../.github/workflows/fill-catalog-mappings.yml', import.meta.url), 'utf8')
  const publication = readFileSync(new URL('../../.github/workflows/refresh-host-market.yml', import.meta.url), 'utf8')
  assert.ok(!/count\s*<\s*\d+/.test(mapping), 'mapping must not gate on a plugin count')
  assert.ok(publication.includes(`<= ${MAX_PLUGINS}`), 'publish artifact gate must use the sanity ceiling')
  assert.ok(!mapping.includes('toward 1000') && !publication.includes('<= 1000'), 'stale cap literals must not survive')
})

test('the feed publisher runs only fast data gates; the heavy regression suite gates code in validate-curated', () => {
  const publish = workflows.get('publish-npm-feed.yml').jobs.publish
  const runs = publish.steps.map((step) => step.run ?? '').join('\n')
  const heavy = ['test-publish-npm-feed.mjs', 'test-readme-install.mjs', 'test-safe-market-catalog.mjs', 'test-catalog-mappings.mjs']
  for (const file of heavy) assert.ok(!runs.includes(file), `${file} must not run inside the npm publish job`)
  assert.doesNotMatch(runs, /node --test/, 'no regression suite inside the npm publish job')
  assert.match(runs, /publish-npm-feed\.mjs --publish/, 'the publisher (which spawns validate-packages / validate-market-catalog) still runs')
  // The cap sits above the combined sequential mirror-sync (22m) and jsDelivr
  // purge (15m) budgets so neither step gets cancelled by the outer job cap.
  assert.ok(publish['timeout-minutes'] <= 45, 'the publish job cap must stay bounded even with the mirror-sync and purge steps')
  const verify = publish.steps.find((step) => step.name === 'Verify npmmirror serves the published feed')
  const purge = publish.steps.find((step) => step.name === 'Refresh jsDelivr feed aliases')
  assert.ok(verify, 'the mirror verification step must exist')
  assert.ok(purge, 'the jsDelivr purge step must exist')
  assert.ok(
    verify['timeout-minutes'] + purge['timeout-minutes'] < publish['timeout-minutes'],
    'combined step timeouts must sit strictly below the job timeout so a stuck step fails cleanly rather than cancelling the job',
  )

  const curated = workflows.get('validate-curated.yml')
  const suite = curated.jobs.validate.steps.map((step) => step.run ?? '').join('\n')
  const runsAllScriptTests = /node --test\s+scripts\/test-\*\.mjs/.test(suite)
  for (const file of heavy) assert.ok(runsAllScriptTests || suite.includes(file), `${file} must keep running in validate-curated.yml`)
  for (const path of ['scripts/**', '.github/workflows/**']) {
    assert.ok(curated.on.pull_request.paths.includes(path), `PRs touching ${path} run the suite`)
    assert.ok(curated.on.push.paths.includes(path), `pushes touching ${path} run the suite`)
  }
})

test('npmmirror sync verification polls the consumer-facing endpoint and fails loudly instead of warning', () => {
  // Fire-and-forget pings were silent in the worst way: the 2026-11-25 sync
  // ran seconds after npm publish, synced zero versions, and the mirror served
  // stale data for nearly an hour with a green workflow. The contract now:
  // the publisher names its target version as a step output, a verification
  // step polls the mirror's consumer endpoint until it serves that version,
  // and the await script — not the YAML — owns the sync-task re-firing.
  const publish = workflows.get('publish-npm-feed.yml').jobs.publish
  const publishStep = publish.steps.find((step) => step.run?.includes('publish-npm-feed.mjs --publish'))
  assert.equal(publishStep?.id, 'publish', 'the publish step must export its outputs for the verification step')
  const verifyStep = publish.steps.find((step) => step.name === 'Verify npmmirror serves the published feed')
  assert.equal(verifyStep?.env?.FEED_VERSION, '${{ steps.publish.outputs.feed_version }}', 'feed_version passes through env rather than inline interpolation')
  const runs = publish.steps.map((step) => step.run ?? '').join('\n')
  assert.match(
    runs,
    /await-npm-mirror-sync\.mjs "\$FEED_VERSION"/,
    'the verification step polls for the exact version the publisher reported',
  )
  const script = readFileSync(new URL('../await-npm-mirror-sync.mjs', import.meta.url), 'utf8')
  assert.match(script, /PKG_NAME = 'awesome-dsh-plugin-feed'/, 'the script targets the feed package')
  assert.match(script, /registry-direct\.npmmirror\.com\/-\/package\/\$\{PKG_NAME\}\/syncs/, 'the sync-task route is re-fired while the mirror lags')
  assert.match(script, /registry\.npmmirror\.com\/\$\{PKG_NAME\}\/latest/, 'the consumer-facing /latest endpoint is what gets polled')
  assert.match(script, /process\.exit\(1\)/, 'an exhausted budget fails the workflow — silent staleness is worse than a red run')
  assert.doesNotMatch(runs, /npmmirror[^\n]*\|\| true/, 'mirror verification must never be silenced')
})

test('host index generation step times out before its job and leaves a failure report', () => {
  const refresh = workflows.get('refresh-host-market.yml').jobs.refresh
  const genStep = refresh.steps.find((step) => step.name === 'Generate and validate without write credentials')
  assert.ok(genStep, 'generation step must exist')
  assert.equal(typeof genStep['timeout-minutes'], 'number', 'generation step must declare timeout-minutes')
  assert.ok(
    genStep['timeout-minutes'] < refresh['timeout-minutes'],
    'step timeout must sit strictly below the job timeout so a timeout concludes as failure rather than cancelled',
  )
  assert.equal(genStep.env?.GH_TOKEN, '${{ github.token }}', 'read-only GH_TOKEN is wired for gh auth setup-git')
  assert.match(genStep.run, /gh auth setup-git/, 'GitHub HTTPS git lookups must authenticate with the read-only token')
})

test('bot-triggered host market refresh dispatches npm feed publication and release gate waits for run completion', () => {
  const host = workflows.get('refresh-host-market.yml')
  const trigger = host.jobs['trigger-feed']
  assert.ok(trigger, 'trigger-feed job must exist on refresh-host-market.yml')
  assert.ok(trigger.needs.includes('publish') && trigger.needs.includes('publish-r2'))
  assert.equal(trigger['continue-on-error'], true)
  assert.equal(trigger.permissions?.actions, 'write')
  assert.match(trigger.if, /needs\.publish\.outputs\.published == 'true'/)
  assert.match(trigger.if, /workflow_dispatch/)
  assert.match(trigger.if, /github-actions\[bot\]/)
  const triggerRun = trigger.steps.map((step) => step.run ?? '').join('\n')
  assert.match(triggerRun, /gh workflow run publish-npm-feed\.yml/)

  const publish = workflows.get('publish-npm-feed.yml')
  const gate = publish.jobs.publish.steps.find((step) => step.id === 'release')
  assert.ok(gate, 'release gate step must exist')
  assert.match(gate.run, /completed/)
  assert.match(gate.run, /conclusion" = success/)
})

test('stage-0 workflow hardening guards selection-meta staging, host-drift issue permissions, and non-overlapping schedules', () => {
  const update = workflows.get('update-catalog.yml')
  assert.equal(typeof update.jobs.update['timeout-minutes'], 'number')
  const updateRuns = update.jobs.update.steps.map((step) => step.run ?? '').join('\n')
  assert.match(updateRuns, /data\/plugin-selection-meta\.json/, 'rename sync must stage data/plugin-selection-meta.json')
  const driftJob = update.jobs['report-host-drift']
  assert.ok(driftJob, 'isolated report-host-drift job must exist')
  assert.equal(driftJob.permissions?.issues, 'write')
  assert.equal(driftJob['continue-on-error'], true)

  const fill = workflows.get('fill-catalog-mappings.yml')
  const fillRuns = fill.jobs.fill.steps.map((step) => step.run ?? '').join('\n')
  assert.match(fillRuns, /node scripts\/validate-market-catalog\.mjs/, 'mapping job runs the market-catalog gate before committing')

  const host = workflows.get('refresh-host-market.yml')
  assert.equal(host.on.schedule, undefined, 'refresh-host-market must not collide with the daily snapshot schedule')
  const cacheStep = host.jobs.refresh.steps.find((step) => String(step.uses ?? '').startsWith('actions/cache@'))
  assert.ok(cacheStep, 'refresh job restores and saves the cross-run verification cache')
  const genStep = host.jobs.refresh.steps.find((step) => step.name === 'Generate and validate without write credentials')
  assert.equal(genStep?.env?.HOST_MARKET_VERIFY_CACHE, 'Temp/host-market-cache/verify-cache.json')
  const publishCheckout = host.jobs.publish.steps.find((step) => String(step.uses ?? '').startsWith('actions/checkout@'))
  assert.equal(publishCheckout?.with?.['fetch-depth'], 0, 'publish job keeps full history so market-release fast-forwards atomically')

  const reverify = workflows.get('reverify-packages.yml')
  assert.equal(reverify.permissions?.contents, 'read', 'reverify workflow stays read-only on repository contents')
  const reverifyReport = reverify.jobs['report-drift']
  assert.ok(reverifyReport, 'isolated report-drift job must exist on reverify-packages.yml')
  assert.equal(reverifyReport.permissions?.issues, 'write')
  assert.equal(reverifyReport['continue-on-error'], true)
})
