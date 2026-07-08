import { checklistScenarios, defaultChecklistScenario } from '$lib/checklist-scenarios';
import { maybeGenerateAiChecklistItems } from '$lib/server/ai-checklist';

function truncate(value, limit) {
  return value.length > limit ? `${value.slice(0, limit - 1)}…` : value;
}

/** @param {string} activityPrompt */
function normalizePrompt(activityPrompt) {
  return activityPrompt.trim().toLowerCase();
}

/** @param {string} activityPrompt */
export function resolveChecklistScenario(activityPrompt) {
  const normalizedPrompt = normalizePrompt(activityPrompt);

  return (
    checklistScenarios.find(
      (scenario) => scenario.label.toLowerCase() === normalizedPrompt
    ) ||
    checklistScenarios.find((scenario) =>
      scenario.keywords.some((keyword) => normalizedPrompt.includes(keyword))
    ) ||
    {
      ...defaultChecklistScenario,
      label: activityPrompt,
      prompt: `I'm ${activityPrompt.toLowerCase()}.`,
      category: 'custom'
    }
  );
}

/**
 * @param {{ address?: string; contact?: string; accessNotes?: string } | null | undefined} placeRecord
 */
function normalizePlaceRecord(placeRecord) {
  if (!placeRecord) {
    return null;
  }

  const address = (placeRecord.address || '').trim();
  const contact = (placeRecord.contact || '').trim();
  const accessNotes = (placeRecord.accessNotes || '').trim();

  if (!address && !contact && !accessNotes) {
    return null;
  }

  return {
    address,
    contact,
    accessNotes
  };
}

/** @param {{ address: string; contact: string; accessNotes: string } | null} placeRecord */
function buildGenerationPrompt(activityPrompt, placeRecord) {
  if (!placeRecord) {
    return activityPrompt;
  }

  const details = [];

  if (placeRecord.address) {
    details.push(`Address: ${placeRecord.address}`);
  }

  if (placeRecord.contact) {
    details.push(`Contact: ${placeRecord.contact}`);
  }

  if (placeRecord.accessNotes) {
    details.push(`Access notes: ${placeRecord.accessNotes}`);
  }

  return details.length
    ? `${activityPrompt}\nPlace details:\n${details.join('\n')}`
    : activityPrompt;
}

/**
 * @param {import('pocketbase').default} pb
 * @param {string} userId
 * @param {string} activityPrompt
 * @param {{ address?: string; contact?: string; accessNotes?: string } | null} [placeRecord]
 */
export async function createChecklistFromPrompt(pb, userId, activityPrompt, placeRecord = null) {
  const scenario = resolveChecklistScenario(activityPrompt);
  const normalizedPlaceRecord = normalizePlaceRecord(placeRecord);
  const generationPrompt = buildGenerationPrompt(activityPrompt, normalizedPlaceRecord);
  const aiItems = await maybeGenerateAiChecklistItems(generationPrompt, scenario.checklist);
  const generatedItems = aiItems || scenario.checklist;
  const generationSource = aiItems ? 'ai' : 'mock_defaults';

  const locationLabel = normalizedPlaceRecord
    ? truncate(
        [normalizedPlaceRecord.address, normalizedPlaceRecord.contact]
          .filter(Boolean)
          .join(' | '),
        180
      )
    : '';

  const summary = normalizedPlaceRecord?.accessNotes
    ? truncate(`${scenario.weatherLabel} | Access: ${normalizedPlaceRecord.accessNotes}`, 500)
    : scenario.weatherLabel;

  const checklistNotes = normalizedPlaceRecord
    ? truncate(
        [
          scenario.weatherLabel,
          normalizedPlaceRecord.address ? `Address: ${normalizedPlaceRecord.address}` : '',
          normalizedPlaceRecord.contact ? `Contact: ${normalizedPlaceRecord.contact}` : '',
          normalizedPlaceRecord.accessNotes ? `Access: ${normalizedPlaceRecord.accessNotes}` : ''
        ]
          .filter(Boolean)
          .join(' | '),
        1000
      )
    : scenario.weatherLabel;

  const activity = await pb.collection('activities').create({
    user: userId,
    title: activityPrompt,
    category: scenario.category,
    location_label: locationLabel,
    summary,
    status: 'planned',
    remember_for_later: Boolean(normalizedPlaceRecord)
  });

  const checklist = await pb.collection('checklists').create({
    user: userId,
    activity: activity.id,
    title: `${activityPrompt} checklist`,
    status: 'active',
    generation_source: generationSource,
    notes: checklistNotes
  });

  const items = [];

  for (const [index, label] of generatedItems.entries()) {
    const item = await pb.collection('checklist_items').create({
      user: userId,
      checklist: checklist.id,
      label,
      sort_order: index,
      is_checked: false,
      source: generationSource
    });

    items.push(item);
  }

  return {
    scenario,
    activity,
    checklist,
    items
  };
}