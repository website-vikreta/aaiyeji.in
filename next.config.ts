import fs from "node:fs";
import path from "node:path";
import type { NextConfig } from "next";

// Every invitation is a standalone app in standalone/{slug}, built into public/to-{slug}
// (see README). These rewrites serve its static pages at the public URLs.

// Hindi/Marathi default page + English at /en (Vite builds: index.html and en/index.html)
const twoLanguageInvites = [
  "rutika-abhishek-wedding",
  "abhishek-rutika-wedding",
  "dhaval-vaishali-wedding",
  "leena-vijay-wedding",
  "vishal-bhakti-wedding",
];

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
  "khushbu-jitesh-wedding",
];

// Netlify serves /public straight from its CDN and can skip Next rewrites that
// point at static files. Mirror the single-page invites' index.html into
// their /en folder so those URLs resolve as real static pages everywhere.
// Two-language invites already ship an en/index.html, so they are skipped.
for (const dirName of [
  ...singlePageInvites.map((slug) => `to-${slug}`),
  "preview/to-ragi-saurabh-wedding",
]) {
  const dir = path.join(process.cwd(), "public", dirName);
  const source = path.join(dir, "index.html");
  const target = path.join(dir, "en", "index.html");
  if (fs.existsSync(source)) {
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.copyFileSync(source, target);
  }
}

const page = (source: string, destination: string) => [
  { source, destination },
  { source: `${source}/`, destination },
];

const nextConfig: NextConfig = {
  // Which deploy this build is for, baked in at build time: "production" only on the production branch
  // (Netlify CONTEXT; VERCEL_ENV kept as a fallback). Analytics load only when it is "production".
  env: { DEPLOY_CONTEXT: process.env.CONTEXT || process.env.VERCEL_ENV || "" },
  poweredByHeader: false,
  reactStrictMode: true,
  async redirects() {
    return [
      // the Leena & Vijay invite is back on its first slug (bride first); keep the short-lived /to-vijay-leena-wedding links working.
      // 307 (not 308), so browsers never cache a redirect that points the other way.
      { source: "/to-vijay-leena-wedding", destination: "/to-leena-vijay-wedding", permanent: false },
      { source: "/to-vijay-leena-wedding/:path*", destination: "/to-leena-vijay-wedding/:path*", permanent: false },
    ];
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
