import { NextResponse } from "next/server";
import { getCareerRole } from "@/lib/careers";
import { isValidWhatsAppNumber, normalizePhone } from "@/lib/validation";

export const runtime = "nodejs";

// Server-only (no NEXT_PUBLIC_), so the private key never reaches the browser.
const SERVICE_ID = process.env.EMAILJS_SERVICE_ID ?? "";
const TEMPLATE_ID = process.env.EMAILJS_TEMPLATE_ID ?? "";
const PUBLIC_KEY = process.env.EMAILJS_PUBLIC_KEY ?? "";
const PRIVATE_KEY = process.env.EMAILJS_PRIVATE_KEY ?? "";
const TO_EMAIL = (process.env.ENQUIRY_TO_EMAIL ?? "").trim();

// EmailJS Free caps requests at 50 KB and does not support attachments. Only attempt
// to attach the resume when a paid plan + Form File Attachment named `resume` are ready.
const ATTACHMENTS_ENABLED = process.env.EMAILJS_CAREERS_ATTACHMENTS === "true";

const MAX_RESUME_BYTES = 5 * 1024 * 1024;

const bad = (status: number, error: string) => NextResponse.json({ success: false, error }, { status });
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * POST /api/careers — multipart form: role, name, email, phone, notes, resume (+ hidden honeypot).
 * Re-validates on the server, then emails the application via EmailJS with the private key.
 * The EmailJS template's "To Email" must be {{to_email}}.
 * Text-only sending always stays under EmailJS's 50 KB variable limit. If
 * EMAILJS_CAREERS_ATTACHMENTS=true, it first tries /send-form with a Form File Attachment
 * named `resume`, then falls back to text-only so an application is never lost.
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

  // Honeypot: real visitors never see or fill this. Pretend success so bots move on.
  // Use a non-semantic field name so browser autofill never fills it by mistake.
  if (str("aaiyeji_hp_9f2", 200)) return NextResponse.json({ success: true });

  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY || !PRIVATE_KEY || !TO_EMAIL) {
    console.error("[careers] EmailJS / ENQUIRY_TO_EMAIL env is not configured");
    return bad(503, "Career email is unavailable");
  }

  const role = getCareerRole(str("role", 120));
  if (!role) return bad(400, "Unknown role");

  const name = str("name", 80);
  const email = str("email", 120);
  const phone = str("phone", 20);
  const notes = str("notes", 1000);

  if (name.length < 2) return bad(400, "Please tell us your full name.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return bad(400, "Please enter a valid email address.");
  if (phone && !isValidWhatsAppNumber(phone)) {
    return bad(400, "Please enter a valid phone number, or leave it empty.");
  }

  const resume = form.get("resume");
  if (!(resume instanceof File) || resume.size === 0) return bad(400, "Please attach your resume as a PDF.");
  if (!resume.name.toLowerCase().endsWith(".pdf")) return bad(400, "Please attach your resume as a PDF.");
  if (resume.size > MAX_RESUME_BYTES) return bad(400, "Your resume must be under 5 MB.");

  let buffer: Buffer;
  try {
    buffer = Buffer.from(await resume.arrayBuffer());
  } catch {
    return bad(400, "Please attach your resume as a PDF.");
  }
  if (buffer.subarray(0, 5).toString("ascii") !== "%PDF-") {
    return bad(400, "Please attach your resume as a PDF.");
  }

  const resumeName = resume.name.replace(/[\r\n]+/g, " ").slice(0, 160);
  const resumeSize = (resume.size / 1024 / 1024).toFixed(1);
  const digits = normalizePhone(phone);
  const baseMessage = [
    `Namaste Aaiyeji! I'd like to apply for the ${role.title} role.`,
    "",
    `Role: ${role.title}`,
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone || "Not provided"}`,
    `Portfolio / notes: ${notes || "None"}`,
    `Resume: ${resumeName} (${resumeSize} MB, PDF)`,
  ].join("\n");
  const resumeFollowUpNote =
    "Note: The resume PDF could not be attached automatically. Please reply to the applicant to request it.";

  const params = {
    to_email: TO_EMAIL,
    to_name: "Aaiyeji",
    name,
    email,
    applicant_email: email,
    reply_to: email,
    mobile: phone || "Not provided",
    whatsapp: phone || "Not provided",
    // wa.me needs country code; assume India for bare 10-digit numbers.
    wa_number: digits ? (digits.length === 10 ? `91${digits}` : digits) : "",
    occasion: `Career application — ${role.title}`,
    event_date: "Not applicable",
    package: "Careers",
    service: role.title,
    role: role.title,
    notes: notes || "None",
    resume_name: resumeName,
    resume_size: `${resumeSize} MB`,
  };

  if (ATTACHMENTS_ENABLED) {
    try {
      const formPayload = new FormData();
      formPayload.append("service_id", SERVICE_ID);
      formPayload.append("template_id", TEMPLATE_ID);
      formPayload.append("user_id", PUBLIC_KEY);
      formPayload.append("accessToken", PRIVATE_KEY);
      for (const [key, value] of Object.entries(params)) formPayload.append(key, value);
      formPayload.append("message", baseMessage);
      formPayload.append("resume", new Blob([new Uint8Array(buffer)], { type: "application/pdf" }), resumeName);

      const res = await fetch("https://api.emailjs.com/api/v1.0/email/send-form", {
        method: "POST",
        body: formPayload,
      });
      if (res.ok) return NextResponse.json({ success: true });
      console.error("[careers] EmailJS attachment send failed:", res.status, await res.text());
    } catch (err) {
      console.error("[careers] EmailJS attachment send error:", err);
    }
    // EmailJS allows 1 request/second.
    await sleep(1100);
  }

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
          ...params,
          message: `${baseMessage}\n\n${resumeFollowUpNote}`,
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
