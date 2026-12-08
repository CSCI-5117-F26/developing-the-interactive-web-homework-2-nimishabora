import { redirect } from '@sveltejs/kit';
import { building } from '$app/environment';
import { auth } from '#lib/server/auth.js';
import { svelteKitHandler } from 'better-auth/svelte-kit';

export async function handle({ event, resolve }) {
	const pathname = event.url.pathname;
	const isAuthRequest = pathname.startsWith('/api/auth/');
	if (isAuthRequest) {
		return svelteKitHandler({ event, resolve, auth, building });
	}

	const isProtectedPage =
		pathname === '/todos' ||
		pathname.startsWith('/todos/') ||
		pathname === '/done' ||
		pathname.startsWith('/done/') ||
		pathname.startsWith('/todo/');
	const isProtectedApi =
		pathname.startsWith('/api/tasks') || pathname.startsWith('/api/categories');
	const needsSession = pathname === '/' || isProtectedPage || isProtectedApi;

	event.locals.user = null;
	event.locals.session = null;
	if (!building && needsSession) {
		const session = await auth.api.getSession({ headers: event.request.headers });
		event.locals.user = session?.user ?? null;
		event.locals.session = session?.session ?? null;
	}

	if (!event.locals.user && isProtectedPage) {
		redirect(303, '/');
	}

	if (event.locals.user && pathname === '/') {
		redirect(303, '/todos');
	}

	return svelteKitHandler({ event, resolve, auth, building });
}
