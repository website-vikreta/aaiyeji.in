import { NextResponse } from "next/server";
import { guestCode, wedding } from "@/lib/wedding";
import { listRsvps, removeRsvp, upsertRsvp } from "@/lib/rsvp-store";
import type { RsvpInput, RsvpMeal } from "@/lib/rsvp-types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const mealValues = new Set<RsvpMeal>([
  "vegetarian",
  "jain",
  "non-vegetarian",
  "vegan",
]);

const eventIds = new Set(wedding.events.map((event) => event.id));

function adminKey(): string {
  return process.env.RSVP_ADMIN_KEY ?? "royal2026";
}

function isAuthorised(request: Request): boolean {
  return request.headers.get("x-admin-key") === adminKey();
}

function cleanText(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

function badRequest(message: string): NextResponse {
  return NextResponse.json({ error: message }, { status: 400 });
}

export async function GET(request: Request) {
  if (!isAuthorised(request)) {
    return NextResponse.json(
      { error: "That passcode is not recognised." },
      { status: 401 },
    );
  }

  try {
    const records = await listRsvps();
    return NextResponse.json(
      { rsvps: records, total: records.length },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return NextResponse.json(
      { error: "The RSVP book could not be read. Please try again." },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  const length = Number(request.headers.get("content-length") ?? "0");
  if (length > 12_000) {
    return NextResponse.json({ error: "That reply is too large." }, { status: 413 });
  }

  let body: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > 12_000) {
      return NextResponse.json({ error: "That reply is too large." }, { status: 413 });
    }
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return badRequest("We could not read that reply.");
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return badRequest("We could not read that reply.");
  }

  // Quietly refuse bots that fill the hidden field.
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ error: "Unable to submit this reply." }, { status: 400 });
  }

  const name = cleanText(body.name, 80);
  if (name.length < 2) {
    return badRequest("Please share your name or family name.");
  }

  const attending = body.attending === "no" ? "no" : "yes";
  const phone = cleanText(body.phone, 22);
  const message = typeof body.message === "string"
    ? body.message
        .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
        .trim()
        .slice(0, 500)
    : "";

  const rawGuests = Number(body.guests);
  const guests =
    attending === "yes"
      ? Math.min(8, Math.max(1, Number.isFinite(rawGuests) ? Math.floor(rawGuests) : 1))
      : 0;

  const requestedEvents = Array.isArray(body.events)
    ? Array.from(
        new Set(
          body.events.filter(
            (event): event is string => typeof event === "string" && eventIds.has(event),
          ),
        ),
      )
    : [];

  if (attending === "yes" && requestedEvents.length === 0) {
    return badRequest("Please choose at least one celebration you will attend.");
  }

  const rawMeal = typeof body.meal === "string" ? (body.meal as RsvpMeal) : "vegetarian";
  const meal: RsvpMeal = mealValues.has(rawMeal) ? rawMeal : "vegetarian";

  const input: RsvpInput = {
    code: guestCode(name),
    name,
    phone,
    attending,
    guests,
    events: attending === "yes" ? requestedEvents : [],
    meal: attending === "yes" ? meal : "vegetarian",
    message,
  };

  try {
    const saved = await upsertRsvp(input);
    return NextResponse.json(
      {
        ok: true,
        id: saved.id,
        code: saved.code,
        updatedAt: saved.updatedAt,
        message:
          saved.createdAt !== saved.updatedAt
            ? "Your reply has been updated."
            : "Your reply has been saved.",
      },
      { status: 201, headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return NextResponse.json(
      {
        error:
          "We could not save your reply just now. Please try once more, or message us on WhatsApp.",
      },
      { status: 500 },
    );
  }
}

export async function DELETE(request: Request) {
  if (!isAuthorised(request)) {
    return NextResponse.json({ error: "Unauthorised." }, { status: 401 });
  }

  let id = "";
  try {
    const body = (await request.json()) as { id?: unknown };
    id = cleanText(body.id, 100);
  } catch {
    return badRequest("A response id is required.");
  }

  if (!id) return badRequest("A response id is required.");

  try {
    const removed = await removeRsvp(id);
    if (!removed) {
      return NextResponse.json({ error: "That response no longer exists." }, { status: 404 });
    }
    return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json(
      { error: "The response could not be removed." },
      { status: 500 },
    );
  }
}
