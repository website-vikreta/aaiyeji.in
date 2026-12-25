import { after, NextResponse } from "next/server";
import { isValidWhatsAppNumber } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Server-only. The Google Apps Script web app (apps-script/rsvp.gs) saves each RSVP as a row in the Google Sheet.
const SCRIPT_URL = (process.env.RSVP_SCRIPT_URL ?? "").trim();
const SCRIPT_SECRET = process.env.RSVP_SCRIPT_SECRET ?? "";

const MAX_BODY = 4 * 1024;
const bad = (status: number, error: string) => NextResponse.json({ success: false, error }, { status });

/**
 * POST /api/rsvp/send (JSON): { slug, name, attending: boolean, guests?, phone?, message?, website? }
 * Validates, then answers at once, then forwards to the Apps Script (after the response) which appends a row.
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
  if (!/^[a-z0-9-]+$/.test(slug)) return bad(400, "Invalid request.");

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

  // Answer the guest now; saving to the sheet happens after the response, so a slow or failing
  // Google Script never slows down or breaks the invite. Up to 3 tries, then it is only logged.
  const payload = JSON.stringify({ secret: SCRIPT_SECRET, slug, name, phone, attending, guests, message: str("message", 500) });
  after(async () => {
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        // text/plain keeps it a simple request; Apps Script answers with a redirect that fetch follows.
        const res = await fetch(SCRIPT_URL, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: payload,
          signal: AbortSignal.timeout(20000),
        });
        const out = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
        if (out?.ok) return;
        if (out?.error === "unknown invitation") {
          console.error(`[rsvp] no sheet for slug=${slug}: run scripts/rsvp-sheet.sh ${slug}. RSVP not saved.`);
          return; // retrying cannot help
        }
        throw new Error(`script said ${res.status} ${out?.error ?? "no json"}`);
      } catch (err) {
        console.error(`[rsvp] save failed (try ${attempt}/3), slug=${slug}:`, err);
        if (attempt < 3) await new Promise((r) => setTimeout(r, attempt * 3000));
      }
    }
  });
  return NextResponse.json({ success: true });
}
