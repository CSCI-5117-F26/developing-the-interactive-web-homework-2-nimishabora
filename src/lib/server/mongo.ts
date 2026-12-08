import { MONGO_MONGODB_URI, MONGODB_DATABASE, MONGODB_URI } from '$app/env/private';
import { BSON, MongoClient } from "mongodb";
import { attachDatabasePool } from "@vercel/functions";
//https://www.mongodb.com/docs/drivers/node/current/data-formats/extended-json/

const mongoUri = MONGO_MONGODB_URI || MONGODB_URI;

if (!mongoUri) {
  throw new Error('MONGO_MONGODB_URI or MONGODB_URI must be set in the environment.');
}

export const EJSON = BSON.EJSON;
export const mongo_client = new MongoClient(mongoUri);
attachDatabasePool(mongo_client);
export const db = mongo_client.db(MONGODB_DATABASE || 'sound_db');