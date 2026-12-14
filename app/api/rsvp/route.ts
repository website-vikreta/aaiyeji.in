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
type Body = Record<string, unknown>;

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

// Only the fields each invitation actually posts are accepted. Anything else
// is rejected before the request can reach the guestbook state.
const siteFields: Record<string, readonly string[]> = {
  "naina-aditya-wedding": [
    "name",
    "attending",
    "guests",
    "dietary",
    "dialogue",
  ],
  "meera-kabir-wedding": ["name", "attending", "guests", "dietary", "note"],
  "meera-karthik-wedding": [
    "name",
    "relation",
    "attending",
    "guests",
    "events",
    "dietary",
    "blessing",
  ],
  "saee-atharva-wedding": ["name", "attending", "guests", "dietary", "note"],
  "ananya-kabir-wedding": [
    "name",
    "relation",
    "attending",
    "guests",
    "events",
    "dietary",
    "blessing",
  ],
  "swanandi-aarav-wedding": [
    "name",
    "relation",
    "attending",
    "guests",
    "blessing",
  ],
  "ananya-vivaan-wedding": [
    "action",
    "name",
    "attending",
    "guestCount",
    "selectedEvents",
    "blessing",
  ],
  "ananya-aarav-wedding": [
    "guestName",
    "guestCount",
    "attending",
    "message",
  ],
  "ira-kabir-wedding": [
    "name",
    "side",
    "attending",
    "guests",
    "ceremonies",
    "songRequest",
    "message",
  ],
  "meher-zorawar-wedding": [
    "name",
    "side",
    "attending",
    "guests",
    "ceremonies",
    "bhangraTrack",
    "message",
  ],
  "tara-kabir-rangmahal-wedding": [
    "name",
    "side",
    "attending",
    "guests",
    "ceremonies",
    "blessing",
  ],
  "meera-siddharth-pune-wedding": [
    "name",
    "side",
    "attending",
    "guests",
    "ceremonies",
    "blessing",
  ],
  "aditya-sanika-wedding": [
    "name",
    "code",
    "phone",
    "attending",
    "guests",
    "events",
    "meal",
    "message",
    "website",
  ],
};

const mealOptions = new Set(["vegetarian", "jain", "non-vegetarian", "vegan"]);

const maxBodyBytes = 12 * 1024;
const maxNameLength = 120;
const maxLabelLength = 120;
const maxMessageLength = 1000;
const maxListItems = 12;
const maxListItemLength = 80;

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

class PayloadError extends Error {}

function invalid(): never {
  throw new PayloadError("Invalid request.");
}

function parseBody(raw: string): Body {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return invalid();
  }

  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return invalid();
  }

  return parsed as Body;
}

function assertKnownFields(site: string, body: Body): void {
  const allowed = siteFields[site];
  if (!allowed) invalid();

  for (const key of Object.keys(body)) {
    if (!allowed.includes(key)) invalid();
  }
}

function stringField(
  body: Body,
  key: string,
  maxLength: number,
  fallback = ""
): string {
  const raw = body[key];
  if (raw === undefined || raw === null) return fallback;
  if (typeof raw !== "string") return invalid();

  const value = raw.trim();
  if (value.length > maxLength) return invalid();
  return value || fallback;
}

function nameFromBody(body: Body): string {
  const name =
    (body.name !== undefined ? stringField(body, "name", maxNameLength) : "") ||
    (body.guestName !== undefined
      ? stringField(body, "guestName", maxNameLength)
      : "");

  if (!name) invalid();
  return name;
}

function attendingField(
  body: Body,
  options: readonly string[] = ["yes", "no"]
): string {
  const raw = body.attending;
  if (raw === undefined || raw === null) return options[0];
  if (typeof raw !== "string" || !options.includes(raw)) return invalid();
  return raw;
}

function countField(body: Body, key: string, max: number): number {
  const raw = body[key];
  if (raw === undefined || raw === null || raw === "") return 2;
  if (typeof raw !== "number" && typeof raw !== "string") return invalid();

  const value = Number(raw);
  if (!Number.isFinite(value)) return invalid();
  return Math.max(1, Math.min(max, Math.trunc(value)));
}

