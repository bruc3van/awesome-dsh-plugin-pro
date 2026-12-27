/**
 * Batched GitHub GraphQL pre-pass for snapshot reconciliation.
 * Fetches live metadata for up to 50 repositories per request; slugs that return
 * null (deleted, private, or renamed without redirect resolution in GraphQL) are
 * returned for the caller to confirm via REST so rename redirects stay lossless.
 */
import { fetchWithRetry } from './github.mjs';

export const RECONCILE_GRAPHQL_BATCH = 50;
export const NODES_GRAPHQL_BATCH = 50;
export const HYBRID_NODE_ID_MIN_COVERAGE = 0.95;

const SLUG_PATTERN = /^[A-Za-z0-9._-]+\/[A-Za-z0-9._-]+$/;
const REPOSITORY_NODE_FIELDS = `
      id
      databaseId
      nameWithOwner
      url
      description
      homepageUrl
      primaryLanguage { name }
      stargazerCount
      forkCount
      issues(states: OPEN) { totalCount }
      licenseInfo { spdxId }
      isArchived
      isDisabled
      isPrivate
      createdAt
      updatedAt
      pushedAt
      defaultBranchRef { name }
      diskUsage
      repositoryTopics(first: 20) { nodes { topic { name } } }`;

export function normalizeGraphqlRepository(node) {
  if (!node || typeof node !== 'object' || !Number.isSafeInteger(node.databaseId)) {
    return null;
  }
  const topics = (node.repositoryTopics?.nodes ?? [])
    .map((entry) => entry?.topic?.name)
    .filter((name) => typeof name === 'string' && name.length > 0);
  const spdx = node.licenseInfo?.spdxId ?? null;
  return {
    id: node.databaseId,
    ...(typeof node.id === 'string' && node.id ? { node_id: node.id } : {}),
    full_name: node.nameWithOwner,
    html_url: node.url,
    description: node.description ?? null,
    homepage: node.homepageUrl || null,
    language: node.primaryLanguage?.name ?? null,
    stargazers_count: node.stargazerCount ?? 0,
    forks_count: node.forkCount ?? 0,
    open_issues_count: node.issues?.totalCount ?? 0,
    license: spdx ? { spdx_id: spdx } : null,
    archived: Boolean(node.isArchived),
    disabled: Boolean(node.isDisabled),
    private: Boolean(node.isPrivate),
    created_at: node.createdAt,
    updated_at: node.updatedAt,
    pushed_at: node.pushedAt,
    default_branch: node.defaultBranchRef?.name ?? 'main',
    size: node.diskUsage ?? 0,
    topics,
  };
}

export function buildReconcileQuery(slugs) {
  const selections = slugs.map((slug, index) => {
    const slash = slug.indexOf('/');
    const owner = JSON.stringify(slug.slice(0, slash));
    const name = JSON.stringify(slug.slice(slash + 1));
    return `r${index}: repository(owner: ${owner}, name: ${name}) {${REPOSITORY_NODE_FIELDS}
    }`;
  });
  return `query { ${selections.join('\n')} }`;
}

const NODES_BATCH_QUERY = `query($ids: [ID!]!) {
  nodes(ids: $ids) {
    ... on Repository {${REPOSITORY_NODE_FIELDS}
    }
  }
}`;

export function shouldRunFullSearchCrawl(
  previousRepositories,
  now = new Date(),
  {
    hasAuth = false,
    forceFull = false,
    fullCrawlWeekday = 0,
    minCoverage = HYBRID_NODE_ID_MIN_COVERAGE,
  } = {},
) {
  if (forceFull) return { full: true, reason: 'forced' };
  if (!hasAuth) return { full: true, reason: 'unauthenticated' };
  if (!Array.isArray(previousRepositories) || previousRepositories.length === 0) {
    return { full: true, reason: 'no-previous-snapshot' };
  }
  if (now.getUTCDay() === fullCrawlWeekday) {
    return { full: true, reason: 'weekly-full-sweep' };
  }
  let withNodeId = 0;
  for (const repo of previousRepositories) {
    if (typeof repo?.node_id === 'string' && repo.node_id.length > 0) withNodeId += 1;
  }
  const coverage = withNodeId / previousRepositories.length;
  if (coverage < minCoverage) {
    return { full: true, reason: `node_id-coverage-${(coverage * 100).toFixed(1)}%` };
  }
  return { full: false, reason: 'hybrid', coverage };
}

