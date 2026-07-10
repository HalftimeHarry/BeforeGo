import PocketBase from 'pocketbase';
import { env as privateEnv } from '$env/dynamic/private';
import { env as publicEnv } from '$env/dynamic/public';

const FREE_PROMPT_LIMIT = 10;
const POCKETBASE_URL =
  publicEnv.PUBLIC_POCKETBASE_URL ||
  privateEnv.PUBLIC_POCKETBASE_URL;

if (!POCKETBASE_URL) {
  throw new Error('PUBLIC_POCKETBASE_URL is not set. Add it to frontend/.env');
}

export function createPocketBase() {
  const pb = new PocketBase(POCKETBASE_URL);

  // Server loads can issue overlapping collection requests that should all complete.
  pb.autoCancellation(false);

  return pb;
}

/** @param {unknown} error */
export function isMissingCollectionContext(error) {
  if (typeof error !== 'object' || error === null) {
    return false;
  }

  const maybeStatus = /** @type {{ status?: unknown }} */ (error).status;
  const maybeMessage = /** @type {{ message?: unknown }} */ (error).message;

  const status = typeof maybeStatus === 'number' ? maybeStatus : -1;
  const message = typeof maybeMessage === 'string' ? maybeMessage.toLowerCase() : '';

  return (status === 400 || status === 404) && message.includes('collection context');
}

/** @param {import('pocketbase').RecordModel | null | undefined} record */
export function serializeUser(record) {
  if (!record) {
    return null;
  }

  const subscriptionStatus = record.subscription_status || 'free';
  const appRole = record.app_role || 'member';

  return {
    id: record.id,
    email: record.email,
    name: record.name || '',
    promptGenerationCount: Number(record.prompt_generation_count ?? 0),
    freePromptLimit: Number(record.free_prompt_limit ?? FREE_PROMPT_LIMIT),
    subscriptionStatus,
    appRole,
    partnershipStatus: record.partnership_status || 'none',
    effectiveRole: appRole === 'member' && subscriptionStatus === 'active' ? 'subscriber' : appRole
  };
}

/** @param {App.Locals['user']} user */
export function isAdminUser(user) {
  return user?.effectiveRole === 'admin';
}

/** @param {App.Locals['user']} user */
export function canManagePartnerships(user) {
  return user?.effectiveRole === 'admin' || user?.effectiveRole === 'partner_manager';
}

