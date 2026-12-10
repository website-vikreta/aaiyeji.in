import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/to-aarohi-vihaan-wedding",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
