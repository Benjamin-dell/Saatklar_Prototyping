import { db } from '#lib/server/db.ts';

export const plantOwnerCookie = 'saatklar_plant_owner';
export const plantOwnerPattern = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
export const customPlants = db.collection<{ _id: string; name: string; createdBy?: string; slug?: string }>('plants');

export function canDeleteCustomPlant(
  id: string, slug: unknown, createdBy: unknown, owner: string | undefined
) {
  return id.startsWith('custom:') && slug === undefined &&
    (createdBy === undefined || (typeof owner === 'string' && plantOwnerPattern.test(owner) && createdBy === owner));
}
