<script lang="ts">
	let { title = '', description = '' } = $props<{ title?: string; description?: string }>();
</script>

<section>
	<h2>Create a trip</h2>
	<p>Placeholder form for collecting trip details.</p>
	<ul>
		<li>Title: {title || 'Example: Beach Day'}</li>
		<li>Description: {description || 'Example: Full-day trip with kids'}</li>
	</ul>
</section>
