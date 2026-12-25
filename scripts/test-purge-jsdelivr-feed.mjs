import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { purgeJsDelivrFeed } from './purge-jsdelivr-feed.mjs';

const TARGET = '0.20261216.4';

async function startFeedServer({ publishedAt, serveTargetAfterHeads = 1, throttledPathFragment = '', dropFirstFragment = '', fail502FirstFragment = '', fail404Fragment = '' } = {}) {
  const state = { purges: [], heads: 0, dropped: 0, failed502: 0, failed404: 0 };
  const server = createServer((req, res) => {
    const url = decodeURIComponent(req.url ?? '');
    if (url === '/packument') {
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify({ time: { [TARGET]: publishedAt }, 'dist-tags': { latest: TARGET } }));
      return;
    }
    if (url.startsWith('/purge/npm/')) {
      if (fail404Fragment && url.includes(fail404Fragment)) {
        state.failed404 += 1;
        res.writeHead(404, { 'content-type': 'text/plain' });
        res.end('Not Found');
        return;
      }
      if (dropFirstFragment && url.includes(dropFirstFragment) && state.dropped === 0) {
        state.dropped += 1;
        req.socket.destroy();
        return;
      }
      if (fail502FirstFragment && url.includes(fail502FirstFragment) && state.failed502 === 0) {
        state.failed502 += 1;
        res.writeHead(502, { 'content-type': 'text/plain' });
        res.end('Bad Gateway');
        return;
      }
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
    httpRetryAttempts: 3,
    httpRetryBaseDelayMs: 1,
    ...extra,
  };
}

test('purges every feed alias file and verifies the target version through the live HTTP endpoints', async () => {
  const server = await startFeedServer({ publishedAt: new Date(Date.now() - 1000).toISOString(), serveTargetAfterHeads: 3 });
  try {
    const result = await purgeJsDelivrFeed(options(server.base));
    assert.equal(result.probes, 3);
    assert.equal(server.state.purges.length, 12);
    assert.equal(new Set(server.state.purges).size, 12, 'each alias and file is purged exactly once');
    assert.ok(server.state.purges.some((url) => url.includes('awesome-dsh-plugin-feed@latest/data/market-catalog-v4.json')));
    assert.ok(server.state.purges.some((url) => url.includes('awesome-dsh-plugin-feed@latest/data/catalog-v5/manifest.json')));
    assert.ok(server.state.purges.some((url) => url.includes('awesome-dsh-plugin-feed@latest/data/dsh-market-index.json')));
    assert.ok(server.state.purges.some((url) => url.includes('awesome-dsh-plugin-feed/data/plugin-selection-meta.json')));
    assert.ok(server.state.purges.some((url) => url.includes('awesome-dsh-plugin-feed@latest/data/web-details-v1.json')));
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
    assert.equal(server.state.purges.length, 12);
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
    assert.equal(server.state.purges.length, 13, 'the eleven unthrottled paths are not purged again');
  } finally {
    await server.close();
  }
});

test('retries transient network drops and HTTP 502 responses during purge', async () => {
  const server = await startFeedServer({
    publishedAt: new Date(Date.now() - 1000).toISOString(),
    dropFirstFragment: 'awesome-dsh-plugin-feed@latest/data/web-details-v1.json',
    fail502FirstFragment: 'awesome-dsh-plugin-feed/data/market-catalog-v4.json',
  });
  try {
    const result = await purgeJsDelivrFeed(options(server.base));
    assert.equal(result.purged, 12);
    assert.equal(server.state.dropped, 1);
    assert.equal(server.state.failed502, 1);
    assert.equal(server.state.purges.length, 12);
  } finally {
    await server.close();
  }
});

test('does not retry non-retryable HTTP 404 responses during purge', async () => {
  const server = await startFeedServer({
    publishedAt: new Date(Date.now() - 1000).toISOString(),
    fail404Fragment: 'awesome-dsh-plugin-feed@latest/data/web-details-v1.json',
  });
  try {
    await assert.rejects(
      purgeJsDelivrFeed(options(server.base, { httpRetryAttempts: 3 })),
      /HTTP 404/,
    );
    assert.equal(server.state.failed404, 1, 'HTTP 404 must fail immediately without burning retry attempts');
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
    assert.equal(server.state.purges.length, 12, 'verification failure does not burn extra purge quota');
  } finally {
    await server.close();
  }
});
