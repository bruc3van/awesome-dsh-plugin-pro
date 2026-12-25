#!/usr/bin/env node

// External publication freshness probe. CI can prove that a workflow ran; this
// script checks what users and downstream consumers actually receive from npm,
// the CDN mirrors, the website proxy, and the official market-index aliases.
// Default mode is a report: mirror propagation lag is visible but not fatal.
// Pass --strict when the probe is used as a post-publish gate.

import { createHash } from 'node:crypto';
import { marketInputStatus } from './host-market/source-inputs.mjs';

const strict = process.argv.includes('--strict');
const timeoutMs = Number(process.env.FRESHNESS_TIMEOUT_MS ?? 30000);
const propagationGraceMinutes = 120;
const propagationAlertMinutes = 360;
const repositoryApi = 'https://api.github.com/repos/bruc3van/awesome-dsh-plugin-pro';
const feedPackage = 'awesome-dsh-plugin-feed';
const catalogPath = 'data/market-catalog-v4.json';
const catalogV5ManifestPath = 'data/catalog-v5/manifest.json';
const feedUrls = {
  jsdelivr: `https://cdn.jsdelivr.net/npm/${feedPackage}@latest/${catalogPath}`,
  unpkg: `https://unpkg.com/${feedPackage}@latest/${catalogPath}`,
  websiteProxy: 'https://dsh-market-pro.com/api/catalog-v4.json',
};
const catalogV5ManifestUrl = `https://cdn.jsdelivr.net/npm/${feedPackage}@latest/${catalogV5ManifestPath}`;
const indexUrls = {
  market: 'https://dsh-market-pro.com/index.json',
  bruc3vanDshPlugins: 'https://bruc3van.com/dsh-plugins/index.json',
  bruc3vanMarket: 'https://bruc3van.com/markets/dsh/index.json',
};

const sha256 = (buffer) => createHash('sha256').update(buffer).digest('hex');
const ageMinutes = (iso) => {
  const time = Date.parse(iso ?? '');
  return Number.isFinite(time) ? Math.round((Date.now() - time) / 60000) : null;
};

function fetchResponse(url, method = 'GET') {
  const headers = { 'User-Agent': 'awesome-dsh-plugin-pro external-freshness-check' };
  if (url.startsWith(`${repositoryApi}/`) && process.env.GITHUB_TOKEN)
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  return fetch(url, {
    method,
    signal: AbortSignal.timeout(timeoutMs),
    headers,
  });
}

async function probeIndex(url) {
  try {
    const response = await fetchResponse(url, 'HEAD');
    const etag = response.headers.get('etag');
    const sha256 = /^(?:W\/)?"([a-f0-9]{64})"$/.exec(etag ?? '')?.[1] ?? null;
    return {
      ok: response.ok && sha256 !== null,
      status: response.status,
      etag,
      sha256,
      revision: response.headers.get('x-market-revision'),
      fallback: response.headers.get('x-market-fallback'),
      ...(!sha256 ? { error: 'missing validated index ETag' } : {}),
    };
  } catch (error) {
    return { ok: false, error: error.message };
  }
}

async function fetchBuffer(url) {
  const response = await fetchResponse(url);
  const body = Buffer.from(await response.arrayBuffer());
  return { response, body };
}

