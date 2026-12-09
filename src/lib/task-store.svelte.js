async function request(path, options = {}) {
	const response = await fetch(path, {
		...options,
		cache: 'no-store',
		credentials: 'same-origin'
	});
	const result = response.status === 204 ? null : await response.json();

	if (!response.ok) {
		throw new Error(result.message || 'The request could not be completed.');
	}

	return result;
}

export function createTaskStore() {
	let tasks = $state([]);
	let categories = $state([]);
	let hydrated = $state(false);
	let storageError = $state('');

	function reportError(error) {
		storageError = error instanceof Error ? error.message : 'The request could not be completed.';
		throw error;
	}

	return {
		get tasks() {
			return tasks;
		},
		get categories() {
			return categories;
		},
		get hydrated() {
			return hydrated;
		},
		get storageError() {
			return storageError;
		},
		reset() {
			tasks = [];
			categories = [];
			hydrated = false;
			storageError = '';
		},
		async initialize() {
			if (hydrated) return;

			try {
				const [loadedTasks, loadedCategories] = await Promise.all([
					request('/api/tasks'),
					request('/api/categories')
				]);
				tasks = loadedTasks;
				categories = loadedCategories;
				storageError = '';
			} catch (error) {
				storageError = `Your data could not be loaded: ${error.message}`;
			} finally {
				hydrated = true;
			}
		},
		async add(text, categoryId = null) {
			const normalized = text.trim();
			if (!normalized) throw new Error('Enter a task before adding it.');
			if (normalized.length > 5000) throw new Error('Tasks must be 5,000 characters or fewer.');

			try {
				const { task } = await request('/api/tasks', {
					method: 'POST',
					headers: { 'content-type': 'application/json' },
					body: JSON.stringify({ text: normalized, categoryId })
				});
				tasks = [task, ...tasks];
				storageError = '';
			} catch (error) {
				reportError(error);
			}
		},
		async toggle(id) {
			const task = tasks.find((item) => item.id === id);
			if (!task) throw new Error('Task not found.');

			try {
				const { task: updatedTask } = await request(`/api/tasks/${encodeURIComponent(id)}`, {
					method: 'PATCH',
					headers: { 'content-type': 'application/json' },
					body: JSON.stringify({ isDone: !task.isDone })
				});
				tasks = tasks.map((item) => (item.id === id ? updatedTask : item));
				storageError = '';
			} catch (error) {
				reportError(error);
			}
		},
		async update(id, { text, categoryId }) {
			const normalized = text.trim();
			if (!normalized) throw new Error('Task text cannot be empty.');
			if (normalized.length > 5000) throw new Error('Tasks must be 5,000 characters or fewer.');

			try {
				const { task: updatedTask } = await request(`/api/tasks/${encodeURIComponent(id)}`, {
					method: 'PATCH',
					headers: { 'content-type': 'application/json' },
					body: JSON.stringify({ text: normalized, categoryId })
				});
				tasks = tasks.map((item) => (item.id === id ? updatedTask : item));
				storageError = '';
			} catch (error) {
				reportError(error);
			}
		},
		async addCategory(name) {
			const normalized = name.trim();
			if (!normalized) throw new Error('Enter a category name.');
			if (normalized.length > 100)
				throw new Error('Category names must be 100 characters or fewer.');

			try {
				await request('/api/categories', {
					method: 'POST',
					headers: { 'content-type': 'application/json' },
					body: JSON.stringify({ name: normalized })
				});
				categories = await request('/api/categories');
				storageError = '';
			} catch (error) {
				try {
					categories = await request('/api/categories');
					storageError = '';
				} catch {}
				throw error;
			}
		},
		async updateCategory(id, name) {
			const normalized = name.trim();
			if (!normalized) throw new Error('Enter a category name.');
			if (normalized.length > 100) throw new Error('Category names must be 100 characters or fewer.');

			try {
				await request(`/api/categories/${encodeURIComponent(id)}`, {
					method: 'PATCH',
					headers: { 'content-type': 'application/json' },
					body: JSON.stringify({ name: normalized })
				});
				categories = await request('/api/categories');
				storageError = '';
			} catch (error) {
				reportError(error);
			}
		},
		async deleteCategory(id) {
			try {
				await request(`/api/categories/${encodeURIComponent(id)}`, { method: 'DELETE' });
				categories = await request('/api/categories');
				tasks = tasks.map((task) =>
					task.categoryId === id ? { ...task, categoryId: null } : task
				);
				storageError = '';
			} catch (error) {
				reportError(error);
			}
		}
	};
}
