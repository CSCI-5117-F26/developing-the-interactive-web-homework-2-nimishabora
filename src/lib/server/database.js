import { building } from '$app/environment';
import { env } from '$env/dynamic/private';
import { MongoClient } from 'mongodb';

const uri = env.MONGODB_URI;

if (!uri && !building) {
	throw new Error('MONGODB_URI must be set before the application can run.');
}

const client = new MongoClient(uri ?? 'mongodb://127.0.0.1:27017');
export const database = client.db(env.MONGODB_DATABASE ?? 'taskwell');
