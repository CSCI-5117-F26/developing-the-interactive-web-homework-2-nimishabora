<script>
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import checklistIcon from '#lib/assets/checklist.svg';
	import { authClient } from '#lib/auth.client.js';
	import { getContext } from 'svelte';

	const store = getContext('taskStore');

	let mode = $state('signin');
	let name = $state('');
	let email = $state('');
	let password = $state('');
	let message = $state('');
	let submitting = $state(false);

	async function submit(event) {
		event.preventDefault();
		message = '';
		submitting = true;
		try {
			const result =
				mode === 'signup'
					? await authClient.signUp.email({ name, email, password })
					: await authClient.signIn.email({ email, password });

			if (result.error) {
				message = result.error.message;
				return;
			}
			store.reset();
			await goto(resolve('/todos'));
		} catch (error) {
			message = error instanceof Error ? error.message : 'Unable to sign in right now.';
		} finally {
			submitting = false;
		}
	}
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
			<p>Keep your tasks in one place. Sign in or create an account to continue.</p>
			<form class="auth-form" onsubmit={submit}>
				{#if mode === 'signup'}
					<label for="auth-name">Name</label>
					<input id="auth-name" bind:value={name} autocomplete="name" required />
				{/if}
				<label for="auth-email">Email</label>
				<input id="auth-email" type="email" bind:value={email} autocomplete="email" required />
				<label for="auth-password">Password</label>
				<input
					id="auth-password"
					type="password"
					bind:value={password}
					autocomplete={mode === 'signup' ? 'new-password' : 'current-password'}
					minlength="8"
					required
				/>
				{#if message}<p class="form-error" role="alert">{message}</p>{/if}
				<button class="button button-dark" type="submit" disabled={submitting}>
					{submitting ? 'Please wait…' : mode === 'signup' ? 'Create account' : 'Sign in'}
				</button>
			</form>
			<p class="auth-switch">
				{mode === 'signup' ? 'Already have an account?' : 'New to Taskwell?'}
				<button
					type="button"
					onclick={() => {
						mode = mode === 'signup' ? 'signin' : 'signup';
						message = '';
					}}
				>
					{mode === 'signup' ? 'Sign in' : 'Create an account'}
				</button>
			</p>
		</div>
	</section>
</main>
