<script>
	/** @typedef {{ id: string, text: string, isDone: boolean, categoryId: string | null }} Task */

	import { getContext } from 'svelte';
	import { resolve } from '$app/paths';

	let { done = false, categoryId = null, categoryName = null } = $props();
	const store = getContext('taskStore');
	let newText = $state('');
	let message = $state('');
	const categoryColors = ['blue', 'green', 'amber', 'rose', 'violet', 'teal'];

	/** @param {string} categoryId */
	function categoryColor(categoryId) {
		let hash = 0;
		for (const character of categoryId) hash = (hash * 31 + character.charCodeAt(0)) >>> 0;
		return categoryColors[hash % categoryColors.length];
	}

	let visibleTasks = $derived(
		store.tasks.filter(
			(/** @type {Task} */ task) =>
				task.isDone === done && (categoryId === null || task.categoryId === categoryId)
		)
	);

	/** @param {SubmitEvent} event */
	async function addTask(event) {
		event.preventDefault();
		message = '';
		try {
			await store.add(newText, categoryId);
			newText = '';
		} catch (error) {
			message = error instanceof Error ? error.message : 'Unable to add the task.';
		}
	}

	/** @param {string} id */
	async function toggleTask(id) {
		message = '';
		try {
			await store.toggle(id);
		} catch (error) {
			message = error instanceof Error ? error.message : 'Unable to update the task.';
		}
	}
</script>

{#if store.storageError}
	<p class="form-error" role="alert">{store.storageError}</p>
{/if}

{#if !done}
	<form class="composer" onsubmit={addTask}>
		<span class="composer-plus" aria-hidden="true">＋</span>
		<input
			bind:value={newText}
			maxlength="5000"
			placeholder="What needs your attention?"
			aria-label="New task"
			required
		/>
		<button class="button button-dark" type="submit">
			Add task <span aria-hidden="true">↗</span>
		</button>
	</form>
{/if}

{#if message}<p class="form-error" role="alert">{message}</p>{/if}

<div class="list-heading">
	<h2>
		{done ? 'Completed tasks' : 'Active tasks'}{categoryName ? ` in ${categoryName}` : ''}
	</h2>
</div>

{#if !store.hydrated}
	<div class="empty-state"><p>Loading your tasks…</p></div>
{:else if visibleTasks.length}
	<ul class="task-list">
		{#each visibleTasks as task (task.id)}
			<li class:task-done={done}>
				<button
					class="task-check"
					class:checked={task.isDone}
					type="button"
					aria-label={task.isDone ? 'Mark task as not done' : 'Mark task as done'}
					onclick={() => toggleTask(task.id)}
				>
					{task.isDone ? '✓' : ''}
				</button>
				<div class="task-content">
					<a class="task-text" href={resolve('/todo/[id]', { id: task.id })}>
						<span>{task.text}</span>
					</a>
					{#if task.categoryId}
						{@const category = store.categories.find((/** @type {{ id: string, name: string }} */ item) => item.id === task.categoryId)}
						{#if category}
							<a class={`task-category-tag task-category-tag-${categoryColor(category.id)}`} href={resolve('/todos/[category]', { category: category.id })}>{category.name}</a>
						{/if}
					{/if}
				</div>
				<a
					class="task-edit"
					href={resolve('/todo/[id]', { id: task.id })}
					aria-label={`Edit ${task.text}`}
				>
					Edit
				</a>
			</li>
		{/each}
	</ul>
{:else}
	<div class="empty-state">
		<p>
			{done ? 'No completed tasks yet.' : 'No tasks yet. Add one above to get started.'}
		</p>
	</div>
{/if}
