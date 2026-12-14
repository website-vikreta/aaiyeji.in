"use client";

import { useState } from "react";
import { ArrowRight, Check, FileText, Loader2 } from "lucide-react";
import { track } from "@/lib/analytics";
import { isValidWhatsAppNumber } from "@/lib/validation";
import type { CareerRole } from "@/lib/careers";

const field =
  "h-12 w-full rounded-xl border border-line bg-white px-4 text-base text-ink outline-none transition-[border-color,box-shadow] placeholder:text-ink-soft/70 focus:border-ink focus:shadow-[0_0_0_4px_rgb(59_26_40/0.07)] sm:text-[15px]";
const label = "mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft";

type Status = "idle" | "sending" | "sent" | "failed";
type FieldErrors = Partial<Record<"name" | "email" | "phone" | "resume", string>>;

// Non-semantic name so browser autofill/password managers never mistake this for a real field.
const HONEYPOT_FIELD = "aaiyeji_hp_9f2";

/**
 * Career application form. It submits straight to /api/careers, which emails
 * every field and the resume filename to the team through the same EmailJS
 * setup as the enquiry form. There is no WhatsApp hand-off.
 */
export function CareerApplyForm({ role }: { role: CareerRole }) {
  const [status, setStatus] = useState<Status>("idle");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const [resume, setResume] = useState<{ name: string; size: number } | null>(null);
  const [sentTo, setSentTo] = useState("");

  function chooseFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) {
      setResume(null);
      return;
    }
    setResume({ name: file.name, size: file.size });
    let message = "";
    if (!file.name.toLowerCase().endsWith(".pdf")) {
      message = "Please choose your resume as a PDF.";
    } else if (file.size > 5 * 1024 * 1024) {
      message = "That PDF is over 5 MB. Please upload a smaller file.";
    }
    setFieldErrors((prev) => ({ ...prev, resume: message || undefined }));
  }

  const clearField = (key: keyof FieldErrors) =>
    setFieldErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;

    const form = e.currentTarget;
    const data = new FormData(form);
    const str = (key: string) => String(data.get(key) ?? "").trim();

    const name = str("name");
    const email = str("email");
    const phone = str("phone");
    const file = data.get("resume");

    const nextErrors: FieldErrors = {};
    if (name.length < 2) nextErrors.name = "Please tell us your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = "Please enter a valid email address.";
    if (phone && !isValidWhatsAppNumber(phone)) nextErrors.phone = "Please enter a valid phone number, or leave it empty.";
    if (!(file instanceof File) || file.size === 0) nextErrors.resume = "Please attach your resume as a PDF.";
    else if (!file.name.toLowerCase().endsWith(".pdf")) nextErrors.resume = "Please attach your resume as a PDF.";
    else if (file.size > 5 * 1024 * 1024) nextErrors.resume = "Your resume must be under 5 MB.";

    const firstInvalid = (["name", "email", "phone", "resume"] as const).find((key) => nextErrors[key]);
    if (firstInvalid) {
      setFieldErrors(nextErrors);
      setFormError("");
      setStatus("idle");
      requestAnimationFrame(() => {
        const el = document.getElementById(firstInvalid === "resume" ? "career-resume" : `career-${firstInvalid}`);
        el?.focus({ preventScroll: true });
        el?.scrollIntoView({ behavior: "smooth", block: "center" });
      });
      return;
    }

    setFieldErrors({});
    setFormError("");
    setStatus("sending");

    try {
      const res = await fetch("/api/careers", { method: "POST", body: data });
      if (!res.ok) {
        const payload = (await res.json().catch(() => null)) as { error?: unknown } | null;
        const apiError = typeof payload?.error === "string" ? payload.error : "";
        setFormError(res.status < 500 && apiError ? apiError : "Could not send your application right now. Please try again in a moment.");
        setStatus("failed");
        return;
      }

      track("generate_lead", { form: "career", method: "email", role: role.slug });
      form.reset();
      setResume(null);
      setSentTo(name.split(/\s+/)[0] ?? "");
      setStatus("sent");
    } catch {
      setFormError("Could not send your application. Please check your connection and try again.");
      setStatus("failed");
    }
  }

  return (
    <div
      id="apply"
      className="relative scroll-mt-24 overflow-hidden rounded-[2rem] border border-line bg-white p-6 shadow-[0_40px_80px_-50px_rgb(59_26_40/0.45)] sm:p-8"
    >
      <h2 className="font-display text-2xl font-medium tracking-[-0.02em] sm:text-3xl">Apply now!</h2>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">Takes about two minutes.</p>

      <form
        onSubmit={submit}
        action="/api/careers"
        method="post"
        encType="multipart/form-data"
        noValidate
        className="mt-6"
        aria-describedby="career-apply-status"
      >
        <div className="space-y-4">
          <div>
            <label htmlFor="career-name" className={label}>
              Full Name
            </label>
            <input
              id="career-name"
              name="name"
              required
              autoComplete="name"
              maxLength={80}
              placeholder="Jane Doe"
              className={field}
              aria-invalid={Boolean(fieldErrors.name)}
              aria-describedby={fieldErrors.name ? "career-name-error" : undefined}
              onChange={() => clearField("name")}
            />
            {fieldErrors.name && (
              <p id="career-name-error" className="mt-1.5 text-xs font-medium text-coral">
                {fieldErrors.name}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="career-email" className={label}>
              Email
            </label>
            <input
              id="career-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              maxLength={120}
              placeholder="jane@company.com"
              className={field}
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={fieldErrors.email ? "career-email-error" : undefined}
              onChange={() => clearField("email")}
            />
            {fieldErrors.email && (
              <p id="career-email-error" className="mt-1.5 text-xs font-medium text-coral">
                {fieldErrors.email}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="career-phone" className={label}>
              Phone <span className="font-normal normal-case tracking-normal text-ink-soft/70">(optional)</span>
            </label>
            <input
              id="career-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              maxLength={20}
              placeholder="+91 98765 43210"
              className={field}
              aria-invalid={Boolean(fieldErrors.phone)}
              aria-describedby={fieldErrors.phone ? "career-phone-error" : undefined}
              onChange={() => clearField("phone")}
            />
            {fieldErrors.phone && (
              <p id="career-phone-error" className="mt-1.5 text-xs font-medium text-coral">
                {fieldErrors.phone}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="career-notes" className={label}>
              Notes / Links <span className="font-normal normal-case tracking-normal text-ink-soft/70">(optional)</span>
            </label>
            <textarea
              id="career-notes"
              name="notes"
              rows={3}
              maxLength={1000}
              placeholder="Portfolio, LinkedIn, GitHub, or anything else you'd like to share"
              className={`${field} h-auto resize-none py-3`}
            />
          </div>
          <div>
            <span className={label}>
              Resume <span className="font-normal normal-case tracking-normal text-ink-soft/70">(PDF, max 5MB)</span>
            </span>
            <label
              htmlFor="career-resume"
              className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-line bg-cream/40 px-4 py-3 transition-colors duration-300 hover:border-ink/30"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-coral shadow-[0_8px_20px_-12px_rgb(59_26_40/0.4)]">
                <FileText className="size-[18px]" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium">{resume ? resume.name : "Choose a PDF"}</span>
                <span className="mt-0.5 block text-xs text-ink-soft">
                  {resume ? `${(resume.size / 1024 / 1024).toFixed(1)} MB · PDF` : "PDF only · max 5 MB"}
                </span>
              </span>
              <span className="rounded-full border border-line bg-white px-3 py-1.5 text-xs font-semibold">Browse</span>
              <input
                id="career-resume"
                name="resume"
                type="file"
                accept="application/pdf,.pdf"
                required
                onChange={chooseFile}
                className="sr-only"
                aria-invalid={Boolean(fieldErrors.resume)}
                aria-describedby={fieldErrors.resume ? "career-resume-error" : undefined}
              />
            </label>
            {fieldErrors.resume && (
              <p id="career-resume-error" className="mt-1.5 text-xs font-medium text-coral">
                {fieldErrors.resume}
              </p>
            )}
          </div>
        </div>

        <input
          type="text"
          name={HONEYPOT_FIELD}
          tabIndex={-1}
          readOnly
          autoComplete="off"
          aria-hidden="true"
          data-lpignore="true"
          className="absolute -left-[9999px] h-px w-px opacity-0"
        />
        <input type="hidden" name="role" value={role.slug} />

        {formError && (
          <p role="alert" className="mt-6 rounded-xl border border-coral/30 bg-coral/5 px-4 py-3 text-sm font-medium text-coral">
            {formError}
          </p>
        )}

        <button
          type="submit"
          disabled={status === "sending"}
          className="group mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-ink text-sm font-semibold text-white transition-colors duration-300 hover:bg-coral active:scale-[0.98] disabled:cursor-wait disabled:opacity-70"
        >
          {status === "sending" ? (
            <>
              Sending…
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            </>
          ) : (
            <>
              Submit Application
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
            </>
          )}
        </button>

        <p id="career-apply-status" aria-live="polite" className="mt-3 min-h-5 text-center text-xs text-ink-soft">
          {status === "sending" ? (
            "Sending your application…"
          ) : status === "failed" ? (
            "Please try again."
          ) : (
            "We review every application and get back within 5–7 working days."
          )}
        </p>
      </form>

      {status === "sent" && (
        <div
          role="status"
          className="absolute inset-0 z-10 flex animate-[fadeUp_.45s_ease-out] flex-col items-center justify-center bg-white px-8 text-center"
        >
          <span className="grid size-16 place-items-center rounded-full bg-ink text-white shadow-[0_20px_40px_-20px_rgb(59_26_40/0.7)]">
            <Check className="size-8" strokeWidth={2.5} aria-hidden="true" />
          </span>
          <h3 className="mt-6 font-display text-3xl font-medium tracking-[-0.02em] sm:text-4xl">Thank you{sentTo && `, ${sentTo}`}!</h3>
          <p className="mt-3 max-w-xs text-ink-soft">
            Your application has been sent to the Aaiyeji team. We review every application and get back within 5–7 working days.
          </p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="mt-8 text-sm font-semibold underline decoration-line underline-offset-4 transition-colors hover:decoration-coral"
          >
            Submit another application
          </button>
        </div>
      )}
    </div>
  );
}
