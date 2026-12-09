<script>
	import { getContext } from 'svelte';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import TaskList from '#lib/components/task-list.svelte';
	import Workspace from '#lib/components/workspace.svelte';

	const store = getContext('taskStore');
	let categoryId = $derived(page.params.category);
	let category = $derived(store.categories.find((item) => item.id === categoryId));
</script>

<svelte:head>
	<title>{category ? `${category.name} — Completed tasks` : 'Category not found — Taskwell'}</title>
</svelte:head>

<Workspace activeNav="done">
	<section class="page-content">
		<a class="back-link" href={resolve('/done')}>← All completed tasks</a>
		{#if !store.hydrated}
			<div class="empty-state"><p>Loading your tasks…</p></div>
		{:else if category}
			<div class="page-heading">
				<h1>Completed: {category.name}</h1>
			</div>
			<p class="category-view-link">
				<a href={resolve('/todos/[category]', { category: category.id })}>
					View active tasks in this category
				</a>
			</p>
			<TaskList done={true} categoryId={category.id} categoryName={category.name} />
		{:else}
			<div class="empty-state">
				<h3>Category not found</h3>
				<p>This category may have been deleted.</p>
			</div>
		{/if}
	</section>
</Workspace>
