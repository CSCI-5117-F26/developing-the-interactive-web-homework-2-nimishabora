<script>
	import { getContext } from 'svelte';
	import { resolve } from '$app/paths';

	const store = getContext('taskStore');
	let categoryName = $state('');
	let message = $state('');

	async function addCategory(event) {
		event.preventDefault();
		message = '';
		try {
			await store.addCategory(categoryName);
			categoryName = '';
		} catch (error) {
			message = error.message;
		}
	}

	async function deleteCategory(id) {
		message = '';
		try {
			await store.deleteCategory(id);
		} catch (error) {
			message = error.message;
		}
	}
</script>

<section class="category-section" aria-labelledby="categories-heading">
	<div class="category-heading">
		<h2 id="categories-heading">Categories</h2>
	</div>
	<form class="category-form" onsubmit={addCategory}>
		<input
			bind:value={categoryName}
			maxlength="100"
			placeholder="Add a category"
			aria-label="New category name"
			required
		/>
		<button class="button button-light" type="submit">Add category</button>
	</form>
	{#if message}<p class="form-error" role="alert">{message}</p>{/if}
	{#if store.hydrated && store.categories.length}
		<ul class="category-list">
			{#each store.categories as category (category.id)}
				<li>
					<a href={resolve('/todos/[category]', { category: category.id })}>{category.name}</a>
					<button
						class="category-delete"
						type="button"
						aria-label={`Delete ${category.name} category`}
						onclick={() => deleteCategory(category.id)}
					>
						Delete
					</button>
				</li>
			{/each}
		</ul>
	{:else if store.hydrated}
		<p class="category-empty">You haven't created any categories yet.</p>
	{/if}
</section>
