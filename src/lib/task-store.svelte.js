const storageKey = 'taskwell-tasks';

function isTask(value) {
	return (
		value &&
		typeof value.id === 'string' &&
		typeof value.text === 'string' &&
		typeof value.isDone === 'boolean' &&
		typeof value.createdAt === 'number'
	);
}

export function createTaskStore() {
	let tasks = $state([]);
	let hydrated = $state(false);
	let storageError = $state('');

	function commit(nextTasks) {
		try {
			localStorage.setItem(storageKey, JSON.stringify(nextTasks));
			tasks = nextTasks;
			storageError = '';
		} catch (error) {
			storageError = `Your changes could not be saved in this browser: ${error.message}`;
			throw error;
		}
	}

	return {
		get tasks() {
			return tasks;
		},
		get hydrated() {
			return hydrated;
		},
		get storageError() {
			return storageError;
		},
		initialize() {
			try {
				const stored = localStorage.getItem(storageKey);
				if (stored) {
					const parsed = JSON.parse(stored);
					if (!Array.isArray(parsed) || !parsed.every(isTask)) {
						throw new Error('Saved tasks are not in the expected format.');
					}
					tasks = parsed.sort((a, b) => b.createdAt - a.createdAt);
				}
				hydrated = true;
			} catch (error) {
				storageError = `Saved tasks could not be loaded: ${error.message}`;
				hydrated = true;
			}
		},
		add(text) {
			const normalized = text.trim();
			if (!normalized) throw new Error('Enter a task before adding it.');
			if (normalized.length > 5000) throw new Error('Tasks must be 5,000 characters or fewer.');

			commit([
				{
					id: crypto.randomUUID(),
					text: normalized,
					isDone: false,
					createdAt: Date.now()
				},
				...tasks
			]);
		},
		toggle(id) {
			commit(tasks.map((task) => (task.id === id ? { ...task, isDone: !task.isDone } : task)));
		},
		update(id, text) {
			const normalized = text.trim();
			if (!normalized) throw new Error('Task text cannot be empty.');
			if (normalized.length > 5000) throw new Error('Tasks must be 5,000 characters or fewer.');
			commit(tasks.map((task) => (task.id === id ? { ...task, text: normalized } : task)));
		}
	};
}
