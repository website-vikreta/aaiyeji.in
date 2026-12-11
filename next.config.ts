import type { NextConfig } from "next";

// Every invitation is a standalone app in standalone/{slug}, built into public/to-{slug}
// (see README). These rewrites serve its static pages at the public URLs.

// Hindi/Marathi default page + English at /en (Vite builds: index.html and en/index.html)
const twoLanguageInvites = ["rutika-abhishek-wedding", "abhishek-rutika-wedding", "dhaval-vaishali-wedding"];

// One page that serves both /to-{slug} and the /en link (Next static exports and Vite builds)
const singlePageInvites = [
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
  "chintan-aishwarya-wedding",
];

const page = (source: string, destination: string) => [
  { source, destination },
  { source: `${source}/`, destination },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  // The design list moved from /demo to /designs; old links and Google keep working.
  async redirects() {
    return [{ source: "/demo", destination: "/designs", permanent: true }];
  },
  async rewrites() {
    return [
      ...twoLanguageInvites.flatMap((slug) => [
        ...page(`/to-${slug}`, `/to-${slug}/index.html`),
        ...page(`/to-${slug}/en`, `/to-${slug}/en/index.html`),
      ]),
      ...singlePageInvites.flatMap((slug) => [
        ...page(`/to-${slug}`, `/to-${slug}/index.html`),
        ...page(`/to-${slug}/en`, `/to-${slug}/index.html`),
      ]),
      // Private preview (Next static export with basePath /preview/to-ragi-saurabh-wedding)
      ...page("/preview/to-ragi-saurabh-wedding", "/preview/to-ragi-saurabh-wedding/index.html"),
      ...page("/preview/to-ragi-saurabh-wedding/en", "/preview/to-ragi-saurabh-wedding/index.html"),
      ...page("/to-ragi-saurabh-wedding", "/preview/to-ragi-saurabh-wedding/index.html"),
      ...page("/to-ragi-saurabh-wedding/en", "/preview/to-ragi-saurabh-wedding/index.html"),
    ];
  },
};

export default nextConfig;
