import { env as privateEnv } from '$env/dynamic/private';
import { env as publicEnv } from '$env/dynamic/public';
import { redirect } from '@sveltejs/kit';

const subscriptionCheckoutUrl =
  publicEnv.PUBLIC_SUPERWALL_SUBSCRIPTION_URL ||
  privateEnv.PUBLIC_SUPERWALL_SUBSCRIPTION_URL ||
  '';

const creditsCheckoutUrl =
  publicEnv.PUBLIC_SUPERWALL_CREDITS_URL ||
  privateEnv.PUBLIC_SUPERWALL_CREDITS_URL ||
  '';

/** @param {'credits' | 'subscription'} product */
function resolveCheckoutUrl(product) {
  if (product === 'credits') {
    return creditsCheckoutUrl || subscriptionCheckoutUrl;
  }

  return subscriptionCheckoutUrl || creditsCheckoutUrl;
}

export const GET = ({ url }) => {
  const product = url.searchParams.get('product') === 'credits' ? 'credits' : 'subscription';
  const tier = String(url.searchParams.get('tier') || '').trim().toLowerCase();
  const credits = String(url.searchParams.get('credits') || '').trim();
  const variant = String(url.searchParams.get('variant') || '').trim().toLowerCase();
  const checkoutUrl = resolveCheckoutUrl(product);

  if (!checkoutUrl) {
    return new Response(
      JSON.stringify({
        error:
          'Billing is not configured yet. Set PUBLIC_SUPERWALL_SUBSCRIPTION_URL and PUBLIC_SUPERWALL_CREDITS_URL.'
      }),
      {
        status: 500,
        headers: {
          'content-type': 'application/json'
        }
      }
    );
  }

  const target = new URL(checkoutUrl);
  target.searchParams.set('product', product);
  target.searchParams.set('source', 'web');

  if (tier) {
    target.searchParams.set('tier', tier);
  }

  if (credits) {
    target.searchParams.set('credits', credits);
  }

  if (variant) {
    target.searchParams.set('variant', variant);
  }

  throw redirect(303, target.toString());
};