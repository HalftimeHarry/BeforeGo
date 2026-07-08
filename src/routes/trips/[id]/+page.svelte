<script lang="ts">
	let { data } = $props<{ data: { tripId: string } }>();
</script>

<h2>Trip Detail</h2>
<p>Trip ID: {data.tripId}</p>
<p>Checklist generation and trip-specific history will be shown here.</p>
