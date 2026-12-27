import { createHash, randomBytes, pbkdf2, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { db } from './db';

export const sessionCookie = 'saatklar_session';
export const calendarCookie = 'saatklar_calendar';
export const lifetime = 30 * 86400;
export const digest = (value: string) => createHash('sha256').update(value).digest('hex');
export const randomToken = () => randomBytes(32).toString('hex');
export const accounts = db.collection<{
  _id: string; name: string; owner: string; salt: string; hash: string; iterations: number;
}>('accounts');
export const sessions = db.collection<{
  _id: string; owner: string; name: string; expires: Date;
}>('accountSessions');
const attempts = db.collection<{ _id: string; count: number; expires: Date }>('accountAttempts');
const derive = promisify(pbkdf2);
export const iterations = 600000;
export async function passwordHash(password: string, salt: string, rounds = iterations) {
  return derive(password, salt, rounds, 32, 'sha256');
}

export async function authenticate(key: string, password: string) {
  const account = await accounts.findOne({ _id: key });
  const candidate = await passwordHash(password, account?.salt ?? randomToken(), account?.iterations);
  if (!timingSafeEqual(candidate, Buffer.from(account?.hash ?? randomToken(), 'hex'))) return null;
  return account;
}

let indexes: Promise<unknown> | undefined;
export async function allowAttempt(key: string, address: string) {
  indexes ??= Promise.all([sessions, attempts].map(collection =>
    collection.createIndex({ expires: 1 }, { expireAfterSeconds: 0 })
  )).catch(error => { indexes = undefined; throw error; });
  await indexes;
  const interval = 15 * 60 * 1000;
  const slot = Math.floor(Date.now() / interval);
  for (const [identity, limit] of [['ip:' + address, 60], ['name:' + key, 12]] as const) {
    const attempt = await attempts.findOneAndUpdate({ _id: digest(identity + ':' + slot) }, {
      $inc: { count: 1 }, $setOnInsert: { expires: new Date((slot + 1) * interval) }
    }, { upsert: true, returnDocument: 'after' });
    if (!attempt || attempt.count > limit) return false;
  }
  return true;
}
