#!/usr/bin/env node

import { pathToFileURL } from 'node:url';

const PKG_NAME = 'awesome-dsh-plugin-feed';
const FEED_FILES = ['data/market-catalog-v4.json', 'data/packages.json', 'data/plugin-selection-meta.json'];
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

const realSleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchJson(url, fetchImpl, init = {}) {
  const res = await fetchImpl(url, { signal: AbortSignal.timeout(20000), ...init });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.json();
}

function numericReset(value) {
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? n : null;
}

export function feedAliasFileUrls(purgeBaseUrl = DEFAULT_PURGE_BASE) {
  return FEED_ALIASES.flatMap((alias) => FEED_FILES.map((file) => `${purgeBaseUrl}/${alias}/${file}`));
}

async function purgeUrls(urls, fetchImpl) {
  const results = [];
  for (const url of urls) {
    const body = await fetchJson(url, fetchImpl);
    const info = Object.values(body?.paths ?? {})[0] ?? {};
    results.push({
      url,
      throttled: info.throttled === true,
      resetSeconds: numericReset(info.throttlingReset ?? body?.throttlingReset),
    });
  }
  return results;
}

async function servedVersion(url, fetchImpl) {
  const res = await fetchImpl(url, { method: 'HEAD', signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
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
  fetchImpl = fetch,
  sleep = realSleep,
  now = () => Date.now(),
  log = () => {},
}) {
  if (!targetVersion) throw new Error('a target version is required');
  const started = now();
  return (async () => {
    const packument = await fetchJson(registryPackumentUrl, fetchImpl);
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
      const results = await purgeUrls(pending, fetchImpl);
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
    const verifyUrl = `${cdnBaseUrl}/${PKG_NAME}@latest/data/market-catalog-v4.json`;
    let served = '';
    for (let probe = 1; probe <= verifyAttempts; probe++) {
      try {
        served = await servedVersion(verifyUrl, fetchImpl);
      } catch (error) {
        log(`verification probe ${probe} failed (${error.message})`);
      }
      if (served === targetVersion) {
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
