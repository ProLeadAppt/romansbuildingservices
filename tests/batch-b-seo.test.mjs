import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => readFileSync(path.join(root, file), 'utf8');
const dash = /[\u2013\u2014]/;

function loadTs(file) {
  const source = read(file);
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  });
  return outputText;
}

test('heritage hub and heritage restoration service keep distinct titles under 60 characters', () => {
  const hub = read('src/pages/heritage/HeritageHubPage.tsx');
  const service = read('src/pages/services/HeritageRestorationPage.tsx');
  assert.match(hub, /title="Heritage Restoration Era Guides Sydney \| Romans"/);
  assert.match(hub, /headline: 'Heritage Restoration Era Guides Sydney \| Romans'/);
  assert.match(service, /metaTitle="Heritage Restoration and Renovations Sydney \| Romans"/);
  assert.equal('Heritage Restoration Era Guides Sydney | Romans'.length <= 60, true);
  assert.equal('Heritage Restoration and Renovations Sydney | Romans'.length <= 60, true);
  assert.doesNotMatch(hub, /Heritage Restoration and Renovations Sydney \| Romans/);
});

test('pier and beam metadata uses foundation repair wording under 60 characters', () => {
  const page = read('src/pages/services/foundation-repairs/PierBeamPage.tsx');
  const hierarchy = read('src/data/serviceHierarchy.ts');
  assert.match(page, /metaTitle="Pier and Beam Foundation Repair Sydney \| Romans"/);
  assert.match(hierarchy, /metaTitle: 'Pier and Beam Foundation Repair Sydney \| Romans'/);
  assert.equal('Pier and Beam Foundation Repair Sydney | Romans'.length <= 60, true);
  assert.doesNotMatch(page, /Pier and Beam Floor Repair Sydney/);
  assert.doesNotMatch(hierarchy, /Pier and Beam Floor Repair Sydney/);
});

test('home, service, suburb and pier-beam pages have git-backed date records', async () => {
  const { PAGE_DATES, pageDates } = await import(
    `data:text/javascript;base64,${Buffer.from(loadTs('src/data/pageDates.ts')).toString('base64')}`
  );
  for (const key of [
    'home',
    'services/foundation-repairs/pier-beam',
    'services/heritage-restoration',
    'suburbs/parramatta',
    'heritage',
    'case-studies/brick-repointing-victorian-terrace-paddington',
    'case-studies/stone-veneer-fireplace-inner-west',
  ]) {
    const dates = pageDates(key);
    assert.match(dates.datePublished, /^\d{4}-\d{2}-\d{2}$/);
    assert.match(dates.dateModified, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(dates.dateModified >= dates.datePublished, key);
  }
  assert.equal(PAGE_DATES['case-studies/brick-repointing-victorian-terrace-paddington'].dateModified, '2026-12-24');
  assert.equal(PAGE_DATES['case-studies/stone-veneer-fireplace-inner-west'].dateModified, '2026-12-24');
  assert.equal(PAGE_DATES.home.dateModified, '2026-12-20');
  assert.equal(PAGE_DATES['services/foundation-repairs/pier-beam'].dateModified, '2026-12-25');
  assert.equal(PAGE_DATES['suburbs/parramatta'].dateModified, '2026-12-25');
});

test('relevant foundation pages link to pier and beam foundation repair', () => {
  assert.match(read('src/data/problems.ts'), /\/services\/foundation-repairs\/pier-beam/);
  assert.match(read('src/components/ServicePageTemplate.tsx'), /Pier and beam foundation repair/);
  assert.match(read('src/components/SuburbPageTemplate.tsx'), /FOUNDATION_SUBURB_SLUGS/);
  assert.match(read('src/data/problems.ts'), /Pier and Beam Foundation Repair/);
});

test('changed titles, metas and suburb copy avoid dashes, stale phone numbers and .com.au site URLs', () => {
  const files = [
    'src/pages/heritage/HeritageHubPage.tsx',
    'src/pages/services/HeritageRestorationPage.tsx',
    'src/pages/services/foundation-repairs/PierBeamPage.tsx',
    'src/data/serviceHierarchy.ts',
    'src/data/suburbs.ts',
    'src/data/pageDates.ts',
    'src/data/problems.ts',
  ];
  for (const file of files) {
    const text = read(file);
    assert.equal(dash.test(text), false, file);
    assert.equal(text.includes('0485 014 841'), false, file);
    assert.equal(text.includes('romansbuildingservices.com.au'), false, file);
  }
});

test('prerendered pages keep unique titles when a production build is present', {
  skip: !readdirSync(root).includes('dist'),
}, () => {
  const titles = new Map();
  const walk = (directory) => {
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      const full = path.join(directory, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name === 'index.html') {
        const html = readFileSync(full, 'utf8');
        const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
        if (!title) continue;
        const previous = titles.get(title);
        assert.equal(previous, undefined, `Duplicate title "${title}" on ${previous} and ${full}`);
        titles.set(title, full);
      }
    }
  };
  walk(path.join(root, 'dist'));
  assert.ok(titles.size > 50, 'Expected prerendered titles');
});
