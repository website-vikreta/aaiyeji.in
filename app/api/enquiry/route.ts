import { NextResponse } from "next/server";
import { validateEnquiry, buildEnquiryMessage, type EnquiryValues } from "@/lib/validation";
import { getPackage } from "@/lib/pricing";

export const runtime = "nodejs";

// Server-only (no NEXT_PUBLIC_), so the private key never reaches the browser.
const SERVICE_ID = process.env.EMAILJS_SERVICE_ID ?? "";
const TEMPLATE_ID = process.env.EMAILJS_TEMPLATE_ID ?? "";
const PUBLIC_KEY = process.env.EMAILJS_PUBLIC_KEY ?? "";
const PRIVATE_KEY = process.env.EMAILJS_PRIVATE_KEY ?? "";
const TO_EMAIL = (process.env.ENQUIRY_TO_EMAIL ?? "").trim();

const FIELDS = ["name", "whatsapp", "occasion", "eventDate", "pkg", "notes"] as const;
const MAX_LEN = 2000;

const bad = (status: number, error: string) => NextResponse.json({ success: false, error }, { status });

/**
 * POST /api/enquiry — body: EnquiryValues (+ `website` honeypot).
 * Re-validates on the server, then emails the enquiry via EmailJS with the private key.
 * The EmailJS template's "To Email" must be {{to_email}}.
 */
export async function POST(req: Request) {
  let raw: Record<string, unknown>;
  try {
    raw = (await req.json()) as Record<string, unknown>;
  } catch {
    return bad(400, "Invalid request");
  }

  // Honeypot: real visitors never see or fill this. Pretend success so bots move on.
  if (typeof raw.website === "string" && raw.website.trim()) return NextResponse.json({ success: true });

  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY || !PRIVATE_KEY || !TO_EMAIL) {
    console.error("[enquiry] EmailJS / ENQUIRY_TO_EMAIL env is not configured");
    return bad(503, "Enquiry email is unavailable");
  }

  const values = Object.fromEntries(
    FIELDS.map((k) => [k, typeof raw[k] === "string" ? (raw[k] as string).trim().slice(0, MAX_LEN) : ""])
  ) as unknown as EnquiryValues;

  if (Object.keys(validateEnquiry(values)).length) return bad(400, "Please check the form and try again");

  const pkg = getPackage(values.pkg);
  const packageLabel = pkg ? `${pkg.name} · ${pkg.priceLabel}` : "Help me choose";

  try {
    const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id: SERVICE_ID,
        template_id: TEMPLATE_ID,
        user_id: PUBLIC_KEY,
        accessToken: PRIVATE_KEY,
        template_params: {
          to_email: TO_EMAIL,
          to_name: "Aaiyeji",
          name: values.name,
          mobile: values.whatsapp,
          whatsapp: values.whatsapp,
          // wa.me needs country code; assume India for bare 10-digit numbers.
          wa_number: ((d) => (d.length === 10 ? `91${d}` : d))(values.whatsapp.replace(/\D/g, "")),
          occasion: values.occasion,
          event_date: values.eventDate || "Not specified",
          package: packageLabel,
          service: values.occasion,
          notes: values.notes || "None",
          message: buildEnquiryMessage(values, packageLabel),
        },
      }),
    });
    if (!res.ok) {
      console.error("[enquiry] EmailJS failed:", res.status, await res.text());
      return bad(502, "Could not send");
    }
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[enquiry] send error:", err);
    return bad(502, "Could not send");
  }
}
