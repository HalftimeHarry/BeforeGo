import { error, redirect } from '@sveltejs/kit';

export const load = async ({ locals, params }) => {
  if (!locals.user) {
    throw redirect(303, '/auth');
  }

  let checklist;

  try {
    checklist = await locals.pb.collection('checklists').getOne(params.id);
  } catch {
    throw error(404, 'Checklist not found.');
  }

  const activity = await locals.pb.collection('activities').getOne(checklist.activity);
  const items = await locals.pb.collection('checklist_items').getFullList({
    filter: `checklist = "${checklist.id}"`,
    sort: '+sort_order'
  });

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
    }))
  };
};