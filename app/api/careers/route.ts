import { NextResponse } from "next/server";
import { getCareerRole, MAX_RESUME_BYTES, MAX_RESUME_MB } from "@/lib/careers";
import { deleteResume, saveResume } from "@/lib/resume-store";
import { siteConfig } from "@/lib/site-config";
import { isValidWhatsAppNumber, normalizePhone } from "@/lib/validation";

export const runtime = "nodejs";

// Server-only (no NEXT_PUBLIC_), so the private key never reaches the browser.
const SERVICE_ID = process.env.EMAILJS_SERVICE_ID ?? "";
const TEMPLATE_ID = process.env.EMAILJS_CAREERS_TEMPLATE_ID || process.env.EMAILJS_TEMPLATE_ID || "";
const PUBLIC_KEY = process.env.EMAILJS_PUBLIC_KEY ?? "";
const PRIVATE_KEY = process.env.EMAILJS_PRIVATE_KEY ?? "";
const TO_EMAIL = (process.env.ENQUIRY_TO_EMAIL ?? "").trim();
// Copy of every application to the hiring contact. The EmailJS template's "Cc" field must be {{cc_email}}.
const CC_EMAIL = "pritimondal2414@gmail.com";
// Optional: copy every application to a Google Sheet through a Make.com webhook. Empty URL = off.
const SHEET_WEBHOOK_URL = (process.env.MAKE_CAREERS_WEBHOOK_URL ?? "").trim();
const SHEET_WEBHOOK_KEY = (process.env.MAKE_CAREERS_API_KEY ?? "").trim();

const bad = (status: number, error: string) => NextResponse.json({ success: false, error }, { status });
const pdfError = "Please attach your resume as a PDF.";

/** Resolve public origin cleanly behind Netlify / CDN proxies so resume links in email never point to localhost. */
function requestOrigin(req: Request): string {
  const host = (req.headers.get("x-forwarded-host") ?? req.headers.get("host") ?? "").split(",")[0].trim();
  if (host) {
    const proto = (req.headers.get("x-forwarded-proto") ?? "").split(",")[0].trim() || (/^(localhost|127\.0\.0\.1)(:\d+)?$/i.test(host) ? "http" : "https");
    return `${proto}://${host}`;
  }
  const reqOrigin = new URL(req.url).origin;
  if (!/localhost|127\.0\.0\.1/.test(reqOrigin)) return reqOrigin;
  return siteConfig.url;
}

/** Copy the application to Google Sheets via Make.com. Never throws: the email is the source of truth. */
async function sendToSheet(row: Record<string, string>) {
  if (!SHEET_WEBHOOK_URL) return;
  try {
    const res = await fetch(SHEET_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-make-apikey": SHEET_WEBHOOK_KEY },
      body: JSON.stringify(row),
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) console.error("[careers] sheet webhook failed:", res.status);
  } catch (err) {
    console.error("[careers] sheet webhook error:", err);
  }
}

/**
 * POST /api/careers (multipart): role, name, email, phone, notes, resume (PDF).
 * Checks every field again, stores the PDF in Netlify Blobs, then emails the application
 * with a download link through the same EmailJS template as the enquiry form
 * (its "To Email" must be {{to_email}}).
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

  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY || !PRIVATE_KEY || !TO_EMAIL) {
    console.error("[careers] EmailJS / ENQUIRY_TO_EMAIL env is not configured");
    return bad(503, "Applications are unavailable right now");
  }

  const role = getCareerRole(str("role", 120));
  if (!role) return bad(400, "Unknown role");

  const name = str("name", 80);
  const email = str("email", 120);
  const phone = str("phone", 20);
  const notes = str("notes", 1000);

  if (name.length < 2) return bad(400, "Please enter your full name.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return bad(400, "Please enter a valid email.");
  if (phone && !isValidWhatsAppNumber(phone)) return bad(400, "Please enter a valid phone number.");

  const resume = form.get("resume");
  if (!(resume instanceof File) || resume.size === 0) return bad(400, pdfError);
  if (!resume.name.toLowerCase().endsWith(".pdf")) return bad(400, pdfError);
  if (resume.size > MAX_RESUME_BYTES) return bad(400, `Your resume must be under ${MAX_RESUME_MB} MB.`);

  const data = await resume.arrayBuffer();
  // Check the file really is a PDF, not just named like one.
  if (new TextDecoder().decode(data.slice(0, 5)) !== "%PDF-") return bad(400, pdfError);

  const fileName = resume.name.replace(/[^\w.\- ]+/g, "").slice(0, 120) || "resume.pdf";
  let resumeId: string;
  let resumeUrl: string;
  try {
    resumeId = await saveResume(data, fileName);
    resumeUrl = `${requestOrigin(req)}/api/careers/resume/${resumeId}`;
  } catch (err) {
    console.error("[careers] resume upload failed:", err);
    return bad(502, "Could not upload your resume");
  }

  const digits = normalizePhone(phone);
  // Shared enquiry EmailJS template only displays `notes`, so keep email + resume link visible there too.
  const sharedNotes = [
    `Email: ${email}`,
    `Resume (${fileName}): ${resumeUrl}`,
    notes ? `Notes: ${notes}` : null,
  ]
    .filter(Boolean)
    .join(" | ");
  const message = [
    `New application: ${role.title}`,
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone || "Not given"}`,
    `Resume (PDF): ${resumeUrl}`,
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
          cc_email: CC_EMAIL,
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
          notes: sharedNotes,
          applicant_notes: notes || "None",
          resume: resumeUrl,
          resume_name: fileName,
          message,
        },
      }),
    });
    if (!res.ok) {
      console.error("[careers] EmailJS failed:", res.status, await res.text());
      await deleteResume(resumeId).catch(() => {});
      return bad(502, "Could not send");
    }
    await sendToSheet({
      submittedAt: new Date().toISOString(),
      role: role.title,
      roleSlug: role.slug,
      name,
      email,
      phone,
      resumeUrl,
      resumeName: fileName,
      notes,
    });
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[careers] send error:", err);
    await deleteResume(resumeId).catch(() => {});
    return bad(502, "Could not send");
  }
}
