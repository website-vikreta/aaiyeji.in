import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  async rewrites() {
    // Invitations: invites/index.ts lists them, app/invite/[slug] renders them (see lib/invites.ts).
    // Images and music: public/invite/{slug}/.
    return [
      { source: "/to-:slug/:lang*", destination: "/invite/:slug/:lang*" },
    ];
  },
};

export default nextConfig;
