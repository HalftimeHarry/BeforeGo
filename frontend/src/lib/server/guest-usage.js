import { dev } from '$app/environment';

export const GUEST_PREVIEW_LIMIT = 3;

const GUEST_USAGE_COOKIE = 'beforego_guest_previews_used';
const GUEST_ACTIVITY_COOKIE = 'beforego_guest_preview_activity';

const cookieOptions = {
  path: '/',
  httpOnly: true,
  sameSite: /** @type {'lax'} */ ('lax'),
  secure: !dev,
  maxAge: 60 * 60 * 24 * 30
};

/** @param {import('@sveltejs/kit').Cookies} cookies */
export function getGuestQuotaState(cookies) {
  const rawValue = Number.parseInt(cookies.get(GUEST_USAGE_COOKIE) || '0', 10);
  const used = Number.isFinite(rawValue)
    ? Math.min(Math.max(rawValue, 0), GUEST_PREVIEW_LIMIT)
    : 0;

  return {
    used,
    limit: GUEST_PREVIEW_LIMIT,
    remaining: Math.max(GUEST_PREVIEW_LIMIT - used, 0),
    requiresAccount: used >= GUEST_PREVIEW_LIMIT
  };
}

/**
 * @param {import('@sveltejs/kit').Cookies} cookies
 * @param {string} activityPrompt
 */
export function storeGuestPreview(cookies, activityPrompt) {
  const quota = getGuestQuotaState(cookies);
  const nextUsed = Math.min(quota.used + 1, GUEST_PREVIEW_LIMIT);

  cookies.set(GUEST_USAGE_COOKIE, String(nextUsed), cookieOptions);
  cookies.set(GUEST_ACTIVITY_COOKIE, activityPrompt, cookieOptions);

  return {
    used: nextUsed,
    limit: GUEST_PREVIEW_LIMIT,
    remaining: Math.max(GUEST_PREVIEW_LIMIT - nextUsed, 0),
    requiresAccount: nextUsed >= GUEST_PREVIEW_LIMIT
  };
}

/** @param {import('@sveltejs/kit').Cookies} cookies */
export function getGuestPreviewActivity(cookies) {
  return cookies.get(GUEST_ACTIVITY_COOKIE)?.trim() || '';
}