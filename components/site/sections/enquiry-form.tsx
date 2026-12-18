"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Calendar as CalendarIcon, Check } from "lucide-react";
import { PhoneField } from "@/components/site/phone-field";
import { Calendar } from "@/components/ui/calendar";
import { packages } from "@/lib/content";
import { demos, demoTier, designLabel } from "@/lib/demos";
import { email, onPick, whatsappHref, type PickField } from "@/lib/site";
import { validateEnquiry, buildEnquiryMessage, type EnquiryValues } from "@/lib/validation";
import { track } from "@/lib/analytics";

export const occasionOptions = ["Wedding", "Engagement", "Haldi / Mehendi / Sangeet", "Housewarming", "Naming ceremony", "Birthday", "Other"];

const field = "h-12 w-full rounded-xl border border-line bg-white px-4 text-base text-ink sm:text-[15px] outline-none transition-[border-color,box-shadow] placeholder:text-ink-soft/70 focus:border-ink focus:shadow-[0_0_0_4px_rgb(59_26_40/0.07)]";
// Every enquiry starts on Signature, the package our designs are built on; people can still change it.
const DEFAULT_PACKAGE = packages.find((p) => p.featured)?.name ?? "";
const blank = { names: "", package: DEFAULT_PACKAGE, design: "" };

function applyPick(prev: Record<PickField, string>, fieldName: PickField, value: string): Record<PickField, string> {
  if (fieldName === "package") {
    const nextPkg = packages.find((p) => p.name === value);
    const chosenDemo = prev.design ? demos.find((d) => designLabel(d) === prev.design) : undefined;
    const keepDesign = !nextPkg || !chosenDemo || demoTier(chosenDemo) === nextPkg.id;
    return { ...prev, package: value, design: keepDesign ? prev.design : "" };
  }
  if (fieldName === "design" && value) {
    const chosenDemo = demos.find((d) => designLabel(d) === value);
    const matchingPkg = chosenDemo ? packages.find((p) => p.id === demoTier(chosenDemo)) : undefined;
    return { ...prev, design: value, package: matchingPkg ? matchingPkg.name : prev.package };
  }
  return { ...prev, [fieldName]: value };
}

/**
 * Event date: our own calendar instead of the browser's. Still submits `date` as yyyy-mm-dd (built from the local
 * date, not toISOString, which can shift a day), so submit() and validation are unchanged. Past days are disabled.
 */
function DateField({ id }: { id: string }) {
  const [date, setDate] = useState<Date | undefined>();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const pop = useRef<HTMLDivElement>(null);
  const pad = (n: number) => String(n).padStart(2, "0");
  const iso = date ? `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}` : "";
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // On a phone the calendar opens below the fold; bring it fully into view.
  useEffect(() => {
    if (open) requestAnimationFrame(() => pop.current?.scrollIntoView({ block: "nearest", behavior: "smooth" }));
  }, [open]);

  useEffect(() => {
    const form = box.current?.closest("form");
    const clear = () => setDate(undefined); // form.reset() after a successful send
    const away = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    form?.addEventListener("reset", clear);
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => {
      form?.removeEventListener("reset", clear);
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", esc);
    };
  }, []);

  return (
    <div ref={box} className="relative">
      <input type="hidden" name="date" value={iso} />
      <button type="button" id={id} aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen((o) => !o)} className={`${field} flex items-center justify-between text-left`}>
        <span className={date ? "" : "text-ink-soft/70"}>{date ? date.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) : "Select a date"}</span>
        <CalendarIcon className="size-4 text-ink-soft" aria-hidden="true" />
      </button>
      {open && (
        <div ref={pop} data-no-track role="dialog" aria-label="Choose event date" className="absolute right-0 top-full z-20 mt-2 rounded-2xl border border-line bg-white shadow-[0_24px_50px_-24px_rgb(59_26_40/0.5)]">
          <Calendar
            mode="single"
            selected={date}
            defaultMonth={date ?? today}
            disabled={{ before: today }}
            onSelect={(d) => (setDate(d), setOpen(false))}
          />
        </div>
      )}
    </div>
  );
}

const label = "mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft";

/**
 * Emails the team through /api/enquiry; if that fails, opens WhatsApp (or email) with the details filled in.
 * Rendered twice (contact section + dialog), so ids are prefixed; both copies follow `pick()` prefills.
 * `flat`: no card of its own (the dialog supplies the surface and the scrolling).
 * `compact`: keeps the quick lead-capture layout (hides Your name, Occasion, and Design while still submitting `occasion` and using Names on the invite as `name`).
 */
