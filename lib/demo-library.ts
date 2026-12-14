/**
 * The public demo library - every invitation experience Aaiyeji can show.
 * Template demos come from lib/invitation-demos.ts; the Rutika & Abhishek
 * site is the real client build served at /to-rutika-abhishek-wedding.
 * The forty-three demo invitations are standalone apps (standalone/{slug}), built
 * into public/to-{slug} and served by the rewrites in next.config.ts.
 */

import { invitationDemos, getMainEvent, type DemoTheme } from "./invitation-demos";
import { formatLongDate } from "./utils";
import { clientSites } from "@/lib/client-sites";

export { clientSites };
export type { ClientSite } from "@/lib/client-sites";

export interface DemoSite {
  slug: string;
  theme: DemoTheme;
  styleName: string;
  couple: string;
  dateLabel: string;
  venue: string;
  description: string;
  href: string;
  languages: string;
  features: string[];
  badge: string;
}

export const templateDemoSites: DemoSite[] = invitationDemos.map((demo, index) => {
  const mainEvent = getMainEvent(demo);
  return {
    slug: demo.slug,
    theme: demo.theme,
    styleName: demo.styleName,
    couple: demo.couple.names,
    dateLabel: formatLongDate(mainEvent.dateISO),
    venue: demo.venue.name,
    description: demo.styleDescription,
    href: `/demo/${demo.slug}`,
    languages: demo.greeting.regional
      ? `English + ${demo.greeting.languageLabel}`
      : "English",
    features: [
      `${demo.events.length} functions`,
      "Live countdown",
      "RSVP demo",
      "Add to calendar",
    ],
    badge: `Sample 0${index + 1}`,
  };
});

export const rutikaSite = {
  slug: "rutika-abhishek-wedding",
  styleName: "The Wedding",
  couple: "Rutika & Abhishek",
  dateLabel: "27 December 2026",
  venue: "Star Lawns, Bhusawal",
  description:
    "A sealed envelope, a bilingual welcome, the family blessings, the wedding day and the venue, all in one link the couple shared with their guests. This is the Aaiyeji experience at its most personal.",
  href: "/to-rutika-abhishek-wedding/en",
  marathiHref: "/to-rutika-abhishek-wedding",
  pathLabel: "aaiyeji.in/to-rutika-abhishek-wedding/en",
  pathLabelMarathi: "aaiyeji.in/to-rutika-abhishek-wedding",
  image: "/to-rutika-abhishek-wedding/images/og-cover-en.webp",
  imageAlt:
    "Rutika and Abhishek walking hand in hand towards a marigold-covered mandap at Star Lawns, Bhusawal",
  gallery: [
    {
      src: "/to-rutika-abhishek-wedding/images/02-hero-feet-720.webp",
      alt: "The couple’s feet and anklets beside a brass bowl of rose petals",
    },
    {
      src: "/to-rutika-abhishek-wedding/images/05-mandap-sunset-720.webp",
      alt: "The wedding mandap glowing at sunset",
    },
    {
      src: "/to-rutika-abhishek-wedding/images/07-venue-lawns-720.webp",
      alt: "The lawns at Star Lawns, Bhusawal",
    },
  ],
  features: ["Marathi + English", "Envelope reveal", "Venue map", "Background music"],
};

/** Every demo link; /demo and the sitemap use the full library. */
export const allDemoLinks = [
  ...templateDemoSites.map((demo) => ({
    label: demo.styleName,
    href: demo.href,
    note: demo.couple,
  })),
  {
    label: rutikaSite.styleName,
    href: rutikaSite.href,
    note: rutikaSite.couple,
  },
  ...clientSites.map((demo) => ({
    label: demo.styleName,
    href: demo.href,
    note: demo.couple,
  })),
];

/** Featured and newest demos, keeping the footer compact; /demo lists all. */
export const footerDemoLinks = [...allDemoLinks.slice(0, 4), ...allDemoLinks.slice(-4)];
