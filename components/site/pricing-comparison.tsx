"use client";

import { Check, Minus, Star } from "lucide-react";
import { ButtonLink } from "@/components/site/ui";
import { addOns, deliveryNote, packages, taxNote } from "@/lib/pricing";
import { pick } from "@/lib/site";

type Cell = boolean | string;

interface CompareRow {
  label: string;
  values: [Cell, Cell, Cell]; // Essential, Signature, Royal
}

// Focused strictly on what differs across plans; shared basics live in one line below the heading.
const compareRows: CompareRow[] = [
  {
    label: "Look & artwork",
    values: [
      "Pick a ready design",
      "Tailored to your theme",
      "Tailored theme + AI-assisted couple illustration",
    ],
  },
  {
    label: "Functions covered",
    values: [
      "Function schedule & countdown",
      "All functions (haldi to reception)",
      "All functions (haldi to reception)",
    ],
  },
  {
    label: "Couple story, photos & music",
    values: [false, true, true],
  },
  {
    label: "Languages",
    values: [
      "English only",
      "English + 1 regional language",
      "English + 1 regional language",
    ],
  },
  {
    label: "RSVPs & tracking",
    values: [false, "RSVP form with guest count", "RSVP form + dashboard & export"],
  },
  {
    label: "Welcome for each guest family",
    values: [
      "Same link for everyone",
      "Same link for everyone",
      'Up to 300 personal links ("Dear Sharma Parivar")',
    ],
  },
  {
    label: "Web address",
    values: [
      "Brand subdomain link",
      "Brand subdomain link",
      "Subdomain or custom domain (domain extra)",
    ],
  },
  {
    label: "Revisions & turnaround",
    values: ["1 revision · 24 hr", "2 revisions · 48 hr", "3 revisions · 72 hr"],
  },
];

function CellValue({ value, featured = false }: { value: Cell; featured?: boolean }) {
  if (value === true) {
    return (
      <span
        aria-label="Included"
        className={`inline-grid size-6 place-items-center rounded-full ${featured ? "bg-coral text-white" : "bg-ink/10 text-ink"}`}
      >
        <Check className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
      </span>
    );
  }
  if (value === false) {
    return (
      <span aria-label="Not included" className="inline-grid size-6 place-items-center text-ink-soft/45">
        <Minus className="size-4" aria-hidden="true" />
      </span>
    );
  }
  return <span className={`text-sm leading-snug ${featured ? "font-semibold text-ink" : "text-ink/85"}`}>{value}</span>;
}

/** Side-by-side vertical package cards + humanized plan diff for /pricing only. */
export function PricingComparison() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-16 pt-12 sm:pb-24 sm:pt-16">
      {/* 3-column vertical pricing cards; center Signature card stands taller/larger on desktop */}
      <div className="grid items-center gap-6 md:grid-cols-3 md:gap-7">
        {packages.map((p) => {
          const featured = Boolean(p.featured);
          return (
            <article
              key={p.id}
              className={`relative flex flex-col rounded-[1.75rem] border ${
                featured
                  ? "z-10 border-coral bg-coral p-7 text-white shadow-[0_36px_70px_-28px_rgb(110_15_26/0.6)] sm:p-8 md:-my-2 md:py-9"
                  : "border-line bg-white p-6 text-ink shadow-[0_24px_50px_-36px_rgb(27_20_36/0.35)] sm:p-7"
              }`}
            >
              {featured && (
                <span className="absolute -top-3.5 left-7 inline-flex items-center gap-1.5 rounded-full bg-marigold px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.1em] text-ink shadow-md sm:left-9">
                  <Star className="size-3 fill-current" aria-hidden="true" /> Most chosen
                </span>
              )}

              <div className="flex items-center justify-between gap-2">
                <h2 className={`font-display font-medium tracking-[-0.02em] ${featured ? "text-3xl sm:text-[2rem]" : "text-2xl sm:text-[1.7rem]"}`}>
                  {p.name}
                </h2>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    featured ? "bg-white/15 text-white" : "bg-cream text-ink-soft"
                  }`}
                >
                  {p.deliveryHours} hr
                </span>
              </div>

              <div className="mt-5 flex items-baseline gap-2">
                <p className={`font-display font-semibold tracking-[-0.03em] ${featured ? "text-5xl" : "text-4xl"}`}>{p.priceLabel}</p>
                <span className={`text-sm ${featured ? "text-white/75" : "text-ink-soft"}`}>one-time</span>
              </div>

              <p className={`mt-3 text-sm leading-relaxed ${featured ? "text-white/95" : "text-ink-soft"}`}>{p.tagline}</p>

              <ButtonLink
                href="#enquire"
                onClick={() => pick("package", p.name)}
                variant={featured ? "light" : "dark"}
                className="mt-6 w-full justify-center"
              >
                Choose {p.name}
              </ButtonLink>

              <div className={`my-6 border-t ${featured ? "border-white/15" : "border-line"}`} />

              <ul className="space-y-3 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <span
                      className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${
                        featured ? "bg-white/15 text-white" : "bg-coral/10 text-coral"
                      }`}
                    >
                      <Check className="size-3" strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    <span className={featured ? "text-white/95" : "text-ink/85"}>{f}</span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>

      {/* Humanized comparison: strictly what changes across plans */}
      <div className="mt-20 sm:mt-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-medium tracking-[-0.03em] text-ink sm:text-5xl">Compare plans</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">
            Only what actually changes from one tier to the next. Names, date, venue maps, countdown, WhatsApp preview card and 60 days live after the wedding come with all three.
          </p>
        </div>

        <div className="mt-10 overflow-x-auto rounded-[1.75rem] border border-line bg-white shadow-[0_24px_50px_-38px_rgb(27_20_36/0.35)]">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b border-line bg-cream/70">
                <th scope="col" className="w-[34%] px-6 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft">
                  What changes
                </th>
                {packages.map((p) => (
                  <th
                    key={p.id}
                    scope="col"
                    className={`w-[22%] px-4 py-4 text-center font-display text-lg font-semibold ${
                      p.featured ? "bg-coral/[0.06] text-coral" : "text-ink"
                    }`}
                  >
                    {p.name}
                    <span className="block font-body text-xs font-normal text-ink-soft">{p.priceLabel}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {compareRows.map((row) => (
                <tr key={row.label} className="border-b border-line/60 last:border-b-0">
                  <th scope="row" className="px-6 py-4 text-sm font-medium text-ink">
                    {row.label}
                  </th>
                  {row.values.map((val, idx) => (
                    <td
                      key={packages[idx].id}
                      className={`px-4 py-4 text-center ${packages[idx].featured ? "bg-coral/[0.04]" : ""}`}
                    >
                      <CellValue value={val} featured={packages[idx].featured} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Optional add-ons from the 60-day plan */}
      <div className="mt-14">
        <h3 className="text-center font-display text-2xl font-medium tracking-[-0.02em] text-ink sm:text-3xl">Optional add-ons</h3>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {addOns.map((a) => (
            <div key={a.name} className="rounded-[1.25rem] border border-line bg-white p-5">
              <p className="font-display text-xl font-semibold text-coral">{a.priceLabel}</p>
              <p className="mt-1 font-medium text-ink">{a.name}</p>
              <p className="mt-1 text-xs leading-relaxed text-ink-soft">{a.note}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-ink-soft">
          {deliveryNote} {taxNote}
        </p>
      </div>
    </section>
  );
}