function listField(
  body: Body,
  key: string,
  fallback: readonly string[]
): string[] {
  const raw = body[key];
  if (raw === undefined || raw === null) return [...fallback];
  if (!Array.isArray(raw) || raw.length > maxListItems) return invalid();

  const values: string[] = [];
  for (const item of raw) {
    if (typeof item !== "string") return invalid();
    const value = item.trim();
    if (!value) continue;
    if (value.length > maxListItemLength) return invalid();
    if (!values.includes(value)) values.push(value);
  }

  return values.length ? values : [...fallback];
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

function payloadTooLarge() {
  return NextResponse.json(
    { error: "Request is too large." },
    { status: 413 }
  );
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

  const declaredLength = Number(request.headers.get("content-length") ?? "");
  if (Number.isFinite(declaredLength) && declaredLength > maxBodyBytes) {
    return payloadTooLarge();
  }

  let raw: string;
  try {
    raw = await request.text();
  } catch {
    return badRequest("Invalid request.");
  }

  if (new TextEncoder().encode(raw).length > maxBodyBytes) {
    return payloadTooLarge();
  }

  try {
    const body = parseBody(raw);
    assertKnownFields(site, body);
    return handlePost(site, body);
  } catch (error) {
    if (error instanceof PayloadError) return badRequest("Invalid request.");
    throw error;
  }
}

function handlePost(site: string, body: Body): NextResponse {
  const state = stateFor(site);

  if (site === "ananya-vivaan-wedding") {
    const action = stringField(body, "action", 40);

    if (action) {
      if (action !== "light_diya") invalid();
      state.diyasLit = (state.diyasLit ?? 108) + 1;
      return NextResponse.json({
        wishes: state.wishes ?? [],
        diyasLit: state.diyasLit,
      });
    }

    const name = nameFromBody(body);
    const attending = attendingField(body, ["yes", "blessings"]);
    listField(body, "selectedEvents", []);
    const guests =
      stringField(body, "guestCount", 40, "2 Guests") || "2 Guests";
    const blessing = stringField(body, "blessing", maxMessageLength);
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

  const name = nameFromBody(body);

  if (site === "naina-aditya-wedding") {
    const attending = attendingField(body);
    const guests = countField(body, "guests", 12);
    const dietary = stringField(
      body,
      "dietary",
      maxLabelLength,
      "Pure Veg Express"
    );
    const dialogue = stringField(body, "dialogue", maxMessageLength);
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
    const attending = attendingField(body);
    const guests = countField(body, "guests", 10);
    const dietary = stringField(
      body,
      "dietary",
      maxLabelLength,
      "Pure Vegetarian"
    );
    const note = stringField(body, "note", maxMessageLength);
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
    const relation = stringField(
      body,
      "relation",
      maxLabelLength,
      "Invited Guest"
    );
    const attending = attendingField(body);
    const guests = countField(body, "guests", 10);
    const events = listField(body, "events", ["Subha Muhurtham"]);
    const dietary = stringField(
      body,
      "dietary",
      maxLabelLength,
      "Sattvic Vegetarian"
    );
    const blessing = stringField(body, "blessing", maxMessageLength);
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
    const attending = attendingField(body);
    const guests = countField(body, "guests", 12);
    const dietary = stringField(
      body,
      "dietary",
      maxLabelLength,
      "Traditional Pure Veg"
    );
    const note = stringField(body, "note", maxMessageLength);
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
    const relation = stringField(
      body,
      "relation",
      maxLabelLength,
      "Invited Guest"
    );
    const attending = attendingField(body);
    const guests = countField(body, "guests", 10);
    const events = listField(body, "events", ["Pheras"]);
    const dietary = stringField(
      body,
      "dietary",
      maxLabelLength,
      "No Restrictions"
    );
    const blessing = stringField(body, "blessing", maxMessageLength);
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
    const relation = stringField(
      body,
      "relation",
      maxLabelLength,
      "Invited Guest"
    );
    const attending = attendingField(body);
    const guests = countField(body, "guests", 10);
    const blessing = stringField(body, "blessing", maxMessageLength);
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

  if (site === "ananya-aarav-wedding") {
    const attending = attendingField(body);
    const guests =
      attending === "yes" ? countField(body, "guestCount", 10) : 0;
    const message = stringField(body, "message", maxMessageLength);
    const entry: Entry = {
      id: `guest-${Date.now()}`,
      name,
      guestName: name,
      attending,
      guests,
      guestCount: guests,
      message,
      createdAt: today(),
    };

    state.entries = [entry, ...state.entries].slice(0, 40);
    return NextResponse.json({ entry, entries: state.entries }, { status: 201 });
  }

  if (site === "ira-kabir-wedding") {
    const side = stringField(body, "side", maxLabelLength);
    const attending = attendingField(body);
    const guests = attending === "yes" ? countField(body, "guests", 10) : 0;
    const ceremonies =
      attending === "yes" ? listField(body, "ceremonies", []) : [];
    const songRequest = stringField(body, "songRequest", maxLabelLength);
    const message = stringField(body, "message", maxMessageLength);
    const entry: Entry = {
      id: `guest-${Date.now()}`,
      name,
      side,
      attending,
      guests,
      ceremonies,
      songRequest,
      message,
      createdAt: today(),
    };

    state.entries = [entry, ...state.entries].slice(0, 40);
    return NextResponse.json({ entry, entries: state.entries }, { status: 201 });
  }

  if (site === "meher-zorawar-wedding") {
    const side = stringField(body, "side", maxLabelLength);
    const attending = attendingField(body);
    const guests = attending === "yes" ? countField(body, "guests", 10) : 0;
    const ceremonies =
      attending === "yes" ? listField(body, "ceremonies", []) : [];
    const bhangraTrack = stringField(body, "bhangraTrack", maxLabelLength);
    const message = stringField(body, "message", maxMessageLength);
    const entry: Entry = {
      id: `guest-${Date.now()}`,
      name,
      side,
      attending,
      guests,
      ceremonies,
      bhangraTrack,
      message,
      createdAt: today(),
    };

    state.entries = [entry, ...state.entries].slice(0, 40);
    return NextResponse.json({ entry, entries: state.entries }, { status: 201 });
  }

  if (
    site === "tara-kabir-rangmahal-wedding" ||
    site === "meera-siddharth-pune-wedding"
  ) {
    const side = stringField(body, "side", maxLabelLength);
    const attending = attendingField(body);
    const guests = attending === "yes" ? countField(body, "guests", 10) : 0;
    const ceremonies =
      attending === "yes" ? listField(body, "ceremonies", []) : [];
    const blessing = stringField(body, "blessing", maxMessageLength);
    const entry: Entry = {
      id: `guest-${Date.now()}`,
      name,
      side,
      attending,
      guests,
      ceremonies,
      blessing,
      createdAt: today(),
    };

    state.entries = [entry, ...state.entries].slice(0, 40);
    return NextResponse.json({ entry, entries: state.entries }, { status: 201 });
  }

  if (site === "aditya-sanika-wedding") {
    // Honeypot submissions are acknowledged but never stored.
    const website = stringField(body, "website", 200);
    if (website) {
      return NextResponse.json({ entries: state.entries }, { status: 201 });
    }

    const code = stringField(body, "code", maxNameLength);
    const phone = stringField(body, "phone", 40);
    const attending = attendingField(body);
    const guests = attending === "yes" ? countField(body, "guests", 10) : 0;
    const events = attending === "yes" ? listField(body, "events", []) : [];
    const meal = stringField(body, "meal", maxLabelLength, "vegetarian");
    if (!mealOptions.has(meal)) invalid();
    const message = stringField(body, "message", maxMessageLength);
    const entry: Entry = {
      id: `rsvp-${Date.now()}`,
      code: code || name,
      name,
      phone,
      attending,
      guests,
      events,
      meal,
      message,
      createdAt: today(),
      updatedAt: today(),
    };

    state.entries = [entry, ...state.entries].slice(0, 40);
    return NextResponse.json({ entry, entries: state.entries }, { status: 201 });
  }

  // Defensive fallback for any future invitation wired into `prototypeSites`.
  // Every field is validated above, so nothing from the request is spread in.
  const attending = attendingField(body);
  const guestCount =
    attending === "yes"
      ? countField(
          body,
          body.guestCount !== undefined ? "guestCount" : "guests",
          10
        )
      : 0;
  const guestName =
    body.guestName !== undefined
      ? stringField(body, "guestName", maxNameLength)
      : name;
  const entry: Entry = {
    id: `guest-${Date.now()}`,
    name,
    guestName,
    attending,
    guests: guestCount,
    guestCount,
    side: stringField(body, "side", maxLabelLength),
    events: listField(body, "events", []),
    ceremonies: listField(body, "ceremonies", []),
    songRequest: stringField(body, "songRequest", maxLabelLength),
    bhangraTrack: stringField(body, "bhangraTrack", maxLabelLength),
    blessing: stringField(body, "blessing", maxMessageLength),
    message: stringField(body, "message", maxMessageLength),
    createdAt: today(),
  };

  state.entries = [entry, ...state.entries].slice(0, 40);
  return NextResponse.json({ entry, entries: state.entries }, { status: 201 });
}
