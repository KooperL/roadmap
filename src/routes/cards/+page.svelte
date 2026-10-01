<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { page } from '$app/stores';
	import {
		getCardShallowHistory,
		updateCardTitle,
		updateCardBody,
		updateCardAssignee,
		updateCardStatus,
		updateCardPriority,
		updateCardCategory,
		updateCardTags,
		cardCreateComment,
		deleteCard,
		createCard,
		resetUpdateCardTitle,
		resetUpdateCardBody,
		resetUpdateCardAssignee,
		resetUpdateCardStatus,
		resetUpdateCardPriority,
		resetUpdateCardCategory,
		resetUpdateCardTags,
		resetDeleteCard,
		resetCreateCard
	} from '$lib/hooks/cards';
	import { getUsers } from '$lib/hooks/users';
	import { getProjects } from '$lib/hooks/projects';
	import {
		cardShallowHistoryState,
		updateCardState,
		deleteCardState,
		createCardState,
		usersState,
		projectsState,
		fetchStatus
	} from '$lib/app/stores';
	import { toast } from '$lib/app/toast';
	import { pb } from '$lib/pocketbase';

	let cardId = '';
	let editingField: string | null = null;
	let editValue = '';
	let newComment = '';
	let showDeleteConfirm = false;
	let isCreating = false;

	// Form state for creating cards
	let newCard = {
		title: '',
		body: '',
		assignee: '',
		status: '',
		priority: '4',
		category: '',
		tags: [] as string[],
		project: ''
	};
	let newTagInput = '';

	$: cardId = $page.url.searchParams.get('cardId') || '';
	$: isSuperUser = pb.authStore.model?.isSuperuser || false;
	$: isLoggedIn = pb.authStore.isValid;
	$: card = $cardShallowHistoryState.data;
	$: users = $usersState.data || [];
	$: projects = $projectsState.data || [];
	$: assigneeName = card?.assignee
		? users.find((u: any) => u.id === card.assignee)?.name || card.assignee
		: 'Unassigned';

	$: selectedProject = projects.find((p: any) => p.id === newCard.project);
	$: statusOptions = (selectedProject?.expand?.workflow?.expand?.statuses || []).map((s: any) => ({
		value: s.id,
		name: s.name
	}));
	$: categoryOptions = (selectedProject?.expand?.workflow?.expand?.categories || []).map(
		(c: any) => ({
			value: c.id,
			name: c.name
		})
	);

	onMount(async () => {
		if (!cardId) {
			if (!isLoggedIn) {
				toast.error('Access denied');
				goto('/');
				return;
			}
			isCreating = true;
			await Promise.all([getProjects(), getUsers()]);
			return;
		}

		await Promise.all([getCardShallowHistory(cardId), getUsers()]);
	});

	// Reactive handlers for update/delete/create states
	$: if ($updateCardState.status === fetchStatus.success) {
		toast.success('Card updated');
		resetUpdateCardTitle();
		resetUpdateCardBody();
		resetUpdateCardAssignee();
		resetUpdateCardStatus();
		resetUpdateCardPriority();
		resetUpdateCardCategory();
		resetUpdateCardTags();
		getCardShallowHistory(cardId);
		editingField = null;
	}

	$: if ($updateCardState.status === fetchStatus.error) {
		toast.error($updateCardState.errorMessage || 'Failed to update');
		resetUpdateCardTitle();
		resetUpdateCardBody();
		resetUpdateCardAssignee();
		resetUpdateCardStatus();
		resetUpdateCardPriority();
		resetUpdateCardCategory();
		resetUpdateCardTags();
	}

	$: if ($deleteCardState.status === fetchStatus.success) {
		toast.success('Card deleted');
		resetDeleteCard();
		goto('/');
	}

	$: if ($deleteCardState.status === fetchStatus.error) {
		toast.error($deleteCardState.errorMessage || 'Failed to delete');
		resetDeleteCard();
		showDeleteConfirm = false;
	}

	$: if ($createCardState.status === fetchStatus.success) {
		toast.success('Card created');
		resetCreateCard();
		goto('/');
	}

	$: if ($createCardState.status === fetchStatus.error) {
		toast.error($createCardState.errorMessage || 'Failed to create card');
		resetCreateCard();
	}

	function startEdit(field: string, currentValue: string) {
		editingField = field;
		editValue = currentValue || '';
	}

	function cancelEdit() {
		editingField = null;
		editValue = '';
	}

	async function saveEdit() {
		if (!cardId || !editValue.trim()) return;

		switch (editingField) {
			case 'title':
				await updateCardTitle(cardId, editValue.trim());
				break;
			case 'body':
				await updateCardBody(cardId, editValue.trim());
				break;
			case 'assignee':
				await updateCardAssignee(cardId, editValue);
				break;
			case 'status':
				await updateCardStatus(cardId, editValue);
				break;
			case 'priority':
				await updateCardPriority(cardId, editValue);
				break;
			case 'category':
				await updateCardCategory(cardId, editValue);
				break;
		}
	}

	async function handleTagAdd(tag: string) {
		if (!cardId || !tag.trim()) return;
		await updateCardTags(cardId, 'add', 'tag', tag.trim());
	}

	async function handleTagRemove(tag: string) {
		if (!cardId) return;
		await updateCardTags(cardId, 'remove', 'tag', tag);
	}

	function handleTagKeydown(e: KeyboardEvent) {
		if (e.key === 'Enter') {
			const input = e.target as HTMLInputElement;
			handleTagAdd(input.value);
			input.value = '';
		}
	}

	async function handleAddComment() {
		if (!cardId || !newComment.trim()) return;
		await cardCreateComment(cardId, newComment.trim());
		newComment = '';
		toast.success('Comment added');
		getCardShallowHistory(cardId);
	}

	async function handleDelete() {
		if (!cardId) return;
		await deleteCard(cardId);
	}

	async function handleCreateCard() {
		if (!newCard.title.trim() || !newCard.project) return;
		await createCard({
			title: newCard.title.trim(),
			body: newCard.body.trim(),
			assignee: newCard.assignee,
			status: newCard.status,
			priority: Number(newCard.priority),
			category: newCard.category,
			tags: newCard.tags,
			project: newCard.project
		});
	}

	function handleNewTagKeydown(e: KeyboardEvent) {
		if (e.key === 'Enter') {
			const input = e.target as HTMLInputElement;
			const val = input.value.trim();
			if (val && !newCard.tags.includes(val)) {
				newCard.tags = [...newCard.tags, val];
			}
			input.value = '';
		}
	}

	function removeNewTag(tag: string) {
		newCard.tags = newCard.tags.filter((t) => t !== tag);
	}

	function getPriorityLabel(value: number): string {
		if (value >= 8) return 'Critical';
		if (value >= 6) return 'High';
		if (value >= 4) return 'Medium';
		return 'Low';
	}
