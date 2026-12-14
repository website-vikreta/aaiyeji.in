import { NextResponse } from "next/server";
import { INITIAL_BLESSINGS, RsvpBlessing } from "@/data/weddingData";

// Ephemeral in-memory store across warm serverless invocations
let blessingStore: RsvpBlessing[] = [...INITIAL_BLESSINGS];

export async function GET() {
  return NextResponse.json({ entries: blessingStore });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const rawName = typeof body?.name === "string" ? body.name.trim() : "";

    if (!rawName) {
      return NextResponse.json(
        { error: "Please share your name so we know who sends these warm wishes." },
        { status: 400 }
      );
    }

    const allowedSides: RsvpBlessing["side"][] = [
      "Bride · Deshmukh",
      "Groom · Joshi",
      "Friends & Guests",
    ];
    const side: RsvpBlessing["side"] = allowedSides.includes(body?.side)
      ? body.side
      : "Friends & Guests";

    const attending: "yes" | "no" = body?.attending === "no" ? "no" : "yes";
    const guests =
      attending === "yes"
        ? Math.min(8, Math.max(1, Number(body?.guests) || 1))
        : 0;
    const ceremonies = Array.isArray(body?.ceremonies)
      ? body.ceremonies.filter((c: unknown) => typeof c === "string").slice(0, 6)
      : [];
    const blessing =
      typeof body?.blessing === "string" ? body.blessing.trim().slice(0, 500) : "";

    const entry: RsvpBlessing = {
      id: `bl-${Date.now()}`,
      name: rawName.slice(0, 100),
      side,
      attending,
      guests,
      ceremonies,
      blessing,
      createdAt: new Date().toISOString(),
    };

    blessingStore = [entry, ...blessingStore].slice(0, 30);

    return NextResponse.json({ entry, entries: blessingStore }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
