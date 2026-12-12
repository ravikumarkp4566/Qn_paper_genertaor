import mongoose from "mongoose";

let connecting = null;

/** Connects once and reuses the connection (a Vercel function stays warm between requests). */
export async function connectDb() {
  if (mongoose.connection.readyState === 1) return mongoose.connection;
  if (connecting) return connecting;
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI is not set. Copy server/.env.example to server/.env and add your Atlas connection string.");
  }
  mongoose.set("strictQuery", true);
  connecting = mongoose
    .connect(uri, { serverSelectionTimeoutMS: 15000 })
    .then(() => mongoose.connection)
    .finally(() => { connecting = null; });
  return connecting;
}

/** GridFS bucket for uploaded files (paper images and college logos). */
export function fileBucket() {
  return new mongoose.mongo.GridFSBucket(mongoose.connection.db, { bucketName: "files" });
}
