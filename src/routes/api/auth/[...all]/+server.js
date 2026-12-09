import { auth } from '#lib/server/auth.server.js';

export function GET({ request }) {
	return auth.handler(request);
}

export function POST({ request }) {
	return auth.handler(request);
}

export function PUT({ request }) {
	return auth.handler(request);
}

export function DELETE({ request }) {
	return auth.handler(request);
}

export function PATCH({ request }) {
	return auth.handler(request);
}
