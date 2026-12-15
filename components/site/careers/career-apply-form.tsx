"use client";

import { useRef, useState } from "react";
import { ArrowRight, Check, FileText, Loader2, X } from "lucide-react";
import { track } from "@/lib/analytics";
import { isValidWhatsAppNumber } from "@/lib/validation";
import { MAX_RESUME_BYTES, MAX_RESUME_MB, type CareerRole } from "@/lib/careers";

const field =
  "h-13 w-full rounded-2xl border border-line bg-white px-4 text-base text-ink outline-none transition-[border-color,box-shadow] placeholder:text-ink-soft/60 focus:border-ink focus:shadow-[0_0_0_4px_rgb(59_26_40/0.07)]";
const label = "mb-2 block text-sm font-semibold text-ink";
const hint = "font-normal text-ink-soft";
const errorText = "mt-1.5 text-sm text-coral";

type Status = "idle" | "sending" | "sent" | "failed";
type Field = "name" | "email" | "phone" | "resume";
type Errors = Partial<Record<Field, string>>;

// Odd name so browser autofill never fills it. Bots do, and get a silent "success".
const HONEYPOT_FIELD = "aaiyeji_hp_9f2";

function validate(data: FormData): Errors {
  const get = (key: string) => String(data.get(key) ?? "").trim();
  const errors: Errors = {};
  if (get("name").length < 2) errors.name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(get("email"))) errors.email = "Please enter a valid email.";
  if (get("phone") && !isValidWhatsAppNumber(get("phone"))) errors.phone = "Please enter a valid phone number.";
  const resumeError = checkResume(data.get("resume"));
  if (resumeError) errors.resume = resumeError;
  return errors;
}

function checkResume(file: FormDataEntryValue | null | undefined): string {
  if (!(file instanceof File) || file.size === 0) return "Please attach your resume as a PDF.";
  if (!file.name.toLowerCase().endsWith(".pdf")) return "Please choose a PDF file.";
  if (file.size > MAX_RESUME_BYTES) return `That PDF is over ${MAX_RESUME_MB} MB. Please upload a smaller file.`;
  return "";
}

