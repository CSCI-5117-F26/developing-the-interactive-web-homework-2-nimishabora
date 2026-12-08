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
export const mongo_client = new MongoClient(connectionUri);
attachDatabasePool(mongo_client);
export const db = mongo_client.db(MONGODB_DATABASE);
