import "dotenv/config";
import { connectDb } from "./db.js";
import { createApp } from "./app.js";

if (!process.env.JWT_SECRET) {
  console.error("JWT_SECRET is not set. Copy server/.env.example to server/.env and fill it in.");
  process.exit(1);
}

const app = createApp();
const port = Number(process.env.PORT) || 5050;

connectDb()
  .then((connection) => {
    console.log(`MongoDB connected: database "${connection.db.databaseName}"`);
    app.listen(port, () => console.log(`QPGen API on http://localhost:${port}/api`));
  })
  .catch((error) => {
    console.error("Could not connect to MongoDB:", error.message);
    process.exit(1);
  });
