"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { cn, copyText } from "@/lib/utils";

/** Turn a name or occasion into the lowercase, hyphenated part of a link. */
function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function Field({
  id,
  label,
  value,
  placeholder,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-deep">
        {label}
      </label>
      <input
        id={id}
        type="text"
        autoComplete="off"
        spellCheck={false}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-lg border border-line bg-ivory/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/35 transition-colors focus:border-wine focus:bg-paper focus:outline-none"
      />
    </div>
  );
}

/**
 * A small, honest demonstration of the client-link convention:
 * aaiyeji.in/to-{bride}-{groom}-{event}
 */
export function DemoLinkBuilder() {
  const [bride, setBride] = useState("rutika");
  const [groom, setGroom] = useState("abhishek");
  const [event, setEvent] = useState("wedding");
  const [lang, setLang] = useState<"en" | "mr">("en");
  const [copied, setCopied] = useState(false);

  const brideSlug = slugify(bride);
  const groomSlug = slugify(groom);
  const eventSlug = slugify(event);
  const complete = Boolean(brideSlug && groomSlug && eventSlug);

  const slug = [brideSlug || "{bride}", groomSlug || "{groom}", eventSlug || "{event}"].join("-");
  const path = `/to-${slug}${lang === "en" ? "/en" : ""}`;
  const fullUrl = `https://aaiyeji.in${path}`;
  const isRutika = complete && slug === "rutika-abhishek-wedding";

  const reset = () => setCopied(false);

  const onCopy = async () => {
    if (!complete) return;
    const ok = await copyText(fullUrl);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-paper shadow-[0_1px_2px_rgba(53,24,36,0.04),0_18px_44px_rgba(53,24,36,0.08)]">
      <div className="on-dark bg-deep p-6 text-ivory sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-soft">
            Your live link
          </p>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-gold/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-gold-soft">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-sage" />
            Live preview
          </span>
        </div>

        <p className="mt-3 break-all font-mono text-[13px] leading-relaxed text-ivory/90 sm:text-sm">
          aaiyeji.in/<span className="text-gold-soft">to-{slug}</span>
          {lang === "en" ? "/en" : ""}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3">
          <button
            type="button"
            onClick={onCopy}
            disabled={!complete}
            className={cn(
              "inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-semibold transition-colors",
              complete
                ? "bg-gold text-night hover:bg-gold-soft"
                : "cursor-not-allowed bg-ivory/15 text-ivory/45"
            )}
          >
            {copied ? (
              <Check className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4" aria-hidden="true" />
            )}
            {copied ? "Copied to clipboard" : "Copy link"}
          </button>

          {isRutika ? (
            <a
              href={lang === "en" ? "/to-rutika-abhishek-wedding/en" : "/to-rutika-abhishek-wedding"}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-soft underline-offset-4 transition-colors hover:text-ivory hover:underline"
            >
              Open this live invitation
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            <span className="text-xs text-ivory/55">This is how we name client links.</span>
          )}
        </div>

        <p aria-live="polite" className="mt-2 min-h-4 text-xs text-ivory/55">
          {!complete
            ? "Add all three details to build the link."
            : copied
              ? "Paste it into WhatsApp — it opens as a rich preview card."
              : "The link goes live once Aaiyeji sets up your invitation."}
        </p>
      </div>

      <div className="grid gap-4 p-6 sm:grid-cols-3 sm:p-7">
        <Field
          id="link-bride"
          label="Bride"
          value={bride}
          placeholder="e.g. Rutika"
          onChange={(value) => {
            setBride(value);
            reset();
          }}
        />
        <Field
          id="link-groom"
          label="Groom"
          value={groom}
          placeholder="e.g. Abhishek"
          onChange={(value) => {
            setGroom(value);
            reset();
          }}
        />
        <Field
          id="link-event"
          label="Occasion"
          value={event}
          placeholder="e.g. wedding"
          onChange={(value) => {
            setEvent(value);
            reset();
          }}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-6 py-4 sm:px-7">
        <p className="text-xs leading-relaxed text-ink/55">
          English adds <span className="font-semibold text-ink/75">/en</span>; the regional
          version sits at the root.
        </p>
        <div
          role="group"
          aria-label="Invitation language"
          className="flex rounded-full border border-line p-0.5"
        >
          <button
            type="button"
            aria-pressed={lang === "en"}
            onClick={() => {
              setLang("en");
              reset();
            }}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors",
              lang === "en" ? "bg-blush text-deep" : "text-ink/55 hover:text-ink"
            )}
          >
            English
          </button>
          <button
            type="button"
            aria-pressed={lang === "mr"}
            onClick={() => {
              setLang("mr");
              reset();
            }}
            className={cn(
              "rounded-full px-3.5 py-1.5 font-devanagari text-xs font-semibold transition-colors",
              lang === "mr" ? "bg-blush text-deep" : "text-ink/55 hover:text-ink"
            )}
          >
            मराठी
          </button>
        </div>
      </div>
    </div>
  );
}
