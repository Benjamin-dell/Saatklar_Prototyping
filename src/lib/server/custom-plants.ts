import type { Cookies } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';

export const plantOwnerCookie = 'saatklar_plant_owner';
export const plantOwnerPattern = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
export const customPlants = db.collection<{ _id: string; name: string; createdBy?: string; slug?: string }>('plants');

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
