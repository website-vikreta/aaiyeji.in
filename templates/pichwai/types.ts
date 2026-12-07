import type { InviteText } from "@/templates/types";

/** Every piece of text one language of a Pichwai invitation shows. */
export type PichwaiText = InviteText & {
  bride: string;
  groom: string;
  date: string;
  ganesh: string;
  festTitle: string;
  days: string[];
  events: { n: string; t: string }[];
  gratitude: string;
  noteTitle: string;
  note: string[];
  eldersTitle: string;
  elders: string[];
  joinUs: string;
  welcome: string;
  welcomers: string[];
  venue: string;
  venueName: string;
  venueAddr: string;
  directions: string;
  /** optional second address under the venue (e.g. the family home); needs `home` on the invite */
  home?: { title: string; name: string; addr: string };
  /** optional "manuhar" (sweet request from the little ones) that replaces the venue in the night "join us" scene */
  manuhar?: { title: string; lines: string[]; ask: string; names: string[] };
  thanks: string;
  aavjo: string;
  thanksText: string[];
  family: string[];
  blessKicker: string;
  blessTitle: string;
  blessText: string;
  /** "{heart}" and "{brand}" are replaced by the heart icon and the aaiyeji.in link */
  tap: string;
  music: string;
};

export type PichwaiInvite = {
  template: "pichwai";
  mapsUrl: string;
  /** family home: Google Maps pin + phone numbers ("+91 98765 43210"), shown with each language's `home` text */
  home?: { mapsUrl: string; phones: string[] };
  /** one per event, same order as `events` in each language: day index, key = the wedding itself */
  events: { day: number; key?: boolean }[];
  /** first key is the default page (/to-{slug}), any other is /to-{slug}/{lang} */
  langs: Record<string, PichwaiText>;
};
