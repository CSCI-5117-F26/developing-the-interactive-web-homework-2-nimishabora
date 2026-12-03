import { error } from '@sveltejs/kit';
import { requireUser } from '#lib/server/require-user.js';
import { getCategories, getTodoItems, categories, objectId } from '#lib/server/todos.js';
import { createTask, setTodoDone } from '#lib/server/todo-actions.js';

export async function load(event) {
	const user = requireUser(event);
	const id = objectId(event.params.category);
	const category = await categories.findOne({ _id: id, userId: user.id });
	if (!category) error(404, 'Category not found');

	return {
		user,
		title: category.name,
		activeNav: 'todos',
		category: { id: category._id.toString(), name: category.name },
		tasks: await getTodoItems(user.id, false, category._id.toString()),
		categories: await getCategories(user.id)
	};
}

export const actions = { create: createTask, setDone: setTodoDone };
