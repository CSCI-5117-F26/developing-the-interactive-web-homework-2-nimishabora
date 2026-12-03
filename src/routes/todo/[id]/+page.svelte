<script>
	import { resolve } from '$app/paths';
	import Workspace from '#lib/components/Workspace.svelte';

	let { data, form } = $props();
</script>

<svelte:head>
	<title>Edit task — Taskwell</title>
</svelte:head>

<Workspace user={data.user} activeNav={data.task.isDone ? 'done' : 'todos'}>
	<section class="page-content detail-page">
		<a class="back-link" href={resolve('/todos')}>← Back to tasks</a>
		<div class="section-kicker">MAKE IT CLEAR, MAKE IT YOURS</div>
		<div class="page-heading detail-heading">
			<div>
				<h1>Edit task</h1>
				<p class="page-subtitle">A good plan can always be adjusted.</p>
			</div>
			<span class:status-done={data.task.isDone} class="status-pill">
				{data.task.isDone ? 'COMPLETED' : 'IN PROGRESS'}
			</span>
		</div>
		<form class="edit-card" method="POST" action="?/save">
			<label for="task-text">TASK</label>
			<textarea id="task-text" name="text" maxlength="5000" required>{data.task.text}</textarea>
			<label for="task-category">CATEGORY</label>
			<select id="task-category" name="categoryId">
				<option value="">No category</option>
				{#each data.categories as category (category.id)}
					<option value={category.id} selected={data.task.categoryId === category.id}>
						{category.name}
					</option>
				{/each}
			</select>
			{#if form?.error}<p class="form-error" role="alert">{form.error}</p>{/if}
			{#if form?.saved}<p class="success-message" role="status">Your changes are saved.</p>{/if}
			<div class="edit-actions">
				<button class="button button-dark" type="submit">Save changes <span>↗</span></button>
			</div>
		</form>
		<form method="POST" action="?/toggleDone">
			<button class="button button-light status-action">
				{data.task.isDone ? 'Move back to my tasks' : 'Mark this task as done'}
				<span aria-hidden="true">{data.task.isDone ? '↶' : '✓'}</span>
			</button>
		</form>
	</section>
</Workspace>
