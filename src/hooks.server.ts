import type { Handle } from '@sveltejs/kit/hooks';
import { digest, sessionCookie, sessions } from '#lib/server/account.ts';

export const handle: Handle = async ({ event, resolve }) => {
  const token = event.cookies.get(sessionCookie);
  if (token) {
    const session = await sessions.findOne({ _id: digest(token), expires: { $gt: new Date() } });
    if (session) event.locals.account = { owner: session.owner, name: session.name };
    else event.cookies.delete(sessionCookie, { path: '/' });
  }
  const response = await resolve(event);
  if (!event.url.pathname.startsWith('/api/plant-images/')) response.headers.set('cache-control', 'private, no-store');
  return response;
};
