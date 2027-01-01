import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  RETENTION_MS,
  mergeHistory,
  normalizeHistory,
  pickFilesToRestore,
  pruneHistory,
} from '../netlify/plugins/retain-assets/history.mjs';
import { retainAssets } from '../netlify/plugins/retain-assets/run.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const NOW = Date.parse('2027-01-15T00:00:00.000Z');
const DAY = 24 * 60 * 60 * 1000;

function iso(ms) {
  return new Date(ms).toISOString();
}

function historyWith(assets) {
  return normalizeHistory({
    updatedAt: iso(NOW),
    retentionDays: 30,
    assets,
  });
}

test('merge history keeps firstSeen, refreshes lastCurrent, and adds new files', () => {
  const previous = historyWith({
    'assets/index-old.js': { firstSeen: iso(NOW - 10 * DAY), lastCurrent: iso(NOW - 2 * DAY) },
    'assets/index-keep.js': { firstSeen: iso(NOW - 8 * DAY), lastCurrent: iso(NOW - 8 * DAY) },
  });

  const merged = mergeHistory({
    previous,
    currentPaths: ['assets/index-keep.js', 'assets/index-new.js', 'assets/logo.png'],
    nowMs: NOW,
  });

  assert.equal(merged.assets['assets/index-keep.js'].firstSeen, iso(NOW - 8 * DAY));
  assert.equal(merged.assets['assets/index-keep.js'].lastCurrent, iso(NOW));
  assert.equal(merged.assets['assets/index-new.js'].firstSeen, iso(NOW));
  assert.equal(merged.assets['assets/index-new.js'].lastCurrent, iso(NOW));
  assert.equal(merged.assets['assets/index-old.js'].lastCurrent, iso(NOW - 2 * DAY));
  assert.equal(merged.assets['assets/logo.png'], undefined);
});

test('pick files to restore returns retained hashed JS/CSS missing from the current build', () => {
  const previous = historyWith({
    'assets/index-old.js': { firstSeen: iso(NOW - 5 * DAY), lastCurrent: iso(NOW - 1 * DAY) },
    'assets/index-old.css': { firstSeen: iso(NOW - 5 * DAY), lastCurrent: iso(NOW - 1 * DAY) },
    'assets/index-current.js': { firstSeen: iso(NOW - 5 * DAY), lastCurrent: iso(NOW - 1 * DAY) },
    'assets/stale.js': { firstSeen: iso(NOW - 40 * DAY), lastCurrent: iso(NOW - 31 * DAY) },
    'assets/photo.webp': { firstSeen: iso(NOW - 2 * DAY), lastCurrent: iso(NOW - 2 * DAY) },
  });

  assert.deepEqual(
    pickFilesToRestore({
      previous,
      currentPaths: ['assets/index-current.js'],
      nowMs: NOW,
    }),
    ['assets/index-old.css', 'assets/index-old.js'],
  );
});

test('prune drops assets whose lastCurrent is older than 30 days', () => {
  const previous = historyWith({
    'assets/fresh.js': { firstSeen: iso(NOW - 40 * DAY), lastCurrent: iso(NOW - 29 * DAY) },
    'assets/edge.js': { firstSeen: iso(NOW - 40 * DAY), lastCurrent: iso(NOW - RETENTION_MS) },
    'assets/stale.css': { firstSeen: iso(NOW - 40 * DAY), lastCurrent: iso(NOW - 31 * DAY) },
  });

  const pruned = pruneHistory(previous, NOW);
  assert.deepEqual(Object.keys(pruned.assets).sort(), ['assets/edge.js', 'assets/fresh.js']);
});

test('unsafe or non hashed paths are ignored during merge and restore', () => {
  const previous = normalizeHistory({
    assets: {
      'assets/../secret.js': { firstSeen: iso(NOW), lastCurrent: iso(NOW) },
      'assets/ok.js': { firstSeen: iso(NOW - DAY), lastCurrent: iso(NOW - DAY) },
      '/assets/abs.js': { firstSeen: iso(NOW), lastCurrent: iso(NOW) },
    },
  });

  assert.deepEqual(Object.keys(previous.assets), ['assets/ok.js']);
  assert.deepEqual(
    pickFilesToRestore({
      previous,
      currentPaths: ['assets/../secret.js'],
      nowMs: NOW,
    }),
    ['assets/ok.js'],
  );
});

