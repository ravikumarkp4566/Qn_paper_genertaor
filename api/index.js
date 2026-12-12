// Vercel serverless function: every /api/* request is routed here (see vercel.json).
import { connectDb } from "../server/src/db.js";
import { createApp } from "../server/src/app.js";

const app = createApp();

export default async function handler(req, res) {
  if (!process.env.MONGODB_URI || !process.env.JWT_SECRET) {
    res.status(500).json({ error: "Server is missing MONGODB_URI or JWT_SECRET" });
    return;
  }
  try {
    await connectDb();
  } catch (error) {
    console.error("Could not connect to MongoDB:", error.message);
    res.status(503).json({ error: "Database is unavailable" });
    return;
  }
  return app(req, res);
}
