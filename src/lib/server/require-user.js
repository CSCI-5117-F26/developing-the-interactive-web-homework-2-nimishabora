import { redirect } from '@sveltejs/kit';

export function requireUser(event) {
	if (!event.locals.user) {
		redirect(303, '/');
	}
	return event.locals.user;
}
