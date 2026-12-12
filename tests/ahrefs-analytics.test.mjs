import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const loader = html.match(/<script id="ahrefs-analytics-loader">([\s\S]*?)<\/script>/)?.[1];
const provider = 'https://analytics.ahrefs.com/analytics.js';
const key = 'xaIHiWf2qxBmkb2AZZlK2g';

function installedScript(hostname) {
  const dom = new JSDOM('<!DOCTYPE html><html><head></head><body></body></html>', {
    url: `https://${hostname}/`,
    runScripts: 'outside-only',
  });
  dom.window.eval(loader);
  const script = dom.window.document.querySelector(`script[src="${provider}"]`);
  dom.window.close();
  return script;
}

test('Ahrefs Web Analytics uses the supplied provider tag without a static script src', () => {
  assert.ok(loader);
  assert.match(loader, /analytics\.ahrefs\.com\/analytics\.js/);
  assert.match(loader, /xaIHiWf2qxBmkb2AZZlK2g/);
  assert.doesNotMatch(html, /<script\b[^>]*\bsrc=["']https:\/\/analytics\.ahrefs\.com\/analytics\.js["']/);
});

test('Ahrefs Web Analytics loads only on the production .com hosts', () => {
  for (const hostname of ['romansbuildingservices.com', 'www.romansbuildingservices.com']) {
    const script = installedScript(hostname);
    assert.ok(script, hostname);
    assert.equal(script.getAttribute('src'), provider);
    assert.equal(script.getAttribute('data-key'), key);
    assert.equal(script.async, true);
  }
  for (const hostname of [
    'localhost',
    '127.0.0.1',
    'deploy-preview-26--romansbuildingservices.netlify.app',
    'romansbuildingservices.netlify.app',
  ]) {
    assert.equal(installedScript(hostname), null, hostname);
  }
});
