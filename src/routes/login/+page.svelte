<script lang="ts">
	import { Input, Button } from 'flowbite-svelte';
	import { pb } from '$lib/pocketbase';
	import { logger } from '$lib/logger';
	import { site } from '$lib/config';

	let email: string;
	let password: string;
	let errorState = false;

	async function login() {
		const authData = await pb.collection('users').authWithPassword(email, password);
	}

	async function onSubmit(e) {
		try {
			await login();
			window.location.assign(`/`);
		} catch (e) {
			console.error('Error authenticating user', email);
			errorState = true;
		}
	}
</script>

<svelte:head>
	<title>Login | {site.name}</title>
</svelte:head>

<div class="max-w-md mx-auto">
	<h1 class="text-3xl font-bold mb-2">Login</h1>
	<p class="mb-6 text-gray-600">Login to your account to access more features</p>

	<form on:submit|preventDefault={onSubmit} class="space-y-4">
		{#if errorState}
			<p class="text-red-500">Invalid username or password</p>
		{/if}
		<div>
			<label class="block mb-1 font-medium" for="email">Email</label>
			<input
				id="email"
				type="email"
				bind:value={email}
				placeholder="email@example.com"
				class="w-full border rounded px-3 py-2"
				required
			/>
		</div>
		<div>
			<label class="block mb-1 font-medium" for="password">Password</label>
			<input
				id="password"
				bind:value={password}
				type="password"
				placeholder="Password"
				class="w-full border rounded px-3 py-2"
				required
			/>
		</div>
		<div class="pt-4">
			<button
				type="submit"
				class="border rounded px-4 py-2 w-full"
			>
				Login
			</button>
		</div>
	</form>
</div>
