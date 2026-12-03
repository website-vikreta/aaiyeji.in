import type { NextConfig } from "next";

/**
 * The eleven client-style prototype sites are static exports under
 * `public/to-{slug}/`. Their specific rewrites must run before the
 * data-driven invitation catch-all so `/to-{slug}` and `/to-{slug}/en`
 * continue to serve the exported prototype.
 */
const prototypeInvitations = [
  "ananya-kabir-wedding",
  "ananya-vivaan-wedding",
  "meera-kabir-wedding",
  "meera-karthik-wedding",
  "naina-aditya-wedding",
  "saee-atharva-wedding",
  "swanandi-aarav-wedding",
  "aarohi-arjun-wedding",
  "kiara-rohan-wedding",
  "kiara-rohan-jaipur-wedding",
  "aarya-siddharth-wedding",
] as const;

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  async rewrites() {
    return [
      ...prototypeInvitations.flatMap((slug) => [
        {
          source: `/to-${slug}`,
          destination: `/to-${slug}/index.html`,
        },
        {
          source: `/to-${slug}/`,
          destination: `/to-${slug}/index.html`,
        },
        {
          source: `/to-${slug}/en`,
          destination: `/to-${slug}/index.html`,
        },
        {
          source: `/to-${slug}/en/`,
          destination: `/to-${slug}/index.html`,
        },
      ]),
      // Invitations: invites/index.ts lists them, app/invite/[slug] renders them (see lib/invites.ts).
      // Images and music: public/invite/{slug}/.
      { source: "/to-:slug/:lang*", destination: "/invite/:slug/:lang*" },
    ];
  },
};

export default nextConfig;