/** Application form. Posts to /api/careers, which emails it to the team through EmailJS. */
export function CareerApplyForm({ role }: { role: CareerRole }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const [firstName, setFirstName] = useState("");
  const [submittedEmail, setSubmittedEmail] = useState("");
  const [file, setFile] = useState<{ name: string; size: number } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function pickFile(e: React.ChangeEvent<HTMLInputElement>) {
    const picked = e.target.files?.[0];
    setFile(picked ? { name: picked.name, size: picked.size } : null);
    setFormError("");
    setErrors((prev) => ({ ...prev, resume: picked ? checkResume(picked) || undefined : undefined }));
  }

  function clearFile(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (fileInputRef.current) fileInputRef.current.value = "";
    setFile(null);
    setErrors((prev) => ({ ...prev, resume: undefined }));
  }

  const clear = (key: Field) => setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;

    const form = e.currentTarget;
    const data = new FormData(form);
    const found = validate(data);
    const first = (["name", "email", "phone", "resume"] as const).find((key) => found[key]);
    setErrors(found);
    setFormError("");
    if (first) {
      document.getElementById(`career-${first}`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/careers", { method: "POST", body: data });
      if (!res.ok) {
        const payload = (await res.json().catch(() => null)) as { error?: unknown } | null;
        const message = typeof payload?.error === "string" && res.status < 500 ? payload.error : "";
        setFormError(message || "Could not send your application. Please try again in a moment.");
        setStatus("failed");
        return;
      }
      track("generate_lead", { form: "career", method: "email", role: role.slug, page_path: location.pathname });
      setFirstName(String(data.get("name") ?? "").trim().split(/\s+/)[0] ?? "");
      setSubmittedEmail(String(data.get("email") ?? "").trim());
      form.reset();
      setFile(null);
      setStatus("sent");
    } catch {
      setFormError("Could not send your application. Please check your connection and try again.");
      setStatus("failed");
    }
  }

  const describedBy = (key: Field, extra?: string) =>
    [errors[key] ? `career-${key}-error` : "", extra ?? ""].filter(Boolean).join(" ") || undefined;

  return (
    <div
      id="apply"
      className="relative scroll-mt-24 overflow-hidden rounded-[2rem] border border-line bg-paper p-6 shadow-[0_40px_80px_-50px_rgb(59_26_40/0.45)] sm:p-10"
    >
      <h2 className="font-display text-3xl font-medium tracking-[-0.02em] text-ink sm:text-4xl">Apply for this role</h2>
      <p className="mt-2 text-[15px] text-ink-soft">It takes about two minutes. We reply within a week.</p>

      <form onSubmit={submit} noValidate className="mt-8 space-y-5">
        <div>
          <label htmlFor="career-name" className={label}>
            Full name
          </label>
          <input
            id="career-name"
            name="name"
            autoComplete="name"
            maxLength={80}
            className={field}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy("name")}
            onChange={() => clear("name")}
          />
          {errors.name && <p id="career-name-error" className={errorText}>{errors.name}</p>}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="career-email" className={label}>
              Email
            </label>
            <input
              id="career-email"
              name="email"
              type="email"
              autoComplete="email"
              maxLength={120}
              className={field}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={describedBy("email")}
              onChange={() => clear("email")}
            />
            {errors.email && <p id="career-email-error" className={errorText}>{errors.email}</p>}
          </div>
          <div>
            <label htmlFor="career-phone" className={label}>
              Phone <span className={hint}>(optional)</span>
            </label>
            <input
              id="career-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              maxLength={20}
              className={field}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={describedBy("phone")}
              onChange={() => clear("phone")}
            />
            {errors.phone && <p id="career-phone-error" className={errorText}>{errors.phone}</p>}
          </div>
        </div>

        <div>
          <span className={label}>
            Resume <span className={hint}>(PDF, max {MAX_RESUME_MB} MB)</span>
          </span>
          <div className="relative">
            <label
              htmlFor="career-resume"
              className={`flex cursor-pointer items-center gap-3 rounded-2xl border border-dashed bg-cream/50 px-4 py-3.5 transition-colors hover:border-ink/40 has-[:focus-visible]:border-ink ${
                file ? "pr-14" : ""
              } ${errors.resume ? "border-coral" : "border-line"}`}
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-wine shadow-[0_8px_20px_-12px_rgb(59_26_40/0.4)]">
                <FileText className="size-5" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[15px] font-medium text-ink">{file ? file.name : "Choose a PDF"}</span>
                <span className="mt-0.5 block text-sm text-ink-soft">
                  {file ? `${(file.size / 1024 / 1024).toFixed(1)} MB` : `PDF only, up to ${MAX_RESUME_MB} MB`}
                </span>
              </span>
              <span className="shrink-0 rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-ink">
                {file ? "Change" : "Browse"}
              </span>
              <input
                ref={fileInputRef}
                id="career-resume"
                name="resume"
                type="file"
                accept="application/pdf,.pdf"
                onChange={pickFile}
                className="sr-only"
                aria-invalid={Boolean(errors.resume)}
                aria-describedby={describedBy("resume")}
              />
            </label>
            {file && (
              <button
                type="button"
                onClick={clearFile}
                aria-label="Remove selected resume"
                className="absolute right-3 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-full border border-line bg-white text-ink-soft transition-colors hover:border-ink hover:text-ink"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            )}
          </div>
          {errors.resume && <p id="career-resume-error" className={errorText}>{errors.resume}</p>}
        </div>

        <div>
          <label htmlFor="career-notes" className={label}>
            Anything else? <span className={hint}>(optional)</span>
          </label>
          <textarea
            id="career-notes"
            name="notes"
            rows={4}
            maxLength={1000}
            placeholder="Your Instagram, portfolio or LinkedIn, or why you want this role"
            className={`${field} h-auto resize-none py-3`}
          />
        </div>

        <input
          type="text"
          name={HONEYPOT_FIELD}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute -left-[9999px] h-px w-px opacity-0"
        />
        <input type="hidden" name="role" value={role.slug} />

        {formError && (
          <p role="alert" className="rounded-2xl border border-coral/30 bg-coral/5 px-4 py-3 text-sm font-medium text-coral">
            {formError}
          </p>
        )}

        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-ink text-base font-semibold text-white transition-colors duration-300 hover:bg-coral active:scale-[0.98] disabled:cursor-wait disabled:opacity-70"
        >
          {status === "sending" ? (
            <>
              Sending <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            </>
          ) : (
            <>
              Send application <ArrowRight className="size-4" aria-hidden="true" />
            </>
          )}
        </button>
      </form>

      {status === "sent" && (
        <div
          role="status"
          className="absolute inset-0 z-10 flex animate-[fadeUp_.45s_ease-out] flex-col items-center justify-center bg-paper px-8 text-center"
        >
          <span className="grid size-16 place-items-center rounded-full bg-ink text-white">
            <Check className="size-8" strokeWidth={2.5} aria-hidden="true" />
          </span>
          <h3 className="mt-6 font-display text-3xl font-medium tracking-[-0.02em] text-ink">
            Thank you{firstName && `, ${firstName}`}!
          </h3>
          <p className="mt-3 max-w-sm text-ink-soft">
            We received your application for <span className="font-medium text-ink">{role.title}</span> and will reply
            {submittedEmail ? ` to ${submittedEmail}` : ""} within a week.
          </p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="mt-8 text-sm font-semibold underline decoration-line underline-offset-4 transition-colors hover:decoration-wine"
          >
            Send another
          </button>
        </div>
      )}
    </div>
  );
}
