import test, { after, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import ts from 'typescript';
import { JSDOM } from 'jsdom';

const directory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const dom = new JSDOM('<!doctype html><html><body></body></html>', {
  url: 'https://gallery-test.invalid/', pretendToBeVisual: true,
});
const saved = new Map();
for (const key of ['window', 'document', 'navigator', 'HTMLElement', 'HTMLFormElement', 'HTMLInputElement', 'Element', 'Node', 'NodeFilter', 'Document', 'DocumentFragment', 'CustomEvent', 'Event', 'KeyboardEvent', 'MouseEvent', 'MutationObserver', 'getComputedStyle', 'requestAnimationFrame', 'cancelAnimationFrame']) {
  saved.set(key, Object.getOwnPropertyDescriptor(globalThis, key));
  const value = ['getComputedStyle', 'requestAnimationFrame', 'cancelAnimationFrame'].includes(key)
    ? dom.window[key].bind(dom.window) : dom.window[key];
  Object.defineProperty(globalThis, key, { configurable: true, writable: true, value });
}
saved.set('IS_REACT_ACT_ENVIRONMENT', Object.getOwnPropertyDescriptor(globalThis, 'IS_REACT_ACT_ENVIRONMENT'));
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
const React = require('react');
const { act } = React;
const { createRoot } = require('react-dom/client');

const tracked = [];
const loaded = new Map();
function loadSource(file) {
  if (loaded.has(file)) return loaded.get(file).exports;
  const module = { exports: {} };
  loaded.set(file, module);
  const source = readFileSync(file, 'utf8');
  const code = ts.transpileModule(source, { compilerOptions: {
    module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020,
    jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true,
  } }).outputText;
  const localRequire = (specifier) => {
    if (specifier === './submitQuote') {
      return {
        submitQuote: async () => ({ ok: true }),
        trackQuoteEvent: (eventName, params) => tracked.push({ eventName, params }),
      };
    }
    if (!specifier.startsWith('.') && !specifier.startsWith('@/')) return require(specifier);
    const base = specifier.startsWith('@/')
      ? path.join(directory, 'src', specifier.slice(2)) : path.resolve(path.dirname(file), specifier);
    const resolved = ['', '.tsx', '.ts', '.js'].map(extension => base + extension).find(existsSync);
    assert.ok(resolved, `Resolve local component import ${specifier}`);
    return loadSource(resolved);
  };
  new Function('require', 'module', 'exports', code)(localRequire, module, module.exports);
  return module.exports;
}

const { QuoteSurvey } = loadSource(path.join(directory, 'src/components/quote/QuoteSurvey.tsx'));
const { MemoryRouter } = require('react-router-dom');

let root;
async function change(fn) { await act(async () => { fn(); }); }
async function mount(variant = 'inline', initialService) {
  tracked.length = 0;
  document.body.innerHTML = '<div id="mount"></div>';
  root = createRoot(document.getElementById('mount'));
  await change(() => root.render(React.createElement(MemoryRouter, null,
    React.createElement(QuoteSurvey, { variant, headingLevel: 'h3', initialService }))));
}
const button = text => Array.from(document.querySelectorAll('button')).find(b => b.textContent.trim() === text);
async function click(b) { await change(() => { b.focus(); b.click(); }); }

afterEach(async () => { if (root) await change(() => root.unmount()); });
after(() => {
  dom.window.close();
  for (const [key, descriptor] of saved) {
    if (descriptor) Object.defineProperty(globalThis, key, descriptor);
    else delete globalThis[key];
  }
});

test('inline quote widget does not fire quote_opened or quote_step_1 on mount', async () => {
  await mount('inline');
  assert.equal(document.querySelector('form[name="quote-enquiry"]') !== null, true);
  assert.deepEqual(tracked.map(entry => entry.eventName), []);
});

test('inline quote widget records open and step 1 only after a visitor interacts', async () => {
  await mount('inline');
  await click(document.querySelector('h3'));
  assert.deepEqual(tracked.map(entry => entry.eventName), ['quote_opened', 'quote_step_1']);
});

test('choosing a service advances from step 1 to step 2 and records the real funnel', async () => {
  await mount('inline');
  await click(button('Stonework or Stone Walls'));
  assert.match(document.body.textContent, /Where and when/);
  assert.deepEqual(tracked.map(entry => entry.eventName), ['quote_opened', 'quote_step_1', 'quote_step_2']);
});

test('Not Sure advances from step 1 and a tap-to-call link is available first', async () => {
  await mount('inline');
  const call = document.querySelector('a[href="tel:0414922276"]');
  assert.ok(call, 'step 1 should offer a tap-to-call link');
  assert.match(call.textContent, /0414 922 276/);
  await click(button('Not Sure: we will work it out'));
  assert.match(document.body.textContent, /Where and when/);
  assert.deepEqual(tracked.map(entry => entry.eventName), ['quote_opened', 'quote_step_1', 'quote_step_2']);
});

test('opening the modal quote records quote_opened and the first visible step', async () => {
  await mount('modal');
  assert.deepEqual(tracked.map(entry => entry.eventName), ['quote_opened', 'quote_step_1']);
});
