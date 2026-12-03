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
  thanks: string;
  aavjo: string;
  thanksText: string[];
  family: string[];
  blessKicker: string;
  blessTitle: string;
  blessText: string;
  /** "{heart}" and "{brand}" are replaced by the heart icon and the aaiyeji.in link */
  credit: string;
  tap: string;
  music: string;
};

export type PichwaiInvite = {
  template: "pichwai";
  mapsUrl: string;
  /** one per event, same order as `events` in each language: day index, key = the wedding itself */
  events: { day: number; key?: boolean }[];
  /** first key is the default page (/to-{slug}), any other is /to-{slug}/{lang} */
  langs: Record<string, PichwaiText>;
};
