import { fail, redirect } from '@sveltejs/kit';
import { setError, superValidate } from 'sveltekit-superforms';
import { zod4 } from 'sveltekit-superforms/adapters';
import { z } from 'zod';
import {
  getGuestQuotaState,
  storeGuestPreview
} from '$lib/server/guest-usage';
import {
  isMissingCollectionContext,
  consumePromptGeneration,
  getQuotaState
} from '$lib/server/pocketbase';
import { createChecklistFromPrompt } from '$lib/server/checklist-generator';
import { checklistScenarios } from '$lib/checklist-scenarios';

const guestExampleActivities = new Set(
  checklistScenarios.map((scenario) => scenario.label.trim().toLowerCase())
);

function createEmptyDashboard() {
  return {
    activityCount: 0,
    checklistCount: 0,
    recentChecklists: []
  };
}

function checkboxToBoolean(value) {
  return value === true || value === 'true' || value === 'on' || value === 1 || value === '1';
}

const activitySchema = z.object({
  activity: z
    .string()
    .trim()
    .min(2, 'Describe what you are doing first.')
    .max(80, 'Keep the activity under 80 characters.'),
  includePlaceRecord: z.preprocess(checkboxToBoolean, z.boolean()).default(false),
  placeAddress: z.string().trim().max(180, 'Keep the address under 180 characters.').default(''),
  placeContact: z.string().trim().max(120, 'Keep the contact under 120 characters.').default(''),
  accessNotes: z.string().trim().max(240, 'Keep access notes under 240 characters.').default('')
});

export const load = async ({ locals, cookies }) => {
  const form = await superValidate(zod4(activitySchema));

  let dashboard = null;

  if (locals.user) {
    try {
      const [activitiesResult, checklistsResult, recentChecklistsResult] =
        await Promise.all([
          locals.pb.collection('activities').getList(1, 1, {
            filter: `user = "${locals.user.id}"`
          }),
          locals.pb.collection('checklists').getList(1, 1, {
            filter: `user = "${locals.user.id}"`
          }),
          locals.pb.collection('checklists').getList(1, 4, {
            filter: `user = "${locals.user.id}"`,
            expand: 'activity'
          })
        ]);

      dashboard = {
        activityCount: activitiesResult.totalItems,
        checklistCount: checklistsResult.totalItems,
        recentChecklists: recentChecklistsResult.items.map((checklist) => ({
          id: checklist.id,
          title: checklist.title,
          status: checklist.status,
          notes: checklist.notes || '',
          activityTitle:
            checklist.expand?.activity?.title || checklist.title.replace(/ checklist$/i, ''),
          created: checklist.created
        }))
      };
    } catch (error) {
      if (!isMissingCollectionContext(error)) {
        throw error;
      }

      dashboard = createEmptyDashboard();
    }
  }

  return {
    dashboard,
    form,
    quota: locals.user ? getQuotaState(locals.user) : null,
    guestQuota: locals.user ? null : getGuestQuotaState(cookies),
    user: locals.user
  };
};

export const actions = {
  default: async ({ request, locals, cookies }) => {
    const form = await superValidate(request, zod4(activitySchema));

    if (!form.valid) {
      return fail(400, { form });
    }

    if (!locals.user) {
      const normalizedActivity = form.data.activity.trim().toLowerCase();

      if (!guestExampleActivities.has(normalizedActivity)) {
        return setError(
          form,
          'activity',
          'Guests can try the example activities only. Create an account to unlock 10 free custom prompts.'
        );
      }

      const guestQuota = getGuestQuotaState(cookies);

      if (guestQuota.requiresAccount) {
        throw redirect(
          303,
          `/auth?intent=generate&activity=${encodeURIComponent(form.data.activity)}&reason=guest_limit`
        );
      }

      storeGuestPreview(cookies, form.data.activity);

      throw redirect(
        303,
        '/preview'
      );
    }

    const quota = getQuotaState(locals.user);

    if (quota.requiresUpgrade) {
      return setError(
        form,
        'activity',
        'You have used your 10 free prompts. Upgrade to keep generating checklists.'
      );
    }

    try {
      locals.user = await consumePromptGeneration(
        locals.pb,
        locals.user,
        form.data.activity,
        'landing_page'
      );
    } catch (error) {
      if (!isMissingCollectionContext(error)) {
        throw error;
      }

      return setError(
        form,
        'activity',
        'Your account is ready, but the checklist workspace is not initialized yet. Run the PocketBase migrations and try again.'
      );
    }

    if (!locals.user) {
      return fail(500, { form });
    }

    let checklist;
    const placeRecord = form.data.includePlaceRecord
      ? {
          address: form.data.placeAddress,
          contact: form.data.placeContact,
          accessNotes: form.data.accessNotes
        }
      : null;

    try {
      ({ checklist } = await createChecklistFromPrompt(
        locals.pb,
        locals.user.id,
        form.data.activity,
        placeRecord
      ));
    } catch (error) {
      if (!isMissingCollectionContext(error)) {
        throw error;
      }

      return setError(
        form,
        'activity',
        'Your account is ready, but the checklist workspace is not initialized yet. Run the PocketBase migrations and try again.'
      );
    }

    throw redirect(303, `/checklists/${checklist.id}`);
  }
};