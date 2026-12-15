"use client";

import { useState } from "react";
import { Check, Copy, MessageCircle } from "lucide-react";
import { wordingCategories, wordingSamples, type WordingCategory } from "@/lib/wording";

const filters: ("All" | WordingCategory)[] = ["All", ...wordingCategories];

/** Filterable copy-paste WhatsApp & wedding invite wording gallery. */
export function WordingExplorer() {
  const [filter, setFilter] = useState<"All" | WordingCategory>("All");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visible = filter === "All" ? wordingSamples : wordingSamples.filter((s) => s.category === filter);

  const copyText = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      // Clipboard API can be unavailable in restricted contexts; ignore silently.
    }
  };

  return (
    <div>
      <div role="group" aria-label="Filter wording by recipient or language" className="flex flex-wrap justify-center gap-2">
        {filters.map((f) => {
          const count = f === "All" ? wordingSamples.length : wordingSamples.filter((s) => s.category === f).length;
          const active = filter === f;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f)}
              className={`h-10 rounded-full border px-4 text-sm font-semibold transition-colors duration-300 ${
                active ? "border-coral bg-coral text-white" : "border-line bg-white text-ink-soft hover:border-ink hover:text-ink"
              }`}
            >
              {f}
              <span className={`ml-1.5 text-xs ${active ? "text-white/75" : "text-ink-soft/60"}`}>{count}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {visible.map((sample) => {
          const copied = copiedId === sample.id;
          return (
            <article key={sample.id} className="flex flex-col rounded-[1.5rem] border border-line bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-coral">{sample.category}</span>
                <span className="rounded-full bg-cream px-2.5 py-0.5 text-xs text-ink-soft">{sample.useCase}</span>
              </div>
              <h2 className="mt-2 font-display text-xl font-medium text-ink">{sample.title}</h2>
              <p className="mt-3 flex-1 whitespace-pre-line rounded-xl bg-cream/70 p-4 text-sm leading-relaxed text-ink/85">
                {sample.text}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => copyText(sample.id, sample.text)}
                  data-track={`Copy wording: ${sample.id}`}
                  className="inline-flex h-10 items-center gap-1.5 rounded-full bg-ink px-4 text-xs font-semibold text-white transition-colors hover:bg-coral"
                >
                  {copied ? <Check className="size-3.5" aria-hidden="true" /> : <Copy className="size-3.5" aria-hidden="true" />}
                  {copied ? "Copied!" : "Copy message"}
                </button>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(sample.text)}`}
                  target="_blank"
                  rel="noopener"
                  data-track={`WhatsApp preview wording: ${sample.id}`}
                  className="inline-flex h-10 items-center gap-1.5 rounded-full border border-line bg-white px-4 text-xs font-semibold text-ink transition-colors hover:border-ink"
                >
                  <MessageCircle className="size-3.5 text-[#25d366]" aria-hidden="true" />
                  Open in WhatsApp
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