</script>

{#if isCreating}
	<!-- Create card form (super users only, no cardId) -->
	<div class="card-detail">
		<div class="header">
			<a href="/" class="back">← Back</a>
		</div>
		<h1 class="page-title">Create Card</h1>

		<div class="field">
			<label for="create-project">Project *</label>
			<select id="create-project" bind:value={newCard.project}>
				<option value="" disabled>Select project...</option>
				{#each projects as project}
					<option value={project.id}>{project.name}</option>
				{/each}
			</select>
		</div>

		<div class="field">
			<label for="create-title">Title *</label>
			<input id="create-title" type="text" bind:value={newCard.title} placeholder="Card title" />
		</div>

		<div class="field">
			<label for="create-body">Description</label>
			<textarea id="create-body" bind:value={newCard.body} rows="4" placeholder="Card description"
			></textarea>
		</div>

		<div class="field-row">
			<div class="field">
				<label for="create-status">Status</label>
				<select id="create-status" bind:value={newCard.status}>
					<option value="">Select status...</option>
					{#each statusOptions as opt}
						<option value={opt.value}>{opt.name}</option>
					{/each}
				</select>
			</div>

			<div class="field">
				<label for="create-priority">Priority</label>
				<select id="create-priority" bind:value={newCard.priority}>
					<option value="3">Low</option>
					<option value="4">Medium</option>
					<option value="6">High</option>
					<option value="8">Critical</option>
				</select>
			</div>
		</div>

		<div class="field-row">
			<div class="field">
				<label for="create-category">Category</label>
				<select id="create-category" bind:value={newCard.category}>
					<option value="">Select category...</option>
					{#each categoryOptions as opt}
						<option value={opt.value}>{opt.name}</option>
					{/each}
				</select>
			</div>

			<div class="field">
				<label for="create-assignee">Assignee</label>
				<select id="create-assignee" bind:value={newCard.assignee}>
					<option value="">Unassigned</option>
					{#each users as user}
						<option value={user.id}>{user.name || user.email}</option>
					{/each}
				</select>
			</div>
		</div>

		<div class="field">
			<label>Tags</label>
			<div class="tags">
				{#each newCard.tags as tag}
					<span class="tag">
						{tag}
						<button class="remove-tag" on:click={() => removeNewTag(tag)}>×</button>
					</span>
				{/each}
				<input type="text" placeholder="Add tag..." on:keydown={handleNewTagKeydown} />
			</div>
		</div>

		<div class="form-actions">
			<a href="/" class="btn">Cancel</a>
			<button
				class="btn btn-primary"
				disabled={!newCard.title.trim() ||
					!newCard.project ||
					$createCardState.status === fetchStatus.loading}
				on:click={handleCreateCard}
			>
				{#if $createCardState.status === fetchStatus.loading}
					Creating...
				{:else}
					Create Card
				{/if}
			</button>
		</div>
	</div>
{:else if $cardShallowHistoryState.status === fetchStatus.loading}
	<div class="loading">Loading card...</div>
{:else if $cardShallowHistoryState.status === fetchStatus.error}
	<div class="error">
		<p>Error: {$cardShallowHistoryState.errorMessage}</p>
		<a href="/">Go back</a>
	</div>
{:else if card}
	<div class="card-detail">
		<div class="header">
			<a href="/" class="back">← Back</a>
			{#if isSuperUser}
				<button class="delete-btn" on:click={() => (showDeleteConfirm = true)}>Delete</button>
			{/if}
		</div>

		{#if showDeleteConfirm}
			<div class="confirm-delete">
				<p>Are you sure you want to delete this card?</p>
				<div class="confirm-actions">
					<button class="cancel" on:click={() => (showDeleteConfirm = false)}>Cancel</button>
					<button class="confirm" on:click={handleDelete}>Delete</button>
				</div>
			</div>
		{/if}

		<div class="field">
			<label>Title</label>
			{#if isSuperUser && editingField === 'title'}
				<div class="edit-row">
					<input
						type="text"
						bind:value={editValue}
						on:keydown={(e) => e.key === 'Enter' && saveEdit()}
					/>
					<div class="edit-actions">
						<button on:click={saveEdit}>Save</button>
						<button on:click={cancelEdit}>Cancel</button>
					</div>
				</div>
			{:else}
				<div class="value-row">
					<span class="value">{card.title}</span>
					{#if isSuperUser}
						<button class="edit-btn" on:click={() => startEdit('title', card.title)}>Edit</button>
					{/if}
				</div>
			{/if}
		</div>

		<div class="field">
			<label>Description</label>
			{#if isSuperUser && editingField === 'body'}
				<div class="edit-row">
					<textarea bind:value={editValue} rows="4"></textarea>
					<div class="edit-actions">
						<button on:click={saveEdit}>Save</button>
						<button on:click={cancelEdit}>Cancel</button>
					</div>
				</div>
			{:else}
				<div class="value-row">
					<span class="value">{card.body || 'No description'}</span>
					{#if isSuperUser}
						<button class="edit-btn" on:click={() => startEdit('body', card.body)}>Edit</button>
					{/if}
				</div>
			{/if}
		</div>

		<div class="field">
			<label>Status</label>
			{#if isSuperUser && editingField === 'status'}
				<div class="edit-row">
					<input type="text" bind:value={editValue} />
					<div class="edit-actions">
						<button on:click={saveEdit}>Save</button>
						<button on:click={cancelEdit}>Cancel</button>
					</div>
				</div>
			{:else}
				<div class="value-row">
					<span class="value">{card.status || 'None'}</span>
					{#if isSuperUser}
						<button class="edit-btn" on:click={() => startEdit('status', card.status)}>Edit</button>
					{/if}
				</div>
			{/if}
		</div>

		<div class="field">
			<label>Priority</label>
			{#if isSuperUser && editingField === 'priority'}
				<div class="edit-row">
					<select bind:value={editValue}>
						<option value="3">Low</option>
						<option value="4">Medium</option>
						<option value="6">High</option>
						<option value="8">Critical</option>
					</select>
					<div class="edit-actions">
						<button on:click={saveEdit}>Save</button>
						<button on:click={cancelEdit}>Cancel</button>
					</div>
				</div>
			{:else}
				<div class="value-row">
					<span class="value">{getPriorityLabel(card.priority)}</span>
					{#if isSuperUser}
						<button class="edit-btn" on:click={() => startEdit('priority', String(card.priority))}
							>Edit</button
						>
					{/if}
				</div>
			{/if}
		</div>

		<div class="field">
			<label>Category</label>
			{#if isSuperUser && editingField === 'category'}
				<div class="edit-row">
					<input type="text" bind:value={editValue} />
					<div class="edit-actions">
						<button on:click={saveEdit}>Save</button>
						<button on:click={cancelEdit}>Cancel</button>
					</div>
				</div>
			{:else}
				<div class="value-row">
					<span class="value">{card.category || 'None'}</span>
					{#if isSuperUser}
						<button class="edit-btn" on:click={() => startEdit('category', card.category)}
							>Edit</button
						>
					{/if}
				</div>
			{/if}
		</div>

		<div class="field">
			<label>Assignee</label>
			{#if isSuperUser && editingField === 'assignee'}
				<div class="edit-row">
					<select bind:value={editValue}>
						<option value="">Unassigned</option>
						{#each users as user}
							<option value={user.id}>{user.name || user.email}</option>
						{/each}
					</select>
					<div class="edit-actions">
						<button on:click={saveEdit}>Save</button>
						<button on:click={cancelEdit}>Cancel</button>
					</div>
				</div>
			{:else}
				<div class="value-row">
					<span class="value">{assigneeName}</span>
					{#if isSuperUser}
						<button class="edit-btn" on:click={() => startEdit('assignee', card.assignee || '')}
							>Edit</button
						>
					{/if}
				</div>
			{/if}
		</div>

		<div class="field">
			<label>Tags</label>
			<div class="tags">
				{#each card.tags || [] as tag}
					<span class="tag">
						{tag}
						{#if isSuperUser}
							<button class="remove-tag" on:click={() => handleTagRemove(tag)}>×</button>
						{/if}
					</span>
				{/each}
				{#if isSuperUser}
					<input type="text" placeholder="Add tag..." on:keydown={handleTagKeydown} />
				{/if}
			</div>
		</div>

		<div class="comments-section">
			<h3>Comments</h3>
			<div class="comments">
				{#if card.comments && card.comments.length > 0}
					{#each card.comments as comment}
						<div class="comment">
							<div class="comment-header">
								<span class="comment-author">{comment.expand?.user?.name || 'Unknown'}</span>
								<span class="comment-date">{new Date(comment.created).toLocaleString()}</span>
							</div>
							<div class="comment-body">{comment.value}</div>
						</div>
					{/each}
				{:else}
					<p class="no-comments">No comments yet</p>
				{/if}
			</div>
			{#if isSuperUser}
				<div class="add-comment">
					<textarea bind:value={newComment} placeholder="Add a comment..." rows="3"></textarea>
					<button on:click={handleAddComment} disabled={!newComment.trim()}>Add Comment</button>
				</div>
			{/if}
		</div>
	</div>
{:else}
	<div class="error">Card not found</div>
{/if}

<style>
	.loading,
	.error {
		padding: 2rem;
		text-align: center;
	}
	.error a {
		display: inline-block;
		margin-top: 1rem;
		padding: 0.5rem 1rem;
		border: 1px solid #ccc;
		border-radius: 4px;
	}
	.card-detail {
		max-width: 800px;
		margin: 0 auto;
	}
	.page-title {
		font-size: 1.5rem;
		font-weight: 600;
		margin-bottom: 1.5rem;
	}
	.header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 2rem;
	}
	.back {
		font-size: 0.875rem;
	}
	.delete-btn {
		padding: 0.5rem 1rem;
		border: 1px solid #dc2626;
		background: white;
		color: #dc2626;
		border-radius: 4px;
		cursor: pointer;
	}
	.delete-btn:hover {
		background: #dc2626;
		color: white;
	}
	.confirm-delete {
		padding: 1rem;
		border: 1px solid #dc2626;
		border-radius: 4px;
		margin-bottom: 1.5rem;
		background: #fef2f2;
	}
	.confirm-actions {
		display: flex;
		gap: 0.5rem;
		margin-top: 1rem;
	}
	.confirm-actions button {
		padding: 0.5rem 1rem;
		border-radius: 4px;
		cursor: pointer;
	}
	.cancel {
		border: 1px solid #ccc;
		background: white;
	}
	.confirm {
		border: 1px solid #dc2626;
		background: #dc2626;
		color: white;
	}
	.field {
		margin-bottom: 1.5rem;
	}
	.field label {
		display: block;
		font-weight: 600;
		margin-bottom: 0.5rem;
		font-size: 0.875rem;
	}
	.field select,
	.field input[type='text'],
	.field textarea {
		width: 100%;
		padding: 0.5rem;
		border: 1px solid #ccc;
		border-radius: 4px;
		font-family: inherit;
		font-size: 0.875rem;
	}
	.field textarea {
		resize: vertical;
	}
	.field-row {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1rem;
	}
	@media (max-width: 600px) {
		.field-row {
			grid-template-columns: 1fr;
		}
	}
	.value-row {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 0.5rem;
		border: 1px solid #e5e5e5;
		border-radius: 4px;
		min-height: 2.5rem;
	}
	.value {
		flex: 1;
	}
	.edit-btn {
		padding: 0.25rem 0.75rem;
		border: 1px solid #ccc;
		background: white;
		border-radius: 4px;
		cursor: pointer;
		font-size: 0.875rem;
		flex-shrink: 0;
	}
	.edit-btn:hover {
		background: #f5f5f5;
	}
	.edit-row {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}
	.edit-row input,
	.edit-row textarea,
	.edit-row select {
		padding: 0.5rem;
		border: 1px solid #ccc;
		border-radius: 4px;
		font-family: inherit;
	}
	.edit-row textarea {
		resize: vertical;
	}
	.edit-actions {
		display: flex;
		gap: 0.5rem;
	}
	.edit-actions button {
		padding: 0.5rem 1rem;
		border: 1px solid #ccc;
		background: white;
		border-radius: 4px;
		cursor: pointer;
	}
	.edit-actions button:first-child {
		background: #000;
		color: white;
		border-color: #000;
	}
	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		align-items: center;
	}
	.tag {
		display: inline-flex;
		align-items: center;
		gap: 0.25rem;
		padding: 0.25rem 0.5rem;
		border: 1px solid #ccc;
		border-radius: 4px;
		font-size: 0.875rem;
		background: #f5f5f5;
	}
	.remove-tag {
		background: none;
		border: none;
		cursor: pointer;
		font-size: 1rem;
		line-height: 1;
		padding: 0;
		color: #666;
	}
	.remove-tag:hover {
		color: #dc2626;
	}
	.tags input {
		padding: 0.25rem 0.5rem;
		border: 1px solid #ccc;
		border-radius: 4px;
		font-size: 0.875rem;
		min-width: 100px;
	}
	.comments-section {
		margin-top: 2rem;
		padding-top: 2rem;
		border-top: 1px solid #e5e5e5;
	}
	.comments-section h3 {
		margin-bottom: 1rem;
		font-size: 1.125rem;
	}
	.comments {
		margin-bottom: 1.5rem;
	}
	.comment {
		padding: 1rem;
		border: 1px solid #e5e5e5;
		border-radius: 4px;
		margin-bottom: 0.75rem;
	}
	.comment-header {
		display: flex;
		justify-content: space-between;
		margin-bottom: 0.5rem;
		font-size: 0.875rem;
	}
	.comment-author {
		font-weight: 600;
	}
	.comment-date {
		color: #666;
	}
	.comment-body {
		font-size: 0.9375rem;
	}
	.no-comments {
		color: #666;
		font-size: 0.875rem;
	}
	.add-comment {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}
	.add-comment textarea {
		padding: 0.5rem;
		border: 1px solid #ccc;
		border-radius: 4px;
		font-family: inherit;
		resize: vertical;
	}
	.add-comment button {
		align-self: flex-end;
		padding: 0.5rem 1rem;
		border: 1px solid #000;
		background: #000;
		color: white;
		border-radius: 4px;
		cursor: pointer;
	}
	.add-comment button:disabled {
		opacity: 0.5;
		cursor: not-allowed;
	}
	.form-actions {
		display: flex;
		justify-content: flex-end;
		gap: 0.5rem;
		padding-top: 1rem;
		border-top: 1px solid #e5e5e5;
	}
	.btn {
		padding: 0.5rem 1rem;
		border: 1px solid #ccc;
		background: white;
		border-radius: 4px;
		cursor: pointer;
		font-size: 0.875rem;
	}
	.btn-primary {
		background: #000;
		color: white;
		border-color: #000;
	}
	.btn-primary:disabled {
		opacity: 0.5;
		cursor: not-allowed;
	}
</style>
