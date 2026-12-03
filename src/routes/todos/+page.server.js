import { requireUser } from '#lib/server/require-user.js';
import { getCategories, getTodoItems } from '#lib/server/todos.js';
import {
	createCategory,
	createTask,
	deleteCategory,
	setTodoDone
} from '#lib/server/todo-actions.js';

export async function load(event) {
	const user = requireUser(event);
	return {
		user,
		title: 'All tasks',
		activeNav: 'todos',
		tasks: await getTodoItems(user.id, false),
		categories: await getCategories(user.id)
	};
}

export const actions = {
	create: createTask,
	setDone: setTodoDone,
	createCategory,
	deleteCategory
};
