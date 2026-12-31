import test from 'node:test';
import assert from 'node:assert/strict';
import { SUBPAGE_READMES, classifyDriftProblem, classifyReverifyWarning, verifyReadmeText } from './reverify-packages.mjs';

test('manual entries skip verification with no problems or notes', () => {
  const result = verifyReadmeText(
    'owner/manual-repo',
    { install_mode: 'manual', manual_instructions: 'Clone and link locally.' },
    'No install command anywhere.',
  );
  assert.deepEqual(result, { problems: [], notes: [] });
});

test('backslash-continued fenced commands re-verify cleanly under bare github and release URL policies', () => {
  const ghResult = verifyReadmeText(
    'shuaweng/dsh_xieshujing',
    {
      packages: [{
        profile: 'web',
        install: 'https://github.com/shuaweng/DSH_xieshujing',
        source: 'github:shuaweng/DSH_xieshujing',
        command: 'dsh plugin --profile web add github:shuaweng/DSH_xieshujing',
      }],
    },
    '```bash\ndsh plugin --profile web add \\\n  github:shuaweng/DSH_xieshujing#v0.1.3-alpha.1\n```',
  );
  assert.deepEqual(ghResult.problems, []);

  const urlResult = verifyReadmeText(
    'fatmo666/caushell',
    {
      packages: [{
        profile: 'web',
        install: 'https://github.com/fatmo666/Caushell/releases/latest/download/caushell-dsh-bash.tgz',
        source: 'url:https://github.com/fatmo666/Caushell/releases/latest/download/caushell-dsh-bash.tgz',
        command: 'dsh plugin --profile web add https://github.com/fatmo666/Caushell/releases/latest/download/caushell-dsh-bash.tgz',
      }],
    },
    '```sh\ndsh plugin --profile web add \\\n  https://github.com/fatmo666/Caushell/releases/latest/download/caushell-dsh-bash.tgz\n```',
  );
  assert.deepEqual(urlResult.problems, []);
});

test('bare self-repo github target matches self-repo release tarballs and still flags real removals', () => {
  const record = {
    status: 'readme-verified',
    packages: [{
      profile: 'web',
      install: 'https://github.com/pearjelly/dsh-heros',
      source: 'github:pearjelly/dsh-heros',
      command: 'dsh plugin --profile web add github:pearjelly/dsh-heros',
    }],
  };

  const withCommandRelease = verifyReadmeText(
    'pearjelly/dsh-heros',
    record,
    '```bash\ndsh plugin --profile web add -w https://github.com/pearjelly/dsh-heros/releases/download/v0.210.0/dsh-heros-bundle.tgz\n```',
  );
  assert.deepEqual(withCommandRelease.problems, []);

  const withPasteRelease = verifyReadmeText(
    'pearjelly/dsh-heros',
    record,
    'Paste into Add plugin:\n```\nhttps://github.com/PearJelly/dsh-heros/releases/download/v5.3.3/bundle.tgz\n```',
  );
  assert.deepEqual(withPasteRelease.problems, []);

  // A release tarball from a DIFFERENT repository must NOT satisfy self-repo equivalence.
  const otherRepoRelease = verifyReadmeText(
    'pearjelly/dsh-heros',
    record,
    '```bash\ndsh plugin --profile web add https://github.com/someone-else/other-plugin/releases/download/v1.0.0/other.tgz\n```',
  );
  assert.equal(otherRepoRelease.problems.length, 1);

  // Removing the release URL completely must still fire drift.
  const removed = verifyReadmeText('pearjelly/dsh-heros', record, '# Archived\nNo longer installable.');
  assert.equal(removed.problems.length, 1);
});

test('SUBPAGE_READMES configures valid relative markdown paths for known monorepo docs', () => {
  for (const [slug, paths] of Object.entries(SUBPAGE_READMES)) {
    assert.match(slug, /^[a-z0-9._-]+\/[a-z0-9._-]+$/);
    assert.ok(Array.isArray(paths) && paths.length > 0);
    for (const p of paths) {
      assert.ok(!p.startsWith('/') && !p.includes('..') && p.endsWith('.md'), p);
    }
  }
});

