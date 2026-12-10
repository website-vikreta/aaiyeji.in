import { ArrowUpRight } from "lucide-react";
import { Phone } from "@/components/site/ui";
import { demos } from "@/lib/demos";
import { Reveal } from "@/components/site/reveal";
import { instagramUrl } from "@/lib/site";

const shots = [
  { slug: "aarohi-arjun", rot: "-rotate-[8deg] translate-y-4" },
  { slug: "kiara-rohan-jaipur", rot: "z-10 -translate-y-2" },
  { slug: "meera-karthik", rot: "rotate-[8deg] translate-y-4" },
].map((s) => ({ ...s, demo: demos.find((d) => d.slug === s.slug)! }));

export function Instagram() {
  return (
    <section
      aria-labelledby="ig-title"
      className="mx-auto max-w-6xl px-5 pb-20 sm:pb-24"
    >
      <Reveal>
        <div
          data-reveal="scale"
          className="group/ig relative isolate grid cursor-pointer items-center gap-10 overflow-hidden rounded-[2rem] bg-plum px-8 py-10 text-white sm:px-14 sm:py-10 grid-cols-1 md:grid-cols-[1.1fr_1fr]"
        >
          <div
            aria-hidden="true"
            className="absolute -right-24 -top-24 -z-10 size-80 rounded-full bg-coral/60 blur-3xl transition-transform duration-1000 ease-out group-hover/ig:scale-125"
          />
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element -- static logo */}
            <img src="/site/instagram.svg" alt="" className="size-12" />
            <h2
              id="ig-title"
              className="mt-5 font-display text-4xl font-medium leading-[1.05] tracking-[-0.03em] sm:text-5xl"
            >
              Follow us on Instagram
            </h2>
            <p className="mt-4 max-w-sm text-white/80">
              New designs, invite reveals and behind-the-scenes, first on{" "}
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener"
                className="relative z-20"
              >
                @aaiyeji.in
              </a>
              .
            </p>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener"
              className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-cream px-6 text-sm font-semibold text-ink transition-colors duration-300 after:absolute after:inset-0 after:z-10 after:rounded-[2rem] group-hover/ig:bg-marigold"
            >
              Follow @aaiyeji.in
              <ArrowUpRight
                className="size-4 transition-transform duration-300 group-hover/ig:-translate-y-0.5 group-hover/ig:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
          <div aria-hidden="true" className="pointer-events-none flex h-60 min-w-0 items-center justify-center">
            {shots.map((s, i) => (
              <div
                key={s.slug}
                className={`-mx-3 w-[13rem] transition-[translate] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [zoom:0.5] group-hover/ig:-translate-y-4 sm:[zoom:0.58] ${s.rot}`}
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <Phone bg={s.demo.bg} light={s.demo.light}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- static screenshot */}
                  <img
                    src={`/site/demos/${s.slug}.webp`}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </Phone>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
