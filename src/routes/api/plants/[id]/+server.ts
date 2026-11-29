import { json } from '@sveltejs/kit';
import { canDeleteCustomPlant, customPlants, plantOwnerCookie } from '#lib/server/custom-plants.ts';
import type { RequestHandler } from './$types';

export const DELETE: RequestHandler = async ({ params, cookies, request, url }) => {
  const owner = cookies.get(plantOwnerCookie);
  if (request.headers.get('origin') !== url.origin || !params.id.startsWith('custom:')) {
    return json({ message: 'Diese Pflanze kann in diesem Browser nicht gelöscht werden.' }, { status: 403 });
  }

  try {
    const plant = await customPlants.findOne({ _id: params.id });
    if (!plant || !canDeleteCustomPlant(plant._id, plant.slug, plant.createdBy, owner)) {
      return json({ message: 'Diese Pflanze kann in diesem Browser nicht gelöscht werden.' }, { status: 403 });
    }
    const result = await customPlants.deleteOne({
      _id: plant._id,
      slug: { $exists: false },
      createdBy: plant.createdBy ?? { $exists: false }
    });
    if (!result.deletedCount) return json({ message: 'Diese Pflanze wurde nicht gefunden.' }, { status: 404 });
    return json({ message: 'Die Pflanze wurde aus der Bibliothek gelöscht. Kalendertermine bleiben erhalten.' });
  } catch {
    return json({ message: 'Die Pflanze konnte nicht gelöscht werden.' }, { status: 503 });
  }
};
