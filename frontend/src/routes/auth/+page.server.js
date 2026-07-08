import { fail, redirect } from '@sveltejs/kit';
import { env as privateEnv } from '$env/dynamic/private';
import { message, setError, superValidate } from 'sveltekit-superforms';
import { zod4 } from 'sveltekit-superforms/adapters';
import { z } from 'zod';
import {
  isMissingCollectionContext,
  consumePromptGeneration,
  FREE_PROMPT_LIMIT,
  getQuotaState,
  serializeUser
} from '$lib/server/pocketbase';
import { createChecklistFromPrompt } from '$lib/server/checklist-generator';

const serverEnv = /** @type {Record<string, string | undefined>} */ (privateEnv);
const rawDevLoginEmail =
  serverEnv.DEV_DEFAULT_LOGIN_EMAIL ||
  serverEnv.PUBLIC_POCKETBASE_USER;
const rawDevLoginPassword =
  serverEnv.DEV_DEFAULT_LOGIN_PASSWORD ||
  serverEnv.PUBLIC_POCKETBASE_PASSWORD;

const DEFAULT_POCKETBASE_USER =
  typeof rawDevLoginEmail === 'string'
    ? rawDevLoginEmail.trim()
    : '';

const DEFAULT_POCKETBASE_PASSWORD =
  typeof rawDevLoginPassword === 'string'
    ? rawDevLoginPassword.trim()
    : '';

const authSchema = z
  .object({
    mode: z.enum(['login', 'signup']),
    name: z.string().trim().max(120).optional().default(''),
    email: z.string().trim().toLowerCase().email('Enter a valid email address.'),
    password: z.string().min(8, 'Use at least 8 characters.'),
    confirmPassword: z.string().optional().default('')
  })
  .superRefine((data, ctx) => {
    if (data.mode === 'signup') {
      if (!data.name || data.name.trim().length < 2) {
        ctx.addIssue({
          code: 'custom',
          path: ['name'],
          message: 'Tell us what to call you.'
        });
      }

      if (data.password !== data.confirmPassword) {
        ctx.addIssue({
          code: 'custom',
          path: ['confirmPassword'],
          message: 'Passwords must match.'
        });
      }
    }
  });

export const load = async ({ locals, url }) => {
  if (locals.user) {
    throw redirect(303, '/');
  }

  const form = await superValidate(
    {
      mode: 'signup',
      name: '',
      email: '',
      password: '',
      confirmPassword: ''
    },
    zod4(authSchema)
  );

  return {
    form,
    pendingActivity: url.searchParams.get('activity') || '',
    reason: url.searchParams.get('reason') || ''
  };
};

export const actions = {
  default: async ({ request, locals, url }) => {
    const formData = await request.formData();
    const mode = String(formData.get('mode') || 'signup');

    // Local bootstrap convenience: allow empty login inputs to use .env credentials.
    if (mode === 'login') {
      const emailValue = String(formData.get('email') || '').trim();
      const passwordValue = String(formData.get('password') || '');

      if (!emailValue && DEFAULT_POCKETBASE_USER) {
        formData.set('email', DEFAULT_POCKETBASE_USER);
      }

      if (!passwordValue && DEFAULT_POCKETBASE_PASSWORD) {
        formData.set('password', DEFAULT_POCKETBASE_PASSWORD);
      }
    }

    const form = await superValidate(formData, zod4(authSchema));

    if (!form.valid) {
      return fail(400, { form });
    }

    const normalizedEmail = form.data.email.trim().toLowerCase();

    try {
      if (form.data.mode === 'signup') {
        await locals.pb.collection('users').create({
          name: form.data.name,
          email: normalizedEmail,
          password: form.data.password,
          passwordConfirm: form.data.confirmPassword,
          prompt_generation_count: 0,
          free_prompt_limit: FREE_PROMPT_LIMIT,
          subscription_status: 'free',
          app_role: 'member',
          partnership_status: 'none'
        });
      }

      await locals.pb.collection('users').authWithPassword(
        normalizedEmail,
        form.data.password
      );

      locals.user = serializeUser(locals.pb.authStore.record);
    } catch (error) {
      const maybeStatus =
        typeof error === 'object' && error !== null && 'status' in error
          ? Number(/** @type {{ status?: unknown }} */ (error).status)
          : -1;

      let messageText;

      if (form.data.mode === 'signup') {
        messageText = 'Could not create that account. Try a different email.';
      } else if (maybeStatus === 0 || maybeStatus >= 500) {
        messageText = 'Could not reach authentication service. Please try again in a moment.';
      } else {
        messageText = 'Invalid email or password.';
      }

      return setError(form, 'email', messageText);
    }

    const pendingActivity = url.searchParams.get('activity')?.trim();
    const intent = url.searchParams.get('intent');

    if (intent === 'generate' && pendingActivity && locals.user) {
      const quota = getQuotaState(locals.user);

      if (quota.requiresUpgrade) {
        return setError(
          form,
          'email',
          'You are signed in, but you have used your 10 free checklist generations. Upgrade to keep generating checklists.'
        );
      }

      try {
        locals.user = await consumePromptGeneration(
          locals.pb,
          locals.user,
          pendingActivity,
          'auth_handoff'
        );
      } catch (error) {
        if (!isMissingCollectionContext(error)) {
          throw error;
        }

        return setError(
          form,
          'email',
          'Your account is ready, but the checklist workspace is not initialized yet. Run the PocketBase migrations and try again.'
        );
      }

      if (!locals.user) {
        return fail(500, { form });
      }

      let checklist;

      try {
        ({ checklist } = await createChecklistFromPrompt(
          locals.pb,
          locals.user.id,
          pendingActivity
        ));
      } catch (error) {
        if (!isMissingCollectionContext(error)) {
          throw error;
        }

        return setError(
          form,
          'email',
          'Your account is ready, but the checklist workspace is not initialized yet. Run the PocketBase migrations and try again.'
        );
      }

      throw redirect(303, `/checklists/${checklist.id}`);
    }

    return message(form, 'You are signed in and ready to use your free checklist generations.');
  }
};