test('drift and warning classifiers produce machine-actionable categories', () => {
  assert.equal(classifyDriftProblem('a/b: recorded target npm:a does not exist on the registry — drop the target'), 'npm_registry_missing');
  assert.equal(classifyDriftProblem('a/b: recorded target npm:a is no longer documented in the upstream README — update or drop the mapping'), 'npm_target_not_documented');
  assert.equal(classifyDriftProblem('a/b: recorded target github:a/b is no longer documented in the upstream README — update or drop the mapping'), 'github_target_not_documented');
  assert.equal(classifyDriftProblem('a/b: recorded target url:https://github.com/a/b/releases/download/v1/x.tgz is no longer documented in the upstream README — update or drop the mapping'), 'versioned_release_url_stale');
  assert.equal(classifyDriftProblem('a/b: command for npm:a changed upstream — recorded "x", README now shows "y"'), 'command_changed');
  assert.equal(classifyReverifyWarning('a/b: upstream additionally documents npm:a (cmd) — consider recording it'), 'upstream_additional_target');
  assert.equal(classifyReverifyWarning('a/b: registry lookup for npm:a failed (network) — retry next run'), 'registry_lookup_network');
});

test('owner and commit placeholders count as documentation for bare github targets', () => {
  const ownerResult = verifyReadmeText(
    'cutesillycat122-collab/dsh-marginalia-reader',
    {
      packages: [{
        profile: 'web',
        install: 'https://github.com/cutesillycat122-collab/dsh-marginalia-reader',
        source: 'github:cutesillycat122-collab/dsh-marginalia-reader',
        command: 'dsh plugin --profile web add github:cutesillycat122-collab/dsh-marginalia-reader',
      }],
    },
    'dsh plugin --profile web add github:<owner>/dsh-marginalia-reader',
  );
  assert.deepEqual(ownerResult.problems, []);

  const shaResult = verifyReadmeText(
    'yiyuzh/dsh-skillflux',
    {
      packages: [{
        profile: 'web',
        install: 'https://github.com/YiyuZh/dsh-skillflux',
        source: 'github:YiyuZh/dsh-skillflux',
        command: 'dsh plugin --profile web add github:YiyuZh/dsh-skillflux',
      }],
    },
    "dsh plugin --profile web add 'github:YiyuZh/dsh-skillflux#<commit-sha>'",
  );
  assert.deepEqual(shaResult.problems, []);
});

test('configured renamed github aliases count as documentation', () => {
  const record = {
    packages: [{
      profile: 'web',
      install: 'https://github.com/Pref2rence/dsh-mermaid',
      source: 'github:Pref2rence/dsh-mermaid',
      command: 'dsh plugin --profile web add github:Pref2rence/dsh-mermaid',
    }],
  };
  const renamedOwner = verifyReadmeText(
    'pref2rence/dsh-mermaid',
    record,
    'dsh plugin --profile web add github:Preference-cmd/dsh-mermaid',
  );
  assert.deepEqual(renamedOwner.problems, []);

  const renamedRepo = verifyReadmeText(
    'chenxy-dev/dsh-palm-plugin',
    {
      packages: [{
        profile: 'web',
        install: 'https://github.com/ChenXY-dev/dsh-palm-plugin',
        source: 'github:ChenXY-dev/dsh-palm-plugin',
        command: 'dsh plugin --profile web add github:ChenXY-dev/dsh-palm-plugin',
      }],
    },
    'dsh plugin --profile web add github:ChenXY-dev/dsh-web-remote',
  );
  assert.deepEqual(renamedRepo.problems, []);
});

test('exact release urls remain documented when linked without a CLI command', () => {
  const result = verifyReadmeText(
    'chip-g0202/paperecho',
    {
      packages: [{
        profile: 'web',
        install: 'https://github.com/Chip-G0202/PaperEcho/releases/download/dsh-v3.0.3/paperecho-dsh-paperecho-3.0.3.tgz',
        source: 'url:https://github.com/Chip-G0202/PaperEcho/releases/download/dsh-v3.0.3/paperecho-dsh-paperecho-3.0.3.tgz',
        command: 'dsh plugin --profile web add https://github.com/Chip-G0202/PaperEcho/releases/download/dsh-v3.0.3/paperecho-dsh-paperecho-3.0.3.tgz',
      }],
    },
    '[DeepSeek Harness 插件包](https://github.com/Chip-G0202/PaperEcho/releases/download/dsh-v3.0.3/paperecho-dsh-paperecho-3.0.3.tgz)',
  );
  assert.deepEqual(result.problems, []);
});

test('explicit npm install prose counts as documentation even when local commands exist', () => {
  const result = verifyReadmeText(
    'k-w7/dsh-memory-layer',
    {
      packages: [{
        profile: 'desktop',
        install: 'dsh-memory-layer',
        source: 'npm:dsh-memory-layer',
        command: 'dsh plugin --profile desktop add dsh-memory-layer',
      }],
    },
    '桌面版：**插件 → 加插件**，包名填 `dsh-memory-layer`（发布后）；本地开发用：\n\n```sh\ndsh plugin --profile desktop add file:/tmp/dsh-memory-layer.tgz\n```',
  );
  assert.deepEqual(result.problems, []);
});

