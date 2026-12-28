import { isYieldProfile } from '#lib/yield-estimates.ts';
import jpeg from 'jpeg-js';
import { error, fail, redirect } from '@sveltejs/kit';
import { MongoServerError } from 'mongodb';
import { customPlants as plants, plantOwnerCookie, plantOwner, visiblePlants, editablePlant, ensurePlantNameIndex } from '#lib/server/custom-plants.ts';
import { plantCategories } from '#lib/plant-categories.ts';
import { phases } from '#lib/calendar.ts';
import type { Actions, PageServerLoad } from './$types';


const nameKey = (name: string) => name.trim().replace(/\s+/g, ' ').normalize('NFKC').toLocaleLowerCase('de-CH');

export const load: PageServerLoad = async ({ url, cookies, locals }) => {
  const id = url.searchParams.get('edit');
  if (id === null) return { plant: null };
  const owner = plantOwner(locals, cookies);
  if (!owner || !id.startsWith('custom:')) error(404, 'Pflanze nicht verfügbar.');
  const plant = await plants.findOne(editablePlant(id, owner), {
    projection: { photo: 0, createdBy: 0, nameKey: 0 }
  }).catch(() => error(503, 'Pflanze momentan nicht verfügbar.'));
  if (!plant) error(404, 'Pflanze nicht verfügbar.');
  return { plant };
};

export const actions: Actions = {
  default: async ({ locals, request, cookies, url }) => {
    const form = await request.formData();
    const field = (key: string) => String(form.get(key) ?? '').trim();
    const fields = {
      name: field('name').replace(/\s+/g, ' '), category: field('category'), emoji: field('emoji'),
      sunlight: field('sunlight'), watering: field('watering'), care: field('care'),
      lowKg: field('lowKg'), highKg: field('highKg'), areaPerPlant: field('areaPerPlant'),
      balcony: field('balcony'), liters: field('liters')
    };
    const season = Object.fromEntries(phases.map(({ field }) =>
      [field, [...new Set(form.getAll(field).map(Number))].sort((a, b) => a - b)]));
    const invalid = (message: string, status = 400) => fail(status, { message, fields, season });
    if (field('accountName') !== (locals.account?.name ?? '')) {
      return invalid('Die Anmeldung hat sich geändert. Bitte lade die Seite neu.', 409);
    }
    if (!fields.name || fields.name.length > 100 || !plantCategories.some((category) => category === fields.category) ||
      !fields.sunlight || fields.sunlight.length > 100 || !fields.watering || fields.watering.length > 100 ||
      !fields.care || fields.care.length > 1500 || !['yes', 'no'].includes(fields.balcony)) {
      return invalid('Bitte fülle alle Pflichtfelder aus und beachte die angezeigten Längengrenzen.');
    }
    const emoji = fields.emoji;
    if (emoji.length > 24 || !/\p{Extended_Pictographic}/u.test(emoji) ||
      [...new Intl.Segmenter().segment(emoji)].length !== 1) {
      return invalid('Bitte wähle oder gib genau ein Emoji ein.');
    }
    if (Object.values(season).some((values) => values.some((value) =>
      !Number.isInteger(value) || value < 1 || value > 12))) return invalid('Bitte wähle gültige Monate aus.');
    const suitable = fields.balcony === 'yes';
    const liters = suitable && fields.liters ? Number(fields.liters) : undefined;
    if (liters !== undefined && (!Number.isInteger(liters) || liters < 1 || liters > 1000)) {
      return invalid('Gib für die Kübelgrösse eine ganze Zahl von 1 bis 1000 Litern ein.');
    }

    const decimal = (value: string) => Number(value.replace(',', '.'));
    const yieldProfile = fields.lowKg || fields.highKg || fields.areaPerPlant ? {
      lowKg: decimal(fields.lowKg),
      highKg: decimal(fields.highKg || fields.lowKg),
      areaPerPlant: decimal(fields.areaPerPlant)
    } : undefined;
    if (yieldProfile && (!fields.lowKg || !isYieldProfile(yieldProfile))) {
      return invalid('Gib den Ertrag in kg und den Platzbedarf in m² an. Der Platzbedarf und der Höchstertrag müssen positiv sein. Der Ertrag darf nicht negativ oder höher als der Höchstertrag sein.');
    }

    const file = form.get('photo');
    let photo: Uint8Array | undefined;
    if (file instanceof File && file.size) {
      if (file.size > 420000 || file.type !== 'image/jpeg') {
        return invalid('Das Bild muss als komprimiertes JPEG vorliegen. Bitte aktiviere JavaScript und wähle es erneut.');
      }
      try {
        const { width, height, data } = jpeg.decode(await file.arrayBuffer(), {
          maxResolutionInMP: 1, maxMemoryUsageInMB: 48, tolerantDecoding: false
        });
        photo = jpeg.encode({ width, height, data }, 87).data;
      } catch {
        return invalid('Dieses Bild konnte nicht gelesen werden. Bitte wähle ein anderes.');
      }
    }

    const id = url.searchParams.get('edit');
    if (id !== null && (!id.startsWith('custom:') || !plantOwner(locals, cookies))) {
      return invalid('Pflanze nicht verfügbar.', 404);
    }
    const key = nameKey(fields.name);
    const owner = plantOwner(locals, cookies) ?? crypto.randomUUID();
    try {
      const existing = await plants.find(visiblePlants(owner), { projection: { name: 1 } }).toArray();
      if (existing.some(({ name, _id }) => _id !== id && typeof name === 'string' && nameKey(name) === key)) {
        return invalid('Eine Pflanze mit diesem Namen ist bereits vorhanden.', 409);
      }
      const plant = {
        ...(yieldProfile ? { yieldProfile } : {}),
        ...(photo ? { photo, imageId: crypto.randomUUID() } : {}),
        nameKey: key, name: fields.name, category: fields.category, emoji,
        sunlight: fields.sunlight, watering: fields.watering, care: fields.care, ...season,
        balcony: { suitable, ...(liters === undefined ? {} : { minimumContainerLiters: liters }) }
      };
      await ensurePlantNameIndex();
      if (id === null) {
        await plants.insertOne({ ...plant, _id: 'custom:' + crypto.randomUUID(), createdBy: owner });
      } else {
        // Keep identity and existing photos unless a replacement is supplied.
        const result = await plants.updateOne(editablePlant(id, owner), {
          $set: plant, ...(!yieldProfile ? { $unset: { yieldProfile: '' as const } } : {})
        });
        if (!result.matchedCount) return invalid('Pflanze nicht verfügbar.', 404);
      }
    } catch (error) {
      if (error instanceof MongoServerError && error.code === 11000) {
        return invalid('Eine Pflanze mit diesem Namen ist bereits vorhanden.', 409);
      }
      return invalid('Die Pflanze konnte nicht gespeichert werden. Bitte versuche es erneut.', 503);
    }

    if (!locals.account) cookies.set(plantOwnerCookie, owner, {
      path: '/', httpOnly: true, sameSite: 'lax', secure: url.protocol === 'https:', maxAge: 60 * 60 * 24 * 365
    });
    redirect(303, id === null ? '/?view=plants&added=1' : '/?view=detail&plant=' + encodeURIComponent(id) + '&updated=1');
  }
};
