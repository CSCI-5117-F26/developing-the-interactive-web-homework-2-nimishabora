import { requireUser } from '#lib/server/require-user.js';
import { getCategories, getTodoItems } from '#lib/server/todos.js';
import { setTodoDone } from '#lib/server/todo-actions.js';

export async function load(event) {
	const user = requireUser(event);
	return {
		user,
		title: 'Completed tasks',
		activeNav: 'done',
		tasks: await getTodoItems(user.id, true),
		categories: await getCategories(user.id)
	};
}

export const actions = { setDone: setTodoDone };
