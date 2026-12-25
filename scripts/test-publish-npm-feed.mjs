import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, cp, writeFile, readFile, readdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';

const repo = resolve(dirname(fileURLToPath(import.meta.url)), '..');
async function fixture(t) {
  const root = await mkdtemp(resolve(tmpdir(), 'feed-publish-test-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(resolve(root, 'scripts'));
  await mkdir(resolve(root, 'scripts/host-market'));
  await cp(resolve(repo, 'data'), resolve(root, 'data'), { recursive: true });
  for (const file of await readdir(resolve(repo, 'scripts'))) {
    if (!file.endsWith('.mjs') || file.startsWith('test-')) continue;
    await cp(resolve(repo, 'scripts', file), resolve(root, 'scripts', file));
  }
  await cp(resolve(repo, 'scripts/host-market/source-inputs.mjs'), resolve(root, 'scripts/host-market/source-inputs.mjs'));
  await cp(resolve(repo, 'scripts/host-market/policy.mjs'), resolve(root, 'scripts/host-market/policy.mjs'));
  const hash = (bytes) => createHash('sha256').update(bytes).digest('hex');
  const reportPath = resolve(root, 'data/dsh-market-index.report.json');
  const report = JSON.parse(await readFile(reportPath));
  for (const file of Object.keys(report.candidateSelection.sourceSha256)) {
    report.candidateSelection.sourceSha256[file] = hash(await readFile(resolve(root, file)));
  }
  report.starSource = 'repository';
  const reportRaw = JSON.stringify(report);
  await writeFile(reportPath, reportRaw);
  const releasePath = resolve(root, 'data/dsh-market-release.json');
  const release = JSON.parse(await readFile(releasePath));
  await writeFile(releasePath, JSON.stringify({ ...release, auditSha256: hash(reportRaw) }));
  return root;
}
async function run(root, response, publish = true) {
  // Replace only npm execution; validation still runs as real child processes.
  await writeFile(resolve(root, 'mock.mjs'), `
    import cp from 'node:child_process';
    import { syncBuiltinESMExports } from 'node:module';
    const original = cp.spawnSync;
    cp.spawnSync = (cmd, ...args) => cmd === 'npm'
      ? (console.log('MOCK_NPM_PUBLISH'), {status: 0}) : original(cmd, ...args);
    syncBuiltinESMExports();
    globalThis.fetch = async () => { ${response} };
  `);
  // Spawn with cwd + relative specifiers: absolute paths break on Windows —
  // a bare "C:\…" dies with ERR_UNSUPPORTED_ESM_URL_SCHEME, and a file:// URL
  // gets its slashes normalized into an unresolvable "file:\C:\…" argument.
  // "./mock.mjs" and the entry resolve against cwd on every platform.
  return spawnSync(process.execPath, ['--import', './mock.mjs', './scripts/publish-npm-feed.mjs', ...(publish ? ['--publish'] : [])], { cwd: root, encoding: 'utf8' });
}

test('registry errors block publishing but permit an explicitly offline build', async (t) => {
  const root = await fixture(t);
  for (const response of ["throw new Error('timeout')", 'return {status:503,ok:false}']) {
    const result = await run(root, response);
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /Registry lookup failed/);
    assert.doesNotMatch(result.stdout, /MOCK_NPM_PUBLISH/);
  }
  assert.equal((await run(root, "throw new Error('timeout')", false)).status, 0);
});

test('invalid install mappings never reach npm', async (t) => {
  const root = await fixture(t);
  const file = resolve(root, 'data/packages.json');
  const packages = JSON.parse(await readFile(file, 'utf8'));
  const [slug] = Object.keys(packages.entries);
  packages.entries[slug].packages[0].install = 'not-the-source';
  await writeFile(file, JSON.stringify(packages));
  const result = await run(root, 'return {status:404,ok:false}');
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /install must be/);
  assert.doesNotMatch(result.stdout, /MOCK_NPM_PUBLISH/);
});

