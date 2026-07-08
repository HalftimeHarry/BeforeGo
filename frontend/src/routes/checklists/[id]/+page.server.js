import { error, redirect } from '@sveltejs/kit';
import { isMissingCollectionContext, listRecommendedProducts } from '$lib/server/pocketbase';

export const load = async ({ locals, params, url }) => {
  if (!locals.user) {
    throw redirect(303, '/auth');
  }

  let checklist;
  let activity;
  let items;
  /** @type {App.PageData['recommendations']} */
  let recommendations = [];

  try {
    checklist = await locals.pb.collection('checklists').getOne(params.id);
  } catch {
    throw error(404, 'Checklist not found.');
  }

  try {
    activity = await locals.pb.collection('activities').getOne(checklist.activity);
    items = await locals.pb.collection('checklist_items').getFullList({
      filter: `checklist = "${checklist.id}"`,
      sort: '+sort_order'
    });
  } catch {
    throw error(404, 'Checklist not found.');
  }

  try {
    recommendations = await listRecommendedProducts(locals.pb, activity.category, 4);
  } catch (recommendationError) {
    if (!isMissingCollectionContext(recommendationError)) {
      throw recommendationError;
    }
  }

  return {
    checklist: {
      id: checklist.id,
      title: checklist.title,
      notes: checklist.notes || '',
      status: checklist.status
    },
    activity: {
      id: activity.id,
      title: activity.title,
      category: activity.category,
      locationLabel: activity.location_label || '',
      summary: activity.summary || ''
    },
    items: items.map((item) => ({
      id: item.id,
      label: item.label,
      checked: Boolean(item.is_checked),
      notes: item.notes || ''
    })),
    recommendations,
    checklistSaved: url.searchParams.get('saved') === '1',
    checklistVisibilityChanged: url.searchParams.get('visibilityChanged') === '1'
  };
};

export const actions = {
  save: async ({ request, locals, params }) => {
    if (!locals.user) {
      throw redirect(303, '/auth');
    }

    const formData = await request.formData();
    const checklist = await locals.pb.collection('checklists').getOne(params.id);
    const items = await locals.pb.collection('checklist_items').getFullList({
      filter: `checklist = "${checklist.id}"`,
      sort: '+sort_order'
    });

    const checkedIds = new Set(
      formData
        .getAll('checkedItem')
        .map((value) => String(value || '').trim())
        .filter(Boolean)
    );

    for (const item of items) {
      const notesValue = String(formData.get(`notes:${item.id}`) || '').trim();

      await locals.pb.collection('checklist_items').update(item.id, {
        is_checked: checkedIds.has(item.id),
        notes: notesValue
      });
    }

    const isCompleted = items.length > 0 && items.every((item) => checkedIds.has(item.id));
    const nextStatus = checklist.status === 'archived' ? 'archived' : isCompleted ? 'completed' : 'active';

    await locals.pb.collection('checklists').update(checklist.id, {
      status: nextStatus
    });

    throw redirect(303, `/checklists/${checklist.id}?saved=1`);
  },

  visibility: async ({ locals, params }) => {
    if (!locals.user) {
      throw redirect(303, '/auth');
    }

    const checklist = await locals.pb.collection('checklists').getOne(params.id);
    const nextStatus = checklist.status === 'archived' ? 'active' : 'archived';

    await locals.pb.collection('checklists').update(checklist.id, {
      status: nextStatus
    });

    throw redirect(303, `/checklists/${checklist.id}?visibilityChanged=1`);
  }
};