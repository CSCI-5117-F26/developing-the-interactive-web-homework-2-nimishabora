import { betterAuth } from 'better-auth';
import { mongodbAdapter } from 'better-auth/adapters/mongodb';
import { sveltekitCookies } from 'better-auth/svelte-kit';
import { getRequestEvent } from '$app/server';
import { BETTER_AUTH_SECRET, BETTER_AUTH_URL } from '$app/env/private';
import { db, mongo_client } from '#lib/server/mongo.js';

export const auth = betterAuth({
	baseURL: BETTER_AUTH_URL || undefined,
	secret: BETTER_AUTH_SECRET,
	database: mongodbAdapter(db, { client: mongo_client, transaction: false }),
	emailAndPassword: {
		enabled: true
	},
	plugins: [sveltekitCookies(getRequestEvent)]
});
