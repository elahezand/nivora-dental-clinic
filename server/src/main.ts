import { createApp } from "./bootstrap.js";

async function start() {
  const app = await createApp();
  app.enableShutdownHooks();
  try {
    await app.listen(Number(process.env.PORT ?? 5000), "127.0.0.1");
    console.log("API listening on", await app.getUrl());
  } catch (error) {
    await app.close();
    throw error;
  }
}

start().catch(error => {
  console.error("Server startup failed:", error.message);
  process.exitCode = 1;
});
