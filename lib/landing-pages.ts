/**
 * Occasion landing pages: aaiyeji.in/{slug}, rendered by app/(site)/[slug].
 * Each page answers one search ("wedding invitation website", "griha pravesh
 * invitation"...) with an answer-first lead that Google and AI assistants can
 * quote. Facts must match lib/pricing.ts, lib/faqs.ts and lib/occasions.ts;
 * never promise a design, price or turnaround the studio does not offer.
 */

import { getFaqs, type Faq } from "@/lib/faqs";
import { occasions, type Occasion } from "@/lib/occasions";
import { signaturePrice, royalPrice } from "@/lib/pricing";

export interface LandingPoint {
  title: string;
  text: string;
}

export interface LandingPage {
  slug: string;
  occasionId: Occasion["id"];
  /** Optional culture filter matching lib/demos.ts (e.g. "Marathi", "Tamil"). */
  culture?: string;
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
  `This occasion is made to order: packages start at ${signaturePrice}, and we confirm the design, final price and timeline with you before you book.`;

export const landingPages: LandingPage[] = [
  {
    slug: "wedding-invitation-website",
    occasionId: "wedding",
    name: "Wedding invitation website",
    metaTitle: `Wedding Invitation Website India | Indian Wedding E-Invite from ${signaturePrice}`,
    metaDescription:
      `Indian wedding e-invites and digital wedding invitation websites: every function from haldi to reception, venue map, save the date and RSVP in one WhatsApp link. From ${signaturePrice}.`,
    keywords: [
      "wedding invitation website",
      "wedding invite website india",
      "indian wedding e invite",
      "whatsapp wedding invite template",
      "wedding e invite template",
      "digital wedding invitation",
      "online wedding invitation India",
      "haldi wedding invite",
      "indian wedding reception invite",
      "wedding invite and save the date",
      "wedding invite service",
      "pro wedding invite",
      "pre wedding invite template",
      "pastel wedding invite",
    ],
    eyebrow: "Wedding invitations",
    h1: "Wedding invitation websites, made to share on WhatsApp.",
    lead: `Aaiyeji is a bespoke wedding invite service designing personalised Indian wedding e-invites, pre-wedding save-the-dates and pastel or royal invitation websites: one WhatsApp link with every function from haldi to reception, venue maps, a countdown and RSVP on any phone. Packages start at ${signaturePrice} and are delivered in 48 to 72 hours.`,
    points: [
      {
        title: "Every function in one link",
        text: "Save the date, haldi, mehendi, sangeet, wedding and reception, each with its own date, time, description and venue (Signature and Royal).",
      },
      {
        title: "RSVP and reply card built in",
        text: "Know who is coming and how many, with no separate reply card needed. Royal adds an RSVP dashboard and export for the family.",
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
        title: "Venue map and countdown",
        text: "Guests tap once for Google Maps directions to the wedding or reception venue, with a live countdown to the big day.",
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
        a: `Signature is ${signaturePrice} (delivered in 48 hours) and Royal is ${royalPrice} (72 hours). The final quote and any applicable taxes are confirmed before booking.`,
      },
      {
        id: "wedding-whatsapp",
        q: "Can we share the wedding e-invite on WhatsApp?",
        a: "Yes. That is what it is made for. You send one link on WhatsApp, it shows a preview card, and guests open the invitation in their phone’s browser with no app or login.",
      },
      ...getFaqs(["functions", "rsvp", "languages", "family-links", "delivery", "live-after"]),
    ],
  },
  {
    slug: "marathi-wedding-invitation",
    occasionId: "wedding",
    culture: "Marathi",
    name: "Marathi wedding invitation",
    metaTitle: "Marathi Wedding Invite Template & Lagna Patrika Online | Aaiyeji",
    metaDescription:
      `Marathi digital wedding invitation websites and lagna patrika online in Marathi + English: antarpat reveal, kelvan, halad, saptapadi, venue map and WhatsApp link. From ${signaturePrice}.`,
    keywords: [
      "marathi wedding invite template",
      "marathi wedding invitation website",
      "lagna patrika online",
      "digital marathi wedding card",
      "how to invite for wedding in marathi",
      "marathi e-invite WhatsApp",
    ],
    eyebrow: "Marathi weddings",
    h1: "Marathi wedding invitation websites in Marathi and English.",
    lead: `Aaiyeji creates personalised Marathi lagna patrika websites built for WhatsApp: an antarpat or envelope reveal, kelvan, halad and muhurta timings, Devanagari typography alongside English, venue map and RSVP. Packages start at ${signaturePrice} and are ready in 48 to 72 hours.`,
    points: [
      {
        title: "Marathi + English in one link",
        text: "Switch cleanly between Marathi (Devanagari) and English so elders and friends both read comfortably (Signature and Royal).",
      },
      {
        title: "Antarpat, kelvan and halad rituals",
        text: "Designs like Paithani & Wada, Shubh Mangal Storybook and Puneri Royal Scroll celebrate Maharashtrian wedding traditions.",
      },
      {
        title: "Venue map for every guest",
        text: "One-tap Google Maps directions to the wada, mangal karyalaya or lawns, plus ceremony timings.",
      },
      {
        title: "RSVP and family blessings",
        text: "Collect guest counts and share warm family welcomes, with up to 300 personalised family links on Royal.",
      },
    ],
    faqs: [
      {
        id: "marathi-cost",
        q: "How much does a Marathi digital wedding invitation cost?",
        a: `Signature is ${signaturePrice} (48 hours, includes Marathi + English) and Royal is ${royalPrice} (72 hours, with up to 300 personalised family links). Final quote and taxes are confirmed before booking.`,
      },
      {
        id: "marathi-script",
        q: "Can our lagna patrika have both Marathi and English pages?",
        a: "Yes. Signature and Royal include English plus one regional language such as Marathi, so every guest gets a page they can read easily on WhatsApp.",
      },
      ...getFaqs(["how-guests-open", "functions", "rsvp", "delivery"]),
    ],
  },
  {
    slug: "south-indian-wedding-invitation",
    occasionId: "wedding",
    culture: "Tamil",
    name: "South Indian wedding e-invite",
    metaTitle: `South Indian Wedding E-Invite | Tamil & Telugu Digital Invite from ${signaturePrice}`,
    metaDescription:
      `South Indian wedding e-invites and digital kalyanam invitations: temple motifs, kolam dividers, muhurtham timings, venue map and RSVP in one WhatsApp link. From ${signaturePrice}.`,
    keywords: [
      "south indian wedding e invite",
      "tamil wedding invitation online",
      "south indian wedding invitation website",
      "kalyanam digital invite",
      "muhurtham e-invite WhatsApp",
    ],
    eyebrow: "South Indian kalyanam",
    h1: "South Indian wedding e-invites crafted for your muhurtham.",
    lead: `Aaiyeji designs South Indian digital wedding invitations inspired by Kanjeevaram silk, temple lamps and kolam motifs: every ceremony from vratham and nichayathartham to muhurtham and reception, with venue maps and RSVP in one WhatsApp link. From ${signaturePrice}.`,
    points: [
      {
        title: "Muhurtham and ritual schedules",
        text: "Show exact auspicious timings for engagement, nalangu, muhurtham and reception in one clear timeline.",
      },
      {
        title: "Kanjeevaram and temple aesthetics",
        text: "Our Kanjeevaram Kalyanam design pairs haldi gold, kumkum red and temple motifs with effortless mobile reading.",
      },
      {
        title: "One-tap venue directions",
        text: "Guests open Google Maps directions to the temple or mandapam straight from WhatsApp.",
      },
      {
        title: "RSVP with guest count",
        text: "Track attendance for each function cleanly without chasing replies over phone calls (Signature and Royal).",
      },
    ],
    faqs: [
      {
        id: "south-indian-cost",
        q: "How much does a South Indian wedding e-invite cost?",
        a: `Signature is ${signaturePrice} (48 hours) and Royal is ${royalPrice} (72 hours). Final quote and any applicable taxes are confirmed before booking.`,
      },
      ...getFaqs(["how-guests-open", "functions", "rsvp", "languages", "delivery"]),
    ],
  },
  {
    slug: "punjabi-wedding-invitation",
    occasionId: "wedding",
    culture: "Punjabi",
    name: "Punjabi wedding invitation",
    metaTitle: "Punjabi Wedding Invite Template | Anand Karaj & Sangeet E-Invite",
    metaDescription:
      `Punjabi wedding e-invites and digital invitation websites for roka, sangeet, jaggo, anand karaj and reception: music on tap, venue maps and RSVP on WhatsApp. From ${signaturePrice}.`,
    keywords: [
      "punjabi wedding invite template",
      "punjabi wedding e invite",
      "anand karaj digital invitation",
      "sangeet whatsapp invitation",
      "punjabi wedding website India",
    ],
    eyebrow: "Punjabi weddings",
    h1: "Punjabi wedding invitation websites full of warmth and music.",
    lead: `Aaiyeji creates personalised Punjabi digital wedding invitations for every celebration from roka, sangeet and jaggo to anand karaj and reception: venue maps, RSVP, Punjabi + English support and your favourite song on tap. From ${signaturePrice}, ready in 48 to 72 hours.`,
    points: [
      {
        title: "Every celebration, one link",
        text: "Chooda, jaggo, sangeet, anand karaj and reception each get clear timings, dress notes and venue maps.",
      },
      {
        title: "Bilingual Punjabi + English",
        text: "Share one WhatsApp link that works in English plus Punjabi for the whole extended family (Signature and Royal).",
      },
      {
        title: "Music that plays on tap",
        text: "Include your favourite song or dhol instrumental, playing only when a guest taps play.",
      },
      {
        title: "Guest-count RSVP",
        text: "Know exactly how many guests are attending the sangeet and reception (Signature and Royal).",
      },
    ],
    faqs: [
      {
        id: "punjabi-cost",
        q: "How much does a Punjabi digital wedding invitation cost?",
        a: `Signature is ${signaturePrice} (48 hours) and Royal is ${royalPrice} (72 hours). Final quote and any applicable taxes are confirmed before booking.`,
      },
      ...getFaqs(["how-guests-open", "languages", "music", "rsvp", "delivery"]),
    ],
  },
  {
    slug: "rajasthani-wedding-invitation",
    occasionId: "wedding",
    culture: "Rajasthani",
    name: "Rajasthani wedding invitation",
    metaTitle: "Royal Rajasthani Wedding E-Invite | Udaipur & Jaipur Digital Invite",
    metaDescription:
      `Royal destination and Rajasthani wedding invitation websites: Udaipur & Jaipur palace themes, multi-day itinerary, dress codes, venue maps and RSVP. From ${signaturePrice}.`,
    keywords: [
      "rajasthani wedding e invite",
      "royal wedding invitation website",
      "destination wedding invitation website India",
      "jaipur wedding e-invite",
      "udaipur wedding invitation link",
    ],
    eyebrow: "Royal & destination weddings",
    h1: "Royal wedding invitation websites for palace and destination celebrations.",
    lead: `Aaiyeji designs royal Rajasthani and destination wedding invitation websites inspired by Jaipur and Udaipur courtyards: multi-day itineraries, attire swatches, travel details, venue maps and RSVP in one WhatsApp link. Packages start at ${signaturePrice} and deliver in 48 to 72 hours.`,
    points: [
      {
        title: "Multi-day itinerary & attire notes",
        text: "Guide guests through welcome lunch, mehendi, sangeet, pheras and reception with dress codes and venues.",
      },
      {
        title: "Five signature royal themes",
        text: "Explore Midnight Mosaic, Royal Heritage, Royal Floral, A Postcard From Jaipur and Indigo & Terracotta.",
      },
      {
        title: "Built for outstation & NRI guests",
        text: "One browser link works anywhere in the world with Google Maps directions and instant RSVP.",
      },
      {
        title: "Personalised family links",
        text: "Royal includes up to 300 guest-family links so each family sees their own name on arrival.",
      },
    ],
    faqs: [
      {
        id: "rajasthani-cost",
        q: "How much does a royal destination wedding website cost?",
        a: `Signature is ${signaturePrice} (48 hours) and Royal is ${royalPrice} (72 hours, with up to 300 personalised family links and an RSVP dashboard). Final quote is confirmed before booking.`,
      },
      ...getFaqs(["how-guests-open", "functions", "family-links", "rsvp", "delivery"]),
    ],
  },
  {
    slug: "engagement-invitation",
    occasionId: "engagement",
    name: "Engagement invitation",
    metaTitle: "Engagement Invitation Online | Roka & Sagai E-Invite",
    metaDescription:
      `Digital engagement, roka and sagai invitations: the ring ceremony details, venue map and RSVP in one link guests open on WhatsApp. From ${signaturePrice}, ready in 48 to 72 hours.`,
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
    lead: `Aaiyeji makes digital engagement, roka and sagai invitations: one link with the ceremony date, time, venue map and RSVP that guests open straight from WhatsApp. Packages start at ${signaturePrice} and are delivered in 48 to 72 hours.`,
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
        a: `Engagement invitations use the same packages as every Aaiyeji invitation: Signature ${signaturePrice} and Royal ${royalPrice}. The final quote is confirmed before booking.`,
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
      `Digital anniversary invitations for silver, golden and milestone celebrations: the evening’s details, venue map and RSVP in one shareable link. From ${signaturePrice}.`,
    keywords: [
      "anniversary invitation online",
      "digital anniversary invitation",
      "25th wedding anniversary invite wording",
      "golden wedding anniversary invite",
      "25th anniversary invitation",
      "50th anniversary invitation",
      "e invite for 25th wedding anniversary",
    ],
    eyebrow: "Anniversaries & milestones",
    h1: "Anniversary invitations that feel like the couple.",
    lead: `Aaiyeji designs anniversary invitation websites for silver (25th), golden (50th) and milestone celebrations: one WhatsApp link with the couple’s story, wording, evening schedule, venue map and RSVP. Packages start at ${signaturePrice} and are delivered in 48 to 72 hours.`,
    points: [
      {
        title: "Their story, in their words",
        text: "A couple story, personal wording and photo gallery to look back on 25, 30 or 50 years together (Signature and Royal).",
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
        a: `Anniversary invitations use our Signature (${signaturePrice}) and Royal (${royalPrice}) packages. The final quote is confirmed before booking.`,
      },
      {
        id: "anniversary-wording",
        q: "Can you help with 25th or 50th wedding anniversary invite wording?",
        a: "Yes. Whether children are hosting a surprise silver or golden jubilee for their parents or the couple is inviting guests themselves, we write warm English or regional-language wording into the page.",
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
  {
    slug: "online-wedding-invite-creator",
    occasionId: "wedding",
    name: "Online wedding invite creator",
    metaTitle: `Online Wedding Invite Creator | Design Your Wedding Invite Online from ${signaturePrice}`,
    metaDescription:
      "Skip slow DIY apps: design your wedding invite online with Aaiyeji's bespoke studio. Personalised Indian wedding e-invite link with maps, languages and RSVP in 48–72 hours.",
    keywords: [
      "online wedding invite creator",
      "design wedding invite online",
      "pro wedding invite",
      "wedding invite service",
      "best e invite for wedding",
    ],
    eyebrow: "Done-for-you invite studio",
    h1: "Design your wedding invite online without struggling with DIY apps.",
    lead: `Instead of spending weekends fighting tiny fonts in a generic online wedding invite creator or mobile maker app, pick a handcrafted Aaiyeji design and let our studio build your complete invitation website—with venue maps, regional language support and RSVP—in 48 to 72 hours from ${signaturePrice}.`,
    points: [
      {
        title: "No broken Canva layouts or cropped text",
        text: "Every wedding website is responsive on iPhone, Android and desktop with clean typography in English plus regional scripts.",
      },
      {
        title: "Every ritual & map pin set up for you",
        text: "Send us your function list and venues on WhatsApp; we handle schedules, countdowns, dress notes and Google Maps pins.",
      },
      {
        title: `Pro wedding invite polish from ${signaturePrice}`,
        text: `Clear one-time packages (${signaturePrice} Signature, ${royalPrice} Royal) with revisions included before sharing.`,
      },
      {
        title: "Interactive RSVP & family links",
        text: "Collect guest counts cleanly and welcome up to 300 guest families by name on their own personal link (Royal).",
      },
    ],
    faqs: [
      {
        id: "creator-diy",
        q: "How is Aaiyeji different from a free DIY wedding invite maker app?",
        a: `DIY invite maker apps leave you cropping images or compressing PDFs manually and rarely support multi-function Indian schedules, Google Maps pins, regional fonts and guest RSVP in one fast mobile webpage. Aaiyeji crafts the complete website for you in 48 to 72 hours starting at ${signaturePrice}.`,
      },
      ...getFaqs(["what", "how-guests-open", "functions", "rsvp", "delivery", "revisions"]),
    ],
  },
];

export function getLandingPage(slug: string): LandingPage | undefined {
  return landingPages.find((p) => p.slug === slug);
}

export function getLandingPageForOccasion(occasionId: string): LandingPage | undefined {
  return landingPages.find((p) => p.occasionId === occasionId);
}

export function getLandingPageForCulture(culture: string): LandingPage | undefined {
  return landingPages.find((p) => p.culture?.toLowerCase() === culture.toLowerCase());
}

export function occasionTitle(page: LandingPage): string {
  return occasions.find((o) => o.id === page.occasionId)?.title ?? page.name;
}
