import { createClient } from "redis";

export const redis = createClient({
  url: process.env.REDIS_URL ?? "redis://127.0.0.1:6379",
  disableOfflineQueue: true,
  socket: {
    connectTimeout: 3000,
    reconnectStrategy: retries => Math.min(250 * (retries + 1), 5000),
  },
});
redis.on("error", err => console.error("Redis connection error:", err.code ?? err.name));
