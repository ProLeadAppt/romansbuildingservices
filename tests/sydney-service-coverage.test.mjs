import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { JSDOM } from 'jsdom';

const home = 'dist/index.html';
test('home leads with the Sydney CBD, keeps Sydney-wide scope and does not name the Hawkesbury', { skip: !fs.existsSync(home) }, () => {
  const dom = new JSDOM(fs.readFileSync(home, 'utf8'));
  const doc = dom.window.document;
  const visibleCopy = doc.body.cloneNode(true);
  for (const node of visibleCopy.querySelectorAll('script, style, noscript, [hidden], [aria-hidden="true"]')) node.remove();
  const visible = visibleCopy.textContent;
  assert.match(doc.title, /Sydney CBD.*Inner West/i);
  assert.match(visible, /Sydney CBD/i);
  assert.match(visible, /Balmain/i);
  assert.doesNotMatch(visible, /Enfield/i);
  assert.match(visible, /across Sydney/i);
  assert.doesNotMatch(visible + doc.title + (doc.querySelector('meta[name="description"]')?.content ?? ''), /Hawkesbury/i);
  assert.ok(doc.querySelector('a[href="/areas/"]'));
  assert.ok(doc.querySelector('a[href="/areas/sydney-cbd/"]'));
  assert.ok(doc.querySelector('a[href="/suburbs/balmain/"]'));
  assert.ok(doc.querySelector('a[href="/services/masonry/brick-block-work"]') || doc.querySelector('a[href="/services/masonry/brick-block-work/"]'));
  assert.match(visible, /stonemason/i);
  assert.match(visible, /bricklayer/i);
  assert.equal(doc.title, 'Sydney CBD & Inner West Masonry | Romans Building Services');
  const business = [...doc.querySelectorAll('script[type="application/ld+json"]')].flatMap(script => JSON.parse(script.textContent)).find(s => [].concat(s['@type']).includes('LocalBusiness'));
  assert.ok(business);
  for (const area of ['Sydney CBD', 'Balmain', 'Inner West', 'Sydney']) {
    assert.ok(business.areaServed.some(entry => entry.name === area), area);
  }
  assert.equal(business.openingHoursSpecification.opens, '09:00');
  assert.equal(business.openingHoursSpecification.closes, '17:00');
  assert.deepEqual(business.openingHoursSpecification.dayOfWeek, ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']);
  assert.equal(business.address, undefined);
  assert.equal(business.geo, undefined);
  dom.window.close();
});

const areas = 'dist/areas/index.html';
test('the service hub still links to a distinct Hawkesbury area guide', { skip: !fs.existsSync(areas) }, () => {
  const dom = new JSDOM(fs.readFileSync(areas, 'utf8'));
  const doc = dom.window.document;
  assert.ok([...doc.querySelectorAll('a[href]')].some(a => /^\/areas\/hawkesbury-western-sydney\/?$/.test(a.getAttribute('href')) && /hawkesbury/i.test(a.textContent)));
  assert.ok(fs.existsSync('dist/areas/hawkesbury-western-sydney/index.html'));
  dom.window.close();
});
