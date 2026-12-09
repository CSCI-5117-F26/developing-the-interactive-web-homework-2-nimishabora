<script>
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { getContext, onMount } from 'svelte';
	import checklistIcon from '#lib/assets/checklist.svg';
	import { authClient } from '#lib/auth.client.js';
	let { children, activeNav } = $props();
	const store = getContext('taskStore');
	let signOutError = $state('');

	onMount(() => {
		void store.initialize();
	});

	async function signOut() {
		signOutError = '';
		try {
			const { error } = await authClient.signOut();
			if (error) {
				signOutError = error.message || 'Unable to sign out right now.';
				return;
			}
			store.reset();
			await goto(resolve('/'));
		} catch (error) {
			signOutError = error instanceof Error ? error.message : 'Unable to sign out right now.';
		}
	}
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
			{#if signOutError}<span class="form-error" role="alert">{signOutError}</span>{/if}
			<button class="sign-out-button" type="button" onclick={signOut}>Sign out</button>
		</header>
		{@render children()}
	</main>
</div>
