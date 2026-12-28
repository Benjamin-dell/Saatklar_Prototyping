import { error } from '@sveltejs/kit';
import { plans } from '#lib/server/yield-plan.ts';
import { calendarCookie } from '#lib/server/account.ts';
import { plants } from '../lib/server/db';
import { hasYieldProfile, isYieldProfile } from '#lib/yield-estimates.ts';
import { plantCategory } from '#lib/plant-categories.ts';
import { plantOwner, visiblePlants, plantOwnerPattern } from '#lib/server/custom-plants.ts';
import type { PageServerLoad } from './$types';
import catalog from '../../data/plants/Saatklar_Pflanzen_100.json';

function catalogName(name: string) {
  return name.trim().normalize('NFC').toLocaleLowerCase('de-CH');
}

const slugByName = new Map(catalog.map(({ name, slug }) => [catalogName(name), slug]));

const slugs = new Set(slugByName.values());

function plantImage({ imageId, slug, name }: { imageId?: string; slug?: string; name?: string }) {
  if (imageId) return '/api/plant-images/' + encodeURIComponent(imageId);
  const key = slug && slugs.has(slug) ? slug : name && slugByName.get(catalogName(name));
  return key ? '/plants/' + key + '.svg' : undefined;
}

function yieldSlug(slug: unknown, name: unknown) {
  if (hasYieldProfile(slug)) return slug;
  return typeof name === 'string' ? slugByName.get(catalogName(name)) : undefined;
}

function months(value: unknown): number[] | undefined {
  if (!Array.isArray(value)) return undefined;
  return [...new Set(value.filter((month): month is number =>
    typeof month === 'number' && Number.isInteger(month) && month >= 1 && month <= 12
  ))].sort((a, b) => a - b);
}

export const load: PageServerLoad = async ({ locals, cookies }) => {
  const owner = plantOwner(locals, cookies);
  const guest = cookies.get(calendarCookie);
  const planOwner = locals.account?.owner ?? (guest && plantOwnerPattern.test(guest) ? guest : undefined);
  const [documents, plan] = await Promise.all([
    plants.find(visiblePlants(owner), { projection: { photo: 0 } }).toArray(),
    planOwner ? plans.findOne({ _id: planOwner }) : null
  ]).catch(() => error(503, 'Die Gartendaten sind momentan nicht verfügbar.'));

  return {
    yieldLines: plan?.lines ?? [],
    plants: documents.map((plant) => ({
      _id: plant._id.toString(),
      name: plant.name,
      yieldSource: isYieldProfile(plant.yieldProfile) ? plant.yieldProfile : yieldSlug(plant.slug, plant.name),
      category: plantCategory(plant.category, yieldSlug(plant.slug, plant.name)),
      canDelete: !!owner && plant.createdBy === owner && !plant.slug && String(plant._id).startsWith('custom:'),
      image: plantImage({ imageId: plant.imageId, slug: plant.slug, name: plant.name }),
      emoji: typeof plant.emoji === 'string' ? plant.emoji : undefined,
      sunlight: plant.sunlight,
      watering: plant.watering,
      sowingIndoorMonths: months(plant.sowingIndoorMonths),
      directSowMonths: months(plant.directSowMonths),
      plantingMonths: months(plant.plantingMonths),
      harvestMonths: months(plant.harvestMonths),
      plantingNote: typeof plant.plantingNote === 'string' ? plant.plantingNote : undefined,
      care: typeof plant.care === 'string' ? plant.care : undefined,
      region: typeof plant.region === 'string' ? plant.region : undefined,
      dataNote: typeof plant.dataNote === 'string' ? plant.dataNote : undefined,
      balconySuitable: typeof plant.balcony?.suitable === 'boolean' ? plant.balcony.suitable : undefined,
      minimumContainerLiters: typeof plant.balcony?.minimumContainerLiters === 'number' &&
        Number.isFinite(plant.balcony.minimumContainerLiters) && plant.balcony.minimumContainerLiters > 0
        ? plant.balcony.minimumContainerLiters : undefined
    }))
  };
};
