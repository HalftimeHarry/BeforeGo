import { redirect } from '@sveltejs/kit';
import {
  getGuestPreviewActivity,
  getGuestQuotaState
} from '$lib/server/guest-usage';
import { resolveChecklistScenario } from '$lib/server/checklist-generator';

export const load = async ({ cookies, locals }) => {
  if (locals.user) {
    throw redirect(303, '/');
  }

  const activity = getGuestPreviewActivity(cookies);

  if (!activity) {
    throw redirect(303, '/');
  }

  const scenario = resolveChecklistScenario(activity);

  return {
    activity,
    scenario,
    guestQuota: getGuestQuotaState(cookies)
  };
};