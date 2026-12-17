import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { purgeJsDelivrFeed } from './purge-jsdelivr-feed.mjs';

const TARGET = '0.20261216.4';

async function startFeedServer({ publishedAt, serveTargetAfterHeads = 1, throttledPathFragment = '' } = {}) {
  const state = { purges: [], heads: 0 };
  const server = createServer((req, res) => {
    const url = decodeURIComponent(req.url ?? '');
    if (url === '/packument') {
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ time: { [TARGET]: publishedAt }, 'dist-tags': { latest: TARGET } }));
      return;
    }
    if (url.startsWith('/purge/npm/')) {
      state.purges.push(url);
      const key = url.slice('/purge'.length);
      const throttled = Boolean(throttledPathFragment)
        && url.includes(throttledPathFragment)
        && state.purges.filter((item) => item === url).length === 1;
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify({
        status: 'finished',
        paths: { [key]: { throttled, throttlingReset: 0, providers: { CF: !throttled, FY: !throttled } } },
      }));
      return;
    }
    if (url.startsWith('/cdn/npm/') && req.method === 'HEAD') {
      state.heads += 1;
      const version = state.heads >= serveTargetAfterHeads ? TARGET : '0.20261216.3';
      res.writeHead(200, { 'x-jsd-version': version });
      res.end();
      return;
    }
    res.writeHead(404);
    res.end();
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  return {
    state,
    base: `http://127.0.0.1:${port}`,
    close: () => new Promise((resolve) => server.close(resolve)),
  };
}

function options(base, extra = {}) {
  return {
    targetVersion: TARGET,
    registryPackumentUrl: `${base}/packument`,
    purgeBaseUrl: `${base}/purge/npm`,
    cdnBaseUrl: `${base}/cdn/npm`,
    minAliasAgeMs: 20,
    postPurgeDelayMs: 1,
    verifyDelayMs: 1,
    verifyAttempts: 4,
    maxThrottleWaitMs: 100,
    throttlePaddingMs: 1,
    ...extra,
  };
}

test('purges every feed alias file and verifies the target version through the live HTTP endpoints', async () => {
  const server = await startFeedServer({ publishedAt: new Date(Date.now() - 1000).toISOString(), serveTargetAfterHeads: 3 });
  try {
    const result = await purgeJsDelivrFeed(options(server.base));
    assert.equal(result.probes, 3);
    assert.equal(server.state.purges.length, 6);
    assert.equal(new Set(server.state.purges).size, 6, 'each alias and file is purged exactly once');
    assert.ok(server.state.purges.some((url) => url.includes('awesome-dsh-plugin-feed@latest/data/market-catalog-v4.json')));
    assert.ok(server.state.purges.some((url) => url.includes('awesome-dsh-plugin-feed/data/plugin-selection-meta.json')));
  } finally {
    await server.close();
  }
});

test('waits for the jsDelivr version-metadata window before the first purge', async () => {
  const server = await startFeedServer({ publishedAt: new Date().toISOString() });
  try {
    const started = Date.now();
    await purgeJsDelivrFeed(options(server.base, { minAliasAgeMs: 30 }));
    assert.ok(Date.now() - started >= 25, `purge started before the metadata window elapsed (${Date.now() - started}ms)`);
    assert.equal(server.state.purges.length, 6);
  } finally {
    await server.close();
  }
});

test('waits out a throttled purge path and retries only that path', async () => {
  const fragment = 'awesome-dsh-plugin-feed@latest/data/plugin-selection-meta.json';
  const server = await startFeedServer({ publishedAt: new Date(Date.now() - 1000).toISOString(), throttledPathFragment: fragment });
  try {
    await purgeJsDelivrFeed(options(server.base));
    const retried = server.state.purges.filter((url) => url.includes(fragment));
    assert.equal(retried.length, 2);
    assert.equal(server.state.purges.length, 7, 'the five unthrottled paths are not purged again');
  } finally {
    await server.close();
  }
});

test('fails loudly when the latest alias keeps serving the previous feed', async () => {
  const server = await startFeedServer({ publishedAt: new Date(Date.now() - 1000).toISOString(), serveTargetAfterHeads: 99 });
  try {
    await assert.rejects(
      purgeJsDelivrFeed(options(server.base, { verifyAttempts: 2 })),
      /jsDelivr @latest does not serve awesome-dsh-plugin-feed@0\.20261216\.4/,
    );
    assert.equal(server.state.purges.length, 6, 'verification failure does not burn extra purge quota');
  } finally {
    await server.close();
  }
});
