<script>
	import { resolve } from '$app/paths';
	import Workspace from '#lib/components/Workspace.svelte';
	import TaskList from '#lib/components/TaskList.svelte';

	let {
		user,
		title,
		activeNav,
		tasks,
		categories = [],
		category = null,
		done = false,
		showComposer = false,
		showCategoryManager = false,
		form
	} = $props();
</script>

<svelte:head>
	<title>{title} — Taskwell</title>
</svelte:head>

<Workspace {user} {activeNav}>
	<section class="page-content">
		{#if showCategoryManager}
			<div class="section-kicker">A LITTLE CLARITY GOES A LONG WAY</div>
		{:else if category}
			<a class="back-link" href={resolve(done ? '/done' : '/todos')}>
				← All {done ? 'completed tasks' : 'tasks'}
			</a>
		{:else}
			<div class="section-kicker">
				{done ? 'LOOK AT YOU GO' : 'A LITTLE CLARITY GOES A LONG WAY'}
			</div>
		{/if}
		<div class="page-heading">
			<div>
				<h1>{title}</h1>
				<p class="page-subtitle">
					{#if done}
						Your finished tasks, all in one place.
					{:else if category}
						Tasks filed under {category.name}.
					{:else}
						{tasks.length} {tasks.length === 1 ? 'thing' : 'things'} on your mind.
					{/if}
				</p>
			</div>
			<div class="count-badge">{tasks.length}<span>{done ? 'DONE' : 'OPEN'}</span></div>
		</div>

		{#if showComposer}
			<form class="composer" method="POST" action="?/create">
				<span class="composer-plus" aria-hidden="true">＋</span>
				<input
					name="text"
					maxlength="5000"
					placeholder="What needs your attention?"
					aria-label="New task"
					required
				/>
				{#if category}<input type="hidden" name="categoryId" value={category.id} />{/if}
				<button class="button button-dark" type="submit">
					Add task <span aria-hidden="true">↗</span>
				</button>
			</form>
			{#if form?.error}<p class="form-error" role="alert">{form.error}</p>{/if}
		{/if}

		<div class="list-heading">
			<h2>{done ? 'COMPLETED' : 'YOUR TASKS'}</h2>
			<span>{done ? 'THE WINS, BIG AND SMALL' : 'NEWEST FIRST'}</span>
		</div>
		<TaskList
			{tasks}
			{done}
			emptyText={done
				? 'When you finish a task, it will find a home here.'
				: 'Add a task above and take the first step.'}
		/>

		{#if showCategoryManager}
			<section class="category-section">
				<div class="list-heading">
					<h2>YOUR CATEGORIES</h2>
					<span>MAKE IT YOUR OWN</span>
				</div>
				<form class="category-form" method="POST" action="?/createCategory">
					<input
						name="name"
						maxlength="40"
						placeholder="Create a category"
						aria-label="New category name"
						required
					/>
					<button class="button button-light" type="submit">Add category</button>
				</form>
				{#if form?.categoryError}<p class="form-error" role="alert">{form.categoryError}</p>{/if}
				{#if categories.length}
					<ul class="category-list">
						{#each categories as item (item.id)}
							<li>
								<a href={resolve('/todos/[category]', { category: item.id })}>
									<span class="category-dot"></span>{item.name}
								</a>
								<a
									class="category-done-link"
									href={resolve('/done/[category]', { category: item.id })}
								>
									Completed ↗
								</a>
								<form method="POST" action="?/deleteCategory">
									<input type="hidden" name="id" value={item.id} />
									<button class="remove-category" aria-label={`Delete ${item.name}`}>×</button>
								</form>
							</li>
						{/each}
					</ul>
				{:else}
					<p class="category-empty">Categories you add will appear here.</p>
				{/if}
			</section>
		{/if}
	</section>
</Workspace>
