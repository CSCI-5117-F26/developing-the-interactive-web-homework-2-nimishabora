import { fail } from '@sveltejs/kit';
import { ObjectId } from 'mongodb';
import { requireUser } from '#lib/server/require-user.js';
import { categories, ownedCategory, todos } from '#lib/server/todos.js';

const isObjectId = (value) => /^[a-f\d]{24}$/i.test(value);

export async function createTask(event) {
	const user = requireUser(event);
	const data = await event.request.formData();
	const text = String(data.get('text') ?? '').trim();
	const categoryId = String(data.get('categoryId') ?? '').trim();

	if (!text) return fail(400, { error: 'Write a task before adding it.' });
	if (text.length > 5000) return fail(400, { error: 'Tasks must be 5,000 characters or fewer.' });
	await ownedCategory(categoryId, user.id);
	await todos.insertOne({
		userId: user.id,
		text,
		categoryId: categoryId || null,
		isDone: false,
		createdAt: new Date()
	});
	return { created: true };
}

export async function setTodoDone(event) {
	const user = requireUser(event);
	const data = await event.request.formData();
	const id = String(data.get('id') ?? '');
	if (!isObjectId(id)) return fail(404, { error: 'That task could not be found.' });

	const result = await todos.updateOne(
		{ _id: new ObjectId(id), userId: user.id },
		{ $set: { isDone: String(data.get('isDone')) === 'true' } }
	);
	if (!result.matchedCount) return fail(404, { error: 'That task could not be found.' });
	return { updated: true };
}

export async function createCategory(event) {
	const user = requireUser(event);
	const data = await event.request.formData();
	const name = String(data.get('name') ?? '').trim();
	if (!name) return fail(400, { categoryError: 'Enter a category name.' });
	if (name.length > 40)
		return fail(400, { categoryError: 'Category names must be 40 characters or fewer.' });

	const nameKey = name.toLowerCase();
	const duplicate = await categories.findOne({ userId: user.id, nameKey });
	if (duplicate) return fail(400, { categoryError: 'That category already exists.' });
	await categories.insertOne({ userId: user.id, name, nameKey, createdAt: new Date() });
	return { categoryCreated: true };
}

export async function deleteCategory(event) {
	const user = requireUser(event);
	const data = await event.request.formData();
	const id = String(data.get('id') ?? '');
	if (!isObjectId(id)) return fail(404, { categoryError: 'Category not found.' });
	await categories.deleteOne({ _id: new ObjectId(id), userId: user.id });
	return { categoryDeleted: true };
}
