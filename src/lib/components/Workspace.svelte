<script>
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { getContext, onMount } from 'svelte';
	import { page } from '$app/state';
	import checklistIcon from '#lib/assets/checklist.svg';
	import { authClient } from '#lib/auth.client.js';
	let { children, activeNav } = $props();
	const store = getContext('taskStore');
	let signOutError = $state('');
	let categoryName = $state('');
	let categoryMessage = $state('');
	const categoryColors = ['blue', 'green', 'amber', 'rose', 'violet', 'teal'];

	/** @param {string} categoryId */
	function categoryColor(categoryId) {
		let hash = 0;
		for (const character of categoryId) hash = (hash * 31 + character.charCodeAt(0)) >>> 0;
		return categoryColors[hash % categoryColors.length];
	}

	onMount(() => {
		void store.initialize();
	});

	/** @param {SubmitEvent} event */
	async function addCategory(event) {
		event.preventDefault();
		categoryMessage = '';
		try {
			await store.addCategory(categoryName);
			categoryName = '';
		} catch (error) {
			categoryMessage = error instanceof Error ? error.message : 'Unable to add the category.';
		}
	}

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
		<nav class="sidebar-categories" aria-label="Categories">
			<p class="sidebar-section-label">Categories</p>
			<form class="sidebar-category-form" onsubmit={addCategory}>
				<input
					bind:value={categoryName}
					maxlength="100"
					placeholder="New category"
					aria-label="New category name"
					required
				/>
				<button type="submit" aria-label="Add category">+</button>
			</form>
			{#if categoryMessage}<p class="sidebar-category-message" role="alert">{categoryMessage}</p>{/if}
			{#if store.hydrated}
				{#each store.categories as category (category.id)}
					<a
						class="sidebar-category"
						class:active={page.params.category === category.id}
						href={resolve('/todos/[category]', { category: category.id })}
					>
						<span class={`category-tag category-tag-${categoryColor(category.id)}`}></span>
						<span>{category.name}</span>
					</a>
				{/each}
			{/if}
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
