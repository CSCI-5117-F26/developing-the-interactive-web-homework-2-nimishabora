import { error } from '@sveltejs/kit';
import { ObjectId } from 'mongodb';
import { database } from '#lib/server/database.js';

export const todos = database.collection('todos');
export const categories = database.collection('categories');

export function objectId(value) {
	if (!ObjectId.isValid(value) || String(new ObjectId(value)) !== value) {
		error(404, 'Not found');
	}
	return new ObjectId(value);
}

export async function ownedCategory(categoryId, userId) {
	if (!categoryId) return null;

	const category = await categories.findOne({
		_id: objectId(categoryId),
		userId
	});

	if (!category) error(400, 'Choose one of your categories.');
	return category;
}

export function serializeTodo(todo) {
	return {
		id: todo._id.toString(),
		text: todo.text,
		isDone: todo.isDone,
		categoryId: todo.categoryId ?? null,
		createdAt: todo.createdAt.toISOString()
	};
}

export function serializeCategory(category) {
	return { id: category._id.toString(), name: category.name };
}

export async function getCategories(userId) {
	const rows = await categories.find({ userId }).sort({ name: 1 }).toArray();
	return rows.map(serializeCategory);
}

export async function getTodoItems(userId, isDone, categoryId) {
	const filter = { userId, isDone };
	if (categoryId) filter.categoryId = categoryId;
	const rows = await todos.find(filter).sort({ createdAt: -1 }).toArray();
	const allCategories = await categories.find({ userId }).toArray();
	const names = new Map(allCategories.map((item) => [item._id.toString(), item.name]));
	return rows.map((row) => ({
		...serializeTodo(row),
		categoryName: names.get(row.categoryId) ?? null
	}));
}
