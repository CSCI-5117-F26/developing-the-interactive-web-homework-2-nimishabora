<script>
	import CategoryManager from '#lib/components/CategoryManager.svelte';
	import TaskList from '#lib/components/TaskList.svelte';
	import Workspace from '#lib/components/Workspace.svelte';
</script>

<svelte:head>
	<title>My tasks — Taskwell</title>
</svelte:head>

<Workspace activeNav="todos">
	<section class="page-content">
		<div class="page-heading">
			<h1>My tasks</h1>
		</div>
		<CategoryManager />
		<TaskList />
	</section>
</Workspace>
