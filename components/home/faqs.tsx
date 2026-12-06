"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { faqs as allFaqs, type Faq } from "@/lib/faqs";

export function Faqs({
  items = allFaqs,
  eyebrow = "FAQs",
  title = "Questions, answered honestly.",
  description = "The things families usually ask before booking. No fine print surprises.",
}: {
  items?: Faq[];
  eyebrow?: string;
  title?: string;
  description?: string;
} = {}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faqs" className="bg-ivory-dim bg-grain py-16 sm:py-24">
      <Container className="max-w-3xl">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
        />
        <div className="mt-10 overflow-hidden rounded-xl border border-line bg-paper">
          {items.map((faq, i) => {
            const open = openIndex === i;
            return (
              <div key={faq.q} className={cn(i > 0 && "border-t border-line/70")}>
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(open ? null : i)}
                    aria-expanded={open}
                    aria-controls={`faq-panel-${i}`}
                    id={`faq-button-${i}`}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-blush/30 sm:px-6"
                  >
                    <span className="font-display text-[1.05rem] font-semibold leading-snug tracking-[-0.015em] text-deep">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-4.5 w-4.5 shrink-0 text-wine/60 transition-transform duration-300",
                        open && "rotate-180"
                      )}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-button-${i}`}
                  className={cn("faq-panel", open && "open")}
                >
                  <div>
                    <p className="px-5 pb-5 text-sm leading-relaxed text-ink/75 sm:px-6">{faq.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
