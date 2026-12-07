<script>
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import checklistIcon from '#lib/assets/checklist.svg';
</script>

<svelte:head>
	<title>{page.status === 404 ? 'Page not found' : 'Something went wrong'} — Taskwell</title>
</svelte:head>

<main class="not-found">
	<a class="wordmark" href={resolve('/')}><img src={checklistIcon} alt="" /> Taskwell</a>
	<h1>{page.status === 404 ? 'Page not found' : 'Something went wrong'}</h1>
	<a class="button button-dark" href={resolve('/todos')}>Back to my tasks</a>
</main>
