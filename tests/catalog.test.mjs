import test from 'node:test';
import assert from 'node:assert/strict';
import catalog from '../data/plants/Saatklar_Pflanzen_100.json' with { type: 'json' };
import { months, phases } from '../src/lib/calendar.ts';
import { seasonSegments } from '../src/lib/season.ts';
import { estimateYield } from '../src/lib/yield-estimates.ts';

for (const {field, label} of phases) {
  test(label + ' · vollständiger Abgleich aller Monatseinträge', t => {
    let matches = 0;
    let overview = 0;
    for (const plant of catalog) {
      const filtered = seasonSegments(plant, field);
      const route = seasonSegments(plant);
      for (const month of months) {
        const active = ({phase, start, end}) => phase.field === field && start <= month && month <= end;
        const expected = plant[field].includes(month);
        assert.equal(filtered.filter(active).length, Number(expected), plant.slug + ' / ' + month);
        if (route.some(active)) {
          assert.ok(expected, plant.slug + ' / ' + month);
          overview++;
        }
        if (expected) matches++;
      }
    }
    t.diagnostic('Katalog und Filter ' + matches + ', vereinfachter Ablauf ' + overview);
  });
}

test('Alle Katalogprofile liefern geordnete Ertragsspannen für beide Einheiten', () => {
  for (const {slug} of catalog) {
    for (const unit of ['area', 'plant']) {
      const one = estimateYield(slug, unit, 1);
      const two = estimateYield(slug, unit, 2);
      assert.ok(one && one.lowKg >= 0 && one.highKg >= one.lowKg, slug);
      assert.deepEqual(two, {lowKg:one.lowKg * 2, highKg:one.highKg * 2});
    }
  }
});
