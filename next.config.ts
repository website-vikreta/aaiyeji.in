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
      // Groom-first variant (source: standalone/abhishek-rutika-wedding)
      {
        source: "/to-abhishek-rutika-wedding",
        destination: "/to-abhishek-rutika-wedding/index.html",
      },
      {
        source: "/to-abhishek-rutika-wedding/en",
        destination: "/to-abhishek-rutika-wedding/en/index.html",
      },
      // Bride-first invitation, Hindi default + English at /en (source: standalone/vaishali-dhaval-wedding)
      {
        source: "/to-vaishali-dhaval-wedding",
        destination: "/to-vaishali-dhaval-wedding/index.html",
      },
      {
        source: "/to-vaishali-dhaval-wedding/en",
        destination: "/to-vaishali-dhaval-wedding/en/index.html",
      },
    ];
  },
};

export default nextConfig;