/** @param {import('pocketbase').RecordModel | null | undefined} record */
function serializePartnerProduct(record) {
  if (!record) {
    return null;
  }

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

/** @param {import('pocketbase').RecordModel | null | undefined} record */
export function serializeUserProfile(record) {
  if (!record) {
    return null;
  }

  return {
    id: record.id,
    homeEnvironment: record.home_environment || '',
    climateNotes: record.climate_notes || '',
    region: record.region || '',
    terrainNotes: record.terrain_notes || '',
    seasonalContext: record.seasonal_context || ''
  };
}

/** @param {import('pocketbase').RecordModel | null | undefined} record */
export function serializeUserSettings(record) {
  if (!record) {
    return null;
  }

  return {
    id: record.id,
    checklistDetail: record.checklist_detail || 'balanced',
    packingStyle: record.packing_style || 'balanced',
    aiTone: record.ai_tone || 'practical',
    climateSensitivity: record.climate_sensitivity || 'standard',
    priorityNotes: record.priority_notes || ''
  };
}

/** @param {string} value */
function normalizeValue(value) {
  return String(value || '').trim();
}

/**
 * @param {import('pocketbase').default} pb
 * @param {string} collectionName
 * @param {string} filter
 */
async function getFirstRecord(pb, collectionName, filter) {
  const result = await pb.collection(collectionName).getList(1, 1, { filter });
  return result.items[0] || null;
}

/** @param {import('pocketbase').default} pb @param {string} userId */
export async function getUserProfile(pb, userId) {
  const record = await getFirstRecord(pb, 'user_profile', `user = "${userId}"`);
  return serializeUserProfile(record);
}

/** @param {import('pocketbase').default} pb @param {string} userId */
export async function getUserSettings(pb, userId) {
  const record = await getFirstRecord(pb, 'user_settings', `user = "${userId}"`);
  return serializeUserSettings(record);
}

/** @param {import('pocketbase').default} pb @param {string} userId */
export async function getUserContext(pb, userId) {
  const [profile, settings] = await Promise.all([
    getUserProfile(pb, userId),
    getUserSettings(pb, userId)
  ]);

  return { profile, settings };
}

/** @param {import('pocketbase').default} pb @param {string} userId @param {Record<string, string>} data */
export async function upsertUserProfile(pb, userId, data) {
  const existing = await getFirstRecord(pb, 'user_profile', `user = "${userId}"`);
  const payload = {
    user: userId,
    home_environment: normalizeValue(data.homeEnvironment),
    climate_notes: normalizeValue(data.climateNotes),
    region: normalizeValue(data.region),
    terrain_notes: normalizeValue(data.terrainNotes),
    seasonal_context: normalizeValue(data.seasonalContext)
  };

  const record = existing
    ? await pb.collection('user_profile').update(existing.id, payload)
    : await pb.collection('user_profile').create(payload);

  return serializeUserProfile(record);
}

/** @param {import('pocketbase').default} pb @param {string} userId @param {Record<string, string>} data */
export async function upsertUserSettings(pb, userId, data) {
  const existing = await getFirstRecord(pb, 'user_settings', `user = "${userId}"`);
  const payload = {
    user: userId,
    checklist_detail: normalizeValue(data.checklistDetail) || 'balanced',
    packing_style: normalizeValue(data.packingStyle) || 'balanced',
    ai_tone: normalizeValue(data.aiTone) || 'practical',
    climate_sensitivity: normalizeValue(data.climateSensitivity) || 'standard',
    priority_notes: normalizeValue(data.priorityNotes)
  };

  const record = existing
    ? await pb.collection('user_settings').update(existing.id, payload)
    : await pb.collection('user_settings').create(payload);

  return serializeUserSettings(record);
}

/** @param {App.Locals['user']} user */
export function getQuotaState(user) {
  const used = Number(user?.promptGenerationCount ?? 0);
  const limit = Number(user?.freePromptLimit ?? FREE_PROMPT_LIMIT);
  const isSubscribed = user?.subscriptionStatus === 'active';

  return {
    used,
    limit,
    remaining: Math.max(limit - used, 0),
    requiresUpgrade: !isSubscribed && used >= limit,
    isSubscribed
  };
}

/**
 * @param {import('pocketbase').default} pb
 * @param {string | null | undefined} activityCategory
 * @param {number} [limit]
 */
export async function listRecommendedProducts(pb, activityCategory, limit = 4) {
  const category = String(activityCategory || 'custom').trim() || 'custom';
  const result = await pb.collection('partner_products').getList(1, Math.max(limit * 5, limit), {
    sort: '+priority,+created'
  });

  /** @type {NonNullable<App.PageData['recommendations']>} */
  const recommendations = [];

  for (const item of result.items) {
    const product = serializePartnerProduct(item);

    if (!product || !product.isActive) {
      continue;
    }

    if (product.targetCategory !== 'all' && product.targetCategory !== category) {
      continue;
    }

    recommendations.push(product);

    if (recommendations.length >= limit) {
      break;
    }
  }

  return recommendations;
}

/**
 * @param {import('pocketbase').default} pb
 * @param {string} userId
 * @param {string} productId
 * @param {string} activityCategory
 */
export async function trackPartnerClick(pb, userId, productId, activityCategory) {
  await pb.collection('partner_clicks').create({
    user: userId,
    product: productId,
    activity_category: String(activityCategory || ''),
    placement: 'checklist_detail'
  });
}

/**
 * @param {import('pocketbase').default} pb
 * @param {NonNullable<App.Locals['user']>} user
 * @param {string} activityPrompt
 * @param {string} source
 */
export async function consumePromptGeneration(pb, user, activityPrompt, source) {
  if (!user) {
    throw new Error('Prompt generation requires an authenticated user.');
  }

  await pb.collection('prompt_generations').create({
    user: user.id,
    activity_prompt: activityPrompt,
    source
  });

  const nextCount = Number(user.promptGenerationCount ?? 0) + 1;
  const updatedUser = await pb.collection('users').update(user.id, {
    prompt_generation_count: nextCount
  });

  return serializeUser(updatedUser);
}

export { FREE_PROMPT_LIMIT };