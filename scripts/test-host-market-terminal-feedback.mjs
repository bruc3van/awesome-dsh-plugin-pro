import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  collectConfirmedTerminalDiagnostics,
  formatTerminalFeedbackMarkdown,
} from './host-market-terminal-feedback.mjs';

test('collectConfirmedTerminalDiagnostics requires consecutive confirmation and maps back to packages.json slugs', () => {
  const latest = {
    diagnostics: [
      { code: 'invalid_git_target', target: 'https://github.com/Acme/Bad#path=sub', reason: 'invalid' },
      { code: 'not_dsh_bundle', name: '@acme/non-plugin', reason: 'not bundle' },
      { code: 'private_package', target: 'https://github.com/Acme/Priv', path: '', reason: 'private' },
      { code: 'unsupported_tarball', target: 'https://github.com/Acme/Tgz/releases/latest/download/a.tgz', reason: 'tgz' },
      { code: 'icon_optimized', name: 'ignored-info' },
      { code: 'not_dsh_bundle', name: 'transient-only-once', reason: 'transient' },
    ],
  };
  const previous = {
    diagnostics: [
      { code: 'invalid_git_target', target: 'https://github.com/Acme/Bad#path=sub', reason: 'invalid' },
      { code: 'not_dsh_bundle', name: '@acme/non-plugin', reason: 'not bundle' },
      { code: 'private_package', target: 'https://github.com/Acme/Priv', path: '', reason: 'private' },
      { code: 'unsupported_tarball', target: 'https://github.com/Acme/Tgz/releases/latest/download/a.tgz', reason: 'tgz' },
    ],
  };
  const packagesData = {
    entries: {
      'acme/bad': {
        packages: [{ profile: 'web', source: 'github:Acme/Bad#path=sub', install: 'https://github.com/Acme/Bad#path=sub' }],
      },
      'acme/non-plugin': {
        packages: [{ profile: 'web', source: 'npm:@acme/non-plugin', install: '@acme/non-plugin' }],
      },
      'acme/priv': {
        packages: [{ profile: 'web', source: 'github:Acme/Priv', install: 'https://github.com/Acme/Priv' }],
      },
      'acme/tgz': {
        packages: [{ profile: 'web', source: 'url:https://github.com/Acme/Tgz/releases/latest/download/a.tgz', install: 'https://github.com/Acme/Tgz/releases/latest/download/a.tgz' }],
      },
      'acme/manual': {
        install_mode: 'manual',
        packages: [{ profile: 'web', source: 'npm:@acme/non-plugin', install: '@acme/non-plugin' }],
      },
    },
  };

  const summary = collectConfirmedTerminalDiagnostics([latest, previous], packagesData, { minConsecutive: 2 });
  assert.equal(summary.reportsInspected, 2);
  assert.equal(summary.requiredConsecutive, 2);
  assert.deepEqual(summary.counts, {
    invalid_git_target: 1,
    not_dsh_bundle: 1,
    private_package: 1,
    unsupported_tarball: 1,
  });
  assert.equal(summary.items.length, 4);
  assert.deepEqual(summary.items.find((i) => i.code === 'not_dsh_bundle').slugs, ['acme/non-plugin']);
  assert.deepEqual(summary.items.find((i) => i.code === 'invalid_git_target').slugs, ['acme/bad']);

  const md = formatTerminalFeedbackMarkdown(summary);
  assert.match(md, /invalid_git_target=1/);
  assert.match(md, /acme\/bad/);
  assert.doesNotMatch(md, /transient-only-once/);
});
