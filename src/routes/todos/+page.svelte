<script>
	import { getContext } from 'svelte';
	import { resolve } from '$app/paths';
	import TaskList from '#lib/components/task-list.svelte';
	import Workspace from '#lib/components/workspace.svelte';

	const store = getContext('taskStore');
</script>

<svelte:head>
	<title>My tasks — Taskwell</title>
</svelte:head>

<Workspace activeNav="todos">
	<section class="page-content">
		<div class="page-heading">
			<h1>My tasks</h1>
		</div>
		{#if store.hydrated && store.categories.length}
			<nav class="category-link-strip" aria-label="Filter by category">
				{#each store.categories as category (category.id)}
					<a href={resolve('/todos/[category]', { category: category.id })}>{category.name}</a>
				{/each}
			</nav>
		{/if}
		<TaskList />
	</section>
</Workspace>
