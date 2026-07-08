<script lang="ts">
	import type { Checklist } from '$lib/types/checklist';

	let { checklist } = $props<{ checklist: Checklist }>();
</script>

<article>
	<h3>{checklist.title}</h3>
	<p>{checklist.items.length} items</p>
</article>
