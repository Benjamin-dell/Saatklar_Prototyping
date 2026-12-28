import test from 'node:test';
import assert from 'node:assert/strict';
import { seasonSegments } from '../src/lib/season.ts';
import catalog from '../data/plants/Saatklar_Pflanzen_100.json' with { type: 'json' };

test('April: Direktsaat ist unabhängig von Vorzucht und Ernte', () => {
  const april = catalog.filter(plant => seasonSegments(plant, 'directSowMonths')
    .some(({ start, end }) => start <= 4 && end >= 4));
  assert.deepEqual(april, catalog.filter(plant => plant.directSowMonths.includes(4)));
  for (const slug of ['karotte', 'radieschen']) assert.ok(april.some(plant => plant.slug === slug));
  assert.deepEqual(seasonSegments({ harvestMonths: [4] }, 'directSowMonths'), []);
});
test('Aktivitätsfilter zeigt getrennte und überlappende Zeitfenster vollständig', () => {
  const season = { sowingIndoorMonths: [3, 4], directSowMonths: [4, 5, 8, 9], harvestMonths: [8, 9] };
  assert.deepEqual(seasonSegments(season, 'directSowMonths').map(({start, end}) => [start,end]), [[4,5],[8,9]]);
  assert.deepEqual(seasonSegments(season, 'harvestMonths').map(({start,end}) => [start,end]), [[8,9]]);
});
