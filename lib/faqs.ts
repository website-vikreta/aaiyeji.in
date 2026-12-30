/**
 * Every FAQ answer lives here: the homepage section, /faq, occasion pages,
 * FAQPage JSON-LD and /llms.txt all read from this file, so an answer is
 * edited once. Facts must match lib/pricing.ts.
 */

export interface Faq {
  id: string;
  q: string;
  a: string;
}

export const faqs: Faq[] = [
  {
    id: "what",
    q: "What exactly is a digital invitation website?",
    a: "A personal webpage for your celebration. Instead of a card or a video file, guests receive one link that opens a beautiful invitation: the welcome, your story, every function’s schedule, venue maps, countdown and RSVP, on any phone, with no app to install.",
  },
  {
    id: "video-or-website",
    q: "Is it a video invitation or a website?",
    a: "It’s an interactive website, not a video. Guests can tap through functions, open directions, listen to music if they choose, and RSVP. Everything loads quickly, even on mobile data.",
  },
  {
    id: "how-guests-open",
    q: "How do guests open it?",
    a: "You share the link, usually on WhatsApp. Guests tap it and the invitation opens in their phone’s browser. No login, no download, no app. Older family members simply tap and read.",
  },
  {
    id: "functions",
    q: "Can we add multiple wedding functions?",
    a: "Yes. Both Signature and Royal include multiple functions (haldi, mehendi, sangeet, wedding and reception), each with its own date, time, description and venue.",
  },
  {
    id: "rsvp",
    q: "Can guests RSVP?",
    a: "Signature and Royal include RSVP with guest count, so you know who’s coming and how many. Royal adds an RSVP dashboard and export, making it easy for the family to track and plan.",
  },
  {
    id: "languages",
    q: "Can we use Marathi, Hindi, Gujarati, Punjabi or another regional language?",
    a: "Yes. Signature and Royal include English plus one selected regional language. Marathi, Hindi, Gujarati and Punjabi are common choices; tell us what your family speaks and we’ll confirm the script and wording with you before design.",
  },
  {
    id: "family-links",
    q: "Can every family receive a personalised link?",
    a: "Yes, that’s the Royal package. Up to 300 guest-family links are included, each opening with that family’s name on the welcome. Beyond 300, extra links are ₹299 per additional 100.",
  },
  {
    id: "delivery",
    q: "How long does delivery take?",
    a: "Signature is delivered in 48 hours and Royal in 72 hours. Timing begins after all required details and assets are received and confirmed. Same-day rush delivery (₹499) is available only when our capacity allows, we confirm before you book.",
  },
  {
    id: "revisions",
    q: "How many revisions are included?",
    a: "Signature includes 2 revision rounds and Royal includes 3. If you need another pass, an extra revision round is ₹199 on either package.",
  },
  {
    id: "music",
    q: "Can we add music?",
    a: "Signature and Royal include background music that starts only when the guest taps play. It never autoplays. Share a track you have the rights to use and we’ll set it up gently in the background.",
  },
  {
    id: "invitation-video",
    q: "Do I also get an invitation video?",
    a: "Yes. Both Signature and Royal include a vertical invitation video styled in the same theme as your website, ready to share on WhatsApp Status, Instagram and family groups.",
  },
  {
    id: "invitation-card",
    q: "Do I also get a shareable invitation card?",
    a: "Yes. Both Signature and Royal include a high-resolution invitation card matching your website, so you can save it, send it on WhatsApp or print copies for family and elders.",
  },
  {
    id: "live-after",
    q: "Can the invitation remain live after the wedding?",
    a: "Your invitation stays live through the celebration and for 60 days after the wedding. To keep it open longer as a keepsake, the add-on is ₹299 per year.",
  },
  {
    id: "other-occasions",
    q: "Do you also make invitations for non-wedding occasions?",
    a: "Absolutely: engagement and roka, anniversaries, griha pravesh, godh bharai, naamkaran, milestone birthdays and other meaningful gatherings. Several of these are made to order; tell us about yours and we’ll design around it.",
  },
];

export function getFaqs(ids: string[]): Faq[] {
  return ids.map((id) => {
    const faq = faqs.find((f) => f.id === id);
    if (!faq) throw new Error(`Unknown FAQ id: ${id}`);
    return faq;
  });
}

/** The short set shown on the homepage and /demo (short answers); /faq lists every question in full. */
export const featuredFaqs: Faq[] = [
  { id: "video-or-website", q: "Is it a video or a website?", a: "A website. Guests tap through functions, open directions, play music if they choose, and RSVP. It loads quickly, even on mobile data." },
  { id: "how-guests-open", q: "How do guests open it?", a: "You share the link, usually on WhatsApp. It opens in the phone's browser. No login, no download, no app, so elders can simply tap and read." },
  { id: "functions", q: "Can we add every function?", a: "Yes. Signature and Royal include haldi, mehendi, sangeet, wedding and reception, each with its own time, description and venue map." },
  { id: "rsvp", q: "Can guests RSVP?", a: "Yes. Signature and Royal include RSVP with guest count. Royal adds a dashboard and export so the family can track who is coming." },
  { id: "languages", q: "Can it be in Marathi, Hindi, Gujarati or Punjabi?", a: "Yes. Signature and Royal include English plus one regional language. We confirm the script and wording with you before design." },
  { id: "family-links", q: "Can every family get their own link?", a: "Yes, with Royal. Up to 300 family links are included, each opening with that family's name on the welcome." },
  { id: "delivery", q: "How long does it take?", a: "48 hours for Signature and 72 hours for Royal, counted from when all your details and photos are confirmed." },
  { id: "other-occasions", q: "Is it only for weddings?", a: "No. Engagement, roka, anniversaries, griha pravesh, godh bharai, naamkaran and milestone birthdays too. Tell us about yours." },
];
