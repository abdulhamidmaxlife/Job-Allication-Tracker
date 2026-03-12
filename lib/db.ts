const {
  MONGO_USER,
  MONGO_PASSWORD,
  MONGO_DB_NAME,
  MONGO_URI
} = process.env;

const mongoUri =
  MONGO_USER && MONGO_PASSWORD && MONGO_DB_NAME
    ? `mongodb://${MONGO_USER}:${MONGO_PASSWORD}@localhost:27017/${MONGO_DB_NAME}`
    : MONGO_URI || "mongodb://localhost:27017/job-tracker";

import { MongoClient } from "mongodb";
import mongoose from "mongoose";

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  var mongoose: MongooseCache | undefined;
}

let cached: MongooseCache = global.mongoose || { conn: null, promise: null };

if (!global.mongoose) {
  global.mongoose = cached;
}

export async function connectDB() {
  if (!mongoUri) {
    throw new Error(
      "Please define the MONGODB_URI environment variable inside .env"
    );
  }

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
    };

    cached.promise = mongoose.connect(mongoUri, opts).then((mongoose) => {
      return mongoose;
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    throw e;
  }

  return cached.conn;
}

export const client = new MongoClient(mongoUri);

export const db = client.db(MONGO_DB_NAME || "job-tracker");