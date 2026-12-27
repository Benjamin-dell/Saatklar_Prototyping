import { plantOwner, visiblePlants } from '#lib/server/custom-plants.ts';
import { MongoServerError, ObjectId } from 'mongodb';
import { json } from '@sveltejs/kit';
import { db } from '#lib/server/db.ts';
import { validAppointment, type Appointment } from '#lib/calendar.ts';
import type { RequestHandler } from './$types';

import { calendarCookie as cookie } from '#lib/server/account.ts';
const catalog = db.collection<{ _id: ObjectId | string }>('plants');
const calendars = db.collection<Appointment & { _id: string; owner: string; completed?: boolean }>('calendarEntries');
const uuidPattern = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
let index: Promise<string> | undefined;

function ensureIndex() {
  return index ??= calendars.createIndex({ owner: 1, plantId: 1, date: 1, activity: 1 }, { unique: true })
    .catch((error: unknown) => {
      index = undefined;
      throw error;
    });
}

async function entries(owner: string) {
  const documents = await calendars.find({ owner }).sort({ date: 1 }).toArray();
  return documents.map(({ _id, plantId, date, activity, completed }) => ({ id: _id, plantId, date, activity, completed: completed === true }));
}

function response(data: object, status = 200) {
  return json(data, { status, headers: { 'cache-control': 'no-store' } });
}

export const GET: RequestHandler = async ({ locals, cookies, url }) => {
  const existing = cookies.get(cookie);
  const owner = locals.account?.owner ?? (existing && uuidPattern.test(existing) ? existing : crypto.randomUUID());
  try {
    const result = await entries(owner);
    if (!locals.account && existing !== owner) {
      cookies.set(cookie, owner, { path: '/', httpOnly: true, sameSite: 'lax', secure: url.protocol === 'https:', maxAge: 60 * 60 * 24 * 365 });
    }
    return response({ entries: result });
  } catch {
    return response({ message: 'Der Kalender konnte nicht geladen werden.' }, 503);
  }
};

export const POST: RequestHandler = async ({ locals, cookies, request, url }) => {
  const owner = locals.account?.owner ?? cookies.get(cookie);
  if (!owner || (!locals.account && !uuidPattern.test(owner)) || request.headers.get('origin') !== url.origin) {
    return response({ message: 'Der Kalender ist noch nicht verbunden. Lade die Seite neu.' }, 403);
  }

  try {
    const visibility = visiblePlants(plantOwner(locals, cookies));
    const body = await request.json();
    if (!body || typeof body !== 'object') return response({ message: 'Ungültige Kalenderanfrage.' }, 400);

    if ((body.username ?? null) !== (locals.account?.name ?? null)) {
      return response({ message: 'Die Anmeldung hat sich geändert. Bitte lade die Seite neu.' }, 409);
    }

    if (body.action === 'remove' && typeof body.id === 'string') {
      const result = await calendars.deleteOne({ _id: body.id, owner });
      if (!result.deletedCount) return response({ message: 'Dieser Termin wurde bereits entfernt.' }, 404);
    } else if (body.action === 'removePlant' && typeof body.plantId === 'string' &&
      body.plantId.length > 0 && body.plantId.length <= 500) {
      await calendars.deleteMany({ owner, plantId: body.plantId });
    } else if (body.action === 'complete' && typeof body.id === 'string' && typeof body.completed === 'boolean') {
      const result = await calendars.updateOne({ _id: body.id, owner }, { $set: { completed: body.completed } });
      if (!result.matchedCount) return response({ message: 'Dieser Termin ist nicht mehr vorhanden.' }, 404);
    } else if (body.action === 'save' && validAppointment(body.entry)) {
      const { plantId, date, activity } = body.entry;
      const plant = await catalog.findOne(
        { ...visibility, _id: ObjectId.isValid(plantId) ? new ObjectId(plantId) : plantId },
        { projection: { _id: 1 } }
      );
      if (!plant) return response({ message: 'Diese Pflanze ist im Katalog nicht mehr vorhanden.' }, 404);
      await ensureIndex();
      if (typeof body.id === 'string') {
        const result = await calendars.updateOne({ _id: body.id, owner }, { $set: { plantId, date, activity } });
        if (!result.matchedCount) return response({ message: 'Dieser Termin ist nicht mehr vorhanden.' }, 404);
      } else {
        await calendars.insertOne({ _id: crypto.randomUUID(), owner, plantId, date, activity });
      }
    } else if (body.action === 'import' && Array.isArray(body.entries) &&
      body.entries.length > 0 && body.entries.length <= 10000 && body.entries.every(validAppointment)) {
      const appointments: Appointment[] = body.entries;
      const allowed = new Set((await catalog.find(visibility, { projection: { _id: 1 } }).toArray())
        .map(plant => String(plant._id)));
      if (appointments.some(entry => !allowed.has(entry.plantId))) {
        return response({ message: 'Ein Termin gehört zu einer nicht verfügbaren Pflanze. Der Import wurde abgebrochen.' }, 400);
      }
      await ensureIndex();
      const unique = new Map(appointments.map(({ plantId, date, activity }) =>
        [JSON.stringify([plantId, date, activity]), { plantId, date, activity }]));
      await calendars.bulkWrite([...unique.values()].map((entry) => ({
        updateOne: {
          filter: { owner, ...entry },
          update: { $setOnInsert: { _id: crypto.randomUUID(), owner, ...entry } },
          upsert: true
        }
      })));
    } else {
      return response({ message: 'Wähle eine gültige Tätigkeit und ein gültiges Datum.' }, 400);
    }
    return response({ entries: await entries(owner) });
  } catch (error) {
    if (error instanceof MongoServerError && error.code === 11000) {
      return response({ message: 'Dieser Termin ist bereits im Kalender gespeichert.' }, 409);
    }
    return response({ message: 'Die Kalenderänderung konnte nicht bestätigt werden. Lade den Kalender neu, bevor du es erneut versuchst.' }, 503);
  }
};
