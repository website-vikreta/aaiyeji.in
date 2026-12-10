import { motion } from "framer-motion";
import { weddingConfig } from "../data/weddingConfig";
import { useReducedMotionSafe } from "../hooks/useReducedMotionSafe";

export function LoveStory() {
  const reduced = useReducedMotionSafe();

  return (
    <section
      id="story"
      className="champagne-paper relative overflow-hidden py-24 text-royal-ink md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="max-w-3xl">
          <p className="font-label text-[11px] uppercase tracking-[0.3em] text-royal-gold">
            The Royal Chronicle
          </p>
          <h2
            className="mt-3 font-serif font-normal leading-[1.08] text-royal-ink"
            style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)" }}
          >
            Every Great Love Story Has Its Own Chapter.
          </h2>
        </div>

        <div className="mt-16 space-y-24">
          {weddingConfig.storyChapters.map((item, idx) => {
            const reversed = idx % 2 === 1;

            return (
              <motion.article
                key={item.chapter}
                initial={reduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14"
              >
                <div className={reversed ? "lg:order-2 lg:col-span-6" : "lg:col-span-6"}>
                  <div className="overflow-hidden border border-royal-gold/40 bg-royal-pearl p-3 shadow-md">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </div>
                </div>

                <div className={reversed ? "lg:order-1 lg:col-span-6" : "lg:col-span-6"}>
                  <span className="font-label text-xs font-semibold uppercase tracking-[0.28em] text-royal-gold">
                    {item.chapter}
                  </span>
                  <h3 className="mt-2 font-serif text-3xl font-medium text-royal-ink sm:text-4xl">
                    {item.title}
                  </h3>
                  <p className="mt-4 font-sans text-sm leading-relaxed text-royal-ink/80 sm:text-base">
                    {item.story}
                  </p>
                  <p className="mt-5 font-script text-2xl text-royal-wine">
                    {item.annotation}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
