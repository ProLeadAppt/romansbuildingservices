import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = file => readFileSync(path.join(root, file), 'utf8');

test('relevant pages link to pier and beam foundation repair and Balmain', () => {
  const sources = {
    home: read('src/components/home/CraftHomeSections.tsx'),
    services: read('src/pages/ServicesPage.tsx'),
    foundationMovement: read('src/data/problems.ts'),
    areas: read('src/pages/ServicesAreasPage.tsx'),
    innerWest: read('src/pages/areas/InnerWestPage.tsx'),
  };

  assert.match(sources.home, /\/services\/foundation-repairs\/pier-beam/);
  assert.match(sources.services, /\/services\/foundation-repairs\/pier-beam/);
  assert.match(sources.foundationMovement, /\/services\/foundation-repairs\/pier-beam/);
  assert.match(sources.home, /\/suburbs\/balmain/);
  assert.match(sources.areas, /\/suburbs\/balmain/);
  assert.match(sources.innerWest, /\/suburbs\/balmain/);
});