/**
 * Batch-fetch repositories by immutable GitHub global node_id via `nodes(ids:)`.
 * Returns `{ resolved: Map<nodeId, restShapedRepo>, missing: string[], failed: string[] }`.
 * `missing` means GraphQL returned null for that node (deleted or made private);
 * `failed` means the HTTP/GraphQL batch itself errored after retries.
 */
export async function batchFetchNodesGraphql(
  nodeIds,
  {
    headers = {},
    fetcher = fetchWithRetry,
    endpoint = 'https://api.github.com/graphql',
    batchSize = NODES_GRAPHQL_BATCH,
    concurrency = 4,
  } = {},
) {
  const resolved = new Map();
  const missing = [];
  const failed = [];
  const errors = [];
  const recordError = (reason) => {
    if (errors.length < 5 && !errors.includes(reason)) errors.push(reason);
  };
  const uniqueIds = [...new Set(nodeIds.filter((id) => typeof id === 'string' && id.length > 0))];
  const hasAuth = Boolean(headers.Authorization || headers.authorization);
  if (!hasAuth || uniqueIds.length === 0) {
    return { resolved, missing, failed: uniqueIds, errors };
  }

  const batches = [];
  for (let start = 0; start < uniqueIds.length; start += batchSize) {
    batches.push(uniqueIds.slice(start, start + batchSize));
  }

  let cursor = 0;
  const workerCount = Math.min(Math.max(1, concurrency), batches.length);
  await Promise.all(
    Array.from({ length: workerCount }, async () => {
      while (cursor < batches.length) {
        const batch = batches[cursor++];
        try {
          const response = await fetcher(endpoint, {
            method: 'POST',
            headers: {
              ...headers,
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ query: NODES_BATCH_QUERY, variables: { ids: batch } }),
          });
          if (!response.ok) {
            recordError(`HTTP ${response.status}`);
            failed.push(...batch);
            continue;
          }
          const payload = await response.json();
          const nodes = payload?.data?.nodes;
          if (!Array.isArray(nodes) || nodes.length !== batch.length) {
            const detail = payload?.errors?.[0]?.message || 'unexpected GraphQL response shape';
            recordError(detail);
            failed.push(...batch);
            continue;
          }
          for (let i = 0; i < batch.length; i += 1) {
            const requestedId = batch[i];
            const normalized = normalizeGraphqlRepository(nodes[i]);
            if (normalized) {
              resolved.set(requestedId, normalized);
            } else {
              missing.push(requestedId);
            }
          }
        } catch (error) {
          recordError(error?.message || String(error));
          failed.push(...batch);
        }
      }
    }),
  );
  return { resolved, missing, failed, errors };
}

/**
 * Batch-query candidate slugs over GitHub GraphQL.
 * Returns `{ resolved: Map<lowerSlug, restShapedRepo>, fallback: string[] }`.
 * Any invalid slug, GraphQL error, or null node lands in `fallback` so the caller
 * verifies redirects and deletions over REST without losing fidelity.
 */
export async function batchReconcileGraphql(
  slugs,
  {
    headers = {},
    fetcher = fetchWithRetry,
    endpoint = 'https://api.github.com/graphql',
    batchSize = RECONCILE_GRAPHQL_BATCH,
  } = {},
) {
  const resolved = new Map();
  const fallback = [];
  const queryable = [];
  for (const slug of slugs) {
    if (typeof slug === 'string' && SLUG_PATTERN.test(slug)) queryable.push(slug);
    else fallback.push(slug);
  }
  const hasAuth = Boolean(headers.Authorization || headers.authorization);
  if (!hasAuth || queryable.length === 0) {
    return { resolved, fallback: [...fallback, ...queryable] };
  }

  for (let start = 0; start < queryable.length; start += batchSize) {
    const batch = queryable.slice(start, start + batchSize);
    try {
      const response = await fetcher(endpoint, {
        method: 'POST',
        headers: {
          ...headers,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query: buildReconcileQuery(batch) }),
      });
      if (!response.ok) {
        fallback.push(...batch);
        continue;
      }
      const payload = await response.json();
      const data = payload?.data;
      if (!data || typeof data !== 'object') {
        fallback.push(...batch);
        continue;
      }
      for (let i = 0; i < batch.length; i += 1) {
        const slug = batch[i];
        const node = data[`r${i}`];
        const normalized = normalizeGraphqlRepository(node);
        // Only accept exact-case/same-slug hits directly; if GraphQL returned
        // null (deleted, private, or unfollowed rename), hand off to REST.
        if (normalized) {
          resolved.set(slug.toLowerCase(), normalized);
        } else {
          fallback.push(slug);
        }
      }
    } catch {
      fallback.push(...batch);
    }
  }
  return { resolved, fallback };
}
