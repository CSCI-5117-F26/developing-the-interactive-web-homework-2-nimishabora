<script>
	import { resolve } from '$app/paths';

	let { tasks, emptyText, done = false } = $props();
</script>

{#if tasks.length}
	<ul class="task-list">
		{#each tasks as task (task.id)}
			<li class:task-done={done}>
				<form method="POST" action="?/setDone">
					<input type="hidden" name="id" value={task.id} />
					<input type="hidden" name="isDone" value={done ? 'false' : 'true'} />
					<button
						class="task-check"
						class:checked={done}
						aria-label={done ? 'Mark task as not done' : 'Mark task as done'}
					>
						{done ? '✓' : ''}
					</button>
				</form>
				<a class="task-text" href={resolve('/todo/[id]', { id: task.id })}>
					<span>{task.text}</span>
					{#if task.categoryName}<span class="task-tag">{task.categoryName}</span>{/if}
				</a>
				<a class="task-open" href={resolve('/todo/[id]', { id: task.id })} aria-label="Open task">
					↗
				</a>
			</li>
		{/each}
	</ul>
{:else}
	<div class="empty-state">
		<div class="empty-mark">{done ? '✓' : '✳'}</div>
		<h3>{done ? 'Nothing completed yet' : 'A clear page'}</h3>
		<p>{emptyText}</p>
	</div>
{/if}
