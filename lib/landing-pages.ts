/**
 * Occasion landing pages: aaiyeji.in/{slug}, rendered by app/(site)/[slug].
 * Each page answers one search ("wedding invitation website", "griha pravesh
 * invitation"...) with an answer-first lead that Google and AI assistants can
 * quote. Facts must match lib/pricing.ts, lib/faqs.ts and lib/occasions.ts;
 * never promise a design, price or turnaround the studio does not offer.
 */

import { getFaqs, type Faq } from "@/lib/faqs";
import { occasions, type Occasion } from "@/lib/occasions";

export interface LandingPoint {
  title: string;
  text: string;
}

export interface LandingPage {
  slug: string;
  occasionId: Occasion["id"];
  /** Short name for breadcrumbs, links and the enquiry form. */
  name: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  eyebrow: string;
  h1: string;
  /** Answer-first lead: what it is, what it costs, how fast. */
  lead: string;
  points: LandingPoint[];
  faqs: Faq[];
}

const madeToOrderPrice =
  "This occasion is made to order: packages start at ₹999, and we confirm the design, final price and timeline with you before you book.";

export const landingPages: LandingPage[] = [
  {
    slug: "wedding-invitation-website",
    occasionId: "wedding",
    name: "Wedding invitation website",
    metaTitle: "Wedding Invitation Website | Digital Wedding Invite from ₹999",
    metaDescription:
      "Wedding invitation websites for Indian weddings: every function, venue maps, RSVP and your language in one WhatsApp link. From ₹999, ready in 24 to 72 hours.",
    keywords: [
      "wedding invitation website",
      "digital wedding invitation",
      "online wedding invitation India",
      "WhatsApp wedding invitation",
      "wedding e-invite",
      "lagna patrika online",
      "shaadi card online",
    ],
    eyebrow: "Wedding invitations",
    h1: "Wedding invitation websites, made to share on WhatsApp.",
    lead: "Aaiyeji designs personalised wedding invitation websites: one link that opens your welcome, every function from haldi to reception, venue maps, a countdown and RSVP on any phone. Packages start at ₹999 and are delivered in 24 to 72 hours.",
    points: [
      {
        title: "Every function in one link",
        text: "Haldi, mehendi, sangeet, wedding and reception, each with its own date, time, description and venue (Signature and Royal).",
      },
      {
        title: "RSVP with guest count",
        text: "Know who is coming and how many. Royal adds an RSVP dashboard and export for the family.",
      },
      {
        title: "Your family’s language",
        text: "English plus one regional language such as Marathi, Hindi, Gujarati or Punjabi (Signature and Royal).",
      },
      {
        title: "A personal welcome for every family",
        text: "Royal includes up to 300 guest-family links, each opening with that family’s name.",
      },
      {
        title: "Venue maps and countdown",
        text: "Guests tap once for directions, and a live countdown builds up to the big day.",
      },
      {
        title: "Music only on tap",
        text: "A song you love plays only when a guest taps play. It never autoplays.",
      },
    ],
    faqs: [
      {
        id: "wedding-cost",
        q: "How much does a wedding invitation website cost?",
        a: "Essential is ₹999 (delivered in 24 hours), Signature is ₹1,999 (48 hours) and Royal is ₹3,999 (72 hours). The final quote and any applicable taxes are confirmed before booking.",
      },
      {
        id: "wedding-whatsapp",
        q: "Can we share the wedding invitation on WhatsApp?",
        a: "Yes. That is what it is made for. You send one link on WhatsApp, it shows a preview card, and guests open the invitation in their phone’s browser with no app or login.",
      },
      ...getFaqs(["functions", "rsvp", "languages", "family-links", "delivery", "live-after"]),
    ],
  },
  {
    slug: "engagement-invitation",
    occasionId: "engagement",
    name: "Engagement invitation",
    metaTitle: "Engagement Invitation Online | Roka & Sagai E-Invite",
    metaDescription:
      "Digital engagement, roka and sagai invitations: the ring ceremony details, venue map and RSVP in one link guests open on WhatsApp. From ₹999, ready in 24 to 72 hours.",
    keywords: [
      "engagement invitation online",
      "digital engagement invitation",
      "roka invitation",
      "sagai invitation card online",
      "ring ceremony invitation",
      "engagement e-invite WhatsApp",
    ],
    eyebrow: "Engagement, roka & sagai",
    h1: "Engagement invitations for the day two families come together.",
    lead: "Aaiyeji makes digital engagement, roka and sagai invitations: one link with the ceremony date, time, venue map and RSVP that guests open straight from WhatsApp. Packages start at ₹999 and are delivered in 24 to 72 hours.",
    points: [
      {
        title: "Both families, one welcome",
        text: "Names, the ceremony and a warm welcome from both families, on one page.",
      },
      {
        title: "Date, time and venue map",
        text: "Guests see when and where, and open directions with one tap.",
      },
      {
        title: "RSVP with guest count",
        text: "Plan the gathering knowing who is coming (Signature and Royal).",
      },
      {
        title: "In your language",
        text: "English plus one regional language such as Marathi, Hindi, Gujarati or Punjabi (Signature and Royal).",
      },
    ],
    faqs: [
      {
        id: "engagement-cost",
        q: "How much does an engagement invitation cost?",
        a: "Engagement invitations use the same packages as every Aaiyeji invitation: Essential ₹999, Signature ₹1,999 and Royal ₹3,999. The final quote is confirmed before booking.",
      },
      ...getFaqs(["how-guests-open", "rsvp", "languages", "delivery", "revisions"]),
    ],
  },
  {
    slug: "anniversary-invitation",
    occasionId: "anniversary",
    name: "Anniversary invitation",
    metaTitle: "Anniversary Invitation Website | Digital Anniversary Invite",
    metaDescription:
      "Digital anniversary invitations for silver, golden and milestone celebrations: the evening’s details, venue map and RSVP in one shareable link. From ₹999.",
    keywords: [
      "anniversary invitation online",
      "digital anniversary invitation",
      "25th anniversary invitation",
      "50th anniversary invitation",
      "anniversary party e-invite",
    ],
    eyebrow: "Anniversaries & milestones",
    h1: "Anniversary invitations that feel like the couple.",
    lead: "Aaiyeji designs anniversary invitation websites for the years worth celebrating: one link with the couple’s story, the evening’s schedule, venue map and RSVP, shared on WhatsApp. Packages start at ₹999 and are delivered in 24 to 72 hours.",
    points: [
      {
        title: "Their story, in their words",
        text: "A couple story and photo gallery to look back on the years together (Signature and Royal).",
      },
      {
        title: "The evening at a glance",
        text: "Date, time, venue and a one-tap map link for every guest.",
      },
      {
        title: "RSVP with guest count",
        text: "Know how many are coming before you finalise the evening (Signature and Royal).",
      },
      {
        title: "Music on tap",
        text: "The couple’s song, played only when a guest chooses to (Signature and Royal).",
      },
    ],
    faqs: [
      {
        id: "anniversary-cost",
        q: "How much does an anniversary invitation cost?",
        a: "Anniversary invitations use the standard packages: Essential ₹999, Signature ₹1,999 and Royal ₹3,999. The final quote is confirmed before booking.",
      },
      ...getFaqs(["what", "how-guests-open", "music", "delivery"]),
    ],
  },
  {
    slug: "griha-pravesh-invitation",
    occasionId: "housewarming",
    name: "Griha pravesh invitation",
    metaTitle: "Griha Pravesh Invitation Online | Housewarming E-Invite",
    metaDescription:
      "Digital griha pravesh and housewarming invitations with the puja schedule and your new address on a one-tap map. Made to order, shared on WhatsApp.",
    keywords: [
      "griha pravesh invitation",
      "griha pravesh invitation card online",
      "housewarming invitation online",
      "vastu shanti invitation",
      "griha pravesh e-invite WhatsApp",
    ],
    eyebrow: "Griha pravesh / housewarming",
    h1: "Griha pravesh invitations that bring guests to your new home.",
    lead: `Aaiyeji makes digital griha pravesh and housewarming invitations: one link with the puja schedule and your new home’s address on a map that opens on any phone. ${madeToOrderPrice}`,
    points: [
      {
        title: "The puja schedule",
        text: "Each ritual with its time, so family know when to arrive.",
      },
      {
        title: "Your new address, one tap away",
        text: "A map link that opens directions on any phone, so nobody gets lost on the way.",
      },
      {
        title: "Shared on WhatsApp",
        text: "One link with a preview card. Guests open it in the browser, no app needed.",
      },
      {
        title: "Designed around your ceremony",
        text: "Made to order: we design it around your family’s griha pravesh after hearing about it.",
      },
    ],
    faqs: [
      {
        id: "griha-pravesh-cost",
        q: "How much does a griha pravesh invitation cost?",
        a: madeToOrderPrice,
      },
      ...getFaqs(["how-guests-open", "languages", "other-occasions"]),
    ],
  },
  {
    slug: "baby-shower-invitation",
    occasionId: "baby-shower",
    name: "Baby shower invitation",
    metaTitle: "Godh Bharai & Baby Shower Invitation Online | Digital E-Invite",
    metaDescription:
      "Gentle digital godh bharai and baby shower invitations with soft colours, the day’s details and a map link, shared on WhatsApp. Made to order.",
    keywords: [
      "godh bharai invitation",
      "baby shower invitation online",
      "seemantham invitation",
      "digital baby shower invitation India",
      "dohale jevan invitation",
    ],
    eyebrow: "Godh bharai / baby shower",
    h1: "Godh bharai and baby shower invitations, soft and joyful.",
    lead: `Aaiyeji makes digital godh bharai and baby shower invitations for the mom-to-be and her circle: soft colours, the day’s details and a venue map in one WhatsApp link. ${madeToOrderPrice}`,
    points: [
      {
        title: "Gentle by design",
        text: "Soft colours and sweet details that suit the celebration.",
      },
      {
        title: "The day’s details",
        text: "Date, time, venue and a one-tap map link for every guest.",
      },
      {
        title: "In your language",
        text: "English plus a regional language your family speaks (Signature and Royal).",
      },
      {
        title: "Made to order",
        text: "We design it around your celebration, on enquiry.",
      },
    ],
    faqs: [
      {
        id: "baby-shower-cost",
        q: "How much does a baby shower invitation cost?",
        a: madeToOrderPrice,
      },
      ...getFaqs(["how-guests-open", "languages", "other-occasions"]),
    ],
  },
  {
    slug: "naamkaran-invitation",
    occasionId: "naamkaran",
    name: "Naamkaran invitation",
    metaTitle: "Naamkaran Invitation Online | Naming Ceremony E-Invite",
    metaDescription:
      "Digital naamkaran and naming ceremony invitations: introduce the little one’s name with a keepsake link the family will love revisiting. Made to order.",
    keywords: [
      "naamkaran invitation",
      "naming ceremony invitation online",
      "barsa invitation",
      "cradle ceremony invitation",
      "naamkaran e-invite WhatsApp",
    ],
    eyebrow: "Naamkaran / naming ceremony",
    h1: "Naamkaran invitations to introduce the little one’s name.",
    lead: `Aaiyeji makes digital naamkaran and naming ceremony invitations: a keepsake link with the ceremony details and venue map that the family will love revisiting. ${madeToOrderPrice}`,
    points: [
      {
        title: "A keepsake, not just a card",
        text: "The page stays live for 60 days, and the ₹299 per year add-on keeps it open as a keepsake.",
      },
      {
        title: "Ceremony details and map",
        text: "Date, time and a venue map that opens on any phone.",
      },
      {
        title: "Shared on WhatsApp",
        text: "One link with a preview card. No app, no login.",
      },
      {
        title: "Made to order",
        text: "We design it around your family’s ceremony, on enquiry.",
      },
    ],
    faqs: [
      {
        id: "naamkaran-cost",
        q: "How much does a naamkaran invitation cost?",
        a: madeToOrderPrice,
      },
      ...getFaqs(["how-guests-open", "live-after", "other-occasions"]),
    ],
  },
  {
    slug: "birthday-invitation",
    occasionId: "birthday",
    name: "Birthday invitation",
    metaTitle: "Birthday Invitation Website | First Birthday & Milestone E-Invite",
    metaDescription:
      "Digital invitations for first birthdays, 60th and 75th birthdays and family gatherings: details, venue map and RSVP in one WhatsApp link. Made to order.",
    keywords: [
      "birthday invitation online",
      "first birthday invitation",
      "60th birthday invitation",
      "75th birthday invitation",
      "digital birthday invitation India",
    ],
    eyebrow: "Milestone birthdays & gatherings",
    h1: "Birthday invitations for the milestones the whole family shows up for.",
    lead: `Aaiyeji makes digital invitations for first birthdays, golden jubilees and family gatherings: one link with the details, venue map and RSVP, shared on WhatsApp. ${madeToOrderPrice}`,
    points: [
      {
        title: "From first birthdays to jubilees",
        text: "One thoughtful link for the whole family, whatever the milestone.",
      },
      {
        title: "Details and venue map",
        text: "When, where and one-tap directions for every guest.",
      },
      {
        title: "Know who is coming",
        text: "RSVP with guest count, so planning the gathering is easier (Signature and Royal).",
      },
      {
        title: "Made to order",
        text: "We design it around your celebration, on enquiry.",
      },
    ],
    faqs: [
      {
        id: "birthday-cost",
        q: "How much does a birthday invitation cost?",
        a: madeToOrderPrice,
      },
      ...getFaqs(["how-guests-open", "rsvp", "other-occasions"]),
    ],
  },
];

export function getLandingPage(slug: string): LandingPage | undefined {
  return landingPages.find((p) => p.slug === slug);
}

export function getLandingPageForOccasion(occasionId: string): LandingPage | undefined {
  return landingPages.find((p) => p.occasionId === occasionId);
}

export function occasionTitle(page: LandingPage): string {
  return occasions.find((o) => o.id === page.occasionId)?.title ?? page.name;
}
