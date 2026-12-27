import { json } from '@sveltejs/kit';
import { customPlants, plantOwner } from '#lib/server/custom-plants.ts';
import type { RequestHandler } from './$types';

export const DELETE: RequestHandler = async ({ locals, params, cookies, request, url }) => {
  const owner = plantOwner(locals, cookies);
  if (!owner || request.headers.get('origin') !== url.origin || !params.id.startsWith('custom:')) {
    return json({ message: 'Diese Pflanze kann nicht gelöscht werden.' }, { status: 403 });
  }

  try {
    const result = await customPlants.deleteOne({
      _id: params.id, createdBy: owner, slug: { $exists: false }
    });
    if (!result.deletedCount) return json({ message: 'Diese Pflanze wurde nicht gefunden.' }, { status: 404 });
    return json({ message: 'Die Pflanze wurde aus der Bibliothek gelöscht. Kalendertermine bleiben erhalten.' });
  } catch {
    return json({ message: 'Die Pflanze konnte nicht gelöscht werden.' }, { status: 503 });
  }
};
