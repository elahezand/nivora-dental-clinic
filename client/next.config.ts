import type { NextConfig } from "next";

const config: NextConfig = {
  images: {
    imageSizes: [32, 48, 64, 96, 128, 256, 384, 512],
    qualities: [65, 75],
  },
  experimental: {
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
};

export default config;
