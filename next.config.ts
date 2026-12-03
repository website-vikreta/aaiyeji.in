import type { NextConfig } from "next";

/**
 * Client invitation sites are built from `standalone/` and written into
 * `public/`. Each one is served at its own aaiyeji.in/to-{bride}-{groom}-{event}
 * address, with an English version at /en.
 *
 * Rutika & Abhishek has separate Marathi and English builds. The eleven
 * prototype sites are single-language static exports, so /en serves the same
 * exported invitation as the root address.
 */
const bilingualInvitations = [
  "rutika-abhishek-wedding",
  "abhishek-rutika-wedding",
] as const;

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
      ...bilingualInvitations.flatMap((slug) => [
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
          destination: `/to-${slug}/en/index.html`,
        },
        {
          source: `/to-${slug}/en/`,
          destination: `/to-${slug}/en/index.html`,
        },
      ]),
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
    ];
  },
};

export default nextConfig;
