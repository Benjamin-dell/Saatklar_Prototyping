import { phases, monthLabels, type Season } from './calendar.ts';

export function monthRanges(values: number[] = []) {
  const ranges: { start: number; end: number; label: string }[] = [];
  for (let i = 0; i < values.length; i++) {
    const start = values[i];
    while (values[i + 1] === values[i] + 1) i++;
    const end = values[i];
    const label = monthLabels[start - 1] + (end === start ? '' : '–' + monthLabels[end - 1]);
    ranges.push({ start, end, label });
  }
  return ranges;
}

export type PhaseFilter = typeof phases[number]['field'] | '';

export function seasonSegments(plant: Season, filter: PhaseFilter = '') {
  // A specific activity must retain every original month, including overlaps.
  const selected = phases.find(phase => phase.field === filter);
  if (selected) return monthRanges(plant[selected.field]).map(({start, end}) => ({
    phase: selected, start, end
  }));
  const [indoor, direct, planting, harvest] = phases;
  const route = plant.sowingIndoorMonths?.length ? [indoor, planting, harvest]
    : plant.directSowMonths?.length ? [direct, harvest] : [planting, harvest];
  const segments: { phase: typeof phases[number]; start: number; end: number }[] = [];
  for (const phase of route) {
    const previous = segments.at(-1);
    // Pro Phase nur das erste passende Fenster. Gemeinsame Monate aufteilen.
    const window = monthRanges(plant[phase.field]).find(range => range.end > (previous?.start ?? 0));
    if (!window) continue;
    let { start, end } = window;
    if (previous && start <= previous.end) {
      const overlapStart = Math.max(start, previous.start);
      const overlapEnd = Math.min(previous.end, end);
      previous.end = Math.floor((overlapStart + overlapEnd) / 2);
      start = previous.end + 1;
    }
    segments.push({ phase, start, end });
  }
  return segments;
}