export function EnquiryForm({ idPrefix = "f", id, className = "", occasion = "Wedding", flat = false, compact = false }: { idPrefix?: string; id?: string; className?: string; occasion?: string; flat?: boolean; compact?: boolean }) {
  const [choice, setChoice] = useState<Record<PickField, string>>(blank);
  const [flash, setFlash] = useState<{ field: PickField; n: number } | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "whatsapp" | "failed">("idle");
  const [error, setError] = useState("");
  const [sentTo, setSentTo] = useState("");
  const fid = (k: string) => `${idPrefix}-${k}`;

  useEffect(
    () =>
      onPick((f, value) => {
        setChoice((c) => applyPick(c, f, value));
        setFlash((p) => ({ field: f, n: (p?.n ?? 0) + 1 }));
        setStatus("idle");
      }),
    [],
  );

  const flashOf = (f: PickField) => (flash?.field === f ? { key: `${f}-${flash.n}`, cls: "animate-[prefilled_1.4s_ease-out]" } : { key: f, cls: "" });
  const set = (f: PickField) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setChoice((c) => applyPick(c, f, e.target.value));
  const selectedPkg = packages.find((p) => p.name === choice.package);
  const tierDemos = (tier: (typeof packages)[number]["id"]) => demos.filter((d) => demoTier(d) === tier);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const d = new FormData(form);
    const str = (k: string) => String(d.get(k) ?? "").trim();
    const [y, m, day] = str("date").split("-");
    const pkg = packages.find((p) => p.name === choice.package);
    const values: EnquiryValues = {
      name: compact ? choice.names.trim() : str("name"),
      whatsapp: str("phone"),
      occasion: str("occasion"),
      eventDate: y ? `${day}/${m}/${y}` : "",
      pkg: pkg?.id ?? "",
      notes: [!compact && choice.names && `Names on the invite: ${choice.names}`, choice.design && `Design: ${choice.design}`, str("message")].filter(Boolean).join("\n"),
    };
    const errs = validateEnquiry(values);
    const first = Object.values(errs)[0];
    if (first) return setError(first);
    setError("");

    // 1. Email the team (lib/validation + /api/enquiry, same as before). 2. Otherwise hand it to WhatsApp.
    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website: str("website") }),
      });
      if (res.ok) {
        // The lead, for GA4 + Clarity. Never the name or number: only what was asked for and which SEO page drove it.
        track("contact_form_submit", {
          form: "enquiry",
          method: "email",
          occasion: values.occasion,
          package: values.pkg,
          design: choice.design || undefined,
          page_path: location.pathname,
        });
        form.reset();
        setChoice(blank);
        setSentTo(values.name.split(" ")[0]);
        return setStatus("sent");
      }
    } catch {
      // network error: fall through to WhatsApp
    }
    const text = buildEnquiryMessage(values, pkg ? `${pkg.name} · ${pkg.price}` : "Help me choose");
    const wa = whatsappHref(text);
    const href = wa.startsWith("http") ? wa : email ? `mailto:${email}?subject=${encodeURIComponent("Invitation enquiry")}&body=${encodeURIComponent(text)}` : null;
    if (href) {
      track("contact_form_submit", {
        form: "enquiry",
        method: href.startsWith("http") ? "whatsapp" : "mailto",
        occasion: values.occasion,
        package: values.pkg,
        design: choice.design || undefined,
        page_path: location.pathname,
      });
      window.open(href, "_blank", "noopener");
    }
    setStatus(href ? "whatsapp" : "failed");
  }

  const nam = flashOf("names");
  const pkg = flashOf("package");
  const des = flashOf("design");

  return (
    <form id={id} onSubmit={submit} className={`relative text-left ${flat ? "" : "overflow-hidden rounded-[2rem] border border-line bg-white/90 p-6 shadow-[0_40px_80px_-50px_rgb(59_26_40/0.45)] backdrop-blur sm:p-8"} ${className}`}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor={fid("names")} className={label}>
            Names on the invite
          </label>
          <input key={nam.key} id={fid("names")} required={compact} value={choice.names} onChange={set("names")} maxLength={60} placeholder="Riya & Arjun" className={`${field} ${nam.cls}`} />
        </div>
        {!compact && (
          <div>
            <label htmlFor={fid("name")} className={label}>
              Your name
            </label>
            <input id={fid("name")} name="name" required autoComplete="name" placeholder="Riya Sharma" className={field} />
          </div>
        )}
        <div>
          <label htmlFor={fid("phone")} className={label}>
            WhatsApp number
          </label>
          <PhoneField id={fid("phone")} />
        </div>
        {compact ? (
          <input type="hidden" name="occasion" value={occasion} />
        ) : (
          <div>
            <label htmlFor={fid("occasion")} className={label}>
              Occasion
            </label>
            <select id={fid("occasion")} name="occasion" defaultValue={occasion} className={field}>
              {occasionOptions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </div>
        )}
        <div>
          <label htmlFor={fid("date")} className={label}>
            Event date
          </label>
          <DateField id={fid("date")} />
        </div>
        <div className={compact ? "sm:col-span-2" : undefined}>
          <label htmlFor={fid("package")} className={label}>
            Package <span className="font-normal normal-case tracking-normal text-ink-soft/70">(optional)</span>
          </label>
          <select key={pkg.key} id={fid("package")} value={choice.package} onChange={set("package")} className={`${field} ${pkg.cls}`}>
            <option value="">Not sure yet</option>
            {packages.map((p) => (
              <option key={p.name} value={p.name}>
                {p.name} · {p.price}{p.featured ? " · Recommended" : ""}
              </option>
            ))}
          </select>
        </div>
        {!compact && (
          <div>
            <label htmlFor={fid("design")} className={label}>
              Design <span className="font-normal normal-case tracking-normal text-ink-soft/70">(optional)</span>
            </label>
            <select key={des.key} id={fid("design")} value={choice.design} onChange={set("design")} className={`${field} ${des.cls}`}>
              <option value="">Help me choose</option>
              {selectedPkg ? (
                tierDemos(selectedPkg.id).map((d) => (
                  <option key={d.slug}>{designLabel(d)}</option>
                ))
              ) : (
                packages.map((p) => (
                  <optgroup key={p.id} label={`${p.name} · ${p.price}`}>
                    {tierDemos(p.id).map((d) => (
                      <option key={d.slug}>{designLabel(d)}</option>
                    ))}
                  </optgroup>
                ))
              )}
            </select>
          </div>
        )}
        <div className="sm:col-span-2">
          <label htmlFor={fid("message")} className={label}>
            Anything else?
          </label>
          <textarea id={fid("message")} name="message" rows={3} placeholder="Functions, languages, colours you love…" className={`${field} h-auto resize-none py-3`} />
        </div>
      </div>

      {status === "sent" && (
        <div role="status" className={`absolute inset-0 z-10 flex animate-[fadeUp_.45s_ease-out] flex-col items-center justify-center px-8 text-center ${flat ? "bg-cream" : "bg-white"}`}>
          <span className="grid size-16 place-items-center rounded-full bg-ink text-white shadow-[0_20px_40px_-20px_rgb(59_26_40/0.7)]">
            <Check className="size-8" strokeWidth={2.5} aria-hidden="true" />
          </span>
          <h3 className="mt-6 font-display text-3xl font-medium tracking-[-0.02em] sm:text-4xl">Thank you{sentTo && `, ${sentTo}`}!</h3>
          <p className="mt-3 max-w-xs text-ink-soft">Your enquiry has reached us. Our team will contact you on WhatsApp shortly with ideas and a quote.</p>
          <button type="button" onClick={() => setStatus("idle")} className="mt-8 text-sm font-semibold underline decoration-line underline-offset-4 transition-colors hover:decoration-coral">
            Send another enquiry
          </button>
        </div>
      )}

      {/* Honeypot: hidden from people, bots fill it and the API ignores them. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-px w-px opacity-0" />
      <button type="submit" disabled={status === "sending"} className="group mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-ink text-sm font-semibold text-white transition-colors duration-300 hover:bg-coral active:scale-[0.98] disabled:opacity-70">
        {status === "sending" ? "Sending…" : "Send my enquiry"}
        <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
      </button>
      <p aria-live="polite" className="mt-3 min-h-5 text-center text-xs text-ink-soft">
        {error ? (
          <span className="font-medium text-coral">{error}</span>
        ) : status === "whatsapp" ? (
          <span className="inline-flex animate-[fadeUp_.4s_ease-out] items-center gap-1 text-leaf">
            <Check className="size-3.5" aria-hidden="true" /> Your details are ready in WhatsApp. Just hit send.
          </span>
        ) : status === "failed" ? (
          "Couldn't send right now. Please message us on Instagram."
        ) : (
          "We reply on WhatsApp with ideas and a quote. No spam."
        )}
      </p>
    </form>
  );
}
