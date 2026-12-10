import { NextResponse } from "next/server";
import { INITIAL_RSVPS as filmySeed } from "@/lib/prototype-data/filmy";
import { INITIAL_RSVPS as indigoSeed } from "@/lib/prototype-data/indigo";
import { INITIAL_BLESSINGS as kanjeevaramSeed } from "@/lib/prototype-data/kanjeevaram";
import { INITIAL_RSVPS as marathiSeed } from "@/lib/prototype-data/marathi";
import { INITIAL_LANTERNS as midnightSeed } from "@/lib/prototype-data/midnight";
import { INITIAL_WISHES as royalSeed } from "@/lib/prototype-data/royal";
import { INITIAL_STORYBOOK_BLESSINGS as shubhSeed } from "@/lib/prototype-data/shubh";

export const dynamic = "force-dynamic";

type Entry = Record<string, unknown>;

interface SiteState {
  entries: Entry[];
  wishes?: Entry[];
  diyasLit?: number;
}

const seeds: Record<string, SiteState> = {
  "naina-aditya-wedding": { entries: filmySeed as unknown as Entry[] },
  "meera-kabir-wedding": { entries: indigoSeed as unknown as Entry[] },
  "meera-karthik-wedding": {
    entries: kanjeevaramSeed as unknown as Entry[],
  },
  "saee-atharva-wedding": { entries: marathiSeed as unknown as Entry[] },
  "ananya-kabir-wedding": { entries: midnightSeed as unknown as Entry[] },
  "ananya-vivaan-wedding": {
    entries: [],
    wishes: royalSeed as unknown as Entry[],
    diyasLit: 108,
  },
  "swanandi-aarav-wedding": { entries: shubhSeed as unknown as Entry[] },
};

// New demo apps that share this route but do not keep their own seed data.
const prototypeSites = new Set([
  "ira-kabir-wedding",
  "meher-zorawar-wedding",
  "meera-siddharth-pune-wedding",
  "tara-kabir-rangmahal-wedding",
  "ananya-aarav-wedding",
  "aditya-sanika-wedding",
]);

const states = new Map<string, SiteState>();

function stateFor(site: string): SiteState {
  const existing = states.get(site);
  if (existing) return existing;

  const seed = seeds[site] ?? { entries: [] };
  const state: SiteState = {
    entries: [...seed.entries],
    wishes: seed.wishes ? [...seed.wishes] : undefined,
    diyasLit: seed.diyasLit,
  };
  states.set(site, state);
  return state;
}

function knownSite(site: string): boolean {
  return Boolean(seeds[site]) || prototypeSites.has(site);
}

function siteFromRequest(request: Request): string | null {
  const requested = new URL(request.url).searchParams.get("site");
  if (requested && knownSite(requested)) return requested;

  const referer = request.headers.get("referer");
  if (referer) {
    try {
      const match = new URL(referer).pathname.match(/^\/to-([^/]+)/);
      if (match && knownSite(match[1])) return match[1];
    } catch {
      // Ignore malformed referers and fall through to the generic response.
    }
  }

  return null;
}

function text(value: unknown, fallback = ""): string {
  return String(value ?? fallback).trim();
}

function guestCount(value: unknown, max: number, fallback = 2): number {
  return Math.max(1, Math.min(max, Number(value ?? fallback) || fallback));
}

function stringList(value: unknown, fallback: string[]): string[] {
  if (!Array.isArray(value)) return fallback;
  const items = value.map((item) => String(item).trim()).filter(Boolean);
  return items.length ? items : fallback;
}

function today(): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date());
}

function badRequest(message: string) {
  return NextResponse.json({ error: message }, { status: 400 });
}

export async function GET(request: Request) {
  const site = siteFromRequest(request);
  if (!site) return NextResponse.json({});

  const state = stateFor(site);

  if (site === "ananya-vivaan-wedding") {
    return NextResponse.json({
      wishes: state.wishes ?? [],
      diyasLit: state.diyasLit ?? 108,
    });
  }

  // Let the newer invitations keep their built-in guestbook entries until a
  // guest actually posts something through this shared route.
  if (prototypeSites.has(site) && state.entries.length === 0) {
    return NextResponse.json({});
  }

  return NextResponse.json({ entries: state.entries });
}

