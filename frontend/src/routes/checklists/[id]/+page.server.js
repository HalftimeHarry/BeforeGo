import { error, redirect } from '@sveltejs/kit';
import { isMissingCollectionContext, listRecommendedProducts } from '$lib/server/pocketbase';

export const load = async ({ locals, params }) => {
  if (!locals.user) {
    throw redirect(303, '/auth');
  }

  let checklist;
  let activity;
  let items;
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
    recommendations
  };
};