import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/to-aarav-meera-bollywood-wedding",
  trailingSlash: true,
  outputFileTracingRoot: path.resolve(__dirname),
  images: { unoptimized: true },
};

export default nextConfig;
