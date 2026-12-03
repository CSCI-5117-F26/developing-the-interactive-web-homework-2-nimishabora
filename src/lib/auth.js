import { building } from '$app/environment';
import { env } from '$env/dynamic/private';
import { betterAuth } from 'better-auth';
import { mongodbAdapter } from 'better-auth/adapters/mongodb';
import { database } from '#lib/server/database.js';

const requiredVariables = [
	'BETTER_AUTH_SECRET',
	'BETTER_AUTH_URL',
	'GITHUB_CLIENT_ID',
	'GITHUB_CLIENT_SECRET'
];
const missingVariables = requiredVariables.filter((name) => !env[name]);

if (!building && missingVariables.length) {
	throw new Error(`Missing required environment variables: ${missingVariables.join(', ')}`);
}

export const auth = betterAuth({
	database: mongodbAdapter(database),
	baseURL: env.BETTER_AUTH_URL,
	secret: env.BETTER_AUTH_SECRET,
	socialProviders: {
		github: {
			clientId: env.GITHUB_CLIENT_ID ?? '',
			clientSecret: env.GITHUB_CLIENT_SECRET ?? ''
		}
	}
});
