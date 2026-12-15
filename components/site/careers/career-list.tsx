"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Loader2 } from "lucide-react";
import type { CareerRole } from "@/lib/careers";

const filters = [
  { id: "active", label: "Active Roles" },
  { id: "new", label: "New" },
  { id: "urgent", label: "Hiring Urgently" },
  { id: "all", label: "All" },
] as const;

type FilterId = (typeof filters)[number]["id"];

/** Filter chips + the role cards. Kept client-side so the page itself stays a server component. */
export function CareerList({ roles, aside }: { roles: CareerRole[]; aside?: React.ReactNode }) {
  const [filter, setFilter] = useState<FilterId>("active");
  const [openingSlug, setOpeningSlug] = useState<string | null>(null);
  const shown = roles.filter((role) =>
    filter === "new" ? role.isNew : filter === "urgent" ? role.isUrgent : true
  );

  return (
    <>
      <div role="group" aria-label="Filter open roles" className="flex flex-wrap gap-2.5">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
            className={`inline-flex h-10 items-center rounded-full px-4 text-sm font-medium transition-colors duration-300 ${
              filter === f.id
                ? "bg-ink text-white"
                : "border border-line bg-white/70 text-ink-soft hover:border-ink/30 hover:text-ink"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        {shown.map((role) => {
          const isOpening = openingSlug === role.slug;
          return (
          <Link
            key={role.slug}
            href={`/careers/${role.slug}`}
            aria-busy={isOpening}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              setOpeningSlug(role.slug);
            }}
            className={`group flex h-full flex-col rounded-[1.75rem] border border-line bg-white p-6 transition-[translate,border-color,box-shadow,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-coral/40 hover:shadow-[0_32px_60px_-38px_rgb(59_26_40/0.45)] sm:p-8 ${
              isOpening ? "pointer-events-none opacity-80" : ""
            }`}
          >
            <div className="flex flex-wrap items-center gap-2">
              {role.isNew && (
                <span className="rounded-full bg-marigold px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-ink">
                  New
                </span>
              )}
              {role.isUrgent && (
                <span className="rounded-full bg-coral px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                  Hiring urgently
                </span>
              )}
              <span className="ml-auto text-xs text-ink-soft">
                {role.type} · {role.openings} {role.openings === 1 ? "opening" : "openings"}
              </span>
            </div>

            <h3 className="mt-6 font-display text-3xl font-medium leading-[1.08] tracking-[-0.03em] sm:text-4xl">
              {role.title}
            </h3>
            <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink-soft sm:text-[15px]">
              {role.summary}
            </p>

            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Skills">
              {role.skills.slice(0, 4).map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-line bg-cream/60 px-3 py-1.5 text-xs text-ink/80"
                >
                  {skill}
                </li>
              ))}
              {role.skills.length > 4 && (
                <li className="rounded-full border border-line bg-white px-3 py-1.5 text-xs font-medium text-ink-soft">
                  +{role.skills.length - 4}
                </li>
              )}
            </ul>

            <div className="mt-auto flex items-end justify-between gap-4 pt-8">
              <span className="text-sm font-medium text-ink">{role.stipend}</span>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors duration-300 group-hover:text-coral">
                {isOpening ? "Opening…" : "View & Apply"}
                {isOpening ? (
                  <Loader2 className="size-4 animate-spin text-coral" aria-hidden="true" />
                ) : (
                  <ArrowUpRight
                    className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                )}
              </span>
            </div>
          </Link>
          );
        })}
        {shown.length > 0 && <div key="open-application" className="contents">{aside}</div>}
        {shown.length === 0 && (
          <p key="empty" className="rounded-[1.5rem] border border-line bg-white/60 px-6 py-10 text-center text-sm text-ink-soft lg:col-span-2">
            No roles in this view right now. Try another filter, or say hello below.
          </p>
        )}
      </div>
    </>
  );
}
