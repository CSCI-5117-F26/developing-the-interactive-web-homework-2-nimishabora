import { MONGO_MONGODB_URI, MONGODB_DATABASE, MONGODB_URI } from '$app/env/private';
import { attachDatabasePool } from '@vercel/functions';
import { BSON, MongoClient } from 'mongodb';

const connectionUri = MONGO_MONGODB_URI || MONGODB_URI;

if (!connectionUri) {
	throw new Error('MONGO_MONGODB_URI or MONGODB_URI must be set in the environment.');
}

if (!MONGODB_DATABASE) {
	throw new Error('MONGODB_DATABASE must be set in the environment.');
}

export const EJSON = BSON.EJSON;

const mongoCacheKey = Symbol.for('taskwell.mongo');
const globalWithMongo = globalThis;
let mongoState = globalWithMongo[mongoCacheKey];

if (mongoState) {
	if (mongoState.connectionUri !== connectionUri || mongoState.databaseName !== MONGODB_DATABASE) {
		throw new Error('MongoDB configuration changed. Restart the development server to reconnect.');
	}
} else {
	const client = new MongoClient(connectionUri);
	attachDatabasePool(client);
	mongoState = {
		connectionUri,
		databaseName: MONGODB_DATABASE,
		client,
		database: client.db(MONGODB_DATABASE)
	};
	globalWithMongo[mongoCacheKey] = mongoState;
}

export const mongo_client = mongoState.client;
export const db = mongoState.database;
