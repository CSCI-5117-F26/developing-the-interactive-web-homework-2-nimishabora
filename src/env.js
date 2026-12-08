import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	MONGO_MONGODB_URI: {
		schema: (value) => value
	},
	MONGODB_URI: {
		schema: (value) => value
	},
	MONGODB_DATABASE: {
		schema: (value) => value
	},
	BETTER_AUTH_SECRET: {
		schema: (value) => value
	},
	BETTER_AUTH_URL: {
		schema: (value) => value
	}
});
