<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';
	import AppShell from '$lib/components/AppShell.svelte';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>BeforeGo</title>
</svelte:head>

<AppShell title="BeforeGo">{@render children()}</AppShell>
