import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import missingAsset from '../netlify/functions/missing-asset.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), 'utf8');

test('missing asset handler returns an uncached plain-text 404', async () => {
  const response = await missingAsset();
  assert.equal(response.status, 404);
  assert.equal(response.headers.get('content-type'), 'text/plain; charset=utf-8');
  assert.equal(response.headers.get('cache-control'), 'no-store');
  assert.equal(await response.text(), 'Not Found');
});

test('Netlify keeps immutable caching on real /assets files and isolates missing ones', () => {
  const config = read('netlify.toml');
  const assetRewrite = config.indexOf('from = "/assets/*"');
  const splat = config.indexOf('from = "/*"');

  assert.ok(assetRewrite !== -1 && splat !== -1 && assetRewrite < splat, 'missing /assets rewrite must precede /*');
  assert.match(
    config,
    /from = "\/assets\/\*"\n  to = "\/\.netlify\/functions\/missing-asset"\n  status = 404\n  force = false/,
  );
  assert.match(config, /for = "\/assets\/\*"[\s\S]{0,80}Cache-Control = "public, max-age=31536000, immutable"/);
  assert.match(config, /from = "\/\*"[\s\S]{0,160}to = "\/404\.html"[\s\S]{0,80}status = 404/);
  assert.doesNotMatch(config, /from\s*=\s*"\/assets\/\*"[\s\S]{0,160}to\s*=\s*"\/index\.html"/);
  assert.doesNotMatch(config, /from\s*=\s*"\/assets\/\*"[\s\S]{0,160}to\s*=\s*"\/404\.html"/);
});
