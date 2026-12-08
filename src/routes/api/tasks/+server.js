import { json } from '@sveltejs/kit';
import { db } from '#lib/server/mongo.js';

function serializeTask({ _id, ...task }) {
	return { ...task, id: String(_id) };
}

export async function GET({ locals }) {
	const userId = locals.user?.id;
	if (!userId) return json({ message: 'Authentication required.' }, { status: 401 });

	const tasks = await db.collection('tasks').find({ userId }).sort({ createdAt: -1 }).toArray();

	return json(tasks.map(serializeTask));
}

export async function POST({ request, locals }) {
	const userId = locals.user?.id;
	if (!userId) return json({ message: 'Authentication required.' }, { status: 401 });

	let input;
	try {
		input = await request.json();
	} catch {
		return json({ message: 'Invalid task data.' }, { status: 400 });
	}

	const text = typeof input?.text === 'string' ? input.text.trim() : '';
	if (!text || text.length > 5000) {
		return json({ message: 'Task text must be between 1 and 5,000 characters.' }, { status: 400 });
	}

	const categoryId = input.categoryId ?? null;
	if (categoryId !== null) {
		if (typeof categoryId !== 'string') {
			return json({ message: 'Invalid category.' }, { status: 400 });
		}
		const category = await db.collection('categories').findOne({ _id: categoryId, userId });
		if (!category) return json({ message: 'Category not found.' }, { status: 404 });
	}

	const task = {
		_id: crypto.randomUUID(),
		userId,
		text,
		categoryId,
		isDone: false,
		createdAt: Date.now()
	};

	await db.collection('tasks').insertOne(task);
	return json({ task: serializeTask(task) }, { status: 201 });
}
