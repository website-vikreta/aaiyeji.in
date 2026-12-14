import { NextResponse } from "next/server";
import { getCareerRole, isValidLink } from "@/lib/careers";
import { isValidWhatsAppNumber, normalizePhone } from "@/lib/validation";

export const runtime = "nodejs";

// Server-only (no NEXT_PUBLIC_), so the private key never reaches the browser.
const SERVICE_ID = process.env.EMAILJS_SERVICE_ID ?? "";
const TEMPLATE_ID = process.env.EMAILJS_TEMPLATE_ID ?? "";
const PUBLIC_KEY = process.env.EMAILJS_PUBLIC_KEY ?? "";
const PRIVATE_KEY = process.env.EMAILJS_PRIVATE_KEY ?? "";
const TO_EMAIL = (process.env.ENQUIRY_TO_EMAIL ?? "").trim();

const bad = (status: number, error: string) => NextResponse.json({ success: false, error }, { status });

/**
 * POST /api/careers: role, name, email, phone, resume (a link), notes, plus a hidden honeypot.
 * Checks every field again, then emails the application through the same EmailJS
 * template as the enquiry form (its "To Email" must be {{to_email}}).
 */
export async function POST(req: Request) {
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return bad(400, "Invalid request");
  }

  const str = (key: string, max: number) => {
    const value = form.get(key);
    return typeof value === "string" ? value.trim().slice(0, max) : "";
  };

  // Honeypot: people never see this field. Pretend success so bots move on.
  if (str("aaiyeji_hp_9f2", 200)) return NextResponse.json({ success: true });

  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY || !PRIVATE_KEY || !TO_EMAIL) {
    console.error("[careers] EmailJS / ENQUIRY_TO_EMAIL env is not configured");
    return bad(503, "Applications are unavailable right now");
  }

  const role = getCareerRole(str("role", 120));
  if (!role) return bad(400, "Unknown role");

  const name = str("name", 80);
  const email = str("email", 120);
  const phone = str("phone", 20);
  const resume = str("resume", 300);
  const notes = str("notes", 1000);

  if (name.length < 2) return bad(400, "Please enter your full name.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return bad(400, "Please enter a valid email.");
  if (phone && !isValidWhatsAppNumber(phone)) return bad(400, "Please enter a valid phone number.");
  if (!isValidLink(resume)) return bad(400, "Please paste a link that starts with https://");

  const digits = normalizePhone(phone);
  const message = [
    `New application: ${role.title}`,
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone || "Not given"}`,
    `Resume: ${resume}`,
    `Notes: ${notes || "None"}`,
  ].join("\n");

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
          name,
          email,
          reply_to: email,
          mobile: phone || "Not given",
          whatsapp: phone || "Not given",
          // wa.me needs a country code; assume India for bare 10-digit numbers.
          wa_number: digits ? (digits.length === 10 ? `91${digits}` : digits) : "",
          occasion: `Job application: ${role.title}`,
          event_date: "Not applicable",
          package: "Careers",
          service: role.title,
          notes: notes || "None",
          resume,
          message,
        },
      }),
    });
    if (!res.ok) {
      console.error("[careers] EmailJS failed:", res.status, await res.text());
      return bad(502, "Could not send");
    }
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[careers] send error:", err);
    return bad(502, "Could not send");
  }
}
