import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import ts from 'typescript';

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const loaded = new Map();
function loadSource(file) {
  if (loaded.has(file)) return loaded.get(file).exports;
  const module = { exports: {} };
  loaded.set(file, module);
  const source = readFileSync(file, 'utf8').replaceAll('import.meta.env', '({})');
  const code = ts.transpileModule(source, { compilerOptions: {
    module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020,
    jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true,
  } }).outputText;
  const localRequire = specifier => {
    if (!specifier.startsWith('.') && !specifier.startsWith('@/')) return require(specifier);
    const base = specifier.startsWith('@/')
      ? path.join(root, 'src', specifier.slice(2)) : path.resolve(path.dirname(file), specifier);
    const resolved = ['', '.tsx', '.ts', '/index.tsx', '/index.ts'].map(extension => base + extension).find(candidate => existsSync(candidate) && statSync(candidate).isFile());
    assert.ok(resolved, `Resolve ${specifier}`);
    return loadSource(resolved);
  };
  new Function('require', 'module', 'exports', code)(localRequire, module, module.exports);
  return module.exports;
}

const { createElement } = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const { JSDOM } = require('jsdom');
const schemas = loadSource(path.join(root, 'src/components/LocalSEO/StructuredData.tsx'));

function renderSchema(Component, props) {
  const dom = new JSDOM(renderToStaticMarkup(createElement(Component, props)));
  const result = [...dom.window.document.querySelectorAll('script')].map(node => JSON.parse(node.textContent));
  dom.window.close();
  return result;
}

test('business sameAs keeps official profiles and knowsAbout holds Wikipedia topics', () => {
  const official = [
    'https://www.instagram.com/romansstone',
    'https://www.facebook.com/profile.php?id=100064420306150',
    'https://maps.app.goo.gl/UpfsPkQJJpw5avzw6',
    'https://www.hotfrog.com.au/company/AaLFaLggcraLWgWFu_N4wQ/romans-building-services/the-slopes/foundations-masonry',
  ];
  assert.deepEqual(schemas.BUSINESS_INFO.sameAs, official);
  for (const url of schemas.BUSINESS_INFO.sameAs) {
    assert.doesNotMatch(url, /wikipedia\.org/i);
  }

  const business = renderSchema(schemas.LocalBusinessSchema).find(entry => [].concat(entry['@type']).includes('LocalBusiness'));
  assert.deepEqual(business.sameAs, official);
  for (const url of business.sameAs) {
    assert.doesNotMatch(url, /wikipedia\.org/i);
  }

  const topicUrls = business.knowsAbout
    .filter(entry => entry && typeof entry === 'object' && entry.sameAs)
    .map(entry => entry.sameAs);
  for (const url of [
    'https://en.wikipedia.org/wiki/Stonemasonry',
    'https://en.wikipedia.org/wiki/Masonry',
    'https://en.wikipedia.org/wiki/Historic_preservation',
    'https://en.wikipedia.org/wiki/Sydney',
  ]) {
    assert.ok(topicUrls.includes(url), url);
  }
});
