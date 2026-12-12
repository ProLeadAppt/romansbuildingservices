import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const xml = readFileSync(path.join(root, 'public/sitemap-main.xml'), 'utf8');

test('every sitemap-main hreflang href matches its loc and ends with a trailing slash', () => {
  const blocks = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((match) => match[1]);
  assert.ok(blocks.length >= 10);
  let linkCount = 0;
  for (const block of blocks) {
    const loc = block.match(/<loc>([^<]+)<\/loc>/)?.[1];
    assert.ok(loc, 'each url entry has a loc');
    assert.ok(loc.endsWith('/'), loc);
    for (const [, attrs] of block.matchAll(/<xhtml:link\b([^>]*)\/>/g)) {
      const hreflang = attrs.match(/\bhreflang="([^"]+)"/)?.[1];
      const href = attrs.match(/\bhref="([^"]+)"/)?.[1];
      assert.ok(hreflang, attrs);
      assert.equal(href, loc, `${hreflang} href must match loc`);
      assert.ok(href.endsWith('/'), href);
      linkCount += 1;
    }
  }
  assert.equal(linkCount, 20);
});
