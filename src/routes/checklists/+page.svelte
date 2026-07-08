<script lang="ts">
	import ChecklistCard from '$lib/components/ChecklistCard.svelte';
	import ChecklistItem from '$lib/components/ChecklistItem.svelte';
	import type { Checklist } from '$lib/types/checklist';

	const sampleChecklist: Checklist = {
		id: 'sample-checklist',
		tripId: 'sample-trip',
		title: 'Beach checklist',
		createdAt: new Date().toISOString(),
		updatedAt: new Date().toISOString(),
		items: [
			{ id: '1', checklistId: 'sample-checklist', label: 'Water bottle', isPacked: false, forgottenCount: 2 }
		]
	};
</script>

<h2>Checklists</h2>
<ChecklistCard checklist={sampleChecklist} />
<ChecklistItem item={sampleChecklist.items[0]} />
