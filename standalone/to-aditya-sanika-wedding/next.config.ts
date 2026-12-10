import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/to-aditya-sanika-wedding",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
