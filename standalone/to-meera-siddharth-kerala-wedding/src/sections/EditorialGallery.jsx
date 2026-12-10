import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";
import { Reveal } from "../components/Reveal";

export function EditorialGallery() {
  const [selected, setSelected] = useState(null);

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-gradient-to-b from-kerala-mist/35 via-kerala-ivory to-kerala-ivory py-24 text-kerala-ink md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-sans text-xs font-medium uppercase tracking-[0.28em] text-kerala-backwater">
              Through Our Lens
            </p>
            <h2
              className="mt-2 font-serif font-normal text-kerala-ink"
              style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)" }}
            >
              A Monsoon Album
            </h2>
          </div>
          <p className="font-serif text-lg italic text-kerala-backwater">
            Tap any photograph to view closer
          </p>
        </Reveal>

        {/* Asymmetrical Editorial Gallery */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-12">
          {weddingConfig.gallery.map((photo, idx) => {
            const colClass =
              photo.layout === "landscape"
                ? "md:col-span-7"
                : photo.layout === "portrait"
                  ? "md:col-span-5"
                  : "md:col-span-6";

            const aspectClass =
              photo.layout === "portrait"
                ? "aspect-[4/5]"
                : photo.layout === "landscape"
                  ? "aspect-[16/10]"
                  : "aspect-[4/3]";

            return (
              <Reveal key={photo.id} delay={(idx % 3) * 0.08} className={colClass}>
                <button
                  type="button"
                  onClick={() => setSelected(photo)}
                  className="group block w-full overflow-hidden rounded-2xl text-left shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kerala-backwater"
                >
                  <div className="overflow-hidden">
                    <img
                      src={photo.src}
                      alt={photo.caption}
                      loading="lazy"
                      className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${aspectClass}`}
                    />
                  </div>
                  <div className="bg-white/85 px-4 py-3 font-serif text-base italic text-kerala-backwater">
                    {photo.caption}
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selected.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-kerala-ink/85 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90dvh] max-w-4xl overflow-hidden rounded-2xl bg-kerala-ivory p-3 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close lightbox"
                className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-kerala-ivory/90 text-kerala-ink shadow"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={selected.src}
                alt={selected.caption}
                className="max-h-[76dvh] w-auto rounded-xl object-contain"
              />
              <p className="px-2 pt-3 text-center font-serif text-lg italic text-kerala-backwater">
                {selected.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
