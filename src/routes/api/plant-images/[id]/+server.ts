import { plantOwner } from '#lib/server/custom-plants.ts';
import { error } from '@sveltejs/kit';
import { plants } from '#lib/server/db.ts';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ params, locals, cookies }) => {
  const owner = plantOwner(locals, cookies);
  if (!owner || !/^[a-f0-9-]{36}$/.test(params.id)) error(404);
  const plant = await plants.findOne({ imageId: params.id, createdBy: owner }, { projection: { photo: 1 } });
  if (!plant?.photo) error(404);
  return new Response(new Uint8Array(plant.photo.buffer), {
    headers: {
      'Content-Type': 'image/jpeg',
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'private, no-store'
    }
  });
};
