export const phases = [
  { label: 'Vorzucht', field: 'sowingIndoorMonths' },
  { label: 'Direktsaat', field: 'directSowMonths' },
  { label: 'Auspflanzen', field: 'plantingMonths' },
  { label: 'Ernte', field: 'harvestMonths' }
] as const;

export type Season = Partial<Record<typeof phases[number]['field'], number[]>>;
export type Activity = typeof phases[number]['label'] | 'Aussaat' | 'Pflanzung';
export type Appointment = { plantId: string; date: string; activity: Activity };
export type CalendarEntry = Appointment & { id: string; completed: boolean };
export const activities: Activity[] = [...phases.map(({ label }) => label), 'Aussaat', 'Pflanzung'];
export const months = Array.from({ length: 12 }, (_, index) => index + 1);
export const monthLabels = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];

export function validAppointment(value: unknown): value is Appointment {
  if (!value || typeof value !== 'object') return false;
  const { plantId, date, activity } = value as Partial<Appointment>;
  if (typeof plantId !== 'string' || !plantId || plantId.length > 500 ||
    typeof date !== 'string' || !/^[1-9]\d{3}-\d{2}-\d{2}$/.test(date) ||
    activity === undefined || !activities.includes(activity)) return false;
  const parsed = new Date(date);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === date;
}

export function followingWindows(season: Season, anchor: Pick<Appointment, 'activity' | 'date'>) {
  const phase = anchor.activity === 'Pflanzung' ? 'Auspflanzen' : anchor.activity;
  const next = phase === 'Vorzucht' || phase === 'Aussaat'
    ? phases.slice(2)
    : phase === 'Direktsaat' || phase === 'Auspflanzen' ? phases.slice(3) : [];
  const year = Number(anchor.date.slice(0, 4));
  const month = Number(anchor.date.slice(5, 7));
  const start = year * 12 + month - 1;
  let earliest = start;

  return next.flatMap(({ label, field }) => {
    const windows: { from: number; to: number }[] = [];
    for (let slot = earliest; slot < start + 12; slot++) {
      if (!season[field]?.includes(slot % 12 + 1)) continue;
      const last = windows.at(-1);
      if (last?.to === slot - 1) last.to = slot;
      else windows.push({ from: slot, to: slot });
    }
    if (!windows.length) return [];
    // Keep the next matching window. Later phases can start in the same month.
    const window = windows[0];
    earliest = window.from;
    return [{ label, ...window }];
  });
}


export function calendarProgress(season: Season, appointments: CalendarEntry[]) {
  const ordered = appointments.toSorted((a, b) => a.date.localeCompare(b.date));
  const completed = ordered.findLast((entry) => entry.completed);
  const nextSeason = completed?.activity === 'Ernte'
    ? ordered.find((entry) => !entry.completed && entry.date > completed.date && entry.activity !== 'Ernte')
    : undefined;
  const anchor = nextSeason ?? completed ?? ordered[0];
  if (!anchor) return { anchor, steps: [] };
  const steps = followingWindows(season, anchor).map((window) => ({
    ...window,
    appointment: ordered.find((entry) => !entry.completed && entry.date >= anchor.date &&
      (entry.activity === window.label || (window.label === 'Auspflanzen' && entry.activity === 'Pflanzung')))
  }));
  return { anchor, steps };
}
