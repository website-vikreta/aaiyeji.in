import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  async rewrites() {
    return [
      // Invitations: invites/index.ts lists them, app/invite/[slug] renders them (see lib/invites.ts).
      // Images and music: public/invite/{slug}/.
      { source: "/to-:slug/:lang*", destination: "/invite/:slug/:lang*" },
      // Private previews keep the same invite page under /preview/to-{slug}.
      { source: "/preview/to-:slug/:lang*", destination: "/invite/:slug/:lang*" },
    ];
  },
};

export default nextConfig;
