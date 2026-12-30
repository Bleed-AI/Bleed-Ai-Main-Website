import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // A check build that leaves out/ alone: NEXT_DIST=.next-check npx next build
  distDir: process.env.NEXT_DIST || ".next",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;
