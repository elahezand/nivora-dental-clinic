import type { NextConfig } from "next";

const config: NextConfig = {
  async rewrites() {
    const base = (process.env.API_URL ?? "http://127.0.0.1:5000/api").replace(/\/+$/, "");
    return [{ source: "/api/:path*", destination: base + "/:path*" }];
  },
  images: {
    imageSizes: [32, 48, 64, 96, 128, 256, 384, 512],
    qualities: [65, 75],
  },
  experimental: {
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
};

export default config;
