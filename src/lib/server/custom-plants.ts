import type { Season } from '../calendar.ts';
import type { YieldProfile } from '../yield-estimates.ts';
import type { Cookies } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';

export const plantOwnerCookie = 'saatklar_plant_owner';
export const plantOwnerPattern = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
type PlantRecord = Season & {
  _id: string; name: string; createdBy?: string; slug?: string; nameKey?: string;
  category?: string; emoji?: string; sunlight?: string; watering?: string; care?: string;
  yieldProfile?: YieldProfile; imageId?: string;
  balcony?: { suitable: boolean; minimumContainerLiters?: number };
};
export const customPlants = db.collection<PlantRecord>('plants');

export function editablePlant(id: string, owner: string) {
  return { _id: id, createdBy: owner, slug: { $exists: false } };
}

// Protect concurrent saves. Older records are checked by name until their first edit.
let nameIndex: Promise<string> | undefined;
export function ensurePlantNameIndex() {
  return nameIndex ??= customPlants.createIndex({ createdBy: 1, nameKey: 1 }, {
    unique: true, partialFilterExpression: { nameKey: { $exists: true } }
  }).catch(error => { nameIndex = undefined; throw error; });
}

export function plantOwner(locals: App.Locals, cookies: Cookies) {
  if (locals.account) return locals.account.owner;
  const guest = cookies.get(plantOwnerCookie);
  return guest && plantOwnerPattern.test(guest) ? guest : undefined;
}

// Legacy entries without a slug or an owner cannot safely be assigned to a visitor.
export function visiblePlants(owner: string | undefined) {
  const catalog = { slug: { $exists: true }, createdBy: { $exists: false } };
  return owner ? { $or: [catalog, { createdBy: owner }] } : catalog;
}
