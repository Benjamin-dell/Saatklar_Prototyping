import test from 'node:test';
import assert from 'node:assert/strict';
import { validAppointment, followingWindows, calendarProgress } from '../src/lib/calendar.ts';
import { estimateYield, spaceEstimate } from '../src/lib/yield-estimates.ts';

const entry = { id: '1', plantId: 'p', date: '2026-12-01', activity: 'Direktsaat', completed: true };
test('Ungültige Kalendertage und Schaltjahre', () => {
  assert.equal(validAppointment({ ...entry, date: '2026-02-29' }), false);
  assert.equal(validAppointment({ ...entry, date: '2028-02-29' }), true);
});
test('Erntefenster über den Jahreswechsel', () => {
  assert.deepEqual(followingWindows({ harvestMonths: [12, 1, 3] }, entry),
    [{ label: 'Ernte', from: 2026 * 12 + 11, to: 2027 * 12 }]);
});
test('Nach abgeschlossener Ernte beginnt eine neue Saison', () => {
  const next = { ...entry, id: '2', date: '2027-04-01', completed: false };
  assert.equal(calendarProgress({}, [next, { ...entry, activity: 'Ernte' }]).anchor, next);
});
const profile = { lowKg: 0.5, highKg: 1.2, areaPerPlant: 0.25 };
test('Vier Pflanzen entsprechen einem Quadratmeter', () => {
  assert.deepEqual(estimateYield(profile, 'plant', 4), estimateYield(profile, 'area', 1));
});
test('A5 – Doppelte Fläche verdoppelt beide Grenzen', () => {
  assert.deepEqual(estimateYield(profile, 'area', 1), { lowKg: 2, highKg: 4.8 });
  assert.deepEqual(estimateYield(profile, 'area', 2), { lowKg: 4, highKg: 9.6 });
});
test('Keine Schätzung für ungültige Mengen', () => {
  for (const n of [0, -1, 1.5, Infinity, NaN]) assert.equal(estimateYield(profile, 'plant', n), undefined);
});

test('Radieschen: 20 und 40 Pflanzen mit Platzbedarf und Ertragsvergleich', () => {
  for (const count of [20, 40]) {
    const { area } = spaceEstimate('radieschen', 'plant', count);
    assert.equal(area, count === 20 ? 0.12 : 0.24);
    assert.equal(spaceEstimate('radieschen', 'area', area).count, count);
    const range = estimateYield('radieschen', 'plant', count);
    assert.deepEqual([range.lowKg, range.highKg].map(kg => Math.round(kg * 1000)), [count * 15, count * 35]);
  }
});
test('Kein Platzbedarf für unvollständige Profile oder halbe Pflanzen', () => {
  assert.equal(spaceEstimate('unbekannt', 'area', 1), undefined);
  assert.equal(spaceEstimate(profile, 'plant', 0.5), undefined);
  assert.equal(spaceEstimate({ ...profile, areaPerPlant: 0 }, 'area', 1), undefined);
});
