import type { InviteText } from "@/templates/types";

export const DEMO_SLUGS = [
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
  "ragi-saurabh-wedding",
] as const;

export type DemoSlug = (typeof DEMO_SLUGS)[number];

/** One of the thirteen demo invitations. The design is a full page, not a text template. */
export type DemoInvite = {
  template: "demo";
  demo: DemoSlug;
  /** Inlined by app/invite/[slug]/layout.tsx. */
  css: string;
  /** Classes the original demo layout applied to <html>/<body>. */
  htmlClassName?: string;
  bodyClassName?: string;
  /** Any remote font stylesheet the original page used. */
  fontLinks?: string[];
  themeColor: string;
  /** Canonical page path for previews served under /preview (defaults to /to-{slug}). */
  canonical?: string;
  icon: string;
  langs: { en: InviteText };
};
