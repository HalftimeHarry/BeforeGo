import { fail, redirect } from '@sveltejs/kit';
import { canManagePartnerships } from '$lib/server/pocketbase';

const categoryOptions = [
  'all',
  'travel',
  'camping',
  'school',
  'beach',
  'commute',
  'theme_park',
  'health',
  'event',
  'outdoors',
  'custom'
];

const commissionOptions = ['rev_share', 'flat_fee', 'cpa', 'hybrid'];

/** @param {import('pocketbase').RecordModel} record */
function serializeProduct(record) {
  return {
    id: record.id,
    name: record.name || '',
    partnerName: record.partner_name || '',
    targetCategory: record.target_category || 'all',
    description: record.description || '',
    priceNote: record.price_note || '',
    affiliateUrl: record.affiliate_url || '',
    commissionModel: record.commission_model || 'rev_share',
    isActive: Boolean(record.is_active),
    priority: Number(record.priority ?? 0)
  };
}

export const load = async ({ locals, url }) => {
  if (!locals.user) {
    throw redirect(303, '/auth');
  }

  if (!canManagePartnerships(locals.user)) {
    throw redirect(303, '/');
  }

  const productsResult = await locals.pb.collection('partner_products').getList(1, 80, {
    sort: '+priority,+created'
  });

  return {
    products: productsResult.items.map((item) => serializeProduct(item)),
    categoryOptions,
    commissionOptions,
    created: url.searchParams.get('created') === '1',
    failed: url.searchParams.get('failed') === '1'
  };
};

export const actions = {
  create: async ({ request, locals }) => {
    if (!locals.user) {
      throw redirect(303, '/auth');
    }

    if (!canManagePartnerships(locals.user)) {
      throw redirect(303, '/');
    }

    const formData = await request.formData();
    const name = String(formData.get('name') || '').trim();
    const partnerName = String(formData.get('partnerName') || '').trim();
    const targetCategory = String(formData.get('targetCategory') || '').trim();
    const description = String(formData.get('description') || '').trim();
    const priceNote = String(formData.get('priceNote') || '').trim();
    const affiliateUrl = String(formData.get('affiliateUrl') || '').trim();
    const commissionModel = String(formData.get('commissionModel') || '').trim();
    const priority = Number(formData.get('priority') || 0);
    const isActiveRaw = String(formData.get('isActive') || '').trim();
    const isActive = isActiveRaw === 'on' || isActiveRaw === 'true' || isActiveRaw === '1';

    if (!name || !partnerName || !description || !affiliateUrl) {
      return fail(400, {
        error: 'Name, partner, description, and URL are required.'
      });
    }

    if (!categoryOptions.includes(targetCategory)) {
      return fail(400, { error: 'Choose a valid target category.' });
    }

    if (!commissionOptions.includes(commissionModel)) {
      return fail(400, { error: 'Choose a valid commission model.' });
    }

    try {
      await locals.pb.collection('partner_products').create({
        name,
        partner_name: partnerName,
        target_category: targetCategory,
        description,
        price_note: priceNote,
        affiliate_url: affiliateUrl,
        commission_model: commissionModel,
        priority: Number.isFinite(priority) ? Math.max(0, Math.round(priority)) : 0,
        is_active: isActive,
        created_by: locals.user.id
      });
    } catch {
      throw redirect(303, '/admin/partners?failed=1');
    }

    throw redirect(303, '/admin/partners?created=1');
  }
};
