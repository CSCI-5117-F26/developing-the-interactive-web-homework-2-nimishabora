import { json } from '@sveltejs/kit';
import { db } from '#lib/server/mongo.js';

function serializeCategory({ _id, ...category }) {
	return { ...category, id: String(_id) };
}

export async function GET({ locals }) {
	const userId = locals.user?.id;
	if (!userId) return json({ message: 'Authentication required.' }, { status: 401 });

	const categories = await db
		.collection('categories')
		.find({ userId })
		.sort({ createdAt: 1 })
		.toArray();
	return json(categories.map(serializeCategory));
}

export async function POST({ request, locals }) {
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
		return json(
			{ message: 'Category names must be between 1 and 100 characters.' },
			{ status: 400 }
		);
	}

	const categories = db.collection('categories');
	const existing = await categories.find({ userId }).toArray();
	if (existing.some((category) => category.name.toLowerCase() === name.toLowerCase())) {
		return json({ message: 'That category already exists.' }, { status: 409 });
	}

	const category = { _id: crypto.randomUUID(), userId, name, createdAt: Date.now() };
	await categories.insertOne(category);
	return json({ category: serializeCategory(category) }, { status: 201 });
}
