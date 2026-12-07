import { redirect } from '@sveltejs/kit';

export const actions = {
	demoLogin: async ({ cookies }) => {
		cookies.set('taskwell-demo-session', 'demo', {
			path: '/',
			httpOnly: true,
			sameSite: 'lax',
			secure: process.env.NODE_ENV === 'production',
			maxAge: 60 * 60 * 24 * 7
		});
		redirect(303, '/todos');
	}
};
