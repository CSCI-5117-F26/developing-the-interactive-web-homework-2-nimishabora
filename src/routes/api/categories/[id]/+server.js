import { json } from '@sveltejs/kit';
import { db } from '#lib/server/mongo.js';

export async function PATCH({ params, request, locals }) {
	const userId = locals.user?.id;
	if (!userId) return json({ message: 'Authentication required.' }, { status: 401 });

	let input;
	try {
		input = await request.json();
	} catch {
		return json({ message: 'Invalid category data.' }, { status: 400 });
	}

	const name = typeof input?.name === 'string' ? input.name.trim() : '';
	if (!name || name.length > 100) {
		return json({ message: 'Category names must be between 1 and 100 characters.' }, { status: 400 });
	}

	const categories = db.collection('categories');
	const existing = await categories.find({ userId }).toArray();
	if (existing.some((category) => category._id !== params.id && category.name.toLowerCase() === name.toLowerCase())) {
		return json({ message: 'That category already exists.' }, { status: 409 });
	}

	const result = await categories.findOneAndUpdate(
		{ _id: params.id, userId },
		{ $set: { name } },
		{ returnDocument: 'after' }
	);
	if (!result) return json({ message: 'Category not found.' }, { status: 404 });

	return json({ category: { ...result, id: String(result._id) } });
}

export async function DELETE({ params, locals }) {
	const userId = locals.user?.id;
	if (!userId) return json({ message: 'Authentication required.' }, { status: 401 });

	const result = await db.collection('categories').deleteOne({ _id: params.id, userId });
	if (result.deletedCount === 0) {
		return json({ message: 'Category not found.' }, { status: 404 });
	}

	await db.collection('tasks').updateMany(
		{ userId, categoryId: params.id },
		{ $set: { categoryId: null } }
	);

	return new Response(null, { status: 204 });
}
