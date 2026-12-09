<script>
	import TaskList from '#lib/components/task-list.svelte';
	import Workspace from '#lib/components/workspace.svelte';
</script>

<svelte:head>
	<title>Completed tasks — Taskwell</title>
</svelte:head>

<Workspace activeNav="done">
	<section class="page-content">
		<div class="page-heading">
			<h1>Completed</h1>
		</div>
		<TaskList done={true} />
	</section>
</Workspace>
