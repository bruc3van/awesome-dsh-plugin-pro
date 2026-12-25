/** Content-addressed cross-run verification cache for immutable npm tarballs and Git commits. */
import { createHash } from 'node:crypto'
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'

export const VERIFY_CACHE_FORMAT = 1
export const VERIFY_CACHE_ALGO = 'host-market-verify-v1'

function sha256Json(value) {
  return createHash('sha256').update(JSON.stringify(value)).digest('hex')
}

function clone(value) {
  return structuredClone(value)
}

/**
 * Derive an immutable content-addressed cache key for one npm plugin verification.
 * Any change to selected versions, declared dsh ranges, tarball URLs, or registry
 * integrity hashes produces a new key and forces full tarball re-verification.
 */
export function npmVerifyCacheKey(plugin, packument) {
  const versionSignatures = (plugin.versions ?? []).map((entry) => {
    const dist = packument?.versions?.[entry.version]?.dist ?? {}
    return {
      version: entry.version,
      dsh: entry.engines?.dsh ?? '',
      tarball: dist.tarball ?? '',
      integrity: dist.integrity ?? '',
      shasum: dist.shasum ?? '',
    }
  })
  if (versionSignatures.length === 0) return null
  if (versionSignatures.some((item) => !item.tarball || (!item.integrity && !item.shasum))) {
    return null
  }
  return sha256Json({
    algo: VERIFY_CACHE_ALGO,
    name: plugin.name,
    versions: versionSignatures,
  })
}

/**
 * Derive an immutable content-addressed cache key for one Git target after
 * `resolveRef` has pinned it to a full 40-character commit SHA.
 */
export function gitVerifyCacheKey(target, commitSha) {
  if (!/^[a-f0-9]{40}$/.test(String(commitSha ?? ''))) return null
  return sha256Json({
    algo: VERIFY_CACHE_ALGO,
    url: target.url,
    commit: commitSha,
    path: target.path ?? null,
  })
}

export class VerificationCache {
  constructor(initial = null) {
    const valid =
      initial &&
      initial.format === VERIFY_CACHE_FORMAT &&
      initial.algo === VERIFY_CACHE_ALGO &&
      typeof initial.npm === 'object' &&
      typeof initial.git === 'object'
    this._npm = valid ? { ...initial.npm } : {}
    this._git = valid ? { ...initial.git } : {}
    this._metricsDay = valid && typeof initial.metricsDay === 'string' ? initial.metricsDay : ''
    this._metrics = valid && initial.metrics && typeof initial.metrics === 'object' ? { ...initial.metrics } : {}
    this._touchedNpm = new Set()
    this._touchedGit = new Set()
    this._touchedMetrics = new Set()
    this.stats = { npmHits: 0, npmMisses: 0, gitHits: 0, gitMisses: 0, metricHits: 0, metricMisses: 0 }
  }

  getNpm(key) {
    if (!key || !Object.prototype.hasOwnProperty.call(this._npm, key)) {
      this.stats.npmMisses += 1
      return undefined
    }
    this._touchedNpm.add(key)
    this.stats.npmHits += 1
    return clone(this._npm[key])
  }

  setNpm(key, result) {
    if (!key) return
    this._npm[key] = clone(result)
    this._touchedNpm.add(key)
  }

  getGit(key) {
    if (!key || !Object.prototype.hasOwnProperty.call(this._git, key)) {
      this.stats.gitMisses += 1
      return undefined
    }
    this._touchedGit.add(key)
    this.stats.gitHits += 1
    return clone(this._git[key])
  }

  setGit(key, result) {
    if (!key) return
    this._git[key] = clone(result)
    this._touchedGit.add(key)
  }

  getMetric(day, name) {
    if (!day || !name || this._metricsDay !== day || !Object.prototype.hasOwnProperty.call(this._metrics, name)) {
      this.stats.metricMisses += 1
      return undefined
    }
    this._touchedMetrics.add(name)
    this.stats.metricHits += 1
    return clone(this._metrics[name])
  }

  setMetric(day, name, entry) {
    if (!day || !name) return
    if (this._metricsDay !== day) {
      this._metricsDay = day
      this._metrics = {}
      this._touchedMetrics.clear()
    }
    this._metrics[name] = clone(entry)
    this._touchedMetrics.add(name)
  }

  /**
   * Persist only entries touched during this run so retired packages and
   * superseded versions are pruned automatically without unbounded cache growth.
   */
  serializePruned() {
    const npm = {}
    for (const key of [...this._touchedNpm].sort()) {
      if (Object.prototype.hasOwnProperty.call(this._npm, key)) {
        npm[key] = this._npm[key]
      }
    }
    const git = {}
    for (const key of [...this._touchedGit].sort()) {
      if (Object.prototype.hasOwnProperty.call(this._git, key)) {
        git[key] = this._git[key]
      }
    }
    const metrics = {}
    for (const key of [...this._touchedMetrics].sort()) {
      if (Object.prototype.hasOwnProperty.call(this._metrics, key)) {
        metrics[key] = this._metrics[key]
      }
    }
    return JSON.stringify({
      format: VERIFY_CACHE_FORMAT,
      algo: VERIFY_CACHE_ALGO,
      npm,
      git,
      metricsDay: this._metricsDay,
      metrics,
    }) + '\n'
  }
}

export async function loadVerificationCache(cachePath) {
  if (!cachePath) return new VerificationCache()
  try {
    const raw = await readFile(resolve(cachePath), 'utf8')
    return new VerificationCache(JSON.parse(raw))
  } catch (error) {
    if (error?.code !== 'ENOENT') {
      console.warn(`ignoring unreadable verification cache at ${cachePath}: ${error.message}`)
    }
    return new VerificationCache()
  }
}

export async function saveVerificationCache(cachePath, cache) {
  if (!cachePath || !cache) return
  const target = resolve(cachePath)
  await mkdir(dirname(target), { recursive: true })
  const tmp = `${target}.${process.pid}.tmp`
  await writeFile(tmp, cache.serializePruned(), 'utf8')
  await rename(tmp, target)
}
