import { getQuotaState } from '$lib/server/pocketbase';
import { getGuestQuotaState } from '$lib/server/guest-usage';

export const load = async ({ locals, cookies }) => {
  return {
    user: locals.user,
    quota: locals.user ? getQuotaState(locals.user) : null,
    guestQuota: locals.user ? null : getGuestQuotaState(cookies)
  };
};