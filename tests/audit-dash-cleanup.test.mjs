import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dash = /[\u2013\u2014]/;

function files(directory, extensions) {
  return readdirSync(path.join(root, directory), { withFileTypes: true }).flatMap((entry) => {
    const relative = path.join(directory, entry.name);
    if (entry.isDirectory()) return files(relative, extensions);
    return extensions.test(entry.name) ? [relative] : [];
  });
}

test('shipped copy, schema sources, HTML comments and llms files have no em or en dashes', () => {
  const targets = [
    'index.html',
    'public/llms.txt',
    'public/llms-full.txt',
    ...files('src', /\.(?:[cm]?[jt]sx?|html)$/i),
  ];
  for (const file of targets) {
    const text = readFileSync(path.join(root, file), 'utf8');
    assert.equal(dash.test(text), false, file);
  }
});
