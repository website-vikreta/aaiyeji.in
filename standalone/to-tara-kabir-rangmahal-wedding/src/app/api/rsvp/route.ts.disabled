import { NextResponse } from "next/server";
import { INITIAL_WISHES, RsvpWish } from "@/data/utsavData";

let wishStore: RsvpWish[] = [...INITIAL_WISHES];

export async function GET() {
  return NextResponse.json({ entries: wishStore });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const rawName = typeof body?.name === "string" ? body.name.trim() : "";

    if (!rawName) {
      return NextResponse.json(
        { error: "Please enter your name to send your RSVP." },
        { status: 400 }
      );
    }

    const allowedSides: RsvpWish["side"][] = [
      "Bride · Suryavanshi",
      "Groom · Rathore",
      "Friends & Guests",
    ];
    const side: RsvpWish["side"] = allowedSides.includes(body?.side)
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

    const entry: RsvpWish = {
      id: `w-${Date.now()}`,
      name: rawName.slice(0, 100),
      side,
      attending,
      guests,
      ceremonies,
      blessing,
      createdAt: new Date().toISOString(),
    };

    wishStore = [entry, ...wishStore].slice(0, 30);

    return NextResponse.json({ entry, entries: wishStore }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
