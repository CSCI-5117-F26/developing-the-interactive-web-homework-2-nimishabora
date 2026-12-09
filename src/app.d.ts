declare global {
	namespace App {
		interface Locals {
			session?: {
				id: string;
				userId: string;
			};
			user?: {
				id: string;
				email: string;
				name?: string;
			};
		}
	}
}

export {};
