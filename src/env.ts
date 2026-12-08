import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	MONGODB_URI: {
		schema: (value) => value
	},
	MONGO_MONGODB_URI: {
		schema: (value) => value
	},
	MONGODB_DATABASE: {
		schema: (value) => value
	},
	BETTER_AUTH_SECRET: {
		schema: (value) => value
	},
	BETTER_AUTH_URL: {
		public: true,
		schema: (value) => value
	}
});
