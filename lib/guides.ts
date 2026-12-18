import { getFaqs, type Faq } from "@/lib/faqs";
import { signaturePrice, royalPrice } from "@/lib/pricing";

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
      { label: `Wedding invitation websites (from ${signaturePrice})`, href: "/wedding-invitation-website" },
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
    lead: `Video e-invites look festive for 30 seconds, and free Canva PDFs work for a quick save the date, but neither gives guests clickable Google Maps, live schedule updates, regional language toggles or an RSVP form. A digital wedding website combines beauty with everyday utility from ${signaturePrice}.`,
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
          `Ready in 48 to 72 hours starting at ${signaturePrice}, designed for you by a studio.`,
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
        a: `No. Custom video invites in India commonly cost ₹1,500 to ₹5,000, while Aaiyeji offers multi-function Signature websites at ${signaturePrice} and bespoke Royal websites with up to 300 personal family links at ${royalPrice}.`,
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
  {
    slug: "wedding-invite-logo-and-monogram-ideas",
    title: "Wedding Invite Logo & Couple Monogram Ideas for Digital Invitations",
    metaTitle: "Wedding Invite Logo & Couple Monogram Ideas | Indian E-Invite Guide",
    metaDescription:
      "How to pick or design a crisp wedding invite logo and couple monogram for your digital invitation website, WhatsApp preview and welcome crest.",
    keywords: [
      "wedding invite logo",
      "wedding monogram logo",
      "couple logo for wedding invitation",
      "indian wedding crest design",
    ],
    eyebrow: "Logo & monograms",
    lead: "A custom wedding invite logo or couple monogram ties your entire celebration together—appearing cleanly at the top of your digital invitation website, on your WhatsApp link preview and on welcome signage without pixelating on small phone screens.",
    readTime: "3 min read",
    sections: [
      {
        heading: "Popular Indian wedding invite logo styles",
        body: "Keep the monogram balanced with one focal motif and clear serif initials so it stays legible even at 48px on mobile headers:",
        bullets: [
          "Botanical & lotus wreath: Two fine-line initials framed inside a lotus, marigold or olive wreath.",
          "Royal Rajasthani crest: Architectural jharokha arch or palace dome framing the couple's intertwined letters.",
          "Minimal editorial serif: Crisp intertwined first letters in Fraunces or Instrument Serif with the wedding date underneath.",
        ],
      },
      {
        heading: "Why crisp vector or high-DPI logos matter online",
        body: "Low-resolution PNG logos pasted into PDFs look blurry when guests pinch-zoom on WhatsApp. Digital invitation websites render SVG or high-DPI crests cleanly on Retina iPhones and desktop displays alike.",
      },
    ],
    relatedLinks: [
      { label: "See handcrafted wedding designs", href: "/demo" },
      { label: "Front page & cover ideas", href: "/guides/wedding-invite-front-page-cover-and-ideas" },
      { label: `Design your invite online (from ${signaturePrice})`, href: "/online-wedding-invite-creator" },
    ],
    faqs: [
      {
        id: "guide-logo-include",
        q: "Do we need a wedding invite logo before ordering an Aaiyeji invitation?",
        a: "No. If you already have a couple monogram we place it cleanly on your site, and if not, each Aaiyeji design includes cultural motifs and balanced monogram typography tailored to your names.",
      },
      ...getFaqs(["what", "delivery", "revisions"]),
    ],
  },
  {
    slug: "indian-wedding-invite-symbols-and-ganesh-ji",
    title: "Indian Wedding Invite Symbols & How to Invite Ganesh Ji Respectfully",
    metaTitle: "Wedding Invite Symbols & Ganesh Ji Mantra | Hindu, Sikh, Muslim & Christian",
    metaDescription:
      "Guide to traditional Indian wedding invite symbols, how to invite Ganesh Ji for your wedding in Hindi & English, and sacred openings across Hindu, Sikh, Muslim and Christian invites.",
    keywords: [
      "wedding invite symbols",
      "how to invite ganesh ji for wedding",
      "how to invite ganesh ji for wedding in hindi",
      "wedding invite meaning",
    ],
    eyebrow: "Tradition & meaning",
    lead: "In Indian weddings, opening an invitation with an auspicious symbol carries deep family meaning. From inviting Ganesh Ji on a Hindu lagna patrika to Ek Onkar, Bismillah or Cross crests, placing sacred emblems respectfully sets the tone for your celebration.",
    readTime: "4 min read",
    sections: [
      {
        heading: "How to invite Ganesh Ji for your wedding (Hindi & English)",
        body: "Before sending wedding invites to family and guests, Hindu households traditionally place the first invitation at a Ganesh temple or start the digital welcome card with an invocation:",
        bullets: [
          "Traditional Hindi opening: ॥ श्री गणेशाय नमः ॥ (Shri Ganeshaya Namah) or वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ। निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥",
          "English meaning & greeting: 'With the blessings of Lord Ganesha, we seek a smooth and joyous beginning as we invite your family to bless the couple.'",
          "Symbolic pairing: Keep a small Ganesh line-art crest or kalash motif centered above parents' names at the very top of the page.",
        ],
      },
      {
        heading: "Auspicious wedding invite symbols across Indian communities",
        body: "Choose clean, dignified motifs that honour your heritage without crowding the mobile screen:",
        bullets: [
          "Hindu & Marathi / Gujarati weddings: Shri Ganesh emblem, Mangal Kalash, Shubh Labh, Diya, Shehnai or Lotus.",
          "Sikh Anand Karaj weddings: Khanda or Ik Onkar placed respectfully at the header above family invitations.",
          "Muslim Nikah & Walima invites: Bismillah calligraphy crest, crescent moon and geometric Mughal jali.",
          "Christian & Goan weddings: Minimal gold or floral cross crest framing the ceremony header.",
        ],
      },
    ],
    relatedLinks: [
      { label: "Copy Hindi, Marathi & Tamil wordings", href: "/wedding-invite-wording" },
      { label: "Marathi lagna patrika websites", href: "/marathi-wedding-invitation" },
      { label: "Explore cultural wedding demos", href: "/demo" },
    ],
    faqs: [
      {
        id: "guide-symbols-hindi",
        q: "Can our digital invite include ॥ श्री गणेशाय नमः ॥ in Devanagari font?",
        a: "Yes. Signature and Royal packages support English plus Hindi, Marathi or other regional scripts cleanly alongside traditional cultural crests.",
      },
      ...getFaqs(["languages", "how-guests-open"]),
    ],
  },
  {
    slug: "wedding-invite-front-page-cover-and-ideas",
    title: "Wedding Invite Front Page, Cover Screen & Cool E-Invite Ideas",
    metaTitle: "Wedding Invite Front Page, Banner & Cool Cover Page Ideas | Aaiyeji",
    metaDescription:
      "Design the perfect digital wedding invite front page, cover screen or banner: what text goes on page one, pastel & royal themes, and interactive reveal ideas.",
    keywords: [
      "wedding invite front page",
      "wedding invite cover page",
      "wedding invite banner",
      "wedding invite header",
      "cool wedding invite ideas",
      "pastel wedding invite",
    ],
    eyebrow: "Design & cover ideas",
    lead: "Whether you call it a wedding invite front page, cover page or digital welcome banner, the first screen decides whether guests feel enchanted in the first 3 seconds. Focus on names, date, city and one inviting open action—never walls of fine print.",
    readTime: "3 min read",
    sections: [
      {
        heading: "What belongs on the wedding invite front page / header",
        body: "Keep the hero cover calm, balanced and mobile-first so elders and friends can read it without zooming:",
        bullets: [
          "Opening blessing or header line (such as family blessings or Shubh Vivah).",
          "Bride and Groom's names in high-contrast display typography.",
          "Wedding dates & city at a glance, plus a clear scroll or Open Invite trigger.",
        ],
      },
      {
        heading: "Cool wedding invite ideas that guests actually love",
        body: "Move beyond flat Canva boxes with thoughtful interactive touches that feel celebratory:",
        bullets: [
          "Pastel wedding invite garden doors or velvet envelope/antarpat reveal animations.",
          "Boarding pass or newspaper cover page styling (like Filmy Express and The Shaadi Picture).",
          "Guest-family personalisation so each uncle or college friend sees their own name on the cover page.",
        ],
      },
    ],
    relatedLinks: [
      { label: "Open interactive front-page demos", href: "/demo" },
      { label: "Wedding invite logo & monogram ideas", href: "/guides/wedding-invite-logo-and-monogram-ideas" },
      { label: `Compare packages (from ${signaturePrice})`, href: "/pricing" },
    ],
    faqs: [
      ...getFaqs(["what", "family-links", "music"]),
    ],
  },
  {
    slug: "caricature-wedding-invite-video-vs-website",
    title: "Caricature Wedding Invite Video vs Website: How Couples Combine Both",
    metaTitle: "Caricature Wedding Invite Video vs Digital Website | E-Invite Ideas",
    metaDescription:
      "Love a caricature wedding invite video or pre-wedding clip? See how Indian couples pair custom illustrations or short videos with a practical maps + RSVP wedding website.",
    keywords: [
      "caricature wedding invite video",
      "wedding e invite video template free",
      "pre wedding invite template",
      "e invite video for wedding",
    ],
    eyebrow: "Illustration & video",
    lead: "A caricature wedding invite video brings instant smiles on WhatsApp—but guests still ask for the venue Google Maps link and function timings on the wedding morning. Pairing custom artwork or a pre-wedding save-the-date with an interactive invitation website gives you both.",
    readTime: "3 min read",
    sections: [
      {
        heading: "Why free video templates alone frustrate guests",
        body: "Generic wedding e-invite video templates pack timings into moving frames that guests have to pause, screenshot and squint at. Free templates also embed watermarks or stiff transitions that feel impersonal.",
      },
      {
        heading: "How to pair caricature art with one smart link",
        body: "Host your invitation as a clean mobile webpage on Aaiyeji so guests enjoy the story and still reach every practical detail effortlessly:",
        bullets: [
          "Pre-wedding save the date teaser + full multi-function schedule below.",
          "One-tap Google Maps directions and live countdown to the wedding.",
          "Built-in RSVP form so families get accurate headcounts without endless WhatsApp calls.",
        ],
      },
    ],
    relatedLinks: [
      { label: "Website vs Video vs Canva PDF", href: "/guides/digital-wedding-website-vs-video-invite" },
      { label: "Explore live demos", href: "/demo" },
      { label: `Wedding invitation websites (from ${signaturePrice})`, href: "/wedding-invitation-website" },
    ],
    faqs: [
      ...getFaqs(["what", "rsvp", "delivery"]),
    ],
  },
  {
    slug: "wedding-invite-guest-list-and-rsvp-tracker",
    title: "Wedding Invite Guest List Excel Template & RSVP Flow Chart Guide",
    metaTitle: "Wedding Invite List Excel Template & RSVP Tracker | Indian Wedding Guide",
    metaDescription:
      "Organise your Indian wedding invite list with a clean Excel column layout and timeline flow chart—plus how live digital RSVP replaces manual spreadsheet chasing.",
    keywords: [
      "wedding invite list excel template",
      "wedding invite acceptance",
      "wedding invite flow chart",
      "wedding rsvp tracker india",
    ],
    eyebrow: "Planning & RSVP",
    lead: "Before sending a single WhatsApp message, families save dozens of hours by structuring one shared guest list and RSVP flow chart. Start with clean columns per family, and let your digital invite website collect wedding invite acceptances automatically.",
    readTime: "4 min read",
    sections: [
      {
        heading: "Best columns for your wedding invite list Excel / Google Sheet",
        body: "Set up these 7 columns so both families stay aligned across Save the Date and final invitations:",
        bullets: [
          "Family / Guest Name & City (used to personalise Royal family links).",
          "Side & Circle (Bride Family, Groom Family, Office, College Friends).",
          "WhatsApp Number & Preferred Language (English, Hindi, Marathi, Gujarati or Punjabi).",
          "Functions Invited (Haldi, Sangeet, Wedding, Reception).",
          "Invite Sent Date, Wedding Invite Acceptance Status (Pending / Attending / Regrets) & Headcount.",
        ],
      },
      {
        heading: "Simple wedding invite flow chart (Timeline)",
        body: "Follow a calm 3-stage sending rhythm so outstation guests can book travel early:",
        bullets: [
          "2–3 months ahead: Share Save the Date link on WhatsApp with international and outstation guests.",
          "3–4 weeks ahead: Send the full multi-function Aaiyeji invitation link with venue maps.",
          "10–14 days ahead: Review RSVP dashboard / export counts to finalise catering and hotel rooms.",
        ],
      },
    ],
    relatedLinks: [
      { label: "How to send your invite on WhatsApp", href: "/guides/how-to-send-wedding-invite-on-whatsapp" },
      { label: "See Royal RSVP dashboard & family links", href: "/pricing" },
      { label: "Invite foreign guests smoothly", href: "/guides/how-to-invite-foreign-guests-indian-wedding" },
    ],
    faqs: [
      ...getFaqs(["rsvp", "family-links", "how-guests-open"]),
    ],
  },
  {
    slug: "wedding-kirtan-and-cultural-e-invites",
    title: "Hindu, Muslim, Bengali & Kirtan Digital E-Invites Across India",
    metaTitle: "Hindu, Muslim, Bengali & Wedding Kirtan E-Invites | Cultural Designs",
    metaDescription:
      "Explore handcrafted cultural digital invitations across India: Hindu vivah, Muslim nikah & walima, Bengali subho bibaho and wedding kirtan / mata ki chowki e-invites.",
    keywords: [
      "wedding kirtan invite",
      "hindu wedding e invite",
      "muslim wedding e invite",
      "bengali wedding e invite",
    ],
    eyebrow: "Regional & faith traditions",
    lead: "Indian celebrations span dozens of sacred traditions—from wedding kirtan and mata ki chowki evenings to Hindu vivah, Muslim nikah, Bengali biye, Malayali kalyanam and Goan weddings. Every community deserves authentic motifs, language and wording on one clean WhatsApp link.",
    readTime: "3 min read",
    sections: [
      {
        heading: "Ceremony-specific e-invites we craft",
        body: "Pick from live cultural demos in our library or request a custom made-to-order celebration link tailored to your family rituals:",
        bullets: [
          "Hindu wedding & kirtan / bhajan sandhya e-invites with Ganesh or lotus crests and panchang timings.",
          "Muslim nikah & walima e-invites featuring crescent, emerald & gold Mughal lattice elegance.",
          "Bengali, Gujarati, Marathi, Punjabi, Rajasthani & South Indian cultural templates in regional scripts.",
        ],
      },
      {
        heading: "Every generation opens it smoothly",
        body: "Whether an elder taps from family WhatsApp or a cousin opens it overseas, your cultural invite loads fast in any browser with zero app download.",
      },
    ],
    relatedLinks: [
      { label: "Browse all 11+ cultural demo styles", href: "/demo" },
      { label: "Wedding invite symbols & Ganesh Ji", href: "/guides/indian-wedding-invite-symbols-and-ganesh-ji" },
      { label: `Start your invitation (from ${signaturePrice})`, href: "/wedding-invitation-website" },
    ],
    faqs: [
      ...getFaqs(["languages", "other-occasions", "delivery"]),
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}
