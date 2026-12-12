import test from 'node:test';
import assert from 'node:assert/strict';
import { resampleFeatured } from './resample-featured.mjs';

function makeEntry(full_name, category, dw, overrides = {}) {
  return {
    full_name,
    category,
    npm_weekly_downloads: dw,
    stargazers_count: 10,
    pushed_at: '2026-12-10T00:00:00Z',
    install_status: 'command',
    archived: false,
    disabled: false,
    description: `Desc for ${full_name}`,
    ...overrides,
  };
}

test('resampleFeatured enforces quotas, owner caps, exclusions, and round-robin interleaving', () => {
  const quotas = { 'ui-experience': 3, 'developer-tools': 2 };
  const entries = [
    makeEntry('alice/ui-1', 'ui-experience', 5000),
    makeEntry('alice/ui-2', 'ui-experience', 4500),
    makeEntry('alice/ui-3', 'ui-experience', 4200), // exceeds per-category owner cap (2)
    makeEntry('alice/dev-1', 'developer-tools', 4100),
    makeEntry('alice/dev-2', 'developer-tools', 4000), // exceeds global owner cap (3)
    makeEntry('bob/ui-dup', 'ui-experience', 6000), // excluded explicitly
    makeEntry('bob/ui-manual', 'ui-experience', 9000, { install_status: 'manual' }),
    makeEntry('bob/ui-zero', 'ui-experience', 0),
    makeEntry('bob/ui-archived', 'ui-experience', 8000, { archived: true }),
    makeEntry('carol/ui-ok', 'ui-experience', 3000),
    makeEntry('dave/dev-ok', 'developer-tools', 2500),
  ];

  const existingDescriptions = new Map([['alice/ui-1', '  Hand-tuned   summary  ']]);
  const selectionMeta = new Map([['carol/ui-ok', { s: 'Selection meta summary' }]]);

  const result = resampleFeatured(entries, {
    quotas,
    maxPerOwner: 3,
    maxPerOwnerCategory: 2,
    exclusions: new Set(['bob/ui-dup']),
    existingDescriptions,
    selectionMeta,
  });

  const names = result.entries.map((e) => e.full_name);
  assert.deepEqual(names, [
    // round 0: top of ui (5000) then top of dev (4100)
    'alice/ui-1',
    'alice/dev-1',
    // round 1: 2nd of ui (4500) then 2nd of dev (2500)
    'alice/ui-2',
    'dave/dev-ok',
    // round 2: 3rd of ui (3000)
    'carol/ui-ok',
  ]);
  assert.equal(result.entries[0].description, 'Hand-tuned summary');
  assert.equal(result.entries[4].description, 'Selection meta summary');
  assert.equal(result.entries[3].description, 'Desc for dave/dev-ok');
  assert.equal(result.stats.selectedCount, 5);
});
