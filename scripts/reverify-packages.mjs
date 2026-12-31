#!/usr/bin/env node

// Weekly upstream re-verification for data/packages.json: re-fetches the
// README behind every mapped entry, re-runs the shared extractor
// (scripts/readme-install.mjs — the same rules that produced the mapping),
// and reports drift between what we publish and what the repos currently
// document:
//
//   DRIFT (fails the run, exit 1)
//     - a recorded install target is no longer documented upstream
//     - a recorded target is documented with a different command (version
//       bump, new flag, renamed source)
//     - a recorded npm package does not exist on the registry, or its pinned
//       version/dist-tag was never published — "paste it into the box" dies
//       with a 404, so phantom packages are drift, not noise (2026-09-26
//       audit: 14 of 384 npm targets were documented-but-never-published)
//   WARNING (summary only)
//     - upstream documents extra targets we don't record yet
//     - a README could not be fetched, or the registry lookup errored (network)
//
// Report-only by design: packages.json is hand-maintained and never rewritten
// by scripts — this output is a review queue, the same philosophy as
// data/review/pending.md. The coverage work list (unmapped catalog entries and
// how to resolve them) is scripts/catalog-mappings.mjs now; the retired
// --write-pending pass only ever saw the old 1000-entry schema-2 feed.

import { appendFile, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { classify, extractInstallTargets, npmBase } from './readme-install.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const README_NAMES = ['README.md', 'readme.md', 'README.zh-CN.md', 'README_zh.md', 'README_CN.md', 'README.zh.md', 'README-EN.md', 'README_EN.md'];
const CONCURRENCY = 10;
const jsonReportArg = process.argv.find((arg) => arg.startsWith('--json-report='));
const jsonReportPath = jsonReportArg?.slice('--json-report='.length);

// Repositories whose DSH plugin install documentation lives in a subdirectory
// README rather than the repository root (monorepos / multi-host projects).
// Checking the documented subpage first keeps them genuinely re-verified every
// week instead of silently exempting them.
export const SUBPAGE_READMES = {
  'tiwe0/geochat': ['plugins/deepseek-harness/README.md'],
  'chenamel/deterministic-pixel-art': ['integrations/dsh/README.md'],
  'binarytape/littlepress': ['integrations/README.md'],
  'zxjc-niusile/paperloom': ['paperloom-dsh/README.md'],
  'beatapi/beatapi-agent-plugin': ['harness/README.md'],
  'hieupt1904/project-flow-explainer': ['dsh-plugin/README.md'],
  'xthingillu-sketch/dsh-mnemos-continuity': ['INSTALL.md'],
  'kinneeeyqaq/dsh-plugins': ['packages/dailycycle/README.md', 'packages/learnloop/README.md'],
  'agentearth-ai/agentearth-integrations': ['dsh/agentearth/README.md'],
  'westwall586/dsh-westwall-plugins': ['packages/friendly-expression/README.md'],
  'littlemosquito123/reportgem-global-research': ['dsh-plugin/README.md'],
  'panjingyang7-cmd/jd-agent': ['jd-agent/README.md'],
  'goshawkgggg/dsh-fork': ['packages/dsh-fork/README.md'],
  'eastyy/dsh-git': ['packages/html-editor/README.md', 'packages/version-bubble/README.md'],
  'goldenloaf24h/browserpaw': ['plugins/browserpaw-dsh/README.md'],
  'lukstei/dsh-plugins': [
    'packages/dsh-client-favicon/README.md',
    'packages/dsh-client-hint-quote/README.md',
    'packages/dsh-client-kanban/README.md',
    'packages/dsh-client-notify/README.md',
    'packages/dsh-client-review-git/README.md',
    'packages/dsh-client-session-tabs/README.md',
    'packages/dsh-log/README.md',
    'packages/dsh-schedule-script/README.md',
    'packages/dsh-scratch-dir/README.md',
    'packages/dsh-session-handoff/README.md',
    'packages/dsh-yaml-workflow/README.md',
  ],
  'kangyishuai/dsh-plugins': [
    'packages/advisor/README.md',
    'packages/artifacts/README.md',
    'packages/btw/README.md',
    'packages/casefile/README.md',
    'packages/next-step/README.md',
    'packages/projects/README.md',
    'packages/session-delete/README.md',
    'packages/session-rewind/README.md',
  ],
};

export const README_GITHUB_ALIASES = {
  'chenxy-dev/dsh-palm-plugin': ['chenxy-dev/dsh-web-remote'],
  'pref2rence/dsh-mermaid': ['preference-cmd/dsh-mermaid'],
  'd0ublechess/dsh-todo-progress-guard': ['laochenfeizhai/dsh-todo-progress-guard'],
  'rjp718/dsh-genoffice-captain': ['rajpaulsingh6-stack/dsh-genoffice-captain'],
  'rushxai/dsh-camera': ['ilovecnxx/dsh-camera'],
  'viboanko/dsh-tz-switch': ['caffrey-li/dsh-tz-switch'],
  'xintrace/dsh-skill-manager': ['yixin2021/dsh-skill-manager'],
  'heykarld/dsh-everything-oauth': ['kam74515-boop/dsh-everything-oauth'],
  'heykarld/dsh-show-me-how-much': ['kam74515-boop/dsh-show-me-how-much'],
  'pref2rence/dsh-antigravity': ['preference-cmd/dsh-antigravity'],
  'terry-code-lab/dsh-mermaid-web': ['terrywangcode/dsh-mermaid-web'],
  'wjt-dev/dsh-plugin-veriscope': ['4444wjt/dsh-plugin-veriscope'],
  'yunado/dsh-local-qol': ['Yunado/dsh-qwen-local-qol'],
  'asiov/dsh-forge-gitea': ['Asio-O/dsh-forge-gitea'],
  'yutoys/dsh-blue-whale-maid': ['yuxino/dsh-blue-whale-maid'],
  'zotincolin/dsh-window-title': ['wlyzqm/DSH-Window-Title'],
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const retryAfterMs = (res) => {
  const raw = res.headers?.get?.('retry-after')?.trim();
  if (!raw) return 2000;
  const sec = Number(raw);
  if (Number.isFinite(sec)) return Math.min(Math.max(sec * 1000, 1000), 10000);
  const until = Date.parse(raw);
  if (Number.isFinite(until)) return Math.min(Math.max(until - Date.now(), 1000), 10000);
  return 2000;
};

// A recorded source counts as still-documented when the extractor picks it,
// OR its package token appears anywhere after an `add` in an install line
// (covers multi-package single-line installs and suites beyond the pick cap).
export const normalKey = (source) => (source.startsWith('npm:') ? `npm:${npmBase(source.slice(4))}` : source);

// Pure README verification for one command-mode mapping record. Separated from
// network I/O so every drift / equivalence rule is directly unit-testable.
export function verifyReadmeText(slug, record, text) {
  const problems = [];
  const notes = [];
  if ((record.install_mode ?? 'command') === 'manual') return { problems, notes };

  const [owner, repo] = slug.split('/');
  text = text
    .replace(/<owner>/gi, owner)
    .replace(/<repo>/gi, repo)
    .replace(/#<(?:[\w-]*commit[\w-]*|完整commit)>/gi, '#');
  const { picks, found, segments } = extractInstallTargets(text, { owner, repo, maxTargets: Infinity });
  const extractedKeys = new Set(picks.map((p) => normalKey(p.source)));
  // One package can be documented under several profiles (web / desktop /
  // dsh-tui / …) and several variants of the same command — a recorded
  // command is fresh as long as it matches ANY documented candidate, not
  // just the deduped pick. Picks collapse same-package variants
  // (unversioned / @latest / pinned) to one representative, and a
  // "paste this prompt to your AI" fence can win that dedupe with prose
  // glued onto the command (michengai/*, 2026-09-29) while the README's
  // manual-install block still documents the exact clean command we
  // recorded — so the equality set is built from every candidate `found`
  // holds, not only from `picks`.
  const extractedCommands = new Map();
  const addDocumentedCommand = (source, command) => {
    const key = normalKey(source);
    if (!extractedCommands.has(key)) extractedCommands.set(key, new Set());
    extractedCommands.get(key).add(command);
  };
  for (const pick of picks) addDocumentedCommand(pick.source, pick.command);
  for (const candidate of found) addDocumentedCommand(candidate.cls.source, candidate.command);
  // Presence check: a recorded target still counts as documented when it
  // appears as any token after an `add` — covers multi-package single-line
  // installs (`add dsh-shared dsh-md-render`) and suites beyond the pick cap.
  // Tokens are additionally indexed by their bare form: 2026-11-21 policy has
  // npm targets unversioned and github targets as bare repo addresses, so a
  // recorded `github:o/r` must match a README token `github:o/r#v1.2.3` the
  // same way `dsh-foo` matches `dsh-foo@0.9.6`. `#path:` fragments are kept —
  // they locate a monorepo subpackage, they are not version content.
  const githubBare = (s) => s.split('#').filter((part, i) => i === 0 || /path/i.test(part)).join('#');
  // Canonical github form for comparison: repo (lowercase) + only `path:`
  // fragments — branch pins (`#main`), `&`-joined branch prefixes, version
  // tags and SHAs all normalize away; path fragments lose leading/trailing
  // slashes (`#path:/x` ≡ `#path:x`).
  const githubNorm = (s) => {
    const [repoPart, ...refs] = githubBare(s).replace(/^github:/i, '').split('#');
    const segments = repoPart.split('/').filter(Boolean);
    const slashPath = segments.length > 2 ? segments.slice(2).join('/') : '';
    const repo = segments.slice(0, 2).join('/');
    const paths = refs.flatMap((r) => r.split('&')).filter((p) => /path/i.test(p)).map((p) => p.replace(/^path:\/*/i, 'path:').replace(/\/+$/, ''));
    if (slashPath && !paths.length) paths.push(`path:${slashPath}`);
    return paths.length ? repo.toLowerCase() + '#' + paths.join('&') : repo.toLowerCase();
  };
  const gitUrlGithubNorm = (s) => {
    const match = /^git\+https:\/\/github\.com\/([\w.-]+\/[\w.-]+?)(?:\.git)?\/?(?:#(\S+))?$/i.exec(s);
    if (!match) return null;
    return githubNorm(`github:${match[1]}${match[2] ? `#${match[2]}` : ''}`);
  };
  const upstreamTokens = new Set(
    found.flatMap((f) => [f.target, npmBase(f.target), githubNorm(f.target), githubNorm(f.cls.source), gitUrlGithubNorm(f.target)].filter(Boolean)),
  );
  for (const { command } of segments) {
    const addM = /(?:^|\s)add\s+/.exec(command);
    if (!addM) continue;
    for (const token of command.slice(addM.index + addM[0].length).split(' ')) {
      if (token.startsWith('-')) continue;
      const stripped = token.replace(/^["']+|["']+$/g, '');
      if (stripped !== '' && !/[<>{}"'`$\\|]/.test(stripped)) {
        upstreamTokens.add(stripped);
        upstreamTokens.add(npmBase(stripped));
        upstreamTokens.add(githubNorm(stripped));
        const cls = classify(stripped);
        if (cls.kind === 'github') upstreamTokens.add(githubNorm(cls.source));
        const gitUrlNorm = gitUrlGithubNorm(stripped);
        if (gitUrlNorm) upstreamTokens.add(gitUrlNorm);
      }
    }
  }
  const gitInstallUrlRe = /git\+https:\/\/github\.com\/[\w.-]+\/[\w.-]+(?:\.git)?#[^\s"')\]]*path:[^\s"')\]]+/gi;
  for (const match of text.matchAll(gitInstallUrlRe)) {
    const normalized = gitUrlGithubNorm(match[0]);
    if (normalized) upstreamTokens.add(normalized);
  }
  // Paste-string presence: a README may document the install target only as a
  // paste name — plugin-panel prose ("Add plugin, enter `ds-bot`"), a bare
  // fence with the package/version or GitHub URL, or an inline-code name —
  // with no extractable `dsh plugin … add` line at all (2026-11-17). For
  // those pure-prose READMEs, an inline-code span or fence line carrying the
  // recorded install name / npm base / GitHub owner-repo slug counts as
  // documented. Command freshness is meaningless there (no candidates), so
  // only presence is checked.
  const proseTokens = new Set();
  let fenceM;
  const fenceRe = /```[^\n]*\n([\s\S]*?)```/g;
  while ((fenceM = fenceRe.exec(text))) {
    for (const line of fenceM[1].split('\n')) if (line.trim()) proseTokens.add(line.trim());
  }
  let inlineM;
  const inlineRe = /`([^`\n]+)`/g;
  while ((inlineM = inlineRe.exec(text))) proseTokens.add(inlineM[1]);
  const npmInstallProse =
    /install(?:ed)?\s+from\s+npm|installed\s+through\s+the\s+plugin\s+manager/i.test(text) ||
    /安装源是\s*(?:\*\*)?npm(?:\*\*)?|从\s*npm\s*安装|插件.{0,30}包名填|包名填/i.test(text);
  const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const mentionsNeedle = (needle, tokens) => {
    if (!needle) return false;
    const re = new RegExp(`(^|[^\\w@/.-])${escapeRe(needle)}($|[^\\w-])`);
    for (const token of tokens) if (re.test(token)) return true;
    return false;
  };
  // Bare self-repo release equivalence (2026-11-21 bare-address policy):
  // rapid-release repos whose README pastes a versioned self-repo Release or
  // Archive tarball (`https://github.com/<owner>/<repo>/releases/download/…tgz`)
  // are recorded as bare `github:<owner>/<repo>` so downstream resolves the
  // latest release without daily drift churn. If the README stops documenting
  // any self-repo release tarball, drift still fires.
  const selfReleaseRe = new RegExp(
    `https://github\\.com/${escapeRe(slug)}/(?:releases/(?:download|latest/download)|archive)/\\S+\\.(?:tgz|tar\\.gz)`,
    'i',
  );
  const hasSelfReleaseUrl = () => {
    for (const token of upstreamTokens) if (selfReleaseRe.test(token)) return true;
    for (const token of proseTokens) if (selfReleaseRe.test(token)) return true;
    return selfReleaseRe.test(text);
  };
  const selfRepoUrlRe = new RegExp(`https://github\\.com/${escapeRe(slug)}(?:\\.git)?(?=$|[^\\w/.-])`, 'i');
  const hasGuiSelfRepoInstall = () => {
    const lines = text.split(/\r?\n/);
    for (const [index, line] of lines.entries()) {
      if (!selfRepoUrlRe.test(line)) continue;
      const window = lines.slice(Math.max(0, index - 4), index + 5).join('\n');
      if (/install|安装|add plugin|添加插件|plugin manager|插件管理|repository address|仓库地址/i.test(window)) return true;
    }
    return false;
  };
  const hasSelfReferenceInstallProse = () =>
    /(?:plugin manager|add plugin|install|安装|插件)[\s\S]{0,160}this (?:directory|repository)|this (?:directory|repository)[\s\S]{0,160}(?:plugin manager|add plugin|install|安装|插件)/i.test(text) ||
    /(?:plugin manager|add plugin|install|安装|插件)[\s\S]{0,160}(?:本仓库|当前仓库)|(?:本仓库|当前仓库)[\s\S]{0,160}(?:plugin manager|add plugin|install|安装|插件)/i.test(text);

  for (const pkg of record.packages ?? []) {
    const key = normalKey(pkg.source);
    const payload = pkg.source.replace(/^(npm|github|url):/, '');
    // The README-documentation requirement is waived for repo-fallback entries:
    // - self-repo github targets (documented npm package 404s, or manifest-backed repo fallback)
    // - manifest-verified npm/git fallbacks (verified_via starts with `manifest@`),
    //   where the root package.json / cordis.patch.yml is the source of truth rather
    //   than a copyable README command (Pass 2 still verifies npm registry existence).
    const selfRepo =
      record.status === 'repo-fallback' &&
      pkg.source.startsWith('github:') &&
      pkg.source.slice(7).split('#')[0].toLowerCase() === slug;
    const bareSelfRepo =
      pkg.source.startsWith('github:') &&
      !pkg.source.includes('#') &&
      pkg.source.slice(7).toLowerCase() === slug;
    const manifestFallback =
      (record.status === 'repo-fallback' &&
        typeof record.verified_via === 'string' &&
        record.verified_via.startsWith('manifest@')) ||
      (typeof pkg.verified_via === 'string' &&
        pkg.verified_via.startsWith('manifest@'));
    const githubSlug = pkg.source.startsWith('github:')
      ? payload.split('#')[0]
      : null;
    const proseDocumented =
      segments.length === 0 &&
      (mentionsNeedle(pkg.install, proseTokens) ||
        mentionsNeedle(npmBase(payload), proseTokens) ||
        mentionsNeedle(payload, proseTokens) ||
        mentionsNeedle(githubSlug, proseTokens));
    const npmProseDocumented =
      pkg.source.startsWith('npm:') &&
      npmInstallProse &&
      mentionsNeedle(npmBase(payload), proseTokens);
    const inlinePathDocumented =
      pkg.source.startsWith('github:') &&
      pkg.source.includes('#path:') &&
      mentionsNeedle(payload, proseTokens);
    const selfRepoProseDocumented = bareSelfRepo && (hasGuiSelfRepoInstall() || hasSelfReferenceInstallProse());
    const aliasDocumented =
      pkg.source.startsWith('github:') &&
      (README_GITHUB_ALIASES[slug] ?? []).some((alias) => upstreamTokens.has(githubNorm(alias)));
    const exactUrlDocumented = pkg.source.startsWith('url:') && text.includes(payload);
    const stillDocumented =
      selfRepo ||
      manifestFallback ||
      extractedKeys.has(key) ||
      upstreamTokens.has(payload) ||
      upstreamTokens.has(npmBase(payload)) ||
      upstreamTokens.has(githubNorm(payload)) ||
      proseDocumented ||
      npmProseDocumented ||
      inlinePathDocumented ||
      selfRepoProseDocumented ||
      aliasDocumented ||
      exactUrlDocumented ||
      (bareSelfRepo && hasSelfReleaseUrl());
    if (!stillDocumented) {
      problems.push(`${slug}: recorded target ${pkg.source} is no longer documented in the upstream README — update or drop the mapping`);
      continue;
    }
    if (extractedCommands.has(key) && !extractedCommands.get(key).has(pkg.command)) {
      // Profile-placeholder equivalence: a README that switched its command
      // to the `--profile <profile>` placeholder form documents the same
      // install as our concrete-profile record — the placeholder names
      // whichever profile the reader runs, and the official add box takes the
      // bare package name regardless (2026-11-17). Cosmetic quote differences
      // are likewise equivalent. Version pins on add-targets are equivalent
      // too (2026-11-21 policy: npm installs let the registry decide, so a
      // recorded unversioned target matches a README that pins @x.y.z — and
      // vice versa). Pin-stripping applies only to the targets after `add`,
      // so host-compat pins in a runner prefix (npx … dsh@0.1.1-rc.2) stay
      // meaningful, and non-@latest dist-tags (@next channels) survive.
      // Profiles compare profile-agnostically (2026-11-17: the official add
      // box takes the bare package name regardless of profile).
      const normalize = (command) => {
        // Compare the token SET after `add` (order- and prefix-insensitive):
        //   - runner prefixes (npx/pnpm/@deepseek-ai/dsh wrappers, installer
        //     aliases, `dsh` vs `manage-dsh.bat`) never enter the tail;
        //   - `--profile <anything>` (before or after `add`, placeholder or
        //     concrete, CJK or not) is dropped — profile-agnostic;
        //   - other flags (-w, --ignore-scripts, --config.*) are dropped;
        //   - npm tokens collapse to their base name (versions/dist-tags are
        //     the registry's call — 2026-11-21 policy);
        //   - github tokens collapse to the bare repo address + path
        //     fragments (tags/SHAs/branch pins stripped — same policy).
        const flat = command.replace(/["']/g, '');
        const at = flat.indexOf(' add ');
        if (at === -1) return flat;
        const raw = flat.slice(at + 5).split(/\s+/);
        const out = [];
        for (let i = 0; i < raw.length; i++) {
          const t = raw[i];
          if (t === '') continue;
          if (/^--profile$/i.test(t)) { i++; continue; }
          if (/^-/.test(t)) continue;
          if (/^github:/i.test(t)) { out.push('gh:' + githubNorm(t)); continue; }
          const gitUrlNorm = gitUrlGithubNorm(t);
          if (gitUrlNorm) { out.push('gh:' + gitUrlNorm); continue; }
          const cls = classify(t);
          if (cls.kind === 'github') { out.push('gh:' + githubNorm(cls.source)); continue; }
          out.push('npm:' + npmBase(t));
        }
        return out.sort().join('|');
      };
      const equivalent = [...extractedCommands.get(key)].some(
        (candidate) => normalize(candidate) === normalize(pkg.command),
      );
      if (!equivalent) {
        problems.push(
          `${slug}: command for ${pkg.source} changed upstream — recorded "${pkg.command}", README now shows ${[...extractedCommands.get(key)].map((c) => `"${c}"`).join(' / ')}`,
        );
      }
    }
  }
  for (const pick of picks) {
    if (!(record.packages ?? []).some((pkg) => normalKey(pkg.source) === normalKey(pick.source))) {
      notes.push(`${slug}: upstream additionally documents ${pick.source} (${pick.command}) — consider recording it`);
    }
  }
  return { problems, notes };
}

export function classifyDriftProblem(message) {
  const target = message.match(/recorded target (\S+)/)?.[1] ?? null;
  if (message.includes(': command for ')) return 'command_changed';
  if (message.includes(' does not exist on the registry')) return 'npm_registry_missing';
  if (message.includes(' pins a ')) return 'npm_pin_missing';
  if (!message.includes(' is no longer documented in the upstream README')) return 'other';
  if (target?.startsWith('url:') && target.includes('/releases/download/')) return 'versioned_release_url_stale';
  if (target?.startsWith('url:')) return 'other_url_stale';
  if (target?.startsWith('github:')) return 'github_target_not_documented';
  if (target?.startsWith('npm:')) return 'npm_target_not_documented';
  return 'other_target_stale';
}

export function classifyReverifyWarning(message) {
  if (message.includes(': upstream additionally documents ')) return 'upstream_additional_target';
  if (message.includes(': registry lookup for ') && message.includes('HTTP ')) return 'registry_lookup_http';
  if (message.includes(': registry lookup for ') && message.includes('failed')) return 'registry_lookup_network';
  return 'other';
}

function countsBy(items, classify) {
  const counts = {};
  for (const item of items) {
    const category = classify(item);
    counts[category] = (counts[category] ?? 0) + 1;
  }
  return Object.fromEntries(Object.entries(counts).sort(([a], [b]) => a.localeCompare(b)));
}

async function main() {
  const [packages, snapshot] = await Promise.all([
    readFile(resolve(root, 'data/packages.json'), 'utf8').then(JSON.parse),
    readFile(resolve(root, 'data/repositories.json'), 'utf8').then(JSON.parse),
  ]);

  const branchBySlug = new Map(
    (snapshot.repositories || []).map((repo) => [String(repo.full_name).toLowerCase(), repo.default_branch]),
  );

  const readmeCache = new Map();
  async function fetchReadme(slug) {
    if (readmeCache.has(slug)) return readmeCache.get(slug);
    const branch = branchBySlug.get(slug) ?? 'main';
    const fetchOne = async (name) => {
      const url = `https://raw.githubusercontent.com/${slug}/${branch}/${name}`;
      for (let tries = 0; tries < 2; tries++) {
        try {
          const res = await fetch(url, {
            signal: AbortSignal.timeout(20000),
            headers: { 'User-Agent': 'awesome-dsh-plugin-pro packages-reverify' },
          });
          if (res.status === 429 || res.status >= 500) {
            if (tries === 0) {
              await sleep(retryAfterMs(res));
              continue;
            }
            return null;
          }
          if (!res.ok) return null;
          const text = await res.text();
          return text.length >= 40 ? text : null;
        } catch {
          if (tries === 0) await sleep(1000);
        }
      }
      return null;
    };
    const attempt = async () => {
      const subpages = SUBPAGE_READMES[slug] ?? [];
      if (subpages.length) {
        const parts = [];
        for (const name of subpages) {
          const text = await fetchOne(name);
          if (text !== null) parts.push(text);
        }
        if (parts.length) return parts.join('\n\n');
      }
      for (const name of README_NAMES) {
        const text = await fetchOne(name);
        if (text !== null) return text;
      }
      return null;
    };
    const result = (await attempt()) ?? (await attempt()); // one retry across the name list
    readmeCache.set(slug, result);
    return result;
  }

  async function reverifyEntry(slug, record) {
    // Skip manual-only entries BEFORE touching raw.githubusercontent.com:
    // manual_instructions are hand-written prose with no extractable target.
    if ((record.install_mode ?? 'command') === 'manual') return { problems: [], notes: [] };
    const text = await fetchReadme(slug);
    if (text === null) {
      return { problems: [], notes: [`README unreachable (${branchBySlug.get(slug) ?? 'main'} branch)`] };
    }
    return verifyReadmeText(slug, record, text);
  }

  async function summaryBlock(title, body) {
    if (!process.env.GITHUB_STEP_SUMMARY) return;
    await appendFile(process.env.GITHUB_STEP_SUMMARY, `### ${title}\n\n${body}\n\n`);
  }

  // ---------------------------------------------------------------------------
  // Pass 1: every command-mode mapped entry (manual entries skipped upfront).
  const problems = [];
  const notes = [];
  const mappedSlugs = Object.keys(packages.entries);
  const commandSlugs = mappedSlugs.filter((slug) => (packages.entries[slug].install_mode ?? 'command') !== 'manual');
  const manualSkipped = mappedSlugs.length - commandSlugs.length;
  const queue = [...commandSlugs];
  const workers = Array.from({ length: CONCURRENCY }, async () => {
    while (queue.length) {
      const slug = queue.shift();
      const result = await reverifyEntry(slug, packages.entries[slug]);
      problems.push(...result.problems);
      notes.push(...result.notes);
    }
  });
  await Promise.all(workers);

  // ---------------------------------------------------------------------------
  // Pass 2: registry verification — every recorded npm target must exist. A
  // pinned semver must be a published version; a non-semver pin (@next,
  // @latest, …) must be a dist-tag. Registry/network errors are warnings, not
  // drift — they say nothing about the data.
  const registryProblems = [];
  const npmQueue = [];
  for (const [slug, record] of Object.entries(packages.entries)) {
    for (const pkg of record.packages ?? []) {
      if (typeof pkg.source === 'string' && pkg.source.startsWith('npm:')) npmQueue.push({ slug, spec: pkg.source.slice(4) });
    }
  }
  const SEMVER = /^\d+\.\d+\.\d+(-[\w.-]+)?(\+[\w.-]+)?$/;
  const registryWorkers = Array.from({ length: CONCURRENCY }, async () => {
    while (npmQueue.length) {
      const { slug, spec } = npmQueue.shift();
      const at = spec.lastIndexOf('@');
      const name = at > 0 ? spec.slice(0, at) : spec;
      const pin = at > 0 ? spec.slice(at + 1) : null;
      const encoded = name.startsWith('@') ? `/@${encodeURIComponent(name.slice(1))}` : `/${encodeURIComponent(name)}`;
      try {
        let res = await fetch(`https://registry.npmjs.org${encoded}`, {
          headers: { Accept: 'application/vnd.npm.install-v1+json' },
          signal: AbortSignal.timeout(20000),
        });
        if (res.status === 429 || res.status >= 500) {
          await sleep(retryAfterMs(res));
          res = await fetch(`https://registry.npmjs.org${encoded}`, {
            headers: { Accept: 'application/vnd.npm.install-v1+json' },
            signal: AbortSignal.timeout(20000),
          });
        }
        if (res.status === 404) {
          registryProblems.push(`${slug}: npm package ${spec} does not exist on the registry — drop the target or switch the entry to manual`);
          continue;
        }
        if (!res.ok) {
          notes.push(`${slug}: registry lookup for ${spec} returned HTTP ${res.status} — retry next run`);
          continue;
        }
        if (pin === null) continue;
        const doc = await res.json();
        const resolved = SEMVER.test(pin) ? doc.versions?.[pin] : doc['dist-tags']?.[pin];
        if (!resolved) {
          registryProblems.push(`${slug}: ${spec} pins a ${SEMVER.test(pin) ? 'version' : 'dist-tag'} ("${pin}") that was never published — update or drop the pin`);
        }
      } catch (error) {
        notes.push(`${slug}: registry lookup for ${spec} failed (${error.message}) — retry next run`);
      }
    }
  });
  await Promise.all(registryWorkers);
  problems.push(...registryProblems);

  // ---------------------------------------------------------------------------
  // Report. Duplicate package rows used to print the same upstream drift once
  // per copy; the review queue is keyed by unique problem text instead.
  const uniqueProblems = [...new Set(problems)];
  const uniqueNotes = [...new Set(notes)];
  console.log(`re-verified ${commandSlugs.length} command entries against upstream READMEs (${manualSkipped} manual skipped)`);
  if (jsonReportPath) {
    await writeFile(resolve(root, jsonReportPath), `${JSON.stringify({
      generated_at: new Date().toISOString(),
      command_entries: commandSlugs.length,
      manual_skipped: manualSkipped,
      drift_instances: problems.length,
      unique_drift: uniqueProblems.length,
      warning_instances: notes.length,
      unique_warnings: uniqueNotes.length,
      problem_categories: countsBy(uniqueProblems, classifyDriftProblem),
      warning_categories: countsBy(uniqueNotes, classifyReverifyWarning),
      problems: uniqueProblems.map((message) => ({ message, category: classifyDriftProblem(message) })),
      warnings: uniqueNotes.map((message) => ({ message, category: classifyReverifyWarning(message) })),
    }, null, 2)}\n`);
  }
  if (uniqueProblems.length) {
    console.error(`\n${uniqueProblems.length} unique drift problem(s) (${problems.length} instances before dedupe):`);
    console.error(`  categories: ${Object.entries(countsBy(uniqueProblems, classifyDriftProblem)).map(([category, count]) => `${category}=${count}`).join(', ')}`);
    for (const problem of uniqueProblems) console.error(`  ✗ ${problem}`);
    await summaryBlock('⚠️ Packages mapping drift', uniqueProblems.map((p) => `- ${p}`).join('\n'));
  }
  if (uniqueNotes.length) {
    console.warn(`Warning categories: ${Object.entries(countsBy(uniqueNotes, classifyReverifyWarning)).map(([category, count]) => `${category}=${count}`).join(', ')}`);
    for (const note of uniqueNotes) console.warn(`Warning: ${note}`);
    const shown = uniqueNotes.slice(0, 200);
    await summaryBlock(
      'Packages re-verification notes',
      `${shown.map((n) => `- ${n}`).join('\n')}${uniqueNotes.length > shown.length ? `\n- … and ${uniqueNotes.length - shown.length} more; see the JSON report artifact` : ''}`,
    );
  }

  if (uniqueProblems.length) process.exit(1);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await main();
}
