/**
 * Batched GitHub GraphQL pre-pass for snapshot reconciliation.
 * Fetches live metadata for up to 50 repositories per request; slugs that return
 * null (deleted, private, or renamed without redirect resolution in GraphQL) are
 * returned for the caller to confirm via REST so rename redirects stay lossless.
 */
import { fetchWithRetry } from './github.mjs';

export const RECONCILE_GRAPHQL_BATCH = 50;

const SLUG_PATTERN = /^[A-Za-z0-9._-]+\/[A-Za-z0-9._-]+$/;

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
    return `r${index}: repository(owner: ${owner}, name: ${name}) {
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
      repositoryTopics(first: 20) { nodes { topic { name } } }
    }`;
  });
  return `query { ${selections.join('\n')} }`;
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
