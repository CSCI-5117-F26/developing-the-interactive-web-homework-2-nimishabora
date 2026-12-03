<script>
	import { resolve } from '$app/paths';
	import { authClient } from '#lib/auth-client.js';

	let message = $state('');

	async function signIn() {
		message = '';
		const result = await authClient.signIn.social({
			provider: 'github',
			callbackURL: '/todos'
		});
		if (result.error) message = result.error.message ?? 'Unable to start sign in.';
	}
</script>

<svelte:head>
	<title>Taskwell — your day, in order</title>
	<meta name="description" content="A calm, personal home for everything you want to get done." />
</svelte:head>

<main class="landing">
	<div class="landing-card">
		<a class="wordmark" href={resolve('/')} aria-label="Taskwell home"><span>t</span> taskwell</a>
		<div class="landing-copy">
			<p class="eyebrow">A little more focus, every day</p>
			<h1>Make room for<br /><em>what matters.</em></h1>
			<p class="intro">
				A thoughtful space for your to-dos. Keep the important things close, and enjoy the
				satisfaction of getting them done.
			</p>
			<button class="button button-dark sign-in-button" onclick={signIn}>
				<svg viewBox="0 0 24 24" aria-hidden="true">
					<path
						fill="currentColor"
						d="M12 .7a11.3 11.3 0 0 0-3.58 22c.57.1.78-.25.78-.55v-2.14c-3.18.69-3.85-1.35-3.85-1.35-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.67 1.25 3.32.95.1-.74.4-1.25.73-1.54-2.54-.29-5.22-1.27-5.22-5.66 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.46.12-3.03 0 0 .96-.31 3.12 1.17a10.9 10.9 0 0 1 5.68 0c2.16-1.48 3.12-1.17 3.12-1.17.63 1.57.24 2.74.12 3.03.73.8 1.18 1.82 1.18 3.07 0 4.4-2.69 5.37-5.25 5.65.41.36.78 1.06.78 2.13v3.15c0 .3.21.66.79.55A11.3 11.3 0 0 0 12 .7Z"
					/>
				</svg>
				Continue with GitHub
				<span aria-hidden="true">↗</span>
			</button>
			{#if message}<p class="form-error" role="alert">{message}</p>{/if}
			<p class="fine-print">Secure sign in, powered by GitHub</p>
		</div>
		<div class="landing-art" aria-hidden="true">
			<div class="orbit orbit-one"></div>
			<div class="orbit orbit-two"></div>
			<div class="orbit orbit-three"></div>
			<div class="sun"></div>
			<div class="art-caption"><span>01</span> small steps add up</div>
		</div>
		<footer>YOUR OWN SPACE TO GET THINGS DONE <span>✳</span> ONE THING AT A TIME</footer>
	</div>
</main>
