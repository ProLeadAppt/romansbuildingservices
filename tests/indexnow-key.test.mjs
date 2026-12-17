import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  KEY,
  ORIGIN,
  canonicalLocs,
  collectCanonicalUrls,
  isSitemapIndex,
  keyBodyMatches,
} from '../scripts/indexnow-submit.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const keyName = `${KEY}.txt`;
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), 'utf8');

test('IndexNow key file is only the key', () => {
  const text = read(`public/${keyName}`);
  assert.equal(text, `${KEY}\n`);
  assert.equal(keyBodyMatches(text), true);
  assert.equal(keyBodyMatches(`${KEY}\nextra`), false);
});

test('publish config serves the key as text/plain before the splat 404', () => {
  const toml = read('netlify.toml');
  const redirects = read('public/_redirects');
  const keyFrom = `from = "/${keyName}"`;
  const splat = toml.indexOf('from = "/*"');
  const keyRule = toml.indexOf(keyFrom);
  assert.ok(keyRule !== -1 && splat !== -1 && keyRule < splat, 'key rule must precede /*');
  assert.match(toml, new RegExp(`${keyFrom}[\\s\\S]{0,180}status = 200\\n  force = false`));
  assert.match(toml, /from = "\/\*"[\s\S]{0,200}to = "\/404\.html"[\s\S]{0,80}status = 404/);
  assert.doesNotMatch(toml.slice(splat, splat + 180), /force = true/);
  assert.match(
    toml,
    new RegExp(`for = "/${keyName}"[\\s\\S]{0,160}Content-Type = "text/plain; charset=utf-8"`),
  );
  assert.match(redirects, new RegExp(`^/${keyName}\\s+/${keyName}\\s+200\\s*$`, 'm'));
  assert.doesNotMatch(redirects, /^\/\*/m);
  assert.doesNotMatch(read('vite.config.ts'), /publicDir\s*:/);
});

test('local sitemap index yields canonical pages and skips image files', async () => {
  const urls = await collectCanonicalUrls(`${ORIGIN}/sitemap.xml`, async (url) => {
    const pathname = new URL(url).pathname.replace(/^\//, '');
    return read(`public/${pathname}`);
  });
  assert.equal(isSitemapIndex(read('public/sitemap.xml')), true);
  assert.ok(urls.includes(`${ORIGIN}/`));
  assert.ok(urls.includes(`${ORIGIN}/services/foundation-repairs/pier-beam/`));
  assert.equal(urls.some((url) => url.endsWith('.xml') || url.endsWith('.webp')), false);
  assert.equal(new Set(urls).size, urls.length);
  const imageXml = read('public/sitemap-images.xml');
  assert.ok(imageXml.includes('<image:loc>'));
  assert.equal(canonicalLocs(imageXml).some((url) => url.endsWith('.webp')), false);
});

test('Vite build copies the key file unchanged', { skip: !fs.existsSync(path.join(root, 'dist', keyName)) }, () => {
  assert.equal(read(`dist/${keyName}`), read(`public/${keyName}`));
});
