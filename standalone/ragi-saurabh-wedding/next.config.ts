import type { NextConfig } from "next";

// Static export, served by the aaiyeji Next app from public/preview/to-ragi-saurabh-wedding
// (/preview/to-ragi-saurabh-wedding, plus /to-ragi-saurabh-wedding, via rewrites in its next.config.ts).
const nextConfig: NextConfig = {
  output: "export",
  basePath: "/preview/to-ragi-saurabh-wedding",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
