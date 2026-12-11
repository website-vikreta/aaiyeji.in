export type Reel = {
  /** Vertical media in /public/reels: a video ("/reels/swanandi.mp4", keep under ~4 MB) or a photo ("/reels/swanandi.jpg"). */
  src: string;
  /** Still shown before a video loads. */
  poster?: string;
  /** The reel or post on Instagram. */
  href?: string;
  /** The couple's live invite. When set, the card opens it instead of Instagram. */
  invite?: string;
  /** Names on the card, e.g. "Swanandi & Aarav". */
  title: string;
  /** Who they are or where they are from: a district and state, never a venue or street address. */
  relation?: string;
  /** Only the person's own words, with their consent. */
  quote?: string;
};

/** Real couples in the testimonial slider. Rules for adding one: .ai/standards/testimonials.md. The section stays hidden while this is empty. */
export const reels: Reel[] = [
  {
    src: "/site/clients/rutika-abhishek/05-mandap-sunset-720.webp",
    title: "Rutika & Abhishek",
    relation: "Jalgaon, Maharashtra",
    invite: "/to-rutika-abhishek-wedding/en/",
  },
  {
    src: "/site/clients/dhaval-vaishali/cover-720.webp",
    title: "Dhaval & Vaishali",
    relation: "Bharuch, Gujarat",
    invite: "/to-dhaval-vaishali-wedding/en/",
  },
  {
    src: "/site/clients/vishal-bhakti/cover-720.webp",
    title: "Vishal & Bhakti",
    relation: "Pune, Maharashtra",
    invite: "/to-vishal-bhakti-wedding/",
  },
  {
    src: "/site/clients/leena-vijay/cover-720.webp",
    title: "Leena & Vijay",
    relation: "Butibori, Nagpur",
    quote: "We are truly happy with this invitation site. It looks very beautiful and elegant. Thank you for your wonderful work and creativity.",
    invite: "/to-leena-vijay-wedding/",
  },
];
