<script lang="ts">
	let { title = 'BeforeGo', children } = $props<{
		title?: string;
		children: () => unknown;
	}>();
</script>

<div class="app-shell">
	<header>
		<h1>{title}</h1>
		<nav>
			<a href="/">Home</a>
			<a href="/dashboard">Dashboard</a>
			<a href="/trips">Trips</a>
			<a href="/checklists">Checklists</a>
			<a href="/pricing">Pricing</a>
		</nav>
	</header>
	<main>{@render children()}</main>
</div>

<style>
	.app-shell {
		max-width: 960px;
		margin: 0 auto;
		padding: 1rem;
		font-family: Arial, sans-serif;
	}

	nav {
		display: flex;
		gap: 0.75rem;
		flex-wrap: wrap;
	}

	a {
		text-decoration: none;
		color: #155eef;
	}
</style>
