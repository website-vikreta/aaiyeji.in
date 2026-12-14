import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";

export function MemoryGallery() {
  const [activeIdx, setActiveIdx] = useState(null);
  const items = weddingConfig.gallery;

  const prev = () =>
    setActiveIdx((i) => (i === null ? 0 : (i - 1 + items.length) % items.length));
  const next = () =>
    setActiveIdx((i) => (i === null ? 0 : (i + 1) % items.length));

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-royal-beige/55 py-24 text-royal-ink md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-label text-[11px] uppercase tracking-[0.3em] text-royal-gold">
              Curated Collection
            </p>
            <h2
              className="mt-2 font-serif font-normal text-royal-ink"
              style={{ fontSize: "clamp(2.2rem, 5vw, 3.5rem)" }}
            >
              The Royal Memory Album
            </h2>
          </div>
          <p className="font-script text-2xl text-royal-wine">
            Tap any frame to step closer
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-12">
          {items.map((item, idx) => {
            const colClass =
              item.span === "wide"
                ? "md:col-span-7"
                : item.span === "tall"
                  ? "md:col-span-5"
                  : "md:col-span-6";

            return (
              <figure
                key={item.id}
                className={`${colClass} group relative border border-royal-gold/35 bg-royal-pearl p-3 shadow-md`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className="block w-full overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-gold"
                >
                  <img
                    src={item.src}
                    alt={item.caption}
                    loading="lazy"
                    className={`w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] ${
                      item.span === "tall" ? "aspect-[4/5]" : "aspect-[16/10]"
                    }`}
                  />
                </button>
                <figcaption className="flex items-baseline justify-between gap-4 pt-3">
                  <span className="font-serif text-lg text-royal-ink">
                    {item.caption}
                  </span>
                  <span className="font-script text-xl text-royal-wine">
                    {item.note}
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Lightbox with prev/next */}
      <AnimatePresence>
        {activeIdx !== null && items[activeIdx] && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={items[activeIdx].caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIdx(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-royal-ink/85 p-4 backdrop-blur-sm"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl border border-royal-gold/50 bg-royal-pearl p-4 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveIdx(null)}
                aria-label="Close lightbox"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-royal-pearl/90 text-royal-ink shadow"
              >
                <X className="h-5 w-5" />
              </button>

              <img
                src={items[activeIdx].src}
                alt={items[activeIdx].caption}
                className="max-h-[75dvh] w-auto object-contain"
              />

              <div className="mt-3 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous photo"
                  className="flex h-10 w-10 items-center justify-center border border-royal-gold/50 text-royal-ink hover:bg-royal-gold hover:text-royal-pearl"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <p className="text-center font-serif text-lg italic text-royal-wine">
                  {items[activeIdx].caption}
                </p>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next photo"
                  className="flex h-10 w-10 items-center justify-center border border-royal-gold/50 text-royal-ink hover:bg-royal-gold hover:text-royal-pearl"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
