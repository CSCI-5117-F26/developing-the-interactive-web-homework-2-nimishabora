import { redirect } from '@sveltejs/kit';

const demoCookie = 'taskwell-demo-session';

export async function handle({ event, resolve }) {
	const signedIn = event.cookies.get(demoCookie) === 'demo';
	event.locals.user = signedIn ? { name: 'Demo User' } : null;

	if (
		!signedIn &&
		(event.url.pathname === '/todos' ||
			event.url.pathname === '/done' ||
			event.url.pathname.startsWith('/todo/'))
	) {
		redirect(303, '/');
	}

	if (signedIn && event.url.pathname === '/') {
		redirect(303, '/todos');
	}

	return resolve(event);
}
