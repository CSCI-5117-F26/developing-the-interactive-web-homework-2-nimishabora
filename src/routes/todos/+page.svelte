<script>
	import TaskDashboard from '#lib/components/TaskDashboard.svelte';

	let { data, form } = $props();
</script>

<TaskDashboard
	user={data.user}
	title={data.title}
	activeNav={data.activeNav}
	tasks={data.tasks}
	categories={data.categories}
	showComposer={true}
	showCategoryManager={true}
	{form}
/>