test('production retain copies missing live assets and writes merged history', async () => {
  const publishDir = fs.mkdtempSync(path.join(os.tmpdir(), 'retain-assets-'));
  fs.mkdirSync(path.join(publishDir, 'assets'));
  fs.writeFileSync(path.join(publishDir, 'assets/index-new.js'), 'new');
  fs.writeFileSync(path.join(publishDir, 'assets/index-new.css'), 'new-css');

  const liveHistory = {
    updatedAt: iso(NOW - DAY),
    retentionDays: 30,
    assets: {
      'assets/index-old.js': { firstSeen: iso(NOW - 4 * DAY), lastCurrent: iso(NOW - DAY) },
      'assets/index-new.js': { firstSeen: iso(NOW - 4 * DAY), lastCurrent: iso(NOW - DAY) },
    },
  };

  const fetchImpl = async (url) => {
    const href = String(url);
    if (href.includes('/asset-history.json')) {
      return new Response(JSON.stringify(liveHistory), { status: 200, headers: { 'content-type': 'application/json' } });
    }
    if (href.endsWith('/assets/index-old.js')) {
      return new Response('old-js', { status: 200 });
    }
    return new Response('missing', { status: 404 });
  };

  const logs = [];
  const result = await retainAssets({
    publishDir,
    context: 'production',
    fetchImpl,
    nowMs: NOW,
    logger: (message) => logs.push(message),
  });

  assert.equal(result.restored, 1);
  assert.equal(fs.readFileSync(path.join(publishDir, 'assets/index-old.js'), 'utf8'), 'old-js');
  const written = JSON.parse(fs.readFileSync(path.join(publishDir, 'asset-history.json'), 'utf8'));
  assert.equal(written.assets['assets/index-old.js'].lastCurrent, iso(NOW - DAY));
  assert.equal(written.assets['assets/index-new.js'].lastCurrent, iso(NOW));
  assert.equal(written.assets['assets/index-new.css'].firstSeen, iso(NOW));
  assert.ok(logs.some((line) => line.includes('restored=1')));
});

test('history fetch failure skips restore, still writes current history, and does not throw', async () => {
  const publishDir = fs.mkdtempSync(path.join(os.tmpdir(), 'retain-assets-'));
  fs.mkdirSync(path.join(publishDir, 'assets'));
  fs.writeFileSync(path.join(publishDir, 'assets/index-new.js'), 'new');

  const result = await retainAssets({
    publishDir,
    context: 'production',
    fetchImpl: async () => {
      throw new Error('network down');
    },
    nowMs: NOW,
    logger: () => {},
  });

  assert.equal(result.restored, 0);
  assert.equal(fs.existsSync(path.join(publishDir, 'assets/index-old.js')), false);
  const written = JSON.parse(fs.readFileSync(path.join(publishDir, 'asset-history.json'), 'utf8'));
  assert.deepEqual(Object.keys(written.assets), ['assets/index-new.js']);
});

test('deploy previews write current history and do not fetch production assets', async () => {
  const publishDir = fs.mkdtempSync(path.join(os.tmpdir(), 'retain-assets-'));
  fs.mkdirSync(path.join(publishDir, 'assets'));
  fs.writeFileSync(path.join(publishDir, 'assets/index-preview.js'), 'preview');

  let fetches = 0;
  const result = await retainAssets({
    publishDir,
    context: 'deploy-preview',
    fetchImpl: async () => {
      fetches += 1;
      throw new Error('preview must not fetch production');
    },
    nowMs: NOW,
    logger: () => {},
  });

  assert.equal(fetches, 0);
  assert.equal(result.productionRestore, false);
  const written = JSON.parse(fs.readFileSync(path.join(publishDir, 'asset-history.json'), 'utf8'));
  assert.deepEqual(Object.keys(written.assets), ['assets/index-preview.js']);
});

test('Netlify registers the local retain-assets plugin and keeps the missing-asset 404 rule', () => {
  const config = fs.readFileSync(path.join(root, 'netlify.toml'), 'utf8');
  assert.match(config, /\[\[plugins\]\]\n  package = "\.\/netlify\/plugins\/retain-assets"/);
  assert.match(
    config,
    /from = "\/assets\/\*"\n  to = "\/\.netlify\/functions\/missing-asset"\n  status = 404\n  force = false/,
  );
  assert.equal(fs.existsSync(path.join(root, 'netlify/plugins/retain-assets/index.mjs')), true);
  assert.equal(fs.existsSync(path.join(root, 'netlify/plugins/retain-assets/manifest.yml')), true);
});
