export type EventArt = "haldi" | "sangeet" | "wedding" | "pritibhoj";

export type WeddingEvent = {
  id: string;
  name: string;
  kicker: string;
  note: string;
  start: string;
  end: string;
  venue: string;
  dressCode: string;
  art: EventArt;
  highlight?: string;
};

export type Contact = {
  label: string;
  name: string;
  phone: string;
};

export const wedding = {
  brand: {
    name: "Aayeji Weddings",
    collection: "The Signature Collection",
    packageName: "Everything in Signature",
    tagline: "A complete, personal, heirloom-quality wedding experience.",
    site: "https://www.aayeji.in",
    email: "hello@aayeji.in",
    phoneDisplay: "+91 98290 44556",
    phone: "+919829044556",
    instagram: "https://instagram.com",
  },

  // Client configuration ---------------------------------------------------
  theme: "royal-sapphire",
  hashtag: "#AdityaWedsSanika",

  groom: {
    name: "Aditya",
    family: "Deshmukh",
    parents: "Rajendra & Sunita Deshmukh",
    city: "Pune",
  },
  bride: {
    name: "Sanika",
    family: "Kulkarni",
    parents: "Prakash & Meenakshi Kulkarni",
    city: "Mumbai",
  },
  hosts: "The Deshmukh & Kulkarni Families",
  hostLine:
    "With the blessings of Rajendra & Sunita Deshmukh and Prakash & Meenakshi Kulkarni",

  venue: {
    name: "The Leela Palace",
    city: "Udaipur, Rajasthan",
    region: "Lake Pichola",
    address: "Lake Pichola, Udaipur, Rajasthan 313001",
    mapsQuery: "The Leela Palace Udaipur, Lake Pichola, Rajasthan",
    note: "A palace on the water, framed by the Aravalli hills.",
  },

  // The wedding muhurta drives the save-the-date medallion.
  weddingEventId: "wedding",
  rsvpDeadline: "2026-12-12T23:59:00+05:30",

  events: [
    {
      id: "haldi",
      name: "Haldi",
      kicker: "A golden beginning",
      note: "A sunlit morning of turmeric, laughter and blessings.",
      start: "2026-12-18T10:00:00+05:30",
      end: "2026-12-18T13:00:00+05:30",
      venue: "The Courtyard, The Leela Palace",
      dressCode: "Shades of marigold",
      art: "haldi",
    },
    {
      id: "sangeet",
      name: "Sangeet",
      kicker: "An evening of music",
      note: "Dance, dhol and a little friendly competition between families.",
      start: "2026-12-18T19:30:00+05:30",
      end: "2026-12-18T23:30:00+05:30",
      venue: "The Lake Garden, The Leela Palace",
      dressCode: "Indigo & champagne",
      art: "sangeet",
    },
    {
      id: "wedding",
      name: "Wedding",
      kicker: "The sacred vows",
      note: "Two souls, one promise, beneath a sky full of stars.",
      start: "2026-12-19T19:30:00+05:30",
      end: "2026-12-19T23:00:00+05:30",
      venue: "The Grand Mandap, The Leela Palace",
      dressCode: "Royal ivory & gold",
      art: "wedding",
      highlight: "Shubh Muhurta · 7:30 PM",
    },
    {
      id: "pritibhoj",
      name: "Pritibhoj",
      kicker: "A farewell feast",
      note: "A royal luncheon to thank you for your love and blessings.",
      start: "2026-12-20T12:30:00+05:30",
      end: "2026-12-20T16:00:00+05:30",
      venue: "The Palace Ballroom, The Leela Palace",
      dressCode: "Pastel elegance",
      art: "pritibhoj",
    },
  ] satisfies WeddingEvent[],

  child: {
    name: "Aarohi",
    quote: "Please come to the wedding — I have saved you a dance!",
    note: "A note from our little flower girl",
  },

  contacts: [
    {
      label: "Wedding concierge",
      name: "Kabir Rathore",
      phone: "+91 98290 44556",
    },
    {
      label: "Bride's family",
      name: "Meenakshi Kulkarni",
      phone: "+91 98220 33445",
    },
    {
      label: "Groom's family",
      name: "Sunita Deshmukh",
      phone: "+91 98230 11223",
    },
  ] satisfies Contact[],

  travel: [
    {
      icon: "plane",
      title: "By air",
      detail:
        "Maharana Pratap Airport (UDR) is 30 minutes from the palace. Our team will arrange transfers for out-of-town guests.",
    },
    {
      icon: "train",
      title: "By rail",
      detail:
        "Udaipur City Railway Station is a 15-minute drive. Share your arrival details with the concierge and we will receive you.",
    },
    {
      icon: "stay",
      title: "Stay",
      detail:
        "A limited block of rooms is held at The Leela Palace. Mention “Aditya & Sanika” when you reserve and our concierge will take care of the rest.",
    },
  ],

  // Demo couple illustration, created specifically for this invitation.
  photo: "/assets/couple-illustration.svg",
  music: "raag-ambient",
} as const;

export function getWeddingEvent(): WeddingEvent {
  return (
    wedding.events.find((event) => event.id === wedding.weddingEventId) ??
    wedding.events[0]
  );
}

export function getEventById(id: string): WeddingEvent | undefined {
  return wedding.events.find((event) => event.id === id);
}

const IST = "Asia/Kolkata";

export function formatEventDay(iso: string): string {
  return new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: IST,
  }).format(new Date(iso));
}

export function formatEventDateShort(iso: string): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: IST,
  }).format(new Date(iso));
}

export function formatEventTime(iso: string): string {
  return new Intl.DateTimeFormat("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: IST,
  })
    .format(new Date(iso))
    .replace(/\b(am|pm)\b/i, (value) => value.toUpperCase());
}

export function formatTimeRange(start: string, end?: string): string {
  if (!end) return formatEventTime(start);
  return `${formatEventTime(start)} – ${formatEventTime(end)}`;
}

export function formatDeadline(iso: string): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: IST,
  }).format(new Date(iso));
}

export function getDateParts(iso: string) {
  const date = new Date(iso);
  const parts = new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: IST,
  }).formatToParts(date);

  const find = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";

  return {
    weekday: find("weekday"),
    day: find("day"),
    month: find("month"),
    year: find("year"),
  };
}

export const weddingDate = getWeddingEvent();
export const weddingDateParts = getDateParts(weddingDate.start);

export function mapsUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function telUrl(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function whatsappUrl(phone: string, message: string): string {
  return `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}

/** Stable, URL-safe family code used to merge repeat RSVPs. */
export function guestCode(name: string): string {
  const code = name
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return code || "guest";
}

export function fullEventTitle(event: WeddingEvent): string {
  return `${event.name} — ${wedding.groom.name} & ${wedding.bride.name}`;
}
