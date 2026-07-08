import PocketBase from 'pocketbase';
import { env as privateEnv } from '$env/dynamic/private';
import { env as publicEnv } from '$env/dynamic/public';

const FREE_PROMPT_LIMIT = 10;
const POCKETBASE_URL =
  publicEnv.PUBLIC_POCKETBASE_URL ||
  privateEnv.PUBLIC_POCKETBASE_URL ||
  'http://127.0.0.1:8090';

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

  return {
    id: record.id,
    email: record.email,
    name: record.name || '',
    promptGenerationCount: Number(record.prompt_generation_count ?? 0),
    freePromptLimit: Number(record.free_prompt_limit ?? FREE_PROMPT_LIMIT),
    subscriptionStatus: record.subscription_status || 'free'
  };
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