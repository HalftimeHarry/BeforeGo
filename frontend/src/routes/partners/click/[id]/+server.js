import { redirect } from '@sveltejs/kit';
import { isMissingCollectionContext, trackPartnerClick } from '$lib/server/pocketbase';

export const GET = async ({ locals, params, url }) => {
  if (!locals.user) {
    throw redirect(303, '/auth');
  }

  const product = await locals.pb.collection('partner_products').getOne(params.id);

  try {
    await trackPartnerClick(
      locals.pb,
      locals.user.id,
      product.id,
      String(url.searchParams.get('category') || '')
    );
  } catch (error) {
    if (!isMissingCollectionContext(error)) {
      throw error;
    }
  }

  throw redirect(303, product.affiliate_url);
};
