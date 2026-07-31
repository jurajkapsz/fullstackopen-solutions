import { MongoClient, ObjectId } from "mongodb";
import { mongoDbName, mongoDbUrl } from "./config.js";
import { MalformedObjectIdError } from "./errors.js";
import * as logger from "./logger.js";

export const client = new MongoClient(mongoDbUrl);

const db = client.db(mongoDbName);

export const blogsCollection = db.collection("blogs");
export const usersCollection = db.collection("users");

export async function connectToDatabase() {
  try {
    await client.connect();
    await db.command({ ping: 1 });
    await ensureIndexes();
    logger.info("Connected to MongoDB");
  } catch (error) {
    logger.error("Error connecting to MongoDB:", error.message);
    throw error;
  }
}

export async function closeDatabase() {
  await client.close();
}

export function getObjectId(id) {
  if (!ObjectId.isValid(id)) throw new MalformedObjectIdError(id);

  return new ObjectId(id);
}

async function ensureIndexes() {
  await usersCollection.createIndex(
    { username: 1 },
    { unique: true, name: "username_unique" },
  );
  await blogsCollection.createIndex({ user: 1 });
}
