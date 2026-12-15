import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/to-riya-arjun-wedding",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
