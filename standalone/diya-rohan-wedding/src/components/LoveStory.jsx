import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { weddingConfig } from "../data/weddingConfig";
import { SideOrnament } from "./SideOrnament";
import { useReducedMotionSafe } from "../hooks/useReducedMotionSafe";

export function LoveStory() {
  const sectionRef = useRef(null);
  const reduced = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const leftBirdX = useTransform(scrollYProgress, [0.15, 0.75], [-60, -8]);
  const rightBirdX = useTransform(scrollYProgress, [0.15, 0.75], [60, 8]);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative overflow-hidden bg-garden-ivory py-24 text-garden-charcoal md:py-32"
    >
      <SideOrnament chapter="02" label="THE STORY" rightSide />

      <div className="mx-auto max-w-4xl px-6 sm:px-10">
        <div className="max-w-2xl">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-garden-olive">
            {weddingConfig.story.overline}
          </p>
          <h2
            className="mt-2 font-headline font-normal leading-tight text-garden-charcoal"
            style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)" }}
          >
            {weddingConfig.story.headline}
          </h2>
          <p className="mt-4 font-serif text-lg italic leading-relaxed text-garden-charcoal/80">
            {weddingConfig.story.intro}
          </p>
        </div>

        {/* Staggered Letter Fragments connected by delicate vertical line */}
        <div className="relative mt-16 space-y-14 before:absolute before:left-1/2 before:top-0 before:hidden before:h-full before:w-px before:-translate-x-1/2 before:bg-garden-dusty/45 md:before:block">
          {weddingConfig.story.fragments.map((frag, idx) => {
            const isRight = idx % 2 === 1;
            return (
              <motion.div
                key={frag.id}
                initial={reduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7 }}
                className={`relative md:w-[46%] ${
                  isRight ? "md:ml-auto md:pl-6" : "md:mr-auto md:pr-6 md:text-right"
                }`}
              >
                <span className="font-serif text-lg italic text-garden-olive">
                  {frag.roman}
                </span>
                <h3 className="mt-1 font-serif text-2xl font-medium text-garden-charcoal">
                  {frag.heading}
                </h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-garden-charcoal/80 sm:text-base">
                  {frag.text}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Scroll-animated Lovebirds settling on branch */}
        <div className="mt-16 flex flex-col items-center">
          <div className="relative flex h-20 w-64 items-center justify-center">
            <svg viewBox="0 0 260 60" className="absolute inset-0 h-full w-full" aria-hidden="true">
              <path
                d="M20,46 Q130,34 240,46"
                stroke="#929E87"
                strokeWidth="1.8"
                fill="none"
              />
            </svg>
            <motion.svg
              style={reduced ? undefined : { x: leftBirdX }}
              viewBox="0 0 60 48"
              className="h-10 w-12"
              aria-hidden="true"
            >
              <path
                d="M12,26 C18,14 32,12 40,18 C44,22 44,30 35,34 C26,36 16,32 12,26 Z"
                fill="#BFD4E1"
              />
              <circle cx="40" cy="17" r="6" fill="#C9DCE7" />
              <path d="M45,16 L51,18 L45,20 Z" fill="#C9B5A9" />
            </motion.svg>
            <motion.svg
              style={reduced ? undefined : { x: rightBirdX }}
              viewBox="0 0 60 48"
              className="h-10 w-12 -scale-x-100"
              aria-hidden="true"
            >
              <path
                d="M12,26 C18,14 32,12 40,18 C44,22 44,30 35,34 C26,36 16,32 12,26 Z"
                fill="#BFD4E1"
              />
              <circle cx="40" cy="17" r="6" fill="#C9DCE7" />
              <path d="M45,16 L51,18 L45,20 Z" fill="#C9B5A9" />
            </motion.svg>
          </div>
          <p className="mt-2 font-script text-2xl text-garden-olive">
            {weddingConfig.story.annotation}
          </p>
        </div>
      </div>
    </section>
  );
}
