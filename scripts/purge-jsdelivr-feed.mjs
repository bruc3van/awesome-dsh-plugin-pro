#!/usr/bin/env node

import { pathToFileURL } from 'node:url';

const PKG_NAME = 'awesome-dsh-plugin-feed';
const FEED_FILES = [
  'data/market-catalog-v4.json',
  'data/catalog-v5/manifest.json',
  'data/dsh-market-index.json',
  'data/packages.json',
  'data/plugin-selection-meta.json',
  'data/web-details-v1.json',
];
const FEED_ALIASES = [`${PKG_NAME}@latest`, PKG_NAME];
const DEFAULT_REGISTRY_PACKUMENT = `https://registry.npmjs.org/${PKG_NAME}`;
const DEFAULT_PURGE_BASE = 'https://purge.jsdelivr.net/npm';
const DEFAULT_CDN_BASE = 'https://cdn.jsdelivr.net/npm';
const MIN_ALIAS_AGE_MS = 10 * 60 * 1000;
const POST_PURGE_DELAY_MS = 60 * 1000;
const VERIFY_DELAY_MS = 30 * 1000;
const VERIFY_ATTEMPTS = 5;
const MAX_THROTTLE_WAIT_MS = 5 * 60 * 1000;
const THROTTLE_PADDING_MS = 5 * 1000;
const HTTP_RETRY_ATTEMPTS = 3;
const HTTP_RETRY_BASE_DELAY_MS = 2000;

const realSleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function isRetryableStatus(status) {
  return status === 408 || status === 429 || status >= 500;
}

async function fetchWithRetry(url, fetchImpl, { init = {}, attempts = HTTP_RETRY_ATTEMPTS, baseDelayMs = HTTP_RETRY_BASE_DELAY_MS, sleep = realSleep, log = () => {} } = {}) {
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    let res;
    try {
      res = await fetchImpl(url, { signal: AbortSignal.timeout(20000), ...init });
    } catch (error) {
      lastError = error;
      if (attempt === attempts) throw lastError;
      const delayMs = baseDelayMs * (2 ** (attempt - 1));
      log(`transient network failure for ${url} (attempt ${attempt}/${attempts}: ${lastError.message}); retrying in ${delayMs}ms`);
      await sleep(delayMs);
      continue;
    }
    if (res.ok) return res;
    lastError = new Error(`HTTP ${res.status} for ${url}`);
    if (!isRetryableStatus(res.status) || attempt === attempts) throw lastError;
    const delayMs = baseDelayMs * (2 ** (attempt - 1));
    log(`retryable HTTP ${res.status} for ${url} (attempt ${attempt}/${attempts}); retrying in ${delayMs}ms`);
    await sleep(delayMs);
  }
  throw lastError;
}

async function fetchJson(url, fetchImpl, retryOptions = {}) {
  const res = await fetchWithRetry(url, fetchImpl, retryOptions);
  return res.json();
}

function numericReset(value) {
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? n : null;
}

export function feedAliasFileUrls(purgeBaseUrl = DEFAULT_PURGE_BASE) {
  return FEED_ALIASES.flatMap((alias) => FEED_FILES.map((file) => `${purgeBaseUrl}/${alias}/${file}`));
}

async function purgeUrls(urls, fetchImpl, retryOptions) {
  const results = [];
  for (const url of urls) {
    const body = await fetchJson(url, fetchImpl, retryOptions);
    const info = Object.values(body?.paths ?? {})[0] ?? {};
    results.push({
      url,
      throttled: info.throttled === true,
      resetSeconds: numericReset(info.throttlingReset ?? body?.throttlingReset),
    });
  }
  return results;
}

async function servedVersion(url, fetchImpl, retryOptions) {
  const res = await fetchWithRetry(url, fetchImpl, { ...retryOptions, init: { method: 'HEAD' } });
  return res.headers.get('x-jsd-version') ?? '';
}

