import { dev } from '$app/environment';
import { createPocketBase, serializeUser } from '$lib/server/pocketbase';

export async function handle({ event, resolve }) {
  const pb = createPocketBase();
  pb.authStore.loadFromCookie(event.request.headers.get('cookie') || '');

  if (pb.authStore.isValid) {
    try {
      await pb.collection('users').authRefresh();
    } catch {
      pb.authStore.clear();
    }
  }

  event.locals.pb = pb;
  event.locals.user = serializeUser(pb.authStore.record);

  const response = await resolve(event);

  response.headers.append(
    'set-cookie',
    pb.authStore.exportToCookie({
      httpOnly: true,
      sameSite: 'lax',
      secure: !dev,
      path: '/'
    })
  );

  return response;
}