<script>
	import { resolve } from '$app/paths';
	import checklistIcon from '#lib/assets/checklist.svg';
	let { children, activeNav } = $props();
</script>

<div class="workspace">
	<aside class="sidebar">
		<a class="wordmark sidebar-wordmark" href={resolve('/todos')}>
			<img src={checklistIcon} alt="" /> Taskwell
		</a>
		<nav aria-label="Main navigation">
			<a class:active={activeNav === 'todos'} href={resolve('/todos')}>My tasks</a>
			<a class:active={activeNav === 'done'} href={resolve('/done')}>Completed</a>
		</nav>
	</aside>
	<main class="main-content">
		<header class="topbar">
			<form method="POST" action="/logout">
				<button class="sign-out-button" type="submit">Sign out</button>
			</form>
		</header>
		{@render children()}
	</main>
</div>
