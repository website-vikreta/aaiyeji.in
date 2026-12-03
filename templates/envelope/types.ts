import type { InviteText } from "@/templates/types";

type Person = { hon?: string; name: string; of?: string; parents: string };

/** Every piece of text one language of an Envelope invitation shows (top to bottom). */
export type EnvelopeText = InviteText & {
  // envelope opener
  openerLabel: string;
  cardKicker: string;
  cardNames: [string, string];
  cardDate: string;
  blessing: string;
  flapTitle: string;
  flapMsg: string;
  sealLabel: string;
  tapCaps: string;
  tapScript: string;
  // hero
  heroTitle: string;
  beginning: string;
  withLove: string;
  /** [first name, joiner, second name] */
  names: [string, string, string];
  dateline: string;
  // blessings
  shree: string;
  blessingsKicker: string;
  hosts: string;
  inviteLines: string[];
  people: [Person, Person];
  withWord: string;
  // wedding
  weddingTitle: string;
  when: string;
  time: string;
  place: string[];
  quote: string;
  // celebrations
  ourA: string;
  ourB: string;
  celTitle: string;
  /** same order as `events` on the invite */
  events: { name: string; date: string; time: string }[];
  addToCalendar: string;
  /** used in calendar entry titles */
  couple: string;
  // venue
  venueLabel: string;
  venueName: string[];
  venueAddr: string;
  venueDesc: string;
  directions: string;
  // closing
  /** monogram letters; Latin letters switch the monogram to the italic serif */
  mono: [string, string];
  monoLabel: string;
  closingKicker: string;
  closingLines: string[];
  closingNames: string;
  closingQuote: string;
  families: string[];
  playMusic: string;
  pauseMusic: string;
};

export type EnvelopeInvite = {
  template: "envelope";
  /** Google Maps link for the venue button */
  mapsUrl: string;
  /** venue as Google Calendar should see it (kept in English so Calendar resolves the place) */
  calendarPlace: string;
  /** UTC times (YYYYMMDDTHHMMSSZ) + icon, same order as `events` in each language */
  events: { start: string; end: string; icon: "haldi" | "kalash" | "thali" }[];
  /** music file inside the invite's public folder */
  music: string;
  langs: Record<string, EnvelopeText>;
};
