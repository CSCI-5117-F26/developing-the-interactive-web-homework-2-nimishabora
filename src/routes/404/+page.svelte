<script>
	import { resolve } from '$app/paths';
	import checklistIcon from '#lib/assets/checklist.svg';
</script>

<svelte:head>
	<title>Page not found — Taskwell</title>
</svelte:head>

<main class="not-found">
	<a class="wordmark" href={resolve('/')}><img src={checklistIcon} alt="" /> Taskwell</a>
	<h1>Page not found</h1>
	<a class="button button-dark" href={resolve('/todos')}>Back to my tasks</a>
</main>
