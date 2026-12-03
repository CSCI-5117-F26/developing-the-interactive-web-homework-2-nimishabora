<script>
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { authClient } from '#lib/auth-client.js';

	let { user, activeNav, children } = $props();
	let signOutError = $state('');

	async function signOut() {
		signOutError = '';
		const result = await authClient.signOut();
		if (result.error) {
			signOutError = result.error.message ?? 'Unable to sign out.';
			return;
		}
		await goto(resolve('/'));
	}
</script>

<div class="workspace">
	<aside class="sidebar">
		<a class="wordmark sidebar-wordmark" href={resolve('/todos')}><span>t</span> taskwell</a>
		<p class="nav-label">YOUR SPACE</p>
		<nav aria-label="Main navigation">
			<a class:active={activeNav === 'todos'} href={resolve('/todos')}><span>▤</span> My tasks</a>
			<a class:active={activeNav === 'done'} href={resolve('/done')}><span>✓</span> Completed</a>
		</nav>
		<div class="sidebar-bottom">
			<div class="sidebar-note">“Progress is a collection of small steps.”</div>
			<div class="profile">
				<div class="avatar">{user.name?.slice(0, 1)?.toUpperCase() ?? 'T'}</div>
				<div class="profile-name">
					<strong>{user.name || 'Your account'}</strong>
					<span>Personal space</span>
				</div>
				<button class="sign-out-button" onclick={signOut}>Sign out</button>
			</div>
			{#if signOutError}<p class="form-error" role="alert">{signOutError}</p>{/if}
		</div>
	</aside>
	<main class="main-content">
		<header class="topbar">
			<div class="breadcrumb">
				<span>MY SPACE</span><span class="crumb-dot">/</span><strong>Today</strong>
			</div>
			<div class="date-label">
				{new Intl.DateTimeFormat('en', { weekday: 'short', month: 'short', day: 'numeric' }).format(
					new Date()
				)}
			</div>
		</header>
		{@render children()}
	</main>
</div>
