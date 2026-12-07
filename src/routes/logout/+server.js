import { redirect } from '@sveltejs/kit';

export function POST({ cookies }) {
	cookies.delete('taskwell-demo-session', { path: '/' });
	redirect(303, '/');
}