// Schema 4 writes publication metadata before entries. The hourly probe
// reads the envelope without transferring each mirror's full catalog.
async function probeCatalog(url) {
  try {
    const response = await fetchResponse(url);
    if (!response.ok || !response.body)
      return { ok: false, status: response.status, url };
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let prefix = '';
    try {
      while (prefix.length < 64 * 1024) {
        const { done, value } = await reader.read();
        if (done) break;
        prefix += decoder.decode(value, { stream: true });
        const entries = /,\s*"entries"\s*:\s*\[/.exec(prefix);
        if (entries) {
          const json = JSON.parse(prefix.slice(0, entries.index) + '}');
          if (json.schema_version !== 4) break;
          return { ok: true, status: response.status, json, url };
        }
      }
      return { ok: false, error: 'missing schema-4 catalog envelope', url };
    } finally {
      await reader.cancel();
    }
  } catch (error) {
    return { ok: false, error: error.message, url };
  }
}

async function probeJson(url) {
  try {
    const { response, body } = await fetchBuffer(url);
    const result = {
      ok: response.ok,
      status: response.status,
      bytes: body.length,
      sha256: sha256(body),
      etag: response.headers.get('etag'),
      url,
    };
    if (!response.ok) {
      result.error = body.subarray(0, 160).toString('utf8');
      return result;
    }
    try {
      result.json = JSON.parse(body.toString('utf8'));
    } catch (error) {
      result.ok = false;
      result.error = `invalid JSON: ${error.message}`;
    }
    return result;
  } catch (error) {
    return { ok: false, error: error.message, url };
  }
}

function catalogSummary(probe) {
  const catalog = probe.json ?? {};
  return {
    feedVersion: catalog.feed_version ?? null,
    publishedAt: catalog.published_at ?? null,
    publishedAgeMinutes: ageMinutes(catalog.published_at),
    sourceFetchedAt: catalog.source_fetched_at ?? null,
    repositories: catalog.repository_count ?? null,
    subscriptionSha256: catalog.subscription_sha256 ?? null,
    subscriptionUpdatedAt: catalog.subscription_updated_at ?? null,
  };
}

function packageSummary(probe) {
  const packument = probe.json ?? {};
  const version = packument['dist-tags']?.latest ?? null;
  return {
    latest: version,
    publishedAt: version ? (packument.time?.[version] ?? null) : null,
    publishedAgeMinutes: version ? ageMinutes(packument.time?.[version]) : null,
    modifiedAt: packument.time?.modified ?? null,
    sourceFetchedAt: packument.versions?.[version]?.feedSourceFetchedAt ?? null,
    subscriptionSha256: packument.versions?.[version]?.feedSubscriptionSha256 ?? null,
    catalogV5Sha256: packument.versions?.[version]?.feedCatalogV5Sha256 ?? null,
  };
}

const [inputs, head, npm, npmmirror, feedEntries, indexEntries, websiteHtml] = await Promise.all([
  marketInputStatus(),
  probeJson(`${repositoryApi}/git/ref/heads/market-release`),
  probeJson(`https://registry.npmjs.org/${feedPackage}`),
  probeJson(`https://registry.npmmirror.com/${feedPackage}`),
  Promise.all(Object.entries(feedUrls).map(async ([name, url]) => [name, await probeCatalog(url)])),
  Promise.all(Object.entries(indexUrls).map(async ([name, url]) => [name, await probeIndex(url)])),
  fetchBuffer('https://dsh-market-pro.com/').then(({ body, response }) => {
    const html = body.toString('utf8');
    return {
      ok: response.ok,
      status: response.status,
      sourceFetchedAt: /"fetchedAt"\s*:\s*"([^"]+)"/.exec(html)?.[1] ?? null,
      subscriptionUpdatedAt: /"subscriptionUpdatedAt"\s*:\s*"([^"]+)"/.exec(html)?.[1] ?? null,
    };
  }).catch((error) => ({ ok: false, error: error.message })),
]);
const releaseRevision = head.json?.object?.sha ?? null;

const report = {
  checked_at: new Date().toISOString(),
  strict,
  upstream: { ...inputs, releaseRevision },
  websiteHtml,
  registries: {
    npm: { ...packageSummary(npm), ok: npm.ok, status: npm.status, error: npm.error },
    npmmirror: { ...packageSummary(npmmirror), ok: npmmirror.ok, status: npmmirror.status, error: npmmirror.error },
  },
  catalogs: Object.fromEntries(feedEntries.map(([name, probe]) => [name, {
    ok: probe.ok,
    status: probe.status,
    bytes: probe.bytes,
    error: probe.error,
    ...catalogSummary(probe),
  }])),
  indexes: Object.fromEntries(indexEntries),
};

const failures = [];
const mismatches = [];
const propagationPending = [];
const repairs = new Set();
const recordLag = (message, age, repair) => {
  if (age === null || age >= propagationAlertMinutes) mismatches.push(message);
  else propagationPending.push(message);
  if (repair && age !== null && age >= propagationGraceMinutes) repairs.add(repair);
};
for (const [name, probe] of [['market-release', head], ['npm', npm], ['npmmirror', npmmirror], ...feedEntries, ...indexEntries, ['website HTML', websiteHtml]]) {
  if (!probe.ok) failures.push(`${name}: ${probe.error ?? `HTTP ${probe.status}`}`);
}
const snapshotAge = ageMinutes(inputs.snapshotFetchedAt);
if (snapshotAge === null || snapshotAge >= 36 * 60)
  mismatches.push(`GitHub snapshot age is ${snapshotAge ?? 'unknown'} min`);
if (snapshotAge !== null && snapshotAge >= 30 * 60)
  repairs.add(`snapshot:${inputs.snapshotSha256}`);

if (!inputs.matches) {
  const changed = await Promise.all(inputs.mismatchedInputs.map(async (file) => {
    const probe = await probeJson(`${repositoryApi}/commits?path=${encodeURIComponent(file)}&per_page=1`);
    return Date.parse(probe.json?.[0]?.commit?.committer?.date);
  }));
  const dates = changed.filter(Number.isFinite);
  const inputAge = dates.length ? ageMinutes(new Date(Math.max(...dates)).toISOString()) : snapshotAge;
  recordLag(`subscription release is not current for the local source files (${inputs.mismatchedInputs.join(', ') || 'release evidence'})`,
    inputAge, `index:${inputs.inputsDigest}`);
} else if (releaseRevision) {
  for (const [name, index] of Object.entries(report.indexes)) {
    if (index.revision !== releaseRevision || index.sha256 !== inputs.indexSha256 || index.fallback === 'true')
      recordLag(`${name} index is behind or falling back from ${releaseRevision}`,
        ageMinutes(inputs.indexGeneratedAt), `r2:${releaseRevision}`);
  }
}

