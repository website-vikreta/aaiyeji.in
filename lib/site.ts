import { siteConfig } from "@/lib/site-config";

// Contact details come only from env, through lib/site-config.ts. Never hardcode a number.
const whatsapp = siteConfig.whatsappNumber;
export const email = siteConfig.contactEmail;

/** wa.me link with a prefilled message, or the contact section when no number is set. */
export function whatsappHref(message = "Hi Aaiyeji! I'd like an invitation website.") {
  return whatsapp ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}` : "#contact";
}

export const nav = [
  { label: "Designs", href: "/demo" },
  { label: "Pricing", href: "/pricing" },
  { label: "How it works", href: "/how-it-works" },
  { label: "Features", href: "/features" },
  { label: "Contact", href: "/contact" },
  { label: "Careers", href: "/careers" },
];

export type PickField = "names" | "package" | "design";
const PICK = "aaiyeji:pick";

/** Prefill the enquiry form from anywhere on the page (package or design buttons). */
export function pick(field: PickField, value: string) {
  window.dispatchEvent(new CustomEvent(PICK, { detail: { field, value } }));
}

/** Open the enquiry dialog, prefilling any fields given. */
export function openEnquiry(prefill: Partial<Record<PickField, string>> = {}) {
  for (const [f, v] of Object.entries(prefill)) if (v) pick(f as PickField, v);
  window.dispatchEvent(new Event("aaiyeji:open"));
}

/** "khushbu-jitesh" from "/to-khushbu-jitesh-wedding/en/". */
export const inviteSlug = (href: string) => href.match(/^\/(?:preview\/)?to-([a-z0-9-]+?)(?:-wedding)?(?:\/|$)/i)?.[1];

const DEMO = "aaiyeji:demo";

/** Show a live invite in the phone popup (DemoDialog) instead of opening its URL. */
export function openDemo(href: string) {
  window.dispatchEvent(new CustomEvent(DEMO, { detail: href }));
}

export function onOpenDemo(cb: (href: string) => void) {
  const h = (e: Event) => cb((e as CustomEvent<string>).detail);
  window.addEventListener(DEMO, h);
  return () => window.removeEventListener(DEMO, h);
}

export function onPick(cb: (field: PickField, value: string) => void) {
  const h = (e: Event) => {
    const { field, value } = (e as CustomEvent<{ field: PickField; value: string }>).detail;
    cb(field, value);
  };
  window.addEventListener(PICK, h);
  return () => window.removeEventListener(PICK, h);
}

export const whatsappDisplay = siteConfig.whatsappDisplay;
export const instagramUrl = siteConfig.instagramUrl;
export const youtubeUrl = siteConfig.youtubeUrl;

/** Section links (#x) jump back to the homepage from other pages; page links (/x) stay as they are. */
export const navHref = (href: string, base = "") => (href.startsWith("#") ? base + href : href);
