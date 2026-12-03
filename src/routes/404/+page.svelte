<script>
	import { resolve } from '$app/paths';
</script>

<svelte:head>
	<title>Page not found — Taskwell</title>
</svelte:head>

<main class="not-found">
	<a class="wordmark" href={resolve('/')}><span>t</span> taskwell</a>
	<p class="section-kicker">A WRONG TURN, THAT'S ALL</p>
	<h1>That page isn't<br /><em>on the list.</em></h1>
	<p>It may have moved, or it may never have been here.</p>
	<a class="button button-dark" href={resolve('/todos')}>Back to my tasks <span>↗</span></a>
</main>
