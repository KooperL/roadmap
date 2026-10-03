<script lang="ts">
	import '../app.pcss';
	import { onMount } from 'svelte';
	import { page } from '$app/stores';
	import { site } from '$lib/config';
	import { metadata } from '$lib/app/stores';
	import { startHeartbeatCheck, stopHeartbeatCheck } from '$lib/app/heartbeat';
	import Toast from '$lib/components/Toast.svelte';
	import { pb } from '$lib/pocketbase';
	import { logger } from '$lib/logger';

	$: title = ($metadata.title ? $metadata.title + ' | ' : '') + site.name;
	$: isSuperUser = pb.authStore.model?.isSuperuser || false;
	$: embed = $page.url.searchParams.get('embed') === 'true';

	onMount(() => {
		startHeartbeatCheck();
		if (!pb.authStore.isValid) {
			pb.authStore.clear();
		}
		return () => stopHeartbeatCheck();
	});
</script>

<svelte:head>
	<title>{title}</title>
</svelte:head>

<div class="app">
	{#if !embed}
		<header>
			<nav>
				<a href="/" class="brand">{site.name}</a>
				<div class="nav-links">
					{#if !pb?.authStore?.isValid}
						<a href="/login">Login</a>
					{:else}
						<a href="/cards">New card</a>
						{#if isSuperUser}
							<a href="/projects/create">New project</a>
						{/if}
					{/if}
				</div>
			</nav>
		</header>
	{/if}
	<main>
		<slot />
	</main>
</div>
<Toast />

<style>
	:global(*) {
		box-sizing: border-box;
		margin: 0;
		padding: 0;
	}
	:global(body) {
		font-family:
			system-ui,
			-apple-system,
			sans-serif;
		line-height: 1.5;
	}
	:global(a) {
		color: inherit;
		text-decoration: none;
	}
	:global(a:hover) {
		text-decoration: underline;
	}
	.app {
		min-height: 100vh;
		display: flex;
		flex-direction: column;
	}
	header {
		border-bottom: 1px solid #e5e5e5;
	}
	nav {
		max-width: 1200px;
		margin: 0 auto;
		padding: 0.75rem 1rem;
		display: flex;
		justify-content: space-between;
		align-items: center;
	}
	.brand {
		font-weight: 600;
		font-size: 1.125rem;
	}
	.nav-links {
		display: flex;
		gap: 1rem;
		font-size: 0.875rem;
	}
	main {
		flex: 1;
		max-width: 1200px;
		width: 100%;
		margin: 0 auto;
		padding: 1.5rem 1rem;
	}
</style>