export async function POST(request: Request) {
  const site = siteFromRequest(request);
  if (!site) return badRequest("Unknown invitation.");

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return badRequest("Invalid request.");
  }

  if (!body || typeof body !== "object") {
    return badRequest("Invalid request.");
  }

  const state = stateFor(site);

  if (site === "ananya-vivaan-wedding") {
    if (body.action === "light_diya") {
      state.diyasLit = (state.diyasLit ?? 108) + 1;
      return NextResponse.json({
        wishes: state.wishes ?? [],
        diyasLit: state.diyasLit,
      });
    }

    const name = text(body.name);
    if (!name) return badRequest("Guest name is required.");

    const attending = body.attending === "blessings" ? "blessings" : "yes";
    const guests = text(body.guestCount, "2 Guests") || "2 Guests";
    const blessing = text(body.blessing);
    const wish: Entry = {
      id: `wish-${Date.now()}`,
      name,
      relation:
        attending === "yes"
          ? `Attending • ${guests}`
          : "Sending Warm Blessings",
      message:
        blessing ||
        (attending === "yes"
          ? "Delighted to celebrate every phera, flower, and melody with you in Udaipur!"
          : "Sending warmest blessings and love for a radiant forever together."),
      timestamp: "Just now",
    };

    state.wishes = [wish, ...(state.wishes ?? [])].slice(0, 30);
    state.diyasLit = (state.diyasLit ?? 108) + 1;

    return NextResponse.json(
      {
        wish,
        wishes: state.wishes,
        diyasLit: state.diyasLit,
      },
      { status: 201 }
    );
  }

  const name = text(body.name) || text(body.guestName);
  if (!name) return badRequest("Name is required.");

  if (site === "naina-aditya-wedding") {
    const attending = body.attending === "no" ? "no" : "yes";
    const guests = guestCount(body.guests, 12);
    const dietary = text(body.dietary, "Pure Veg Express") || "Pure Veg Express";
    const dialogue = text(body.dialogue);
    const entry: Entry = {
      id: `f-${Date.now()}`,
      name,
      attending,
      guests: attending === "yes" ? guests : 0,
      dietary: attending === "yes" ? dietary : undefined,
      dialogue:
        dialogue ||
        (attending === "yes"
          ? "Picture abhi baaki hai — see you on Platform 1!"
          : "Sending blockbuster blessings from afar!"),
    };

    state.entries = [entry, ...state.entries].slice(0, 30);
    return NextResponse.json(
      { entry, entries: state.entries },
      { status: 201 }
    );
  }

  if (site === "meera-kabir-wedding") {
    const attending = body.attending === "no" ? "no" : "yes";
    const guests = guestCount(body.guests, 10);
    const dietary = text(body.dietary, "Pure Vegetarian") || "Pure Vegetarian";
    const note = text(body.note);
    const entry: Entry = {
      id: `r-${Date.now()}`,
      name,
      attending,
      guests: attending === "yes" ? guests : 0,
      dietary: attending === "yes" ? dietary : undefined,
      note:
        note ||
        (attending === "yes"
          ? "Looking forward to celebrating in Jodhpur."
          : "Sending warm wishes."),
    };

    state.entries = [entry, ...state.entries].slice(0, 25);
    return NextResponse.json(
      { entry, entries: state.entries },
      { status: 201 }
    );
  }

  if (site === "meera-karthik-wedding") {
    const relation = text(body.relation, "Invited Guest") || "Invited Guest";
    const attending = body.attending === "no" ? "no" : "yes";
    const guests = guestCount(body.guests, 10);
    const events = stringList(body.events, ["Subha Muhurtham"]);
    const dietary = text(body.dietary, "Sattvic Vegetarian") || "Sattvic Vegetarian";
    const blessing = text(body.blessing);
    const entry: Entry = {
      id: `ashirwad-${Date.now()}`,
      name,
      relation,
      attending,
      guests: attending === "yes" ? guests : 0,
      events: attending === "yes" ? events : [],
      dietary: attending === "yes" ? dietary : undefined,
      blessing:
        blessing ||
        (attending === "yes"
          ? "Joining both families in Mylapore for the Subha Muhurtham!"
          : "Sending warmest Ashirwad and prayers from afar."),
      createdAt: today(),
    };

    state.entries = [entry, ...state.entries].slice(0, 36);
    return NextResponse.json(
      { entry, entries: state.entries },
      { status: 201 }
    );
  }

  if (site === "saee-atharva-wedding") {
    const attending = body.attending === "no" ? "no" : "yes";
    const guests = guestCount(body.guests, 12);
    const dietary = text(body.dietary, "Traditional Pure Veg") || "Traditional Pure Veg";
    const note = text(body.note);
    const entry: Entry = {
      id: `m-${Date.now()}`,
      name,
      attending,
      guests: attending === "yes" ? guests : 0,
      dietary: attending === "yes" ? dietary : undefined,
      note:
        note ||
        (attending === "yes"
          ? "Looking forward to celebrating Saee & Atharva in Mulshi."
          : "Sending warm blessings from afar."),
    };

    state.entries = [entry, ...state.entries].slice(0, 30);
    return NextResponse.json(
      { entry, entries: state.entries },
      { status: 201 }
    );
  }

  if (site === "ananya-kabir-wedding") {
    const relation = text(body.relation, "Invited Guest") || "Invited Guest";
    const attending = body.attending === "no" ? "no" : "yes";
    const guests = guestCount(body.guests, 10);
    const events = stringList(body.events, ["Pheras"]);
    const dietary = text(body.dietary, "No Restrictions") || "No Restrictions";
    const blessing = text(body.blessing);
    const entry: Entry = {
      id: `lantern-${Date.now()}`,
      name,
      relation,
      attending,
      guests: attending === "yes" ? guests : 0,
      events: attending === "yes" ? events : [],
      dietary: attending === "yes" ? dietary : undefined,
      blessing:
        blessing ||
        (attending === "yes"
          ? "Joining both families beneath the stars in Jaipur."
          : "Sending warmest blessings and light from afar."),
      createdAt: today(),
    };

    state.entries = [entry, ...state.entries].slice(0, 36);
    return NextResponse.json(
      { entry, entries: state.entries },
      { status: 201 }
    );
  }

  if (site === "swanandi-aarav-wedding") {
    const relation = text(body.relation, "Invited Guest") || "Invited Guest";
    const attending = body.attending === "no" ? "no" : "yes";
    const guests = guestCount(body.guests, 10);
    const blessing = text(body.blessing);
    const entry: Entry = {
      id: `sb-${Date.now()}`,
      name,
      relation,
      attending,
      guests: attending === "yes" ? guests : 0,
      blessing:
        blessing ||
        (attending === "yes"
          ? "Joining both families at Sahyadri Heritage Lawns in Pune!"
          : "Sending warmest Ashirwad and prayers from afar."),
      createdAt: today(),
    };

    state.entries = [entry, ...state.entries].slice(0, 36);
    return NextResponse.json({ entry, entries: state.entries }, { status: 201 });
  }

  // The newer demos each post a different guestbook shape. Keep every field
  // they send so their own walls and wish lists can render the entry.
  const fields = { ...body };
  delete fields.website;
  delete fields.action;
  const attending = body.attending === "no" ? "no" : "yes";
  const entry: Entry = {
    ...fields,
    id: `guest-${Date.now()}`,
    name,
    guestName: text(body.guestName) || name,
    attending,
    guests:
      attending === "yes"
        ? guestCount(body.guests ?? body.guestCount, 10)
        : 0,
    createdAt: today(),
  };

  state.entries = [entry, ...state.entries].slice(0, 40);
  return NextResponse.json({ entry, entries: state.entries }, { status: 201 });
}
