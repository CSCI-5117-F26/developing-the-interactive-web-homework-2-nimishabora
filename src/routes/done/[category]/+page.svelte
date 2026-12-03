<script>
	import TaskDashboard from '#lib/components/TaskDashboard.svelte';

	let { data } = $props();
</script>

<TaskDashboard
	user={data.user}
	title={data.title}
	activeNav={data.activeNav}
	category={data.category}
	tasks={data.tasks}
	categories={data.categories}
	done={true}
/>
