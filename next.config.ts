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
  "ajinkya-sakshi-wedding",
  "rutika-devang-wedding",
];

// Invites with their own generated language pages (index.html, mr/index.html, en/index.html)
const languageRouteInvites = ["aditya-sayali-wedding"];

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
  "pruthviraj-tejal-wedding",
  "aarav-ananya-wedding",
  "vineeta-paresh-wedding",
  "ira-arjun-wedding",
  "aaradhya-devansh-wedding",
  "rohan-ananya-wedding",
  "aarav-kiara-wedding",
  "ananya-karthik-wedding",
  "aarohi-vihaan-wedding",
  "riya-arjun-wedding",
  "ananya-devdatta-wedding",
  "shambhavi-aditya-wedding",
  "tara-kabir-wedding",
  "meera-siddharth-kerala-wedding",
  "diya-rohan-wedding",
  "kavita-aarav-wedding",
  "abhishek-kanika-wedding",
  "kritika-rohan-jaipur-wedding",
  "kritika-rohan-luxury-wedding",
  "aarav-tanvi-wedding",
  "ira-kabir-wedding",
  "meher-zorawar-wedding",
  "meera-siddharth-pune-wedding",
  "tara-kabir-rangmahal-wedding",
  "ananya-aarav-wedding",
  "aditya-sanika-wedding",
  "aarav-meera-rajbagh-wedding",
  "kabir-ananya-delhi-wedding",
  "arjun-nila-wedding",
  "aarav-meera-wedding",
  "khushbu-jitesh-wedding",
  "dhurya-jawal",
  "raghav-dhani-wedding",
  "sakshi-nikhil-wedding",
];

// Netlify serves each invite at the URL with a trailing slash and redirects the one without it.
// Name that final URL as canonical, so search engines see one address per invite. The /en copies made
// below inherit it. Noindex (real client) invites are left alone. Safe to run again: it only fills gaps.
const setCanonical = (dir: string, canonical: string) => {
  const file = path.join(process.cwd(), "public", dir, "index.html");
  if (!fs.existsSync(file)) return;
  const html = fs.readFileSync(file, "utf8");
  if (/<meta[^>]+robots[^>]+noindex/i.test(html)) return;
  const url = `https://aaiyeji.in/${canonical}`;
  const next = html.includes('rel="canonical"')
    ? html.replaceAll(`${url}"`, `${url}/"`).replaceAll(`${url}\\"`, `${url}/\\"`)
    : html.replace("</head>", `<link rel="canonical" href="${url}/"/></head>`);
  if (next !== html) fs.writeFileSync(file, next);
};
for (const slug of singlePageInvites) setCanonical(`to-${slug}`, `to-${slug}`);
for (const slug of languageRouteInvites) {
  setCanonical(`to-${slug}`, `to-${slug}`);
  setCanonical(`to-${slug}/mr`, `to-${slug}`); // same page as the default
  setCanonical(`to-${slug}/en`, `to-${slug}/en`);
}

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

// Static exports share one root <html lang>. Correct the pre-rendered language
// route files so crawlers and no-JS visitors get the right document language.
for (const slug of languageRouteInvites) {
  for (const lang of ["en", "mr"]) {
    const file = path.join(process.cwd(), "public", `to-${slug}`, lang, "index.html");
    if (!fs.existsSync(file)) continue;
    const html = fs.readFileSync(file, "utf8").replace(/<html lang="[^"]*"/, `<html lang="${lang}"`);
    fs.writeFileSync(file, html);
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
  async headers() {
    if ((process.env.CONTEXT || process.env.VERCEL_ENV || "") === "production") return [];
    return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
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
      ...languageRouteInvites.flatMap((slug) => [
        ...page(`/to-${slug}`, `/to-${slug}/index.html`),
        ...page(`/to-${slug}/en`, `/to-${slug}/en/index.html`),
        ...page(`/to-${slug}/mr`, `/to-${slug}/mr/index.html`),
      ]),
      ...singlePageInvites.flatMap((slug) => [
        ...page(`/to-${slug}`, `/to-${slug}/index.html`),
        ...page(`/to-${slug}/en`, `/to-${slug}/index.html`),
      ]),
      ...page("/to-sakshi-nikhil-wedding/hi", "/to-sakshi-nikhil-wedding/index.html"),
      // Private preview (Next static export with basePath /preview/to-ragi-saurabh-wedding)
      ...page("/preview/to-ragi-saurabh-wedding", "/preview/to-ragi-saurabh-wedding/index.html"),
      ...page("/preview/to-ragi-saurabh-wedding/en", "/preview/to-ragi-saurabh-wedding/index.html"),
      // Private preview with a paywall for a prospect (Vite build from standalone/chandni-mitesh-wedding)
      ...page("/preview/to-chandni-mitesh-wedding", "/preview/to-chandni-mitesh-wedding/index.html"),
      ...page("/preview/to-chandni-mitesh-wedding/en", "/preview/to-chandni-mitesh-wedding/en/index.html"),
      ...page("/to-ragi-saurabh-wedding", "/preview/to-ragi-saurabh-wedding/index.html"),
      ...page("/to-ragi-saurabh-wedding/en", "/preview/to-ragi-saurabh-wedding/index.html"),
    ];
  },
};

export default nextConfig;
