import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';

const loadTs = async (relativePath) => {
  const source = readFileSync(new URL(`../${relativePath}`, import.meta.url), 'utf8');
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  });
  return import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`);
};

const { SERVICE_DECISION_TABLES, PROBLEM_DECISION_TABLES } = await loadTs('src/data/decisionTables.ts');
const { PROBLEMS } = await loadTs('src/data/problems.ts');

const dash = /[\u2013\u2014]/;
const price = /\$\s*\d/;

test('core service and problem pages publish comparison tables without prices or dashes', () => {
  const serviceTitles = [
    'Stone & Masonry',
    'Heritage Restoration',
    'Structural Repairs',
    'Building Restoration',
    'Concrete Repairs',
    'Foundation Repairs',
    'Remedial Building',
    'Strata Repairs',
  ];
  for (const title of serviceTitles) {
    const table = SERVICE_DECISION_TABLES[title];
    assert.ok(table, title);
    assert.equal(table.columns.length, 3, title);
    assert.ok(table.rows.length >= 4, title);
    const copy = JSON.stringify(table);
    assert.doesNotMatch(copy, dash, title);
    assert.doesNotMatch(copy, price, title);
  }

  for (const slug of Object.keys(PROBLEMS)) {
    const table = PROBLEM_DECISION_TABLES[slug];
    assert.ok(table, slug);
    assert.equal(table.rows.length >= 4, true, slug);
    const copy = JSON.stringify(table);
    assert.doesNotMatch(copy, dash, slug);
    assert.doesNotMatch(copy, price, slug);
    for (const faq of PROBLEMS[slug].faqs) {
      assert.ok(faq.answer.length > 20, `${slug}: ${faq.question}`);
      assert.doesNotMatch(faq.answer, dash, `${slug}: ${faq.question}`);
    }
  }
});

test('Parramatta facade snippet and strata labels stay on the current records', () => {
  const suburbs = readFileSync(new URL('../src/data/suburbs.ts', import.meta.url), 'utf8');
  assert.match(suburbs, /Parramatta Facade Maintenance & Repair Contractors \| Romans/);
  assert.match(suburbs, /Need Parramatta facade maintenance or facade repair\? Discuss the building, materials and access with Romans/);
  assert.match(suburbs, /h1: 'Parramatta Facade Maintenance and Facade Repair, with Masonry and Restoration'/);
  const template = readFileSync(new URL('../src/components/SuburbPageTemplate.tsx', import.meta.url), 'utf8');
  assert.match(template, /h1 \?\? `Masonry & Restoration in \$\{name\}`/);
  assert.match(template, /Strata Repairs/);
  assert.match(template, /\/services\/remedial-building\/strata-repairs/);
  const strata = readFileSync(new URL('../src/pages/services/remedial-building/StrataRepairsPage.tsx', import.meta.url), 'utf8');
  assert.match(strata, /title="Strata Repairs"/);
});

test('Wave 2 crawler files stay trimmed and complete', () => {
  const llms = readFileSync(new URL('../public/llms.txt', import.meta.url), 'utf8');
  assert.equal(llms.includes('\u2014'), false);
  assert.equal(llms.includes('\u2013'), false);
  const robots = readFileSync(new URL('../public/robots.txt', import.meta.url), 'utf8');
  assert.match(robots, /sitemap-case-studies\.xml/);
});
