#!/usr/bin/env node
/**
 * Correlates terminal host-market diagnostics (confirmed across consecutive
 * index reports) back to data/packages.json entries for read-only weekly review
 * feedback without mutating main or racing with curation commits.
 */
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const defaultRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');

export const TERMINAL_DIAGNOSTIC_CODES = new Set([
  'invalid_git_target',
  'not_dsh_bundle',
  'private_package',
  'unsupported_tarball',
]);

function normalizeGitTarget(value) {
  if (typeof value !== 'string') return '';
  return value
    .trim()
    .replace(/^github:/i, 'https://github.com/')
    .replace(/\.git(?=#|$)/i, '')
    .replace(/\/+(?=#|$)/, '')
    .toLowerCase();
}

function diagnosticKey(diag) {
  if (!diag || !TERMINAL_DIAGNOSTIC_CODES.has(diag.code)) return null;
  if (diag.code === 'not_dsh_bundle') {
    const name = String(diag.name || '').trim().toLowerCase();
    return name ? `${diag.code}|npm:${name}` : null;
  }
  const target = normalizeGitTarget(diag.target || '');
  if (!target) return null;
  const subPath = String(diag.path || '').trim().toLowerCase();
  return `${diag.code}|${target}${subPath ? `#path:${subPath}` : ''}`;
}

export function indexPackagesByTarget(packagesData) {
  const byNpm = new Map();
  const byTarget = new Map();
  const add = (map, key, value) => {
    if (!key) return;
    const list = map.get(key);
    if (list) list.push(value);
    else map.set(key, [value]);
  };
  for (const [slug, rec] of Object.entries(packagesData?.entries ?? {})) {
    if ((rec?.install_mode ?? 'command') === 'manual') continue;
    for (const pkg of rec?.packages ?? []) {
      const source = String(pkg?.source ?? '').trim();
      const install = String(pkg?.install ?? '').trim();
      const ref = { slug, profile: pkg?.profile ?? 'web', source, install };
      if (source.toLowerCase().startsWith('npm:')) {
        const pkgName = source.slice(4).replace(/@[^/]+$/, '').toLowerCase();
        add(byNpm, pkgName, ref);
      }
      if (source) add(byTarget, normalizeGitTarget(source), ref);
      if (install) add(byTarget, normalizeGitTarget(install), ref);
    }
  }
  return { byNpm, byTarget };
}

export function collectConfirmedTerminalDiagnostics(
  reports,
  packagesData,
  { minConsecutive = 2 } = {},
) {
  const validReports = (reports ?? []).filter((r) => Array.isArray(r?.diagnostics));
  const required = Math.max(1, Math.min(minConsecutive, validReports.length || 1));
  if (validReports.length === 0) {
    return {
      reportsInspected: 0,
      requiredConsecutive: required,
      counts: {},
      items: [],
    };
  }

  // Reports are ordered newest-first; a diagnostic is confirmed when it appears
  // in every one of the newest `required` reports.
  const latestMap = new Map();
  for (const diag of validReports[0].diagnostics) {
    const key = diagnosticKey(diag);
    if (key && !latestMap.has(key)) latestMap.set(key, diag);
  }
  const confirmed = [];
  for (const [key, diag] of latestMap) {
    let ok = true;
    for (let i = 1; i < required; i += 1) {
      const present = validReports[i].diagnostics.some((d) => diagnosticKey(d) === key);
      if (!present) {
        ok = false;
        break;
      }
    }
    if (ok) confirmed.push(diag);
  }

  const { byNpm, byTarget } = indexPackagesByTarget(packagesData);
  const counts = {};
  const items = [];
  for (const diag of confirmed) {
    counts[diag.code] = (counts[diag.code] ?? 0) + 1;
    let matches = [];
    if (diag.code === 'not_dsh_bundle') {
      matches = byNpm.get(String(diag.name || '').trim().toLowerCase()) ?? [];
    } else {
      const rawTarget = normalizeGitTarget(diag.target || '');
      const withPath = diag.path ? `${rawTarget}#path:${String(diag.path).trim().toLowerCase()}` : rawTarget;
      matches = byTarget.get(withPath) ?? byTarget.get(rawTarget) ?? [];
    }
    const slugs = [...new Set(matches.map((m) => m.slug))].sort();
    items.push({
      code: diag.code,
      target: diag.target ?? diag.name ?? '',
      path: diag.path ?? '',
      name: diag.name ?? '',
      reason: diag.reason ?? '',
      slugs,
    });
  }
  items.sort((a, b) => a.code.localeCompare(b.code) || a.target.localeCompare(b.target));
  return {
    reportsInspected: validReports.length,
    requiredConsecutive: required,
    counts,
    items,
  };
}

export function loadRecentReportHistory(root = defaultRoot, depth = 2) {
  const reports = [];
  const reportRel = 'data/dsh-market-index.report.json';
  try {
    reports.push(JSON.parse(readFileSync(resolve(root, reportRel), 'utf8')));
  } catch {
    return reports;
  }
  if (depth <= 1) return reports;
  try {
    const shas = execFileSync(
      'git',
      ['log', `--max-count=${depth}`, '--format=%H', '--', reportRel],
      { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] },
    )
      .trim()
      .split('\n')
      .filter(Boolean);
    for (const sha of shas.slice(1)) {
      try {
        const text = execFileSync('git', ['show', `${sha}:${reportRel}`], {
          cwd: root,
          encoding: 'utf8',
          maxBuffer: 16 * 1024 * 1024,
          stdio: ['ignore', 'pipe', 'ignore'],
        });
        reports.push(JSON.parse(text));
      } catch {
        // Shallow clone or unreadable historical blob; stop extending history.
        break;
      }
    }
  } catch {
    // Not a git checkout or git unavailable.
  }
  return reports;
}

export function formatTerminalFeedbackMarkdown(summary, { maxPerCode = 25 } = {}) {
  const lines = [
    `## Host-market terminal diagnostics (confirmed across ${summary.requiredConsecutive}/${summary.reportsInspected} report(s))`,
    '',
  ];
  const codes = [...TERMINAL_DIAGNOSTIC_CODES].filter((c) => (summary.counts[c] ?? 0) > 0);
  if (codes.length === 0) {
    lines.push('- None');
    return `${lines.join('\n')}\n`;
  }
  lines.push(
    `- Totals: ${codes.map((c) => `\`${c}=${summary.counts[c]}\``).join(', ')}`,
    '',
  );
  for (const code of codes) {
    const group = summary.items.filter((i) => i.code === code);
    lines.push(`### \`${code}\` (${group.length})`, '');
    for (const item of group.slice(0, maxPerCode)) {
      const slugText = item.slugs.length ? item.slugs.join(', ') : '(unmatched in packages.json)';
      lines.push(`- ${slugText}: \`${item.target}\`${item.path ? ` (path: \`${item.path}\`)` : ''}`);
    }
    if (group.length > maxPerCode) {
      lines.push(`- … and ${group.length - maxPerCode} more (see artifact JSON)`);
    }
    lines.push('');
  }
  return `${lines.join('\n')}\n`;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const arg = (prefix) => process.argv.find((a) => a.startsWith(prefix))?.slice(prefix.length);
  const minConsecutive = Number(arg('--min-consecutive=')) || 2;
  const jsonOut = arg('--json-out=');
  const mdOut = arg('--markdown-out=');
  const reports = loadRecentReportHistory(defaultRoot, minConsecutive);
  const packagesData = JSON.parse(readFileSync(resolve(defaultRoot, 'data/packages.json'), 'utf8'));
  const summary = collectConfirmedTerminalDiagnostics(reports, packagesData, { minConsecutive });
  if (jsonOut) writeFileSync(jsonOut, `${JSON.stringify(summary, null, 2)}\n`);
  if (mdOut) writeFileSync(mdOut, formatTerminalFeedbackMarkdown(summary));
  console.log(
    `Terminal host-market diagnostics (confirmed ${summary.requiredConsecutive}/${summary.reportsInspected}): ${JSON.stringify(summary.counts)}`,
  );
}