export async function purgeJsDelivrFeed({
  targetVersion,
  registryPackumentUrl = DEFAULT_REGISTRY_PACKUMENT,
  purgeBaseUrl = DEFAULT_PURGE_BASE,
  cdnBaseUrl = DEFAULT_CDN_BASE,
  minAliasAgeMs = MIN_ALIAS_AGE_MS,
  postPurgeDelayMs = POST_PURGE_DELAY_MS,
  verifyDelayMs = VERIFY_DELAY_MS,
  verifyAttempts = VERIFY_ATTEMPTS,
  maxThrottleWaitMs = MAX_THROTTLE_WAIT_MS,
  throttlePaddingMs = THROTTLE_PADDING_MS,
  httpRetryAttempts = HTTP_RETRY_ATTEMPTS,
  httpRetryBaseDelayMs = HTTP_RETRY_BASE_DELAY_MS,
  fetchImpl = fetch,
  sleep = realSleep,
  now = () => Date.now(),
  log = () => {},
}) {
  if (!targetVersion) throw new Error('a target version is required');
  const started = now();
  const retryOptions = { attempts: httpRetryAttempts, baseDelayMs: httpRetryBaseDelayMs, sleep, log };
  return (async () => {
    const packument = await fetchJson(registryPackumentUrl, fetchImpl, retryOptions);
    const publishedAt = Date.parse(packument?.time?.[targetVersion] ?? '');
    if (Number.isFinite(publishedAt)) {
      const earliestPurgeAt = publishedAt + minAliasAgeMs;
      const waitMs = earliestPurgeAt - now();
      if (waitMs > 0) {
        log(`waiting ${Math.ceil(waitMs / 1000)}s for the jsDelivr version-metadata window before purging`);
        await sleep(waitMs);
      }
    } else {
      log(`npm publish time for ${targetVersion} is unavailable; waiting the full jsDelivr metadata window`);
      await sleep(minAliasAgeMs);
    }

    let pending = feedAliasFileUrls(purgeBaseUrl);
    const purged = [];
    for (let round = 1; round <= 3 && pending.length; round++) {
      const results = await purgeUrls(pending, fetchImpl, retryOptions);
      const throttled = results.filter((result) => result.throttled);
      purged.push(...results.filter((result) => !result.throttled).map((result) => result.url));
      if (!throttled.length) {
        pending = [];
        break;
      }
      const resets = throttled.map((result) => result.resetSeconds).filter((value) => value !== null);
      if (resets.length !== throttled.length) {
        throw new Error(`jsDelivr throttled ${throttled.length} purge path(s) without a reset time`);
      }
      const waitMs = Math.max(...resets) * 1000 + throttlePaddingMs;
      if (round === 3 || waitMs > maxThrottleWaitMs) {
        throw new Error(`jsDelivr purge is throttled for ${Math.ceil(waitMs / 1000)}s; rerun after the throttle resets`);
      }
      log(`jsDelivr purge throttled on ${throttled.length} path(s); retrying only those paths after ${Math.ceil(waitMs / 1000)}s`);
      await sleep(waitMs);
      pending = throttled.map((result) => result.url);
    }
    if (pending.length) throw new Error('jsDelivr purge did not complete for every feed alias');

    await sleep(postPurgeDelayMs);
    const verifyUrls = [
      `${cdnBaseUrl}/${PKG_NAME}@latest/data/market-catalog-v4.json`,
      `${cdnBaseUrl}/${PKG_NAME}@latest/data/catalog-v5/manifest.json`,
    ];
    let served = '';
    for (let probe = 1; probe <= verifyAttempts; probe++) {
      let allMatched = true;
      for (const verifyUrl of verifyUrls) {
        try {
          served = await servedVersion(verifyUrl, fetchImpl, retryOptions);
        } catch (error) {
          log(`verification probe ${probe} failed for ${verifyUrl} (${error.message})`);
          served = '';
        }
        if (served !== targetVersion) {
          allMatched = false;
          break;
        }
      }
      if (allMatched) {
        return { purged: purged.length, probes: probe, elapsedMs: now() - started };
      }
      if (probe < verifyAttempts) {
        log(`jsDelivr @latest serves ${served || 'nothing'}, want ${targetVersion}; waiting`);
        await sleep(verifyDelayMs);
      }
    }
    throw new Error(`jsDelivr @latest does not serve ${PKG_NAME}@${targetVersion}; it still reports ${served || 'nothing'}`);
  })();
}

async function resolveTarget(fetchImpl) {
  const arg = process.argv[2]?.trim();
  if (arg) return arg;
  const doc = await fetchJson(DEFAULT_REGISTRY_PACKUMENT, fetchImpl);
  const latest = doc?.['dist-tags']?.latest;
  if (!latest) throw new Error('no target version argument and the npmjs registry did not report a latest dist-tag');
  return latest;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const log = (line) => console.log(`[purge-jsdelivr-feed] ${line}`);
  try {
    const target = await resolveTarget(fetch);
    log(`target ${PKG_NAME}@${target}`);
    const result = await purgeJsDelivrFeed({ targetVersion: target, log });
    log(`@latest serves ${target} after ${result.probes} probe(s), ${Math.round(result.elapsedMs / 1000)}s`);
  } catch (error) {
    console.error(`::error::${error.message}`);
    process.exit(1);
  }
}
