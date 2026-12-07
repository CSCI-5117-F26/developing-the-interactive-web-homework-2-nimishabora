<script>
	import { onMount, setContext } from 'svelte';
	import './layout.css';
	import favicon from '#lib/assets/checklist.svg';
	import { createTaskStore } from '#lib/task-store.svelte.js';

	let { children } = $props();
	const taskStore = createTaskStore();
	setContext('taskStore', taskStore);

	onMount(() => taskStore.initialize());
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children()}
