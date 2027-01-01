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
  "ishani-aryaman-wedding",
  "pruthviraj-tejal-wedding",
  "nitiraj-pooja-wedding",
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
  "sodi-roshan-wedding",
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
  "nikhil-sakshi-wedding",
  "elena-julian-wedding",
  "ranveer-meher-wedding",
  "vivaan-aanya-wedding",
  "kian-zara-wedding",
  "rukmini-aritra-wedding",
  "simran-arjun-wedding",
  "ananya-devansh-wedding",
  "aadhya-arjun-wedding",
  "meera-aarav-wedding",
  "rhea-kabir-wedding",
  "tara-ishaan-wedding",
  "aarav-meera-bollywood-wedding",
  "aarav-meera-express-wedding",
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

// Standalone invites live in public/ and bypass app/(site)/layout.tsx (and often
// Next middleware on Netlify's CDN), so inject Clarity directly into their built
// HTML on production builds only. Non-production runs strip any previous block so
// local dev stays clean and git diffs stay empty.
const deployContext = process.env.CONTEXT || process.env.VERCEL_ENV || "";
const rawClarityId = (process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID ?? "").trim();
const validClarityId =
  deployContext === "production" && /^[A-Z0-9]+$/i.test(rawClarityId) ? rawClarityId : "";
const clarityBlockRe = /<!-- aaiyeji-clarity -->[\s\S]*?<!-- \/aaiyeji-clarity -->/g;
const claritySnippet = validClarityId
  ? `<!-- aaiyeji-clarity --><script id="microsoft-clarity">(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window, document, "clarity", "script", "${validClarityId}");</script><!-- /aaiyeji-clarity -->`
  : "";

const inviteDirs = [
  ...twoLanguageInvites,
  ...languageRouteInvites,
  ...singlePageInvites,
].map((slug) => `to-${slug}`);
inviteDirs.push("preview/to-ragi-saurabh-wedding", "preview/to-chandni-mitesh-wedding");

for (const dirName of inviteDirs) {
  for (const rel of [
    "index.html",
    "en/index.html",
    "mr/index.html",
    "hi/index.html",
    "bn/index.html",
    "reception/index.html",
    "reception/en/index.html",
  ]) {
    const file = path.join(process.cwd(), "public", dirName, rel);
    if (!fs.existsSync(file)) continue;
    const html = fs.readFileSync(file, "utf8");
    const cleaned = html.replace(clarityBlockRe, "");
    const nextHtml = claritySnippet ? cleaned.replace(/<\/head>/i, `${claritySnippet}</head>`) : cleaned;
    if (nextHtml !== html) fs.writeFileSync(file, nextHtml);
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
      // Keep previously shared /to-sakshi-nikhil-wedding links working after swapping to groom-first slug.
      { source: "/to-sakshi-nikhil-wedding", destination: "/to-nikhil-sakshi-wedding", permanent: false },
      { source: "/to-sakshi-nikhil-wedding/:path*", destination: "/to-nikhil-sakshi-wedding/:path*", permanent: false },
      { source: "/demo/sakshi-nikhil", destination: "/demo/nikhil-sakshi", permanent: false },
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
      ...page("/to-nikhil-sakshi-wedding/hi", "/to-nikhil-sakshi-wedding/index.html"),
      ...page("/to-rukmini-aritra-wedding/bn", "/to-rukmini-aritra-wedding/bn/index.html"),
      ...page("/to-nitiraj-pooja-wedding/reception", "/to-nitiraj-pooja-wedding/reception/index.html"),
      ...page("/to-nitiraj-pooja-wedding/reception/en", "/to-nitiraj-pooja-wedding/reception/en/index.html"),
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
