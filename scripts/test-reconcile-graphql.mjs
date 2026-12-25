import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { test } from 'node:test';
import {
  batchFetchNodesGraphql,
  batchReconcileGraphql,
  normalizeGraphqlRepository,
  shouldRunFullSearchCrawl,
} from './reconcile-graphql.mjs';

test('normalizeGraphqlRepository maps GraphQL fields to REST-compatible snapshot shape', () => {
  const repo = normalizeGraphqlRepository({
    id: 'R_kgDOAbCdEf',
    databaseId: 123456,
    nameWithOwner: 'Acme/Demo-Plugin',
    url: 'https://github.com/Acme/Demo-Plugin',
    description: 'Demo plugin',
    homepageUrl: 'https://demo.example.com',
    primaryLanguage: { name: 'TypeScript' },
    stargazerCount: 42,
    forkCount: 3,
    issues: { totalCount: 1 },
    licenseInfo: { spdxId: 'MIT' },
    isArchived: false,
    isDisabled: false,
    isPrivate: false,
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-12-20T00:00:00Z',
    pushedAt: '2026-12-20T00:00:00Z',
    defaultBranchRef: { name: 'main' },
    diskUsage: 128,
    repositoryTopics: { nodes: [{ topic: { name: 'dsh-plugin' } }, { topic: { name: 'mcp' } }] },
  });
  assert.equal(repo.id, 123456);
  assert.equal(repo.node_id, 'R_kgDOAbCdEf');
  assert.equal(repo.full_name, 'Acme/Demo-Plugin');
  assert.equal(repo.license.spdx_id, 'MIT');
  assert.deepEqual(repo.topics, ['dsh-plugin', 'mcp']);
  assert.equal(repo.size, 128);
});

test('batchReconcileGraphql resolves live nodes over HTTP and routes null/unauthenticated slugs to REST fallback', async () => {
  const unauth = await batchReconcileGraphql(['acme/one'], { headers: {} });
  assert.equal(unauth.resolved.size, 0);
  assert.deepEqual(unauth.fallback, ['acme/one']);

  let requests = 0;
  const server = createServer((req, res) => {
    requests += 1;
    let body = '';
    req.on('data', (chunk) => { body += chunk; });
    req.on('end', () => {
      const parsed = JSON.parse(body);
      assert.match(parsed.query, /r0: repository/);
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify({
        data: {
          r0: {
            databaseId: 777,
            nameWithOwner: 'Acme/Live',
            url: 'https://github.com/Acme/Live',
            description: 'Live repo',
            homepageUrl: '',
            primaryLanguage: { name: 'JavaScript' },
            stargazerCount: 10,
            forkCount: 1,
            issues: { totalCount: 0 },
            licenseInfo: { spdxId: 'Apache-2.0' },
            isArchived: false,
            isDisabled: false,
            isPrivate: false,
            createdAt: '2026-01-01T00:00:00Z',
            updatedAt: '2026-12-25T00:00:00Z',
            pushedAt: '2026-12-25T00:00:00Z',
            defaultBranchRef: { name: 'main' },
            diskUsage: 50,
            repositoryTopics: { nodes: [{ topic: { name: 'dsh-plugin' } }] },
          },
          r1: null,
        },
        errors: [{ type: 'NOT_FOUND', path: ['r1'], message: 'Could not resolve' }],
      }));
    });
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  try {
    const result = await batchReconcileGraphql(['acme/live', 'acme/renamed-or-missing'], {
      headers: { Authorization: 'Bearer test-token' },
      endpoint: `http://127.0.0.1:${port}/graphql`,
      fetcher: fetch,
      batchSize: 50,
    });
    assert.equal(requests, 1);
    assert.equal(result.resolved.size, 1);
    assert.equal(result.resolved.get('acme/live').id, 777);
    assert.deepEqual(result.fallback, ['acme/renamed-or-missing']);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

test('shouldRunFullSearchCrawl selects full search on Sunday, low node_id coverage, unauthenticated, or forced runs', () => {
  const reposWithNode = Array.from({ length: 100 }, (_, i) => ({ id: i + 1, node_id: `R_${i}` }));
  const reposHalfNode = reposWithNode.map((r, i) => (i < 90 ? r : { id: r.id }));
  const monday = new Date('2026-12-28T14:00:00Z');
  const sunday = new Date('2026-12-27T14:00:00Z');

  assert.equal(shouldRunFullSearchCrawl(reposWithNode, monday, { hasAuth: true }).full, false);
  assert.equal(shouldRunFullSearchCrawl(reposWithNode, sunday, { hasAuth: true }).full, true);
  assert.equal(shouldRunFullSearchCrawl(reposHalfNode, monday, { hasAuth: true }).full, true);
  assert.equal(shouldRunFullSearchCrawl(reposWithNode, monday, { hasAuth: false }).full, true);
  assert.equal(shouldRunFullSearchCrawl(reposWithNode, monday, { hasAuth: true, forceFull: true }).full, true);
});

test('batchFetchNodesGraphql fetches nodes by global id and separates missing vs failed batches', async () => {
  let requests = 0;
  const server = createServer((req, res) => {
    requests += 1;
    let body = '';
    req.on('data', (chunk) => { body += chunk; });
    req.on('end', () => {
      const parsed = JSON.parse(body);
      const ids = parsed.variables.ids;
      if (ids.includes('R_FAIL')) {
        res.writeHead(502, { 'content-type': 'application/json' });
        res.end('{}');
        return;
      }
      res.writeHead(200, { 'content-type': 'application/json' });
      res.end(JSON.stringify({
        data: {
          nodes: ids.map((id) =>
            id === 'R_GONE'
              ? null
              : {
                  id,
                  databaseId: 9001,
                  nameWithOwner: 'Acme/Node-Plugin',
                  url: 'https://github.com/Acme/Node-Plugin',
                  description: 'Node fetched',
                  homepageUrl: '',
                  primaryLanguage: { name: 'TypeScript' },
                  stargazerCount: 88,
                  forkCount: 2,
                  issues: { totalCount: 0 },
                  licenseInfo: { spdxId: 'MIT' },
                  isArchived: false,
                  isDisabled: false,
                  isPrivate: false,
                  createdAt: '2026-01-01T00:00:00Z',
                  updatedAt: '2026-12-25T00:00:00Z',
                  pushedAt: '2026-12-25T00:00:00Z',
                  defaultBranchRef: { name: 'main' },
                  diskUsage: 42,
                  repositoryTopics: { nodes: [{ topic: { name: 'dsh-plugin' } }] },
                },
          ),
        },
      }));
    });
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  try {
    const result = await batchFetchNodesGraphql(['R_OK', 'R_GONE', 'R_FAIL'], {
      headers: { Authorization: 'Bearer test-token' },
      endpoint: `http://127.0.0.1:${port}/graphql`,
      fetcher: fetch,
      batchSize: 2,
      concurrency: 2,
    });
    assert.equal(requests, 2);
    assert.equal(result.resolved.size, 1);
    assert.equal(result.resolved.get('R_OK').node_id, 'R_OK');
    assert.deepEqual(result.missing, ['R_GONE']);
    assert.deepEqual(result.failed, ['R_FAIL']);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
