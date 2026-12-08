import { MONGO_MONGODB_URI, MONGODB_DATABASE, MONGODB_URI } from '$app/env/private';
import { MongoClient } from 'mongodb';

const mongoUri = MONGO_MONGODB_URI || MONGODB_URI;

if (!mongoUri) {
	throw new Error('MONGO_MONGODB_URI or MONGODB_URI must be set in the environment.');
}

export const mongoClient = new MongoClient(mongoUri);
export const database = mongoClient.db(MONGODB_DATABASE || 'sound_db');

export async function connectToMongoDB() {
	await mongoClient.connect();
	return mongoClient;
}

export async function disconnectFromMongoDB() {
	await mongoClient.close();
}
