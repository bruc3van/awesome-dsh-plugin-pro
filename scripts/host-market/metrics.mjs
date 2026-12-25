/** Optional public npm usage counts; failures omit the metric without rejecting an installable plugin. */
import { setTimeout as delay } from 'node:timers/promises'

function retryAfterMs(response, attempt, intervalMs) {
  const header = response.headers?.get?.('retry-after')?.trim()
  if (header) {
    const seconds = Number(header)
    if (Number.isFinite(seconds) && seconds >= 0) return Math.min(30_000, Math.ceil(seconds * 1000))
    const dateMs = Date.parse(header) - Date.now()
    if (Number.isFinite(dateMs) && dateMs >= 0) return Math.min(30_000, dateMs)
  }
  if (intervalMs <= 0) return 0
  return Math.min(30_000, Math.max(intervalMs * 2, 2000) * attempt)
}

export async function applyDownloadMetrics(
  index,
  fetcher = fetch,
  {
    intervalMs = 300,
    concurrency = 3,
    maxRateLimitRetries = 2,
    cache = null,
    today = new Date().toISOString().slice(0, 10),
  } = {},
) {
  const plugins = index.plugins.filter(plugin => plugin.versions.some(version =>
    version.source.type === 'npm' &&
    (version.source.registry === undefined || version.source.registry === 'https://registry.npmjs.org/')))
  const diagnostics = [], evidence = []
  for (const plugin of index.plugins) delete plugin.metadata.sortKeys.npm_weekly_downloads

  const uncached = []
  for (const plugin of plugins) {
    const hit = cache ? cache.getMetric(today, plugin.name) : undefined
    if (
      hit &&
      Number.isSafeInteger(hit.downloads) &&
      hit.downloads >= 0 &&
      /^\d{4}-\d{2}-\d{2}$/.test(hit.start) &&
      /^\d{4}-\d{2}-\d{2}$/.test(hit.end)
    ) {
      plugin.metadata.sortKeys.npm_weekly_downloads = hit.downloads
      evidence.push({ name: plugin.name, downloads: hit.downloads, start: hit.start, end: hit.end })
    } else {
      uncached.push(plugin)
    }
  }

  const unscoped = uncached.filter(plugin => !plugin.name.startsWith('@'))
  const batches = []
  // npm's bulk endpoint accepts at most 128 unscoped names; scoped packages require separate requests.
  for (let offset = 0; offset < unscoped.length; offset += 128) batches.push(unscoped.slice(offset, offset + 128))
  batches.push(...uncached.filter(plugin => plugin.name.startsWith('@')).map(plugin => [plugin]))

  // Share a single pacing gate across bounded workers so scoped lookups stay fast
  // without bursting npm's rate limits.
  let nextSlotAt = 0
  const waitForSlot = async (extraDelayMs = 0) => {
    const now = Date.now()
    const target = Math.max(now, nextSlotAt) + extraDelayMs
    nextSlotAt = target + intervalMs
    if (target > now) await delay(target - now)
  }

  let cursor = 0
  const workerCount = Math.min(Math.max(1, concurrency), Math.max(1, batches.length))
  await Promise.all(
    Array.from({ length: workerCount }, async () => {
      while (cursor < batches.length) {
        const position = cursor++
        const batch = batches[position]
        if (intervalMs > 0) await waitForSlot()
        let payload
        try {
          const names = batch.map(plugin => encodeURIComponent(plugin.name)).join(',')
          const url = `https://api.npmjs.org/downloads/point/last-week/${names}`
          let response
          for (let attempt = 0; attempt <= maxRateLimitRetries; attempt++) {
            response = await fetcher(url, {
              signal: AbortSignal.timeout(15000), redirect: 'error', headers: { accept: 'application/json' },
            })
            if (response.status !== 429 || attempt === maxRateLimitRetries) break
            const waitMs = retryAfterMs(response, attempt + 1, intervalMs)
            await response.body?.cancel()
            if (waitMs > 0) {
              nextSlotAt = Math.max(nextSlotAt, Date.now() + waitMs)
              await delay(waitMs)
            }
          }
          if (!response.ok) {
            await response.body?.cancel()
            throw Error(`HTTP ${response.status}`)
          }
          payload = await response.json()
        } catch (error) {
          diagnostics.push(...batch.map(plugin => ({ name: plugin.name, code: 'npm_downloads_unavailable', status: 'warning', reason: error.message })))
          continue
        }
        for (const plugin of batch) {
          const value = batch.length === 1 ? payload : payload?.[plugin.name]
          if (value?.package !== plugin.name || !Number.isSafeInteger(value.downloads) || value.downloads < 0
            || !/^\d{4}-\d{2}-\d{2}$/.test(value.start) || !/^\d{4}-\d{2}-\d{2}$/.test(value.end)
            || value.start > value.end) {
            diagnostics.push({ name: plugin.name, code: 'npm_downloads_unavailable', status: 'warning', reason: 'Invalid npm download window or count' })
            continue
          }
          plugin.metadata.sortKeys.npm_weekly_downloads = value.downloads
          const record = { name: plugin.name, downloads: value.downloads, start: value.start, end: value.end }
          evidence.push(record)
          if (cache) cache.setMetric(today, plugin.name, { downloads: value.downloads, start: value.start, end: value.end })
        }
      }
    }),
  )
  delete index.metadata.sortKeys.npm_weekly_downloads
  if (evidence.length) index.metadata.sortKeys.npm_weekly_downloads = {
    title: { zh: 'npm 周下载量', en: 'npm weekly downloads' }, order: 'desc',
  }
  evidence.sort((a, b) => a.name.localeCompare(b.name, 'en'))
  diagnostics.sort((a, b) => a.name.localeCompare(b.name, 'en'))
  return { diagnostics, evidence }
}
