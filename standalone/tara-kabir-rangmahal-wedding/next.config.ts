import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/to-tara-kabir-rangmahal-wedding",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
