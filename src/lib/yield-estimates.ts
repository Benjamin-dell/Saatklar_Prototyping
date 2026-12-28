export type YieldProfile = { lowKg: number; highKg: number; areaPerPlant: number };
export type YieldRange = { lowKg: number; highKg: number };

// Grobe Planungsannahmen pro erntereifer Pflanze und Saison.
// Quellen und Einordnung stehen in data/plants/QUELLEN.md.
const profiles: Record<string, YieldProfile> = {};

function add(slugs: string, lowKg: number, highKg: number, areaPerPlant: number) {
  for (const slug of slugs.split(' ')) {
    profiles[slug] = { lowKg, highKg, areaPerPlant };
  }
}

// Gemüse
add('tomate', 1, 2, 0.5);
add('cocktailtomate', 0.8, 2.5, 0.45);
add('peperoni aubergine', 0.4, 1.2, 0.35);
add('chili', 0.15, 0.55, 0.25);
add('gurke', 1.5, 4, 0.75);
add('zucchetti', 2, 5, 1.2);
add('kuerbis', 2, 6, 2.5);
add('karotte', 0.06, 0.15, 0.012);
add('pastinake rande winterrettich mairuebe', 0.1, 0.3, 0.04);
add('radieschen', 0.015, 0.035, 0.006);
add('schwarzwurzel petersilienwurzel', 0.05, 0.15, 0.025);
add('kopfsalat endivie chicor-e', 0.15, 0.4, 0.09);
add('pfluecksalat schnittsalat pak-choi', 0.08, 0.25, 0.06);
add('spinat nuesslisalat rucola', 0.01, 0.05, 0.02);
add('mangold federkohl', 0.3, 0.9, 0.2);
add('blumenkohl', 0.35, 0.9, 0.3);
add('broccoli rosenkohl', 0.25, 0.65, 0.3);
add('weisskabis rotkabis wirz chinakohl', 0.5, 1.5, 0.3);
add('kohlrabi fenchel', 0.15, 0.45, 0.12);
add('zwiebel rote-zwiebel lauch', 0.08, 0.22, 0.04);
add('fruehlingszwiebel', 0.02, 0.06, 0.02);
add('knoblauch schalotte', 0.03, 0.10, 0.025);
add('kartoffel suesskartoffel', 0.4, 1.2, 0.25);
add('knollensellerie stangensellerie', 0.3, 0.8, 0.16);
add('buschbohne kefen', 0.05, 0.2, 0.07);
add('stangenbohne', 0.2, 0.6, 0.1);
add('zuckermais', 0.15, 0.35, 0.25);

// Obst und Beeren. Bei Gehölzen bezieht sich der Wert auf eine etablierte Pflanze.
add('erdbeere', 0.25, 0.75, 0.15);
add('monatserdbeere', 0.15, 0.5, 0.15);
add('himbeere brombeere taybeere', 0.7, 2.5, 1.5);
add('heidelbeere johannisbeere-rot johannisbeere-schwarz stachelbeere jostabeere', 1, 4, 2.5);
add('aronia saskatoonbeere maibeere', 0.8, 3, 3);
add('holunder', 3, 10, 8);
add('preiselbeere', 0.08, 0.3, 0.25);
add('apfel birne', 8, 30, 16);
add('quitte suesskirsche sauerkirsche', 5, 20, 16);
add('zwetschge pflaume mirabelle aprikose pfirsich', 5, 25, 16);
add('traube mini-kiwi', 1, 4, 4);
add('kiwi', 3, 12, 8);
add('feige', 1, 6, 6);
add('haselnuss', 0.5, 3, 9);

// Kräuter. Frischer Ertrag des jeweils genutzten Pflanzenteils.
add('basilikum petersilie schnittlauch dill koriander kerbel', 0.025, 0.12, 0.06);
add('minze zitronenmelisse liebstoeckel', 0.08, 0.3, 0.25);
add('thymian rosmarin salbei oregano majoran bohnenkraut estragon', 0.03, 0.15, 0.16);
add('kresse', 0.0001, 0.0004, 0.0001);
add('borretsch', 0.05, 0.2, 0.25);
add('kamille lavendel', 0.02, 0.09, 0.2);

export function hasYieldProfile(slug: unknown): slug is string {
  return typeof slug === 'string' && Object.hasOwn(profiles, slug);
}

export function isYieldProfile(value: unknown): value is YieldProfile {
  if (!value || typeof value !== 'object') return false;
  const { lowKg, highKg, areaPerPlant } = value as Partial<YieldProfile>;
  return typeof lowKg === 'number' && Number.isFinite(lowKg) && lowKg >= 0 &&
    typeof highKg === 'number' && Number.isFinite(highKg) && highKg > 0 && highKg >= lowKg &&
    typeof areaPerPlant === 'number' && Number.isFinite(areaPerPlant) && areaPerPlant > 0;
}

function resolveProfile(source: string | YieldProfile) {
  const profile = typeof source === 'string' ? profiles[source] : source;
  return isYieldProfile(profile) ? profile : undefined;
}

export function spaceEstimate(source: string | YieldProfile, unit: 'area' | 'plant', quantity: number) {
  const profile = resolveProfile(source);
  if (!profile || !estimateYield(profile, unit, quantity)) return;
  const area = unit === 'area' ? quantity : quantity * profile.areaPerPlant;
  const count = unit === 'plant' ? quantity : area / profile.areaPerPlant;
  if (!Number.isFinite(area) || !Number.isFinite(count)) return;
  return { area, count, perPlant: profile.areaPerPlant };
}

export function estimateYield(source: string | YieldProfile, unit: 'area' | 'plant', quantity: number): YieldRange | undefined {
  const profile = resolveProfile(source);
  if (!profile || !Number.isFinite(quantity) || quantity <= 0 ||
    (unit === 'plant' && !Number.isInteger(quantity))) return undefined;
  const factor = unit === 'area' ? quantity / profile.areaPerPlant : quantity;
  const highKg = profile.highKg * factor;
  return Number.isFinite(highKg) ? { lowKg: profile.lowKg * factor, highKg } : undefined;
}
