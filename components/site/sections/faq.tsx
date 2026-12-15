"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { faqs as allFaqs, featuredFaqs, type Faq as FaqItem } from "@/lib/faqs";
import { Reveal } from "@/components/site/reveal";
import { LineArt } from "@/components/site/line-art";

/** Accordion: all closed at first, one open at a time; height eases open via the grid-rows 0fr -> 1fr trick. */
export function Faq({
  items = featuredFaqs,
  title = "Questions, answered",
  description = "Still wondering about something? Ask us on WhatsApp and a real person replies.",
}: { items?: FaqItem[]; title?: string; description?: string } = {}) {
  const [open, setOpen] = useState<number | null>(null);
  const uid = useId();
  return (
    <section
      id="faqs"
      aria-labelledby="faq-title"
      className="mx-auto max-w-6xl px-5 pb-16 pt-12 sm:py-32"
    >
      <Reveal className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div data-reveal>
          <h2
            id="faq-title"
            className="font-display text-4xl font-medium leading-[1.05] tracking-[-0.03em] sm:text-6xl"
          >
            {title}
          </h2>
          <p className="mt-4 max-w-sm text-ink-soft">{description}</p>
          {items.length < allFaqs.length && (
            <Link
              href="/faq"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-line underline-offset-4 transition-colors hover:text-coral hover:decoration-coral"
            >
              Read all FAQs <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          )}
          <LineArt
            scroll
            src="/site/art/couple-gathbandhan.webp"
            width={552}
            height={760}
            className="mt-10 hidden w-56 lg:block xl:w-64"
          />
        </div>
        <div
          data-reveal
          data-delay="0.15"
          className="divide-y divide-line border-y border-line"
        >
          {items.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="py-1">
                <h3>
                  <button
                    type="button"
                    id={`${uid}-q${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`${uid}-a${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-center justify-between gap-6 py-5 text-left font-display text-lg font-medium tracking-[-0.01em] transition-colors duration-300 hover:text-coral"
                  >
                    {f.q}
                    <span
                      className={`grid size-9 shrink-0 place-items-center rounded-full border transition-[rotate,background-color,border-color,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? "rotate-45 border-coral bg-coral text-white" : "border-line group-hover:border-coral"
                      }`}
                    >
                      <Plus className="size-4" aria-hidden="true" />
                    </span>
                  </button>
                </h3>
                <div
                  id={`${uid}-a${i}`}
                  role="region"
                  aria-labelledby={`${uid}-q${i}`}
                  className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden" inert={!isOpen}>
                    <p
                      className={`max-w-xl pb-6 pr-12 text-[15px] leading-relaxed text-ink-soft transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                        isOpen ? "translate-y-0 opacity-100 delay-75" : "-translate-y-2 opacity-0"
                      }`}
                    >
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
