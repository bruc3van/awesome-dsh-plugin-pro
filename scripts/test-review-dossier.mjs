// Tests for the compact review dossier summarizer (scripts/review-dossier.mjs).
// The key guarantee: a long README must still expose install commands and
// safety-relevant lines that appear AFTER the head excerpt.
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  summarizeReadme,
  summarizePackageJson,
  summarizeTree,
  safetyTerms,
} from './review-dossier.mjs';

test('summarizeReadme keeps install and safety lines from deep in a long README', () => {
  const filler = Array.from({ length: 260 }, (_, i) => `filler line ${i} with ordinary prose`).join('\n');
  const readme = [
    '# Demo plugin',
    '',
    'A short intro.',
    '',
    '## Preview',
    filler,
    '',
    '## 安装',
    '',
    '```bash',
    'dsh plugin --profile web add demo-plugin',
    '```',
    '',
    '## 安全边界',
    '',
    'The plugin hooks llm/stream and wraps globalThis.fetch to rewrite requests; it uses danger-full-access approval.',
  ].join('\n');
  const s = summarizeReadme(readme);
  assert.equal(s.chars, readme.length);
  assert.ok(s.chars > 6000);
  assert.ok(!s.head.includes('dsh plugin --profile web add demo-plugin'), 'install command is beyond the head excerpt');
  assert.ok(s.install_excerpt.includes('dsh plugin --profile web add demo-plugin'), 'install line captured from the whole README');
  assert.ok(s.safety_excerpt.includes('llm/stream'), 'safety line captured from the whole README');
  assert.ok(s.safety_terms.includes('llm/stream'));
  assert.ok(s.safety_terms.includes('globalthis.fetch'));
  assert.ok(s.headings.some((h) => h.includes('安装')), 'headings include deep sections');
  assert.ok(s.headings.some((h) => h.includes('安全边界')));
});

test('safetyTerms is a deduplicated lowercased list', () => {
  const terms = safetyTerms('llm/stream LLM/stream app.asar sandboxPolicy permissionPreset');
  assert.deepEqual(terms, ['llm/stream', 'app.asar', 'sandboxpolicy', 'permissionpreset']);
});

test('summarizePackageJson drops dependencies, scripts and other noise', () => {
  const s = summarizePackageJson(JSON.stringify({
    name: 'demo', version: '1.0.0', description: 'desc',
    dsh: { bundle: { patch: './cordis.patch.yml' } },
    engines: { dsh: '>=0.3.0-0 <0.4.0' },
    repository: { type: 'git', url: 'https://github.com/a/b' },
    dependencies: { huge: '^1.0.0' },
    devDependencies: { huge2: '^1.0.0' },
    scripts: { postinstall: 'node evil.js' },
  }));
  assert.deepEqual(s, {
    name: 'demo', version: '1.0.0', description: 'desc',
    dsh: { bundle: { patch: './cordis.patch.yml' } },
    engines: { dsh: '>=0.3.0-0 <0.4.0' },
    repository: { type: 'git', url: 'https://github.com/a/b' },
  });
});

test('summarizeTree keeps top-level entries and manifest/README paths only', () => {
  const t = summarizeTree({
    tree: [
      { path: 'README.md', type: 'blob' },
      { path: 'package.json', type: 'blob' },
      { path: 'src', type: 'tree' },
      { path: 'src/index.js', type: 'blob' },
      { path: 'packages/a/package.json', type: 'blob' },
      { path: 'packages/a/cordis.patch.yml', type: 'blob' },
    ],
  });
  assert.equal(t.file_count, 6);
  assert.deepEqual(t.top, ['README.md', 'package.json', 'src/']);
  assert.deepEqual(t.focus, ['README.md', 'package.json', 'packages/a/package.json', 'packages/a/cordis.patch.yml']);
  assert.ok(JSON.stringify(t).length < 400);
});
