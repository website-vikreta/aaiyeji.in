import { Plus } from "lucide-react";
import { featuredFaqs, type Faq as FaqItem } from "@/lib/faqs";
import { Reveal } from "@/components/site/reveal";
import { LineArt } from "@/components/site/line-art";

/** Native <details> accordion: one open at a time via the shared name, works without JS. */
export function Faq({
  items = featuredFaqs,
  title = "Questions, answered",
  description = "Still wondering about something? Ask us on WhatsApp and a real person replies.",
}: { items?: FaqItem[]; title?: string; description?: string } = {}) {
  return (
    <section
      id="faqs"
      aria-labelledby="faq-title"
      className="mx-auto max-w-6xl px-5 pb-24 pt-8 sm:py-32"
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
          {items.map((f, i) => (
            <details key={f.q} name="faq" open={i === 0} className="group py-1">
              <summary className="flex list-none items-center justify-between gap-6 py-5 font-display text-lg font-medium tracking-[-0.01em] [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line transition-[transform,background-color,color] duration-300 group-open:rotate-45 group-open:bg-coral group-open:text-white">
                  <Plus className="size-4" aria-hidden="true" />
                </span>
              </summary>
              <p className="max-w-xl pb-6 pr-12 text-[15px] leading-relaxed text-ink-soft">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
