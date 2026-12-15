import { getFaqs, type Faq } from "@/lib/faqs";

export interface GuideSection {
  heading: string;
  body: string;
  bullets?: string[];
}

export interface Guide {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  eyebrow: string;
  lead: string;
  readTime: string;
  sections: GuideSection[];
  relatedLinks: { label: string; href: string }[];
  faqs: Faq[];
}

export const guides: Guide[] = [
  {
    slug: "how-to-send-wedding-invite-on-whatsapp",
    title: "How to Send a Digital Wedding Invite on WhatsApp (With Maps & RSVP)",
    metaTitle: "How to Send a Wedding Invite on WhatsApp | E-Invite & Map Guide",
    metaDescription:
      "Step-by-step guide to sending an Indian digital wedding invite on WhatsApp: save the date, Google Maps pin, RSVP reply card, QR code for printed cards and checklist.",
    keywords: [
      "how to invite for wedding in whatsapp",
      "how to make e invite for wedding",
      "how to send e invite for wedding",
      "wedding invite map",
      "wedding invite reply card",
      "wedding invite qr code website",
      "wedding invite checklist",
    ],
    eyebrow: "WhatsApp invite guide",
    lead: "The cleanest way to invite guests on WhatsApp is a short personal message paired with one mobile-friendly wedding website link. Guests see a preview card, tap once for haldi-to-reception timings, open Google Maps directions and submit their RSVP without downloading a heavy PDF.",
    readTime: "4 min read",
    sections: [
      {
        heading: "1. Replace multi-page PDFs with one shareable link",
        body: "Large PDFs blur on small screens, take time to download on mobile data and go stale if a ceremony timing changes. A personalised wedding website loads in seconds in any phone browser, lets you update timings anytime and shows a rich preview card inside WhatsApp.",
        bullets: [
          "Works on WhatsApp, SMS, email and Instagram DMs with no app install.",
          "Shows a custom preview image and title when shared on WhatsApp.",
          "Lets guests save dates and open venue directions in one tap.",
        ],
      },
      {
        heading: "2. What to include before you send (Wedding invite checklist)",
        body: "Whether you are sharing a save the date months ahead or the full wedding invitation three weeks before, check that every guest can answer four questions in seconds:",
        bullets: [
          "Who is getting married and which families are hosting.",
          "Every function's date, time and attire note (haldi, mehendi, sangeet, wedding, reception).",
          "A Google Maps venue pin for each location so outstation guests never get lost.",
          "An integrated RSVP reply card to collect headcounts cleanly.",
        ],
      },
      {
        heading: "3. Adding a QR code on printed cards for elders",
        body: "Many Indian families still print a few physical cards for elders and close relatives. Put a QR code on your printed card that opens your Aaiyeji invitation website so guests can scan once for live venue directions, family updates and RSVP.",
      },
      {
        heading: "4. Sending different views to different guest groups",
        body: "Not every colleague needs the family haldi schedule, and close relatives appreciate a warm personal greeting. With Royal's personalised guest-family links, each family opens the invite with their own name on the welcome screen.",
      },
    ],
    relatedLinks: [
      { label: "Copy WhatsApp invite messages", href: "/wedding-invite-wording" },
      { label: "Wedding invitation websites (from ₹999)", href: "/wedding-invitation-website" },
      { label: "Open live wedding demos", href: "/demo" },
    ],
    faqs: [
      {
        id: "guide-wa-app",
        q: "Do guests need an app or login to open a WhatsApp wedding link?",
        a: "No. They tap the link in WhatsApp and the invitation opens directly in Chrome, Safari or their phone's default browser.",
      },
      {
        id: "guide-wa-changes",
        q: "Can we update a venue time or map link after sending it on WhatsApp?",
        a: "Yes. Because guests open a live webpage rather than a static PDF, any timing or venue fix reflects immediately on the same link.",
      },
      ...getFaqs(["rsvp", "family-links", "delivery"]),
    ],
  },
  {
    slug: "digital-wedding-website-vs-video-invite",
    title: "Digital Wedding Website vs Video Invite vs Canva PDF: What Works Best?",
    metaTitle: "Wedding Website vs Video Invite vs PDF | Best Indian E-Invite",
    metaDescription:
      "Compare a digital wedding invitation website, an e-invite video and a Canva PDF for Indian weddings: cost, WhatsApp sharing, Google Maps, RSVP and regional languages.",
    keywords: [
      "e invite video for wedding",
      "best e invite for wedding",
      "canva wedding e invite",
      "digital wedding invite free",
      "wedding e invite website",
    ],
    eyebrow: "Format comparison",
    lead: "Video e-invites look festive for 30 seconds, and free Canva PDFs work for a quick save the date, but neither gives guests clickable Google Maps, live schedule updates, regional language toggles or an RSVP form. A digital wedding website combines beauty with everyday utility from ₹999.",
    readTime: "4 min read",
    sections: [
      {
        heading: "Where video invites fall short for guests",
        body: "When an aunt or friend wants to check the sangeet timing or venue address on the morning of the wedding, scrubbing through a 45-second MP4 video in WhatsApp chat is frustrating. Videos also cannot hold clickable Google Maps links or an RSVP form, and fixing one typo means re-rendering the entire file.",
      },
      {
        heading: "Where free Canva templates hit limits",
        body: "Free templates are built for static A4 or 9:16 images. Once you have 4 to 5 Indian wedding functions, bilingual text (like Marathi + English) and 2 venue locations, text turns tiny on phone screens and links inside PDFs often break inside WhatsApp previews.",
      },
      {
        heading: "Why a dedicated wedding invitation website wins",
        body: "An invitation website adapts cleanly to every mobile screen and keeps every practical detail one tap away:",
        bullets: [
          "Clickable Google Maps pins for every venue.",
          "Built-in RSVP with guest count so families do not chase replies.",
          "English plus a regional language toggle (Marathi, Hindi, Gujarati, Punjabi).",
          "Music that plays only when the guest taps play, never loud autoplay.",
          "Ready in 24 to 72 hours starting at ₹999, designed for you by a studio.",
        ],
      },
    ],
    relatedLinks: [
      { label: "See packages & pricing", href: "/pricing" },
      { label: "Explore 13 live wedding designs", href: "/demo" },
      { label: "How to send your invite on WhatsApp", href: "/guides/how-to-send-wedding-invite-on-whatsapp" },
    ],
    faqs: [
      {
        id: "vs-cost",
        q: "Is a wedding invitation website much costlier than a video invite?",
        a: "No. Custom video invites in India commonly cost ₹1,500 to ₹5,000, while an Aaiyeji invitation website starts at ₹999 (Essential), with multi-function Signature at ₹1,999 and Royal at ₹3,999.",
      },
      ...getFaqs(["what", "delivery", "revisions"]),
    ],
  },
  {
    slug: "how-to-invite-foreign-guests-indian-wedding",
    title: "How to Invite International & Foreign Guests to an Indian Wedding",
    metaTitle: "How to Invite Foreign Guests to an Indian Wedding | Digital Guide",
    metaDescription:
      "Practical guide to inviting international friends and foreign guests to an Indian wedding: explaining rituals, dress codes, travel maps, RSVP and bilingual links.",
    keywords: [
      "how to invite foreigners in indian wedding",
      "invite foreigners to wedding",
      "indian wedding invitation for international guests",
      "nri wedding invitation website",
    ],
    eyebrow: "International guests",
    lead: "International friends love attending Indian weddings, but multi-day rituals, dress codes and unfamiliar venues can feel overwhelming on a single card. A digital wedding invitation website gives foreign guests clear ceremony explanations, attire suggestions, Google Maps pins and easy online RSVP in one link.",
    readTime: "3 min read",
    sections: [
      {
        heading: "Explain each ceremony in two friendly lines",
        body: "Terms like haldi, mehendi, sangeet, baraat and pheras are second nature to family, but first-time guests appreciate knowing what happens and how long it lasts. Add a short 1–2 sentence note under each ceremony card.",
      },
      {
        heading: "Share clear attire notes & colour swatches",
        body: "Tell international guests what to wear for each function (for example, yellow or floral for haldi, festive Indian or cocktail wear for sangeet, traditional for the ceremony) so they pack confidently before flying in.",
      },
      {
        heading: "Make travel, maps and RSVP effortless across time zones",
        body: "No international postage delays, no WhatsApp attachments lost in email:",
        bullets: [
          "Instant browser link that opens on any phone or laptop worldwide.",
          "One-tap Google Maps directions to the hotel, temple or palace venue.",
          "Online RSVP so guests confirm flights and headcounts weeks ahead.",
        ],
      },
    ],
    relatedLinks: [
      { label: "Royal & destination wedding invites", href: "/rajasthani-wedding-invitation" },
      { label: "Copy formal English invite wording", href: "/wedding-invite-wording" },
      { label: "See live demos", href: "/demo" },
    ],
    faqs: [
      {
        id: "foreign-open",
        q: "Will guests outside India be able to open an Aaiyeji invitation link?",
        a: "Yes. Every Aaiyeji website is hosted globally and opens instantly in any mobile or desktop browser in the US, UK, Europe, Singapore or the Middle East.",
      },
      ...getFaqs(["functions", "rsvp", "languages"]),
    ],
  },
  {
    slug: "wedding-invite-songs-and-etiquette",
    title: "Indian Wedding Invite Songs & Etiquette: What to Include (And Avoid)",
    metaTitle: "Wedding Invite Songs & Etiquette | Background Music & Card Rules",
    metaDescription:
      "How to pick Bollywood or instrumental music for your digital wedding e-invite, plus essential wedding invitation etiquette on what to include and guest addressing.",
    keywords: [
      "wedding invite songs bollywood",
      "wedding e invite background music",
      "wedding invite etiquette wording",
      "wedding invite what to include",
    ],
    eyebrow: "Music & etiquette",
    lead: "Good wedding invite music sets a warm mood without startling someone opening your link at work. Always choose tap-to-play instrumental or soft romantic tracks, keep wording clear with date, venue and host names, and avoid cluttering the first screen.",
    readTime: "3 min read",
    sections: [
      {
        heading: "Choosing background music for your digital wedding invite",
        body: "Soft shehnai, flute, sitar or unplugged Bollywood instrumentals age far better than loud dance remixes. At Aaiyeji, background music plays only when a guest taps the play button (never unexpected autoplay).",
        bullets: [
          "Traditional & soulful: Instrumental Din Shagna Da, Mangalyam, or soft shehnai & flute.",
          "Modern romantic: Unplugged acoustic Bollywood love songs or piano covers.",
          "Regional warmth: Classical Marathi, Tamil or Punjabi folk instrumentals.",
        ],
      },
      {
        heading: "Essential invitation etiquette for Indian families",
        body: "Keep details respectful, scannable and unambiguous across generations:",
        bullets: [
          "Lead with elders' blessings and both families' names when sending to relatives.",
          "Use separate personal WhatsApp messages for close friends, elders and your boss.",
          "Mention clearly if an invitation is for a specific function (like Reception only) or all ceremonies.",
          "Keep RSVP deadlines realistic (2 to 3 weeks before the wedding).",
        ],
      },
    ],
    relatedLinks: [
      { label: "Wedding invite wording templates", href: "/wedding-invite-wording" },
      { label: "Explore live invites with music on tap", href: "/demo" },
      { label: "Compare packages", href: "/pricing" },
    ],
    faqs: [
      ...getFaqs(["music", "languages", "how-guests-open"]),
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}
