import mongoose from "mongoose";
import { createApp } from "./app.js";
import { redis } from "./app/config/redis.js";

const port = Number(process.env.PORT ?? 5000);
const uri = process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27017/nivora";

async function disconnect() {
  if (redis.isOpen) redis.destroy();
  await mongoose.disconnect();
}

async function start() {
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
  console.log("Connected to MongoDB:", mongoose.connection.name);

  await redis.connect();
  console.log("Connected to Redis");
  const server = createApp().listen(port, "127.0.0.1", () => {
    console.log(`API listening on http://127.0.0.1:${port}`);
  });
  server.on("error", async (error) => {
    console.error("Could not start HTTP server:", error.message);
    await disconnect();
    process.exitCode = 1;
  });

  function shutdown() {
    server.close(disconnect);
  }
  process.once("SIGINT", shutdown);
  process.once("SIGTERM", shutdown);
}

start().catch(async error => {
  await disconnect();
  console.error("Server startup failed:", error.message);
  process.exitCode = 1;
});
