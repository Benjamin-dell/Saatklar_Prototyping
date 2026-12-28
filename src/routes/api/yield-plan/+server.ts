import { json } from '@sveltejs/kit';
import { plans, type YieldLine } from '#lib/server/yield-plan.ts';
import { calendarCookie } from '#lib/server/account.ts';
import { plantOwnerPattern } from '#lib/server/custom-plants.ts';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ request, locals, cookies, url }) => {
  const guest = cookies.get(calendarCookie);
  const owner = locals.account?.owner ?? (guest && plantOwnerPattern.test(guest) ? guest : undefined);
  if (!owner || request.headers.get('origin') !== url.origin) return json({}, { status: 403 });
  const body = await request.json().catch(() => null);
  if (body?.username !== (locals.account?.name ?? null)) return json({}, { status: 409 });
  try {
    if (typeof body.remove === 'string') {
      await plans.updateOne({ _id: owner }, { $pull: { lines: { id: body.remove } } });
    } else {
      const { name, quantity, unit, range } = body?.add ?? {};
      if (typeof name !== 'string' || !name || name.length > 100 || !Number.isFinite(quantity) || quantity <= 0 ||
        (unit === 'plant' && !Number.isInteger(quantity)) || !['plant', 'area'].includes(unit) || !Number.isFinite(range?.lowKg) || !Number.isFinite(range?.highKg) ||
        range.lowKg < 0 || range.highKg < range.lowKg) return json({}, { status: 400 });
      const line: YieldLine = { id: crypto.randomUUID(), name, quantity, unit,
        range: { lowKg: range.lowKg, highKg: range.highKg } };
      await plans.updateOne({ _id: owner }, { $push: { lines: line } }, { upsert: true });
    }
    return json({ lines: (await plans.findOne({ _id: owner }))?.lines ?? [] });
  } catch {
    return json({ message: 'Der Ertragsplan ist momentan nicht verfügbar.' }, { status: 503 });
  }
};
