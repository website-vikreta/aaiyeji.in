import { weddingConfig } from "../data/weddingConfig";
import { SectionWrapper } from "../components/SectionWrapper";
import { OrnamentalDivider } from "../components/OrnamentalDivider";

export function Gallery() {
  const hasRealPhotos =
    Array.isArray(weddingConfig.gallery) && weddingConfig.gallery.length > 0;

  return (
    <SectionWrapper id="gallery">
      <div className="text-center">
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.28em] text-peshwa-gold">
          Chapter IV · Visual Storybook
        </p>
        <h2
          className="mt-3 font-serif font-medium text-peshwa-parchment"
          style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)" }}
        >
          {hasRealPhotos ? "Moments & Memories" : "Illustrated Vignettes"}
        </h2>
        <p className="mx-auto mt-3 max-w-lg font-sans text-sm text-peshwa-parchment/75 sm:text-base">
          {hasRealPhotos
            ? "Cherished moments from our journey together."
            : "A curated collection of our wedding artwork inspired by Peshwa heritage and Maharashtrian grace."}
        </p>
        <OrnamentalDivider light />
      </div>

      {hasRealPhotos ? (
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {weddingConfig.gallery.map((item, idx) => (
            <figure
              key={item.id || idx}
              className="group overflow-hidden rounded-2xl border border-peshwa-gold/30 bg-peshwa-plum/30"
            >
              <img
                src={item.image}
                alt={item.caption || `Gallery moment ${idx + 1}`}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {item.caption && (
                <figcaption className="px-4 py-3 font-serif text-base text-peshwa-parchment">
                  {item.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      ) : (
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-12">
          {weddingConfig.illustratedGallery.map((art) => {
            const colSpan =
              art.span === "tall"
                ? "md:col-span-7"
                : art.span === "wide"
                  ? "md:col-span-7"
                  : "md:col-span-5";

            return (
              <figure
                key={art.id}
                className={`${colSpan} group relative overflow-hidden rounded-2xl border border-peshwa-gold/30 bg-peshwa-plum/30 shadow-xl`}
              >
                <div className="overflow-hidden">
                  <img
                    src={art.image}
                    alt={art.title}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <figcaption className="flex items-baseline justify-between gap-4 border-t border-peshwa-gold/20 bg-peshwa-forest/90 px-5 py-4">
                  <span className="font-serif text-xl text-peshwa-parchment">
                    {art.title}
                  </span>
                  <span className="font-sans text-xs text-peshwa-gold/90">
                    {art.subtitle}
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      )}
    </SectionWrapper>
  );
}
