import { MongoClient, type Collection, type Document } from "mongodb";

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB_NAME;

if (!uri) {
  throw new Error("Missing MONGODB_URI environment variable.");
}

if (!dbName) {
  throw new Error("Missing MONGODB_DB_NAME environment variable.");
}

const globalForMongo = globalThis as unknown as {
  mongoClient?: MongoClient;
};

const client = globalForMongo.mongoClient ?? new MongoClient(uri);
if (process.env.NODE_ENV !== "production") {
  globalForMongo.mongoClient = client;
}

const db = client.db(dbName);

export interface DemoDocument extends Document {
  title?: string;
  [key: string]: unknown;
}

const demoCollection: Collection<DemoDocument> =
  db.collection<DemoDocument>("demo_collection");

export { db, client, demoCollection };