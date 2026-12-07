<script>
	import { resolve } from '$app/paths';
	import checklistIcon from '#lib/assets/checklist.svg';
</script>

<svelte:head>
	<title>Taskwell</title>
	<meta name="description" content="A simple place to keep track of your tasks." />
</svelte:head>

<main class="landing">
	<aside class="login-sidebar">
		<a class="wordmark" href={resolve('/')} aria-label="Taskwell home">
			<img src={checklistIcon} alt="" /> Taskwell
		</a>
	</aside>
	<section class="login-main">
		<header class="topbar"></header>
		<div class="page-content login-content">
			<h1>Welcome to Taskwell</h1>
			<p>Keep your tasks in one place.</p>
			<form method="POST" action="?/demoLogin">
				<button class="button button-dark" type="submit">Continue with demo account</button>
			</form>
			<p class="demo-note">Demo only — not connected to a sign-in provider.</p>
		</div>
	</section>
</main>
