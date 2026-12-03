<script>
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
</script>

<svelte:head>
	<title>{page.status === 404 ? 'Page not found' : 'Something went wrong'} — Taskwell</title>
</svelte:head>

<main class="not-found">
	<a class="wordmark" href={resolve('/')}><span>t</span> taskwell</a>
	<p class="section-kicker">ERROR {page.status}</p>
	<h1>
		{page.status === 404 ? "That page isn't" : 'A small'}<br /><em>
			{page.status === 404 ? 'on the list.' : 'hiccup.'}
		</em>
	</h1>
	<p>
		{page.status === 404
			? 'It may have moved, or it may never have been here.'
			: page.error?.message}
	</p>
	<a class="button button-dark" href={resolve('/todos')}>Back to my tasks <span>↗</span></a>
</main>
