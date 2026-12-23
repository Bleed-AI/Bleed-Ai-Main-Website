import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // local checks build beside a running dev server: NEXT_DIST=.next-check npx next build. Vercel leaves it unset.
  ...(process.env.NEXT_DIST ? { distDir: process.env.NEXT_DIST } : {}),
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;
