import { MONGODB_DATABASE, MONGODB_DATABASE_MONGODB_URI } from '$app/env/private';
import { MongoClient } from 'mongodb';

if (!MONGODB_DATABASE_MONGODB_URI) {
	throw new Error('MONGODB_URI must be set in the environment.');
}

if (!MONGODB_DATABASE) {
	throw new Error('MONGODB_DATABASE must be set in the environment.');
}

export const mongoClient = new MongoClient(MONGODB_DATABASE_MONGODB_URI);
export const database = mongoClient.db(MONGODB_DATABASE);

export async function connectToMongoDB() {
	await mongoClient.connect();
	return mongoClient;
}

export async function disconnectFromMongoDB() {
	await mongoClient.close();
}
