<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/stores';
	import { getCardsSimpleList } from '$lib/hooks/cards';
	import { getProjects, getWorkflows } from '$lib/hooks/projects';
	import {
		fetchStatus,
		cardsSimpleRecordState,
		projectsState,
		workflowState
	} from '$lib/app/stores';
	import type { CardsSimpleRecord } from '$lib/types';
	import { pb } from '$lib/pocketbase';

	interface StatusColumn {
		name: string;
		position: number;
		cards: CardsSimpleRecord[];
	}

	let projectId: string = '';
	let boardName = '';
	let columns: StatusColumn[] = [];

	$: isLoggedIn = pb.authStore.isValid;
	$: embed = $page.url.searchParams.get('embed') === 'true';
	$: projectId = $page.params.id;

	onMount(async () => {
		await Promise.all([getCardsSimpleList(), getProjects(), getWorkflows()]);
	});

	$: if (
		$cardsSimpleRecordState.status === fetchStatus.success &&
		$projectsState.status === fetchStatus.success &&
		$workflowState.status === fetchStatus.success
	) {
		const project = ($projectsState.data || []).find((p: any) => p.id === projectId);
		if (project) {
			boardName = project.name;
			const workflow = ($workflowState.data || []).find((w: any) => w.id === project.workflow);
			const statuses: any[] = workflow?.statuses || [];

			columns = statuses
				.slice()
				.sort((a: any, b: any) => (a.position || 0) - (b.position || 0))
				.map((s: any) => ({
					name: s.name,
					position: s.position || 0,
					cards: []
				}));

			const columnMap = new Map(columns.map((c) => [c.name, c]));
			for (const card of $cardsSimpleRecordState.data || []) {
				if (card.project !== project.name) continue;
				const col = columnMap.get(card.status || '');
				if (col) {
					col.cards.push(card);
				}
			}
		}
	}

	let isLoading = true;
	$: isLoading =
		$projectsState.status === fetchStatus.loading || $projectsState.status === fetchStatus.idle;

	$: projectNotFound =
		$projectsState.status === fetchStatus.success &&
		!($projectsState.data || []).find((p: any) => p.id === projectId);
</script>

{#if isLoading}
	<p class="loading">Loading...</p>
{:else if $projectsState.status === fetchStatus.error}
	<p class="error">Error: {$projectsState.errorMessage}</p>
{:else if projectNotFound}
	<p class="empty">Project not found.</p>
{:else}
	<section class="board">
		<div class="board-header">
			<h2 class="board-title">{boardName}</h2>
			{#if isLoggedIn && !embed}
				<a href="/cards?project={boardName}" class="add-card">+ Add card</a>
			{/if}
		</div>
		<div class="columns">
			{#each columns as col}
				<div class="column">
					<div class="column-header">
						<span>{col.name}</span>
						<span class="count">{col.cards.length}</span>
					</div>
					<div class="column-body">
						{#each col.cards as card}
							<a href="/cards?cardId={card.card}" class="card">
								<span class="card-title">{card.title}</span>
								{#if card.category}
									<span class="card-meta">{card.category}</span>
								{/if}
							</a>
						{/each}
					</div>
				</div>
			{/each}
		</div>
	</section>
{/if}

<style>
	.loading,
	.empty {
		padding: 2rem 0;
		font-size: 0.875rem;
	}
	.error {
		padding: 2rem 0;
		font-size: 0.875rem;
	}
	.board {
		margin-bottom: 2.5rem;
	}
	.board-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 0.75rem;
	}
	.board-title {
		font-size: 1.25rem;
		font-weight: 600;
	}
	.add-card {
		font-size: 0.875rem;
		padding: 0.25rem 0.75rem;
		border: 1px solid #ccc;
		border-radius: 4px;
	}
	.add-card:hover {
		background: #f5f5f5;
		text-decoration: none;
	}
	.columns {
		display: flex;
		gap: 0.75rem;
		overflow-x: auto;
		padding-bottom: 0.5rem;
	}
	.column {
		flex: 1;
		min-width: 180px;
		max-width: 280px;
		border: 1px solid #e5e5e5;
		border-radius: 4px;
		background: #fafafa;
	}
	.column-header {
		padding: 0.5rem 0.75rem;
		border-bottom: 1px solid #e5e5e5;
		font-size: 0.75rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.025em;
		display: flex;
		justify-content: space-between;
		align-items: center;
	}
	.count {
		font-weight: 400;
		font-size: 0.75rem;
		opacity: 0.6;
	}
	.column-body {
		padding: 0.5rem;
		display: flex;
		flex-direction: column;
		gap: 0.375rem;
		min-height: 2rem;
	}
	.card {
		display: block;
		padding: 0.5rem 0.625rem;
		border: 1px solid #e5e5e5;
		border-radius: 3px;
		background: white;
		font-size: 0.8125rem;
	}
	.card:hover {
		border-color: #ccc;
		text-decoration: none;
	}
	.card-title {
		display: block;
		font-weight: 500;
	}
	.card-meta {
		display: block;
		font-size: 0.6875rem;
		opacity: 0.6;
		margin-top: 0.25rem;
	}
</style>
