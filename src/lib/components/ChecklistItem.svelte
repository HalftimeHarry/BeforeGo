<script lang="ts">
	import type { ChecklistItem as ChecklistItemModel } from '$lib/types/checklist';

	let { item } = $props<{ item: ChecklistItemModel }>();
</script>

<div>
	<input type="checkbox" checked={item.isPacked} disabled />
	<span>{item.label}</span>
	<small>(forgotten {item.forgottenCount} times)</small>
</div>
