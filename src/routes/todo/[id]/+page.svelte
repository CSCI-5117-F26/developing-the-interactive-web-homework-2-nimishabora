<script>
	import { getContext } from 'svelte';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import Workspace from '#lib/components/workspace.svelte';

	const store = getContext('taskStore');
	let taskId = $derived(page.params.id);
	let task = $derived(store.tasks.find((item) => item.id === taskId));
	let text = $state('');
	let categoryId = $state('');
	let message = $state('');
	let saved = $state(false);

	$effect(() => {
		if (task) {
			text = task.text;
			categoryId = store.categories.some((category) => category.id === task.categoryId)
				? task.categoryId
				: '';
		}
	});

	async function save(event) {
		event.preventDefault();
		message = '';
		saved = false;
		try {
			await store.update(taskId, { text, categoryId: categoryId || null });
			saved = true;
		} catch (error) {
			message = error.message;
		}
	}

	async function toggleDone() {
		message = '';
		try {
			await store.toggle(taskId);
		} catch (error) {
			message = error.message;
		}
	}
</script>

<svelte:head>
	<title>Edit task — Taskwell</title>
</svelte:head>

<Workspace activeNav={task?.isDone ? 'done' : 'todos'}>
	<section class="page-content detail-page">
		<a class="back-link" href={resolve('/todos')}>← Back to tasks</a>
		{#if !store.hydrated}
			<div class="empty-state"><p>Loading your task…</p></div>
		{:else if task}
			<div class="page-heading detail-heading">
				<h1>Edit task</h1>
				<span class:status-done={task.isDone} class="status-pill">
					{task.isDone ? 'COMPLETED' : 'IN PROGRESS'}
				</span>
			</div>
			<form class="edit-card" onsubmit={save}>
				<label for="task-text">TASK</label>
				<textarea id="task-text" bind:value={text} maxlength="5000" required></textarea>
				<label for="task-category">CATEGORY</label>
				<select id="task-category" bind:value={categoryId}>
					<option value="">No category</option>
					{#each store.categories as category (category.id)}
						<option value={category.id}>{category.name}</option>
					{/each}
				</select>
				{#if message}<p class="form-error" role="alert">{message}</p>{/if}
				{#if saved}<p class="success-message" role="status">Your changes are saved.</p>{/if}
				<div class="edit-actions">
					<button class="button button-dark" type="submit">Save changes <span>↗</span></button>
				</div>
			</form>
			<button class="button button-light status-action" type="button" onclick={toggleDone}>
				{task.isDone ? 'Move back to my tasks' : 'Mark this task as done'}
				<span aria-hidden="true">{task.isDone ? '↶' : '✓'}</span>
			</button>
		{:else}
			<div class="empty-state">
				<div class="empty-mark">?</div>
				<h3>Task not found</h3>
				<p>It may have been cleared from this browser.</p>
			</div>
		{/if}
	</section>
</Workspace>
