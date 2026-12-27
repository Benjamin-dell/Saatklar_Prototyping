import { plans } from '#lib/server/yield-plan.ts';
import { json } from '@sveltejs/kit';
import { MongoServerError } from 'mongodb';
import { db } from '#lib/server/db.ts';
import { accounts, allowAttempt, authenticate, calendarCookie, digest, iterations, lifetime,
  passwordHash, randomToken, sessionCookie, sessions } from '#lib/server/account.ts';
import { plantOwnerCookie, plantOwnerPattern } from '#lib/server/custom-plants.ts';
import type { RequestHandler } from './$types';

const fail = (message: string, status = 400) => json({ message }, { status });

export const POST: RequestHandler = async ({ request, cookies, url, locals, getClientAddress }) => {
  if (request.headers.get('origin') !== url.origin) return fail('Ungültige Anfrage.', 403);
  const body = await request.json().catch(() => null);
  const token = cookies.get(sessionCookie);
  try {
    if (body?.action === 'logout') {
      if (token) await sessions.deleteOne({ _id: digest(token) });
      cookies.delete(sessionCookie, { path: '/' });
      return json({ ok: true });
    }
    if (locals.account) return fail('Du bist bereits angemeldet. Lade die Seite neu.', 409);
    if (!['register', 'login'].includes(body?.action)) return fail('Unbekannte Aktion.');
    const name = typeof body.name === 'string' ? body.name.trim().normalize('NFKC') : '';
    if (!/^[\p{L}\p{N}_.-]{3,32}$/u.test(name)) return fail('Bitte verwende 3–32 Buchstaben, Ziffern, Punkte, Bindestriche oder Unterstriche.');
    const password = body.password;
    if (typeof password !== 'string' || password.length < 12 || password.length > 128)
      return fail('Das Passwort muss 12 bis 128 Zeichen lang sein.');
    const key = name.toLowerCase();
    if (!await allowAttempt(key, getClientAddress())) return fail('Zu viele Versuche. Bitte versuche es in 15 Minuten erneut.', 429);

    const secret = randomToken();
    const expires = new Date(Date.now() + lifetime * 1000);
    const sessionId = digest(secret);
    if (body.action === 'register') {
      const salt = randomToken();
      const hash = (await passwordHash(password, salt)).toString('hex');
      const owner = 'account:' + crypto.randomUUID();
      const calendar = cookies.get(calendarCookie);
      const plants = cookies.get(plantOwnerCookie);
      await db.client.withSession(session => session.withTransaction(async () => {
        await accounts.insertOne({ _id: key, name, owner, salt, hash, iterations }, { session });
        if (calendar && plantOwnerPattern.test(calendar)) {
          const plan = await plans.findOneAndDelete({ _id: calendar }, { session });
          if (plan) await plans.insertOne({ _id: owner, lines: plan.lines }, { session });
          await db.collection('calendarEntries').updateMany({ owner: calendar }, { $set: { owner } }, { session });
        }
        if (plants && plantOwnerPattern.test(plants)) {
          await db.collection('plants').updateMany({ createdBy: plants }, { $set: { createdBy: owner } }, { session });
        }
        await sessions.insertOne({ _id: sessionId, owner, name, expires }, { session });
      }));
      cookies.delete(calendarCookie, { path: '/' });
      cookies.delete(plantOwnerCookie, { path: '/' });
    } else {
      const account = await authenticate(key, password);
      if (!account) return fail('Benutzername oder Passwort stimmt nicht.', 401);
      await sessions.insertOne({ _id: sessionId, owner: account.owner, name: account.name, expires });
    }
    cookies.set(sessionCookie, secret, {
      path: '/', secure: url.protocol === 'https:', sameSite: 'lax', httpOnly: true, maxAge: lifetime
    });
    return json({ ok: true });
  } catch (error) {
    if (error instanceof MongoServerError && error.code === 11000) return fail('Dieser Benutzername ist bereits vergeben.', 409);
    return fail('Der Kontodienst ist gerade nicht erreichbar. Bitte versuche es erneut.', 503);
  }
};