test('newly blacklisted subscription plugins block decoupled feed publication until host index refreshes', async (t) => {
  const root = await fixture(t);
  const index = JSON.parse(await readFile(resolve(root, 'data/dsh-market-index.json'), 'utf8'));
  const target = index.plugins.find((plugin) => plugin.repository?.url && !plugin.metadata?.labels?.includes('featured'));
  assert.ok(target, 'fixture must include a non-featured plugin with a repository URL');
  const slug = target.repository.url.match(/^https:\/\/github\.com\/([^/]+\/[^/#?]+)/i)[1].replace(/\.git$/, '').toLowerCase();
  const curatedFile = resolve(root, 'data/curated.json');
  const curated = JSON.parse(await readFile(curatedFile, 'utf8'));
  curated.excluded_repos[slug] = 'excluded in test';
  await writeFile(curatedFile, JSON.stringify(curated));
  const result = await run(root, 'return {status:404,ok:false}');
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /newly blocked repositories/);
  assert.doesNotMatch(result.stdout, /MOCK_NPM_PUBLISH/);
});

test('invalid selection metadata never reaches npm', async (t) => {
  const root = await fixture(t);
  const file = resolve(root, 'data/plugin-selection-meta.json');
  const meta = JSON.parse(await readFile(file, 'utf8'));
  const [slug] = Object.keys(meta.meta);
  meta.meta[slug].s = 'short';
  await writeFile(file, JSON.stringify(meta));
  const result = await run(root, 'return {status:404,ok:false}');
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /plugin-selection-meta\.json is invalid/);
  assert.doesNotMatch(result.stdout, /MOCK_NPM_PUBLISH/);
});

test('first publication, unchanged feed no-op and homepage correction', async (t) => {
  const root = await fixture(t);
  const first = await run(root, 'return {status:404,ok:false}');
  assert.equal(first.status, 0, first.stderr);
  assert.match(first.stdout, /MOCK_NPM_PUBLISH/);
  assert.deepEqual(
    (await readdir(resolve(root, 'dist-npm/data'))).sort(),
    ['catalog-v5', 'dsh-market-index.json', 'market-catalog-v4.json', 'packages.json', 'plugin-selection-meta.json', 'web-details-v1.json'],
  );
  const v5Manifest = JSON.parse(await readFile(resolve(root, 'dist-npm/data/catalog-v5/manifest.json'), 'utf8'));
  assert.equal(v5Manifest.schema_version, 5);
  assert.equal(v5Manifest.subscription_path, 'data/dsh-market-index.json');
  assert.ok(v5Manifest.chunks.length >= 10);
  const manifest = JSON.parse(await readFile(resolve(root, 'dist-npm/package.json'), 'utf8'));
  assert.match(manifest.feedCatalogV5Sha256, /^[a-f0-9]{64}$/);
  assert.equal(v5Manifest.feed_version, manifest.version);
  const webDetailsBytes = await readFile(resolve(root, 'dist-npm/data/web-details-v1.json'));
  assert.equal(manifest.feedWebDetailsSha256, createHash('sha256').update(webDetailsBytes).digest('hex'));
  assert.equal(JSON.parse(webDetailsBytes).feedVersion, manifest.version);
  assert.equal(manifest.homepage, 'https://dsh-market-pro.com/');
  assert.equal(manifest.repository.url, 'git+https://github.com/bruc3van/awesome-dsh-plugin-pro.git');
  const readme = await readFile(resolve(root, 'dist-npm/README.md'), 'utf8');
  assert.match(readme, /\[DSH Market Pro\]\(https:\/\/dsh-market-pro\.com\/\)/);
  assert.match(readme, /https:\/\/www\.npmjs\.com\/package\/dsh-market-pro/);
  const doc = { 'dist-tags': { latest: manifest.version }, versions: { [manifest.version]: manifest } };
  const response = () => `return {ok:true,status:200,json:async()=>(${JSON.stringify(doc)})}`;
  const noop = await run(root, response());
  assert.equal(noop.status, 0, noop.stderr);
  assert.doesNotMatch(noop.stdout, /MOCK_NPM_PUBLISH/);
  // A homepage correction must publish even when the catalog digest is unchanged.
  doc.versions[manifest.version].homepage = 'https://github.com/bruc3van/awesome-dsh-plugin-pro#readme';
  const bump = await run(root, response());
  assert.equal(bump.status, 0, bump.stderr);
  const next = JSON.parse(await readFile(resolve(root, 'dist-npm/package.json'), 'utf8'));
  assert.equal(next.version, manifest.version.replace(/\.0$/, '.1'));
  assert.equal(next.feedDigest, manifest.feedDigest);
  assert.equal(next.homepage, 'https://dsh-market-pro.com/');
  const catalog = JSON.parse(await readFile(resolve(root, 'dist-npm/data/market-catalog-v4.json'), 'utf8'));
  const index = JSON.parse(await readFile(resolve(root, 'data/dsh-market-index.json'), 'utf8'));
  assert.equal(catalog.schema_version, 4);
  assert.equal(catalog.subscription?.plugins?.length, index.plugins.length);
  assert.ok(catalog.entries.length > 1000);
  // The shipped catalog carries its publish identity so consumers can compare
  // freshness across mirrors even when two publishes share one crawl snapshot.
  assert.equal(catalog.feed_version, next.version);
  assert.ok(Number.isFinite(Date.parse(catalog.published_at)), 'published_at must be an ISO timestamp');
  // Note the digest's volatility gate is already proven by the no-op above:
  // every run stamps a fresh published_at, so a digest that included it could
  // never have matched the registry's feedDigest.
});

test('a subscription-only publication changes the npm digest and retains its logos', async t => {
  const root = await fixture(t);
  const first = await run(root, 'return {status:404,ok:false}');
  assert.equal(first.status, 0, first.stderr);
  const manifest = JSON.parse(await readFile(resolve(root, 'dist-npm/package.json'), 'utf8'));
  const indexFile = resolve(root, 'data/dsh-market-index.json');
  const index = JSON.parse(await readFile(indexFile, 'utf8'));
  // Titles are strings unless a plugin manifest localizes them ({zh, en});
  // the pinned first plugin usually carries a plain string, so mutate a
  // localized one to move the digest.
  const localized = index.plugins.find((p) => p.title && typeof p.title === 'object' && typeof p.title.zh === 'string');
  assert.ok(localized, 'the fixture needs a plugin with a localized title');
  localized.title.zh += ' 更新';
  const raw = JSON.stringify(index);
  await writeFile(indexFile, raw);
  const reportFile = resolve(root, 'data/dsh-market-index.report.json');
  const report = JSON.parse(await readFile(reportFile, 'utf8'));
  report.indexSha256 = createHash('sha256').update(raw).digest('hex');
  const reportRaw = JSON.stringify(report);
  await writeFile(reportFile, reportRaw);
  const releaseFile = resolve(root, 'data/dsh-market-release.json');
  const release = JSON.parse(await readFile(releaseFile));
  await writeFile(releaseFile, JSON.stringify({
    ...release,
    indexSha256: report.indexSha256,
    auditSha256: createHash('sha256').update(reportRaw).digest('hex'),
  }));
  const doc = { 'dist-tags': { latest: manifest.version }, versions: { [manifest.version]: manifest } };
  const next = await run(root, `return {ok:true,status:200,json:async()=>(${JSON.stringify(doc)})}`);
  assert.equal(next.status, 0, next.stderr);
  assert.match(next.stdout, /MOCK_NPM_PUBLISH/);
  const catalog = JSON.parse(await readFile(resolve(root, 'dist-npm/data/market-catalog-v4.json'), 'utf8'));
  assert.equal(catalog.subscription?.plugins?.length, index.plugins.length);
  // v4 folds subscription icons/keywords into dictionaries — the logo must
  // survive somewhere in the shipped payload.
  assert.ok(JSON.stringify(catalog).includes(index.plugins[0].icon), 'the first subscription icon must be retained');
});

test('an E409 version collision retries once with a bumped patch', async (t) => {
  const root = await fixture(t);
  // The raced packument read never lists the colliding version — the retry
  // must recover it from the 409 body alone.
  const day = new Date().toISOString().slice(0, 10).replaceAll('-', '');
  await writeFile(resolve(root, 'mock.mjs'), `
    import cp from 'node:child_process';
    import { syncBuiltinESMExports } from 'node:module';
    const original = cp.spawnSync;
    let calls = 0;
    cp.spawnSync = (cmd, ...args) => {
      if (cmd !== 'npm') return original(cmd, ...args);
      calls++;
      console.log('MOCK_NPM_PUBLISH');
      return calls === 1
        ? {status: 1, stderr: 'npm error code E409\\nnpm error 409 Conflict - PUT https://registry.npmjs.org/awesome-dsh-plugin-feed - Cannot publish over previously staged version "0.${day}.0".'}
        : {status: 0};
    };
    syncBuiltinESMExports();
    globalThis.fetch = async () => ({ok:true,status:200,json:async()=>({'dist-tags':{latest:'0.19990101.0'},versions:{'0.19990101.0':{}}})});
  `);
  const result = spawnSync(process.execPath, ['--import', './mock.mjs', './scripts/publish-npm-feed.mjs', '--publish'], { cwd: root, encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr);
  assert.equal((result.stdout.match(/MOCK_NPM_PUBLISH/g) ?? []).length, 2);
  assert.match(result.stderr, new RegExp(`already published by a concurrent run; retrying once as 0\\.${day}\\.1`));
  const manifest = JSON.parse(await readFile(resolve(root, 'dist-npm/package.json'), 'utf8'));
  assert.equal(manifest.version, `0.${day}.1`);
  // The retry must restamp the shipped catalog: a file written for the
  // colliding version would publish a feed_version that names nobody.
  const catalog = JSON.parse(await readFile(resolve(root, 'dist-npm/data/market-catalog-v4.json'), 'utf8'));
  assert.equal(catalog.feed_version, `0.${day}.1`);
});
