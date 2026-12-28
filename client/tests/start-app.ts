import { fork } from "node:child_process";
import { once } from "node:events";
import { createServer } from "node:net";

export default async function startApp() {
  const probe = createServer();
  probe.listen(0, "127.0.0.1");
  await once(probe, "listening");
  const address = probe.address();
  if (!address || typeof address === "string") throw new Error("Expected TCP port");
  await new Promise<void>(resolve => probe.close(() => resolve()));
  const url = "http://127.0.0.1:" + address.port;
  const server = fork(require.resolve("next/dist/bin/next"), ["start", "-H", "127.0.0.1", "-p", String(address.port)], {
    execArgv: [], windowsHide: true,
  });
  const stop = () => { server.kill(); };
  try {
    for (let attempt = 0; attempt < 100 && server.exitCode === null; attempt++) {
      const response = await fetch(url).catch(() => null);
      if (response?.ok) {
        await response.text();
        process.env.CLINIC_TEST_URL = url;
        return stop;
      }
      await new Promise(resolve => setTimeout(resolve, 150));
    }
    throw new Error("Unable to start Next.js production server");
  } catch (error) {
    stop();
    throw error;
  }
}
