import { json } from '@sveltejs/kit';
import { db } from '#lib/server/mongo.js';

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
