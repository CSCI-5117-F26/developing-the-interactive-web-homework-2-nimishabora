import { error, fail, redirect } from '@sveltejs/kit';
import { requireUser } from '#lib/server/require-user.js';
import { getCategories, objectId, ownedCategory, todos } from '#lib/server/todos.js';

export async function load(event) {
	const user = requireUser(event);
	const todo = await todos.findOne({ _id: objectId(event.params.id), userId: user.id });
	if (!todo) error(404, 'Task not found');

	const categoryNames = await getCategories(user.id);
	return {
		user,
		task: {
			id: todo._id.toString(),
			text: todo.text,
			isDone: todo.isDone,
			categoryId: todo.categoryId ?? ''
		},
		categories: categoryNames
	};
}

export const actions = {
	save: async (event) => {
		const user = requireUser(event);
		const id = objectId(event.params.id);
		const data = await event.request.formData();
		const text = String(data.get('text') ?? '').trim();
		const categoryId = String(data.get('categoryId') ?? '').trim();
		if (!text) return fail(400, { error: 'Task text cannot be empty.' });
		if (text.length > 5000) return fail(400, { error: 'Tasks must be 5,000 characters or fewer.' });
		await ownedCategory(categoryId, user.id);
		const result = await todos.updateOne(
			{ _id: id, userId: user.id },
			{ $set: { text, categoryId: categoryId || null, updatedAt: new Date() } }
		);
		if (!result.matchedCount) error(404, 'Task not found');
		return { saved: true };
	},
	toggleDone: async (event) => {
		const user = requireUser(event);
		const id = objectId(event.params.id);
		const todo = await todos.findOne({ _id: id, userId: user.id });
		if (!todo) error(404, 'Task not found');
		await todos.updateOne({ _id: id, userId: user.id }, { $set: { isDone: !todo.isDone } });
		redirect(303, todo.isDone ? '/todos' : '/done');
	}
};