test('slash-style github monorepo commands compare equivalent to canonical path selectors', () => {
  const result = verifyReadmeText(
    'zhuyeqi/dsh-plugin',
    {
      packages: [{
        profile: 'web',
        install: 'https://github.com/zhuyeqi/dsh-plugin#path:/dsh-key-guard',
        source: 'github:zhuyeqi/dsh-plugin#path:/dsh-key-guard',
        command: 'dsh plugin --profile web add github:zhuyeqi/dsh-plugin#path:/dsh-key-guard',
      }],
    },
    'dsh plugin --profile web add github:zhuyeqi/dsh-plugin/dsh-key-guard',
  );
  assert.deepEqual(result.problems, []);
});

test('plugin_manager git install evidence and full-commit placeholders count as github path documentation', () => {
  const pluginManager = verifyReadmeText(
    'leex852/dsh-plugins',
    {
      packages: [{
        profile: 'web',
        install: 'https://github.com/LeeX852/dsh-plugins#path:/artifacts-center',
        source: 'github:LeeX852/dsh-plugins#path:/artifacts-center',
        command: 'dsh plugin --profile web add github:LeeX852/dsh-plugins#path:/artifacts-center',
      }],
    },
    'plugin_manager(action: "install_bundle", target: "git+https://github.com/LeeX852/dsh-plugins.git#078eab31bfcfb5cb420ce7774f093d4267c68268&path:/artifacts-center")',
  );
  assert.deepEqual(pluginManager.problems, []);

  const placeholder = verifyReadmeText(
    'goshawkgggg/dsh-fork',
    {
      packages: [{
        profile: 'web',
        install: 'https://github.com/GoshawkGGGG/dsh-fork#path:/packages/dsh-fork',
        source: 'github:GoshawkGGGG/dsh-fork#path:/packages/dsh-fork',
        command: 'dsh plugin --profile web add github:GoshawkGGGG/dsh-fork#path:/packages/dsh-fork',
      }],
    },
    'dsh plugin --profile <profile> add "github:GoshawkGGGG/dsh-fork#<完整commit>&path:packages/dsh-fork"',
  );
  assert.deepEqual(placeholder.problems, []);
});

test('inline github path table cells and GUI self-repository prose count as install documentation', () => {
  const inlinePath = verifyReadmeText(
    'kinneeeyqaq/dsh-plugins',
    {
      packages: [{
        profile: 'web',
        install: 'https://github.com/KinneeeyQAQ/dsh-plugins#path:/packages/dailycycle',
        source: 'github:KinneeeyQAQ/dsh-plugins#path:/packages/dailycycle',
        command: 'dsh plugin --profile web add github:KinneeeyQAQ/dsh-plugins#path:/packages/dailycycle',
      }],
    },
    '| Git 子目录 | `github:KinneeeyQAQ/dsh-plugins#path:/packages/dailycycle` |\n\n```sh\ndsh plugin --profile <profile> add dsh-dailycycle\n```',
  );
  assert.deepEqual(inlinePath.problems, []);

  const gui = verifyReadmeText(
    'ibrance/dsh-plugin-scratch-workspace',
    {
      packages: [{
        profile: 'web',
        install: 'https://github.com/IBRANCE/dsh-plugin-scratch-workspace',
        source: 'github:IBRANCE/dsh-plugin-scratch-workspace',
        command: 'dsh plugin --profile web add github:IBRANCE/dsh-plugin-scratch-workspace',
      }],
    },
    'repository address, and choose **Install**:\n\nhttps://github.com/IBRANCE/dsh-plugin-scratch-workspace\n\n`dsh plugin --profile web add <path>` is the local fallback.',
  );
  assert.deepEqual(gui.problems, []);
});

test('per-package manifest@ verified_via exempts only the upgraded npm item in a partial multi-package record', () => {
  const result = verifyReadmeText(
    'acme/mono',
    {
      status: 'readme-verified',
      verified_via: 'README@main',
      packages: [
        {
          profile: 'web',
          source: 'npm:@acme/pkg-a',
          install: '@acme/pkg-a',
          command: 'dsh plugin --profile web add @acme/pkg-a',
          verified_date: '2026-12-08',
          verified_via: 'manifest@package.json (npm upgrade)',
          verified_by: 'ci-auto',
        },
        {
          profile: 'web',
          source: 'github:acme/mono#path:/packages/b',
          install: 'https://github.com/acme/mono#path:/packages/b',
          command: 'dsh plugin --profile web add github:acme/mono#path:/packages/b',
        },
      ],
    },
    '# acme/mono\nNo install commands documented here.',
  );
  assert.equal(result.problems.length, 1);
  assert.match(result.problems[0], /packages\/b/);
});
