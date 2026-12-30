import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { JSDOM } from 'jsdom';

const read = (file) => fs.readFileSync(file, 'utf8');

test('owner pages keep the agreed titles and H1s in source', () => {
  const concrete = read('src/pages/services/concrete-repairs/ConcreteCancerPage.tsx');
  assert.match(concrete, /metaTitle="Sydney Concrete Cancer Repair \| Romans"/);
  assert.match(concrete, /h1="Concrete Cancer Repair in Sydney"/);
  assert.ok('Sydney Concrete Cancer Repair | Romans'.length <= 60);

  const stonework = read('src/pages/services/heritage-restoration/TraditionalStoneworkPage.tsx');
  assert.match(stonework, /h1="Heritage Stonemasonry and Traditional Stonework"/);

  const masonry = read('src/pages/services/MasonryPage.tsx');
  assert.match(masonry, /h1="Masonry Services and Repairs in Sydney"/);
  assert.match(masonry, /metaTitle="Masonry Contractor Sydney \| Romans"/);
  assert.match(masonry, /masonry contractor/);

  const brick = read('src/pages/services/masonry/BrickBlockWorkPage.tsx');
  assert.match(brick, /metaTitle="Bricklayer Sydney, Brick & Block Work \| Romans"/);
  assert.match(brick, /h1="Bricklayer Sydney: Brick & Block Work"/);
  assert.ok('Bricklayer Sydney, Brick & Block Work | Romans'.length <= 60);

  const sandstone = read('src/pages/services/masonry/StoneMasonryRepairsPage.tsx');
  assert.match(sandstone, /metaTitle="Sandstone Restoration Sydney \| Romans"/);
  assert.ok('Sandstone Restoration Sydney | Romans'.length <= 60);

  const problem = read('src/data/problems.ts');
  const concreteProblem = problem.slice(problem.indexOf('"concrete-cancer"'), problem.indexOf('"cracked-brick-walls"'));
  assert.match(concreteProblem, /"name": "Concrete Cancer"/);
  assert.doesNotMatch(concreteProblem, /"h1":/);
});

test('supporting concrete cancer pages link to the repair service', () => {
  const sources = [
    'src/components/ProblemPageTemplate.tsx',
    'src/components/ProblemAreaPageTemplate.tsx',
    'src/pages/learn/ConcreteCancerSydneyPage.tsx',
    'src/components/AreaProblemLinks.tsx',
    'src/pages/services/ConcreteRepairsPage.tsx',
    'src/components/CaseStudyTemplate.tsx',
  ];
  for (const file of sources) {
    const source = read(file);
    assert.match(source, /concrete cancer repair/);
    if (file.endsWith('CaseStudyTemplate.tsx')) {
      assert.match(source, /primaryServiceHref/);
    } else {
      assert.match(source, /\/services\/concrete-repairs\/concrete-cancer\/?/);
    }
  }
  assert.match(read('src/data/areas.ts'), /"northern-beaches"[\s\S]*"concrete-cancer"/);
});

test('heritage and masonry owners receive the agreed contextual anchors', () => {
  const heritage = read('src/pages/services/HeritageRestorationPage.tsx');
  assert.match(heritage, /heritage masonry repair/);
  assert.match(heritage, /heritage stonemason/);
  assert.match(heritage, /\/suburbs\/balmain/);

  const innerWest = read('src/pages/areas/InnerWestPage.tsx');
  assert.match(innerWest, /Balmain stonemason/);

  const home = read('src/components/home/CraftHomeSections.tsx');
  assert.match(home, /\/services\/concrete-repairs\/concrete-cancer/);
  assert.match(home, /\/services\/heritage-restoration\/heritage-masonry/);
  assert.match(home, /\/services\/heritage-restoration\/traditional-stonework/);
  assert.match(home, /masonry repairs/);
  assert.match(home, /\/services\/masonry\/brick-block-work/);
});

const built = 'dist/services/concrete-repairs/concrete-cancer/index.html';
test('built owner pages publish one H1, compact titles and self-canonicals', { skip: !fs.existsSync(built) }, () => {
  const pages = [
    ['services/concrete-repairs/concrete-cancer', 'Sydney Concrete Cancer Repair | Romans', 'Concrete Cancer Repair in Sydney'],
    ['services/heritage-restoration/traditional-stonework', null, 'Heritage Stonemasonry and Traditional Stonework'],
    ['services/masonry', null, 'Masonry Services and Repairs in Sydney'],
    ['problems/concrete-cancer', null, 'Concrete Cancer'],
  ];

  for (const [route, title, h1] of pages) {
    const html = read(`dist/${route}/index.html`);
    const doc = new JSDOM(html).window.document;
    assert.equal(doc.querySelectorAll('h1').length, 1, route);
    assert.equal(doc.querySelector('h1').textContent.trim(), h1, route);
    if (title) assert.equal(doc.title, title, route);
    assert.ok(doc.title.length <= 60, `${route} title length ${doc.title.length}`);
    assert.equal(doc.querySelector('link[rel="canonical"]').href, `https://romansbuildingservices.com/${route}/`);
    doc.defaultView.close();
  }

  const problem = new JSDOM(read('dist/problems/concrete-cancer/index.html')).window.document;
  assert.ok(problem.querySelector('a[href="/services/concrete-repairs/concrete-cancer"], a[href="/services/concrete-repairs/concrete-cancer/"]'));
  problem.defaultView.close();
});
