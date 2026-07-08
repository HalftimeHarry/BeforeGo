import { redirect } from '@sveltejs/kit';
import { isAdminUser } from '$lib/server/pocketbase';

const roleOptions = ['member', 'subscriber', 'support', 'partner_manager', 'admin'];
const subscriptionOptions = ['free', 'active', 'past_due', 'canceled'];

/** @param {import('pocketbase').RecordModel} record */
function serializeUserRecord(record) {
  return {
    id: record.id,
    name: record.name || '',
    email: record.email || '',
    appRole: record.app_role || 'member',
    subscriptionStatus: record.subscription_status || 'free',
    partnershipStatus: record.partnership_status || 'none',
    promptGenerationCount: Number(record.prompt_generation_count ?? 0)
  };
}

export const load = async ({ locals, url }) => {
  if (!locals.user) {
    throw redirect(303, '/auth');
  }

  if (!isAdminUser(locals.user)) {
    throw redirect(303, '/');
  }

  const result = await locals.pb.collection('users').getList(1, 120, {
    sort: '+created'
  });

  return {
    users: result.items.map((item) => serializeUserRecord(item)),
    roleOptions,
    subscriptionOptions,
    updated: url.searchParams.get('updated') === '1'
  };
};

export const actions = {
  updateRole: async ({ request, locals }) => {
    if (!locals.user) {
      throw redirect(303, '/auth');
    }

    if (!isAdminUser(locals.user)) {
      throw redirect(303, '/');
    }

    const formData = await request.formData();
    const userId = String(formData.get('userId') || '').trim();
    const appRole = String(formData.get('appRole') || '').trim();
    const subscriptionStatus = String(formData.get('subscriptionStatus') || '').trim();
    const partnershipStatus = String(formData.get('partnershipStatus') || '').trim();

    if (!userId || !roleOptions.includes(appRole) || !subscriptionOptions.includes(subscriptionStatus)) {
      throw redirect(303, '/admin/users');
    }

    await locals.pb.collection('users').update(userId, {
      app_role: appRole,
      subscription_status: subscriptionStatus,
      partnership_status: ['none', 'pending', 'active', 'suspended'].includes(partnershipStatus)
        ? partnershipStatus
        : 'none'
    });

    throw redirect(303, '/admin/users?updated=1');
  }
};
