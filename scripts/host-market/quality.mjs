/** Descriptive coverage metrics; missing metadata is not an installation rejection. */
import semver from 'semver'
import { VALUE_LABELS } from './value-labels.mjs'

// Supported host line for compatibility computation. Tracks the released
// `@deepseek-ai/dsh` latest with two deliberate omissions: short-lived
// intermediate rcs (0.2.2-rc.2/rc.4, each latest for about a day) and the
// next minor's alpha line (0.2.3-alpha.x — no user on the release line can
// install plugins that only declare it). check-host-drift.mjs warns daily
// when npm latest moves past the tail of this list.
export const DISCOVERY_HOST_VERSIONS = ['0.2.1-rc.2', '0.2.2-rc.1', '0.2.2-rc.3', '0.2.2-rc.5', '0.3.0-rc.4', '0.3.0-rc.5', '0.4.0-rc.1', '0.4.0-rc.2']
export const DISCOVERY_HOST_VERSION = DISCOVERY_HOST_VERSIONS.at(-1)
export const COMPATIBILITY_HOSTS = [...new Set(DISCOVERY_HOST_VERSIONS)]

export function presentationQuality(index) {
  const plugins = index.plugins
  const count = test => plugins.filter(test).length
  const localized = value => typeof value === 'string' ? value : value?.zh ?? value?.en ?? ''
  const compatibilityByHost = Object.fromEntries(COMPATIBILITY_HOSTS.map(host => [host, {
    withoutMatchingVersion: count(p => !p.versions.some(v => !v.engines?.dsh || semver.satisfies(host, v.engines.dsh, { includePrerelease: true }))),
  }]))
  return {
    targetHostVersion: DISCOVERY_HOST_VERSION,
    total: plugins.length,
    withIcon: count(p => !!p.icon),
    packageNameTitle: count(p => localized(p.title) === p.name),
    withChineseDescription: count(p => /\p{Script=Han}/u.test(localized(p.description))),
    missingDescription: count(p => !p.description),
    missingAuthor: count(p => !p.author),
    missingHomepage: count(p => !p.homepage),
    missingRepository: count(p => !p.repository),
    emptyKeywords: count(p => !p.metadata?.keywords?.length),
    withChineseKeywords: count(p => p.metadata?.keywords?.some(keyword => /\p{Script=Han}/u.test(keyword))),
    withoutMatchingVersion: compatibilityByHost[DISCOVERY_HOST_VERSION].withoutMatchingVersion,
    compatibilityByHost,
    withNpmWeeklyDownloads: count(p => Number.isFinite(p.metadata?.sortKeys?.npm_weekly_downloads)),
    withMultipleVersions: count(p => p.versions.length > 1),
    withValueLabels: count(p => p.metadata?.labels?.some(id => Object.hasOwn(VALUE_LABELS, id))),
    note: '按声明范围测算，不考虑用户豁免；有匹配版本不代表已通过实机验证。缺失展示元数据不阻止发布。',
  }
}
