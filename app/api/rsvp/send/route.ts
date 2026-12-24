import { NextResponse } from "next/server";
import { isValidWhatsAppNumber } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Server-only. The Google Apps Script web app (apps-script/rsvp.gs) saves the row and mails the nightly summary.
const SCRIPT_URL = (process.env.RSVP_SCRIPT_URL ?? "").trim();
const SCRIPT_SECRET = process.env.RSVP_SCRIPT_SECRET ?? "";

const MAX_BODY = 4 * 1024;
const bad = (status: number, error: string) => NextResponse.json({ success: false, error }, { status });

/**
 * POST /api/rsvp/send (JSON): { slug, name, attending: boolean, guests?, phone?, message?, website? }
 * Validates, then forwards to the Apps Script, which only accepts slugs listed in the sheet's Config tab.
 * `website` is a honeypot: bots fill it, people never see it.
 */
export async function POST(req: Request) {
  const raw = await req.text().catch(() => "");
  if (raw.length > MAX_BODY) return bad(413, "Request is too large.");

  let body: Record<string, unknown>;
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error();
    body = parsed;
  } catch {
    return bad(400, "Invalid request.");
  }

  const str = (key: string, max: number) => (typeof body[key] === "string" ? (body[key] as string).trim().slice(0, max) : "");

  if (str("website", 200)) return NextResponse.json({ success: true }); // honeypot: pretend it worked, store nothing

  const slug = str("slug", 80);
  if (!/^[a-z0-9-]+$/.test(slug)) return bad(400, "Unknown invitation.");

  const name = str("name", 80);
  if (name.length < 2) return bad(400, "Please enter your name.");

  if (typeof body.attending !== "boolean") return bad(400, "Please choose yes or no.");
  const attending = body.attending;

  const phone = str("phone", 20);
  if (phone && !isValidWhatsAppNumber(phone)) return bad(400, "Please enter a valid phone number.");

  const n = Number(body.guests);
  const guests = attending ? (Number.isFinite(n) ? Math.max(1, Math.min(20, Math.trunc(n))) : 1) : 0;

  if (!SCRIPT_URL || !SCRIPT_SECRET) {
    console.error("[rsvp] RSVP_SCRIPT_URL / RSVP_SCRIPT_SECRET not configured");
    return bad(503, "RSVP is unavailable right now.");
  }

  try {
    // text/plain keeps it a simple request; Apps Script answers with a redirect that fetch follows.
    const res = await fetch(SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ secret: SCRIPT_SECRET, slug, name, phone, attending, guests, message: str("message", 500) }),
      signal: AbortSignal.timeout(15000),
    });
    const out = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (out?.ok) return NextResponse.json({ success: true });
    if (out?.error === "unknown invitation") return bad(400, "Unknown invitation.");
    throw new Error(`script said ${res.status} ${out?.error ?? "no json"}`);
  } catch (err) {
    console.error("[rsvp] save failed:", err);
    return bad(502, "Could not save your RSVP. Please try again.");
  }
}
