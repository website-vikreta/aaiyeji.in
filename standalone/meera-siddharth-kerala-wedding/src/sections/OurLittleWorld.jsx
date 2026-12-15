import { weddingConfig } from "../data/weddingConfig";
import { Reveal } from "../components/Reveal";

export function OurLittleWorld() {
  return (
    <section
      id="little-world"
      className="relative overflow-hidden bg-gradient-to-b from-kerala-blush/30 via-kerala-ivory to-kerala-lavender/25 py-24 text-kerala-ink md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-sans text-xs font-medium uppercase tracking-[0.28em] text-kerala-backwater">
              {weddingConfig.littleWorld.overline}
            </p>
            <h2
              className="mt-2 font-serif font-normal text-kerala-ink"
              style={{ fontSize: "clamp(2.1rem, 4.5vw, 3.4rem)" }}
            >
              {weddingConfig.littleWorld.heading}
            </h2>
          </div>
          <blockquote className="max-w-md font-serif text-lg italic leading-relaxed text-kerala-backwater">
            {weddingConfig.littleWorld.quote}
          </blockquote>
        </Reveal>

        {/* Asymmetrical Collage */}
        <div className="mt-14 grid items-center gap-8 md:grid-cols-12">
          {weddingConfig.littleWorld.memories.map((mem, idx) => {
            const spanClass =
              idx === 0
                ? "md:col-span-5"
                : idx === 1
                  ? "md:col-span-3 md:mt-12"
                  : "md:col-span-4";

            return (
              <Reveal key={mem.id} delay={idx * 0.1} className={spanClass}>
                <figure
                  style={{ transform: `rotate(${mem.rotate})` }}
                  className="bg-white p-3 shadow-[0_14px_34px_rgba(82,108,98,0.12)] transition-transform duration-500 hover:rotate-0"
                >
                  <img
                    src={mem.image}
                    alt={mem.caption}
                    loading="lazy"
                    className={`w-full object-cover ${
                      idx === 1 ? "aspect-[3/4]" : "aspect-[4/3]"
                    }`}
                  />
                  <figcaption className="pt-3 text-center font-serif text-base italic text-kerala-backwater">
                    {mem.caption}
                  </figcaption>
                </figure>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
