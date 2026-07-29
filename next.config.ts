import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export not used because we rely on client-side interactivity only;
  // the app has no server data-fetching, so `next build` produces a fully
  // static-friendly bundle that deploys on Vercel with zero configuration.
  reactStrictMode: true,
};

export default nextConfig;
