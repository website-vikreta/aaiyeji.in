import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/to-aditya-sayali-wedding",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
