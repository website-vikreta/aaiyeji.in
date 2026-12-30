import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Image as ImageIcon, X } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import ArchDivider from './motion/ArchDivider';
import HeritageReveal from './motion/HeritageReveal';

const CATEGORIES = ['couple', 'bride', 'groom'];

export default function Gallery({ t }) {
  const [activeCategory, setActiveCategory] = useState('couple');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const photos = WEDDING_DATA.gallery[activeCategory] || [];

  useEffect(() => {
    setLightboxIndex(null);
  }, [activeCategory]);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setLightboxIndex(null);
      if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % photos.length);
      }
      if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + photos.length) % photos.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, photos.length]);

  return (
    <section className="section gallery" id="gallery">
      <div className="container">
        <HeritageReveal className="section-header">
          <span className="section-eyebrow">{t.gallery.eyebrow}</span>
          <h2 className="section-title">{t.gallery.heading}</h2>
          <p className="section-subtitle">{t.gallery.subtitle}</p>
          <ArchDivider variant="gold" />
        </HeritageReveal>

        <div className="gallery__tabs" role="tablist" aria-label={t.gallery.heading}>
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`gallery__tab ${activeCategory === category ? 'is-active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {t.gallery.tabs[category]}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {photos.length > 0 ? (
              <div
                className={`gallery__grid ${
                  photos.length === 1 ? 'gallery__grid--single' : 'gallery__grid--editorial'
                }`}
              >
                {photos.map((photo, index) => (
                  <button
                    key={photo.src}
                    type="button"
                    className={`gallery__item ${index % 3 === 0 ? 'gallery__item--featured' : ''}`}
                    onClick={() => setLightboxIndex(index)}
                    aria-label={`${t.gallery.tabs[activeCategory]} ${index + 1}`}
                  >
                    <img src={photo.src} alt={photo.alt} loading="lazy" />
                  </button>
                ))}
              </div>
            ) : (
              <div className="gallery__empty">
                <span className="corner corner--tl" aria-hidden="true" />
                <span className="corner corner--tr" aria-hidden="true" />
                <span className="corner corner--bl" aria-hidden="true" />
                <span className="corner corner--br" aria-hidden="true" />

                <div className="gallery__empty-icon" aria-hidden="true">
                  <ImageIcon size={24} />
                </div>
                <h3 className="gallery__empty-title">{t.gallery.emptyTitle[activeCategory]}</h3>
                <p className="gallery__empty-note">{t.gallery.emptyNote[activeCategory]}</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && photos[lightboxIndex] && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
          >
            <button
              type="button"
              className="lightbox__close"
              onClick={() => setLightboxIndex(null)}
              aria-label={t.gallery.closeLightbox}
            >
              <X size={22} />
            </button>

            {photos.length > 1 && (
              <button
                type="button"
                className="lightbox__nav lightbox__nav--prev"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((prev) => (prev - 1 + photos.length) % photos.length);
                }}
                aria-label={t.gallery.prevImage}
              >
                <ChevronLeft size={24} />
              </button>
            )}

            <motion.img
              key={photos[lightboxIndex].src}
              src={photos[lightboxIndex].src}
              alt={photos[lightboxIndex].alt}
              className="lightbox__img"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            />

            {photos.length > 1 && (
              <button
                type="button"
                className="lightbox__nav lightbox__nav--next"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((prev) => (prev + 1) % photos.length);
                }}
                aria-label={t.gallery.nextImage}
              >
                <ChevronRight size={24} />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