const npmLatest = report.registries.npm.latest;
if (npmLatest) {
  const published = report.registries.npm;
  const feedIdentity = Object.values(report.catalogs).find((item) => item.feedVersion === npmLatest);
  const feedSnapshot = published.sourceFetchedAt ?? feedIdentity?.sourceFetchedAt;
  const subscriptionHash = published.subscriptionSha256 ?? feedIdentity?.subscriptionSha256;
  const indexAge = ageMinutes(inputs.indexGeneratedAt);
  // Directory freshness and subscription freshness are decoupled: once the
  // local subscription is blacklist-clean (feedPublishable), npm latest must
  // match the latest snapshot even while refresh-host-market is still running;
  // subscription hash parity is only enforced once inputs.matches is true.
  const snapshotBehind = inputs.feedPublishable && feedSnapshot && feedSnapshot !== inputs.snapshotFetchedAt;
  const subscriptionBehind = inputs.matches && subscriptionHash && subscriptionHash !== inputs.indexSha256;
  const npmOutdated = Boolean(snapshotBehind || subscriptionBehind);
  if (npmOutdated) {
    const lagAge = snapshotBehind ? snapshotAge : indexAge;
    recordLag(`npm latest ${npmLatest} is behind the current ${snapshotBehind ? 'snapshot' : 'subscription'}`,
      lagAge, `feed:${inputs.inputsDigest}-${inputs.indexSha256}`);
  }
  const mirrorRepair = npmOutdated ? undefined : `mirrors:${npmLatest}`;
  for (const [name, catalog] of Object.entries(report.catalogs)) {
    if (catalog.feedVersion !== npmLatest)
      recordLag(`${name} serves feed ${catalog.feedVersion ?? 'unknown'}, npm latest is ${npmLatest}`,
        published.publishedAgeMinutes, mirrorRepair);
    else if (feedSnapshot && (catalog.sourceFetchedAt !== feedSnapshot || catalog.subscriptionSha256 !== subscriptionHash))
      recordLag(`${name} serves different data for feed ${npmLatest}`, published.publishedAgeMinutes, mirrorRepair);
  }
  if (published.catalogV5Sha256) {
    const v5Manifest = await probeJson(catalogV5ManifestUrl);
    report.catalogs.jsdelivrV5Manifest = {
      ok: v5Manifest.ok,
      status: v5Manifest.status,
      bytes: v5Manifest.bytes,
      error: v5Manifest.error,
      ...catalogSummary(v5Manifest),
    };
    if (!v5Manifest.ok) {
      if (v5Manifest.status === 404) {
        recordLag(`jsdelivrV5Manifest is not yet served (HTTP 404), npm latest is ${npmLatest}`,
          published.publishedAgeMinutes, mirrorRepair);
      } else {
        failures.push(`jsdelivrV5Manifest: ${v5Manifest.error ?? `HTTP ${v5Manifest.status}`}`);
      }
    } else if (v5Manifest.json?.feed_version !== npmLatest) {
      recordLag(`jsdelivrV5Manifest serves feed ${v5Manifest.json?.feed_version ?? 'unknown'}, npm latest is ${npmLatest}`,
        published.publishedAgeMinutes, mirrorRepair);
    } else if (feedSnapshot && (
      v5Manifest.json?.source_fetched_at !== feedSnapshot ||
      v5Manifest.json?.subscription_sha256 !== subscriptionHash
    )) {
      recordLag(`jsdelivrV5Manifest serves different data for feed ${npmLatest}`,
        published.publishedAgeMinutes, mirrorRepair);
    }
  }
  if (report.registries.npmmirror.latest !== npmLatest) {
    recordLag(`npmmirror latest is ${report.registries.npmmirror.latest}, npm latest is ${npmLatest}`,
      published.publishedAgeMinutes, mirrorRepair);
  }
  if (feedSnapshot && websiteHtml.ok && websiteHtml.sourceFetchedAt !== feedSnapshot) {
    recordLag(`website HTML snapshot is ${websiteHtml.sourceFetchedAt ?? 'unknown'}, npm snapshot is ${feedSnapshot}`,
      published.publishedAgeMinutes);
  } else if (websiteHtml.ok && feedIdentity?.subscriptionUpdatedAt && websiteHtml.subscriptionUpdatedAt !== feedIdentity.subscriptionUpdatedAt) {
    recordLag('website HTML still embeds a different subscription version', published.publishedAgeMinutes);
  }
}

report.failures = failures;
report.mismatches = mismatches;
report.propagation_pending = propagationPending;
report.propagation_grace_minutes = propagationGraceMinutes;
report.propagation_alert_minutes = propagationAlertMinutes;
report.repairs = [...repairs];
console.log(JSON.stringify(report, null, 2));
if (strict && (failures.length || mismatches.length)) process.exit(1);
