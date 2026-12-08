import { json } from '@sveltejs/kit';
import { db } from '#lib/server/mongo.js';

function serializeTask({ _id, ...task }) {
	return { ...task, id: String(_id) };
}

export async function PATCH({ params, request, locals }) {
	const userId = locals.user?.id;
	if (!userId) return json({ message: 'Authentication required.' }, { status: 401 });

	let input;
	try {
		input = await request.json();
	} catch {
		return json({ message: 'Invalid task data.' }, { status: 400 });
	}

	const updates = {};
	if (Object.hasOwn(input ?? {}, 'text')) {
		const text = typeof input.text === 'string' ? input.text.trim() : '';
		if (!text || text.length > 5000) {
			return json(
				{ message: 'Task text must be between 1 and 5,000 characters.' },
				{ status: 400 }
			);
		}
		updates.text = text;
	}

	if (Object.hasOwn(input ?? {}, 'isDone')) {
		if (typeof input.isDone !== 'boolean') {
			return json({ message: 'Task completion status must be true or false.' }, { status: 400 });
		}
		updates.isDone = input.isDone;
	}

	if (Object.hasOwn(input ?? {}, 'categoryId')) {
		if (input.categoryId !== null && typeof input.categoryId !== 'string') {
			return json({ message: 'Invalid category.' }, { status: 400 });
		}
		if (input.categoryId !== null) {
			const category = await db.collection('categories').findOne({ _id: input.categoryId, userId });
			if (!category) return json({ message: 'Category not found.' }, { status: 404 });
		}
		updates.categoryId = input.categoryId;
	}

	if (Object.keys(updates).length === 0) {
		return json({ message: 'No task changes were provided.' }, { status: 400 });
	}

	const result = await db
		.collection('tasks')
		.findOneAndUpdate({ _id: params.id, userId }, { $set: updates }, { returnDocument: 'after' });
	if (!result) return json({ message: 'Task not found.' }, { status: 404 });

	return json({ task: serializeTask(result) });
}
