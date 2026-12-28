import { mkdir, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import next from "next";
import lighthouse from "lighthouse";
import desktop from "lighthouse/core/config/desktop-config.js";
import { launch } from "chrome-launcher";

const app = next({ dev: false, hostname: "127.0.0.1" });
await app.prepare();
const server = createServer(app.getRequestHandler());
await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
try {
  await mkdir(".lighthouse", { recursive: true });
  const url = "http://127.0.0.1:" + server.address().port + "/";
  for (const mode of ["mobile", "desktop"]) {
    const chrome = await launch({ chromeFlags: ["--headless=new", "--disable-extensions", "--no-first-run"] });
    try {
      const { lhr, report } = await lighthouse(url, {
        port: chrome.port, output: "html", onlyCategories: ["performance", "accessibility"],
      }, mode === "desktop" ? desktop : undefined);
      await writeFile(".lighthouse/" + mode + ".html", report);
      await writeFile(".lighthouse/" + mode + ".json", JSON.stringify(lhr));
      console.log(mode, lhr.categories.performance.score, lhr.categories.accessibility.score);
      for (const name of ["largest-contentful-paint", "cumulative-layout-shift", "total-blocking-time", "first-contentful-paint"]) {
        console.log(name, lhr.audits[name].numericValue);
      }
      console.log("accessibility", lhr.categories.accessibility.auditRefs.filter(a => lhr.audits[a.id].score === 0).map(a => a.id));
    } finally {
      await chrome.kill();
    }
  }
} finally {
  server.close();
  await app.close();
}
