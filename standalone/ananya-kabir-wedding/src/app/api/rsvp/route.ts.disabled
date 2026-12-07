import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { INITIAL_LANTERNS, LanternRsvp } from "@/data/mosaicWeddingData";

const DATA_FILE = path.join(process.cwd(), "data", "rsvps.json");

let memoryEntries: LanternRsvp[] = [...INITIAL_LANTERNS];

async function readEntries(): Promise<LanternRsvp[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      memoryEntries = parsed;
      return parsed;
    }
    if (parsed && Array.isArray(parsed.entries)) {
      memoryEntries = parsed.entries;
      return parsed.entries;
    }
  } catch {
    try {
      await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
      await fs.writeFile(
        DATA_FILE,
        JSON.stringify(memoryEntries, null, 2),
        "utf8"
      );
    } catch {
      // Read-only serverless fallback
    }
  }
  return memoryEntries;
}

export async function GET() {
  const entries = await readEntries();
  return NextResponse.json({ entries });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? "").trim();
    const relation = String(body?.relation ?? "Invited Guest").trim();
    const attending = body?.attending === "no" ? "no" : "yes";
    const guests = Math.max(1, Math.min(10, Number(body?.guests ?? 2) || 2));
    const events = Array.isArray(body?.events)
      ? body.events.map((item: unknown) => String(item).trim()).filter(Boolean)
      : ["Pheras"];
    const dietary = String(body?.dietary ?? "No Restrictions").trim();
    const blessing = String(body?.blessing ?? "").trim();

    if (!name) {
      return NextResponse.json(
        { error: "Please enter your name to light a lantern." },
        { status: 400 }
      );
    }

    const formattedDate = new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(new Date());

    const entry: LanternRsvp = {
      id: `lantern-${Date.now()}`,
      name,
      relation: relation || "Invited Guest",
      attending,
      guests: attending === "yes" ? guests : 0,
      events: attending === "yes" ? events : [],
      dietary: attending === "yes" ? dietary : undefined,
      blessing:
        blessing ||
        (attending === "yes"
          ? "Joining both families beneath the stars in Jaipur."
          : "Sending warmest blessings and light from afar."),
      createdAt: formattedDate,
    };

    const current = await readEntries();
    const updated = [entry, ...current].slice(0, 36);
    memoryEntries = updated;

    try {
      await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
      await fs.writeFile(DATA_FILE, JSON.stringify(updated, null, 2), "utf8");
    } catch {
      // In-memory fallback on read-only hosts
    }

    return NextResponse.json({ entry, entries: updated }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Unable to record your RSVP right now." },
      { status: 400 }
    );
  }
}
