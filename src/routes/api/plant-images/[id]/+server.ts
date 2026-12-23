import { error } from '@sveltejs/kit';
import { plants } from '#lib/server/db.ts';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ params }) => {
  if (!/^[a-f0-9-]{36}$/.test(params.id)) error(404);
  const plant = await plants.findOne({ imageId: params.id }, { projection: { photo: 1 } });
  if (!plant?.photo) error(404);
  return new Response(new Uint8Array(plant.photo.buffer), {
    headers: {
      'Content-Type': 'image/jpeg',
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'private, max-age=3600'
    }
  });
};
