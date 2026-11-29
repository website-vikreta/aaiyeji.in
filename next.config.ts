import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  async rewrites() {
    // Standalone Vite build lives in public/to-rutika-abhishek-wedding (Marathi default, English at /en)
    // (source: standalone/rutika-abhishek-wedding)
    return [
      {
        source: "/to-rutika-abhishek-wedding",
        destination: "/to-rutika-abhishek-wedding/index.html",
      },
      {
        source: "/to-rutika-abhishek-wedding/en",
        destination: "/to-rutika-abhishek-wedding/en/index.html",
      },
    ];
  },
};

export default nextConfig;
