import { useState, useCallback, useEffect, useId } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type PanInfo,
} from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { WEDDING_DATA, type GalleryPhoto, type Language } from '../data/weddingData';
import { EASE_SILK, editorialReveal } from '../lib/motion';
import { StationeryEdgeOrnament } from './StationeryEdgeOrnament';

interface PolaroidGalleryProps {
  lang: Language;
}

/**
 * Silhouette 1: Elongated Royal Oval Frame using the bespoke transparent
 * lotus-and-pearl oval frame overlay (`frame-portrait-oval.webp`).
 */
function RoyalOvalPortrait({
  photo,
  lang,
  onClick,
}: {
  photo: GalleryPhoto;
  lang: Language;
  onClick: () => void;
}) {
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={prefersReduced ? undefined : { scale: 1.015 }}
      whileTap={{ scale: 0.99 }}
      className="group relative block w-full max-w-[324px] cursor-pointer text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B99A62]"
    >
      <div className="relative aspect-[1062/1482] w-full">
        {/* Elongated Oval Portrait Photo Clipped Cleanly Inside the Gold Oval */}
        <div className="absolute inset-x-[9.5%] top-[10.5%] bottom-[9.5%] z-0 overflow-hidden rounded-[50%] bg-[#F7EFE2]">
          <img
            src={photo.src}
            alt={photo.alt[lang]}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </div>

        {/* Transparent Lotus & Pearl Antique-Gold Oval Frame Overlay */}
        <img
          src={WEDDING_DATA.illustrations.framePortraitOval}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none relative z-10 h-full w-full object-contain"
        />
      </div>

      <p className="font-display mt-2.5 text-center text-[17px] italic text-[#403A36]">
        {photo.caption[lang]}
      </p>
    </motion.button>
  );
}

/**
 * Silhouette 2: Bespoke Royal Indian Pointed Mughal-Arch Portrait Frame
 * - Clearly visible thicker antique-gold outer arch border (#B99A62)
 * - Second crisp champagne-gold inner outline (#DFC48C)
 * - Warm ivory photo mat (#FDF6EC)
 * - Top apex ornament: Crescent Moon for Groom (Ajinkya), Lotus for Bride (Sakshi)
 * - Delicate floral engravings at upper arch shoulders & ornamental base finial
 */
function RoyalArchPortrait({
  photo,
  lang,
  onClick,
}: {
  photo: GalleryPhoto;
  lang: Language;
  onClick: () => void;
}) {
  const uid = useId().replace(/:/g, '');
  const clipId = `royal-arch-${uid}`;
  const prefersReduced = useReducedMotion() ?? false;
  const isCrescent = photo.apexMotif === 'crescent';

  // Inner photo clipPath (inset cleanly inside the double antique-gold border + warm ivory mat)
  const photoClipD =
    'M 0.5 0.068 ' +
    'C 0.35 0.115, 0.175 0.195, 0.088 0.335 ' +
    'L 0.07 0.38 L 0.07 0.922 ' +
    'Q 0.07 0.942 0.095 0.942 ' +
    'L 0.905 0.942 ' +
    'Q 0.93 0.942 0.93 0.922 ' +
    'L 0.93 0.38 L 0.912 0.335 ' +
    'C 0.825 0.195, 0.65 0.115, 0.5 0.068 Z';

  // Outer antique-gold arch path (viewBox 320 x 400)
  const outerArchD =
    'M 160 18 ' +
    'C 108 38, 44 74, 14 134 ' +
    'L 8 152 L 8 378 ' +
    'Q 8 388 18 388 ' +
    'L 302 388 ' +
    'Q 312 388 312 378 ' +
    'L 312 152 L 306 134 ' +
    'C 276 74, 212 38, 160 18 Z';

  // Inner champagne-gold outline path (viewBox 320 x 400)
  const innerArchD =
    'M 160 28 ' +
    'C 113 46, 54 80, 26 136 ' +
    'L 20 153 L 20 370 ' +
    'Q 20 378 28 378 ' +
    'L 292 378 ' +
    'Q 300 378 300 370 ' +
    'L 300 153 L 294 136 ' +
    'C 266 80, 207 46, 160 28 Z';

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={prefersReduced ? undefined : { scale: 1.015 }}
      whileTap={{ scale: 0.99 }}
      className="group relative block w-full max-w-[282px] cursor-pointer text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B99A62]"
    >
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d={photoClipD} />
          </clipPath>
        </defs>
      </svg>

      {/* Top Apex Emblem (Lotus for Bride, Crescent Moon for Groom) */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-30 mx-auto -mb-3.5 flex h-7 w-10 items-center justify-center"
      >
        {isCrescent ? (
          <img
            src={WEDDING_DATA.illustrations.mahadevCrescentMoon}
            alt=""
            className="h-6 w-8 object-contain"
          />
        ) : (
          <img
            src={WEDDING_DATA.illustrations.lotusPetalsCluster}
            alt=""
            className="h-6 w-9 object-contain"
          />
        )}
      </div>

      {/* Royal Portrait Frame Composition */}
      <div className="relative aspect-[4/5] w-full">
        {/* Warm Ivory Photo Mat & Double Antique-Gold Ornamental Frame SVG */}
        <svg
          viewBox="0 0 320 400"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 h-full w-full"
          fill="none"
        >
          {/* Outer clearly visible antique-gold border */}
          <path
            d={outerArchD}
            stroke="#B99A62"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />

          {/* Second thin champagne-gold inner outline */}
          <path
            d={innerArchD}
            stroke="#DFC48C"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />

          {/* Top apex diamond crown */}
          <path
            d="M 160 12 L 165 18 L 160 24 L 155 18 Z"
            fill="#FDF6EC"
            stroke="#B99A62"
            strokeWidth="1.2"
          />

          {/* Delicate floral engravings at upper arch shoulders */}
          <g stroke="#B99A62" strokeWidth="1.15" strokeLinecap="round">
            {/* Left shoulder scroll & bud */}
            <path d="M 38 96 Q 48 82 64 78 M 44 88 Q 52 94 58 90" />
            <circle cx="48" cy="83" r="1.8" fill="#B99A62" />
            {/* Right shoulder scroll & bud */}
            <path d="M 282 96 Q 272 82 256 78 M 276 88 Q 268 94 262 90" />
            <circle cx="272" cy="83" r="1.8" fill="#B99A62" />
          </g>

          {/* Refined lower corner gold engravings */}
          <g stroke="#B99A62" strokeWidth="1.15" strokeLinecap="round">
            <path d="M 14 366 Q 24 366 24 378 M 306 366 Q 296 366 296 378" />
            <circle cx="17" cy="374" r="1.3" fill="#B99A62" />
            <circle cx="303" cy="374" r="1.3" fill="#B99A62" />
          </g>

          {/* Subtle ornamental base detail centered along bottom border */}
          <g>
            <path
              d="M 134 388 Q 146 382 160 388 Q 174 382 186 388"
              stroke="#B99A62"
              strokeWidth="1.2"
              fill="#FDF6EC"
            />
            <path
              d="M 160 383 L 165 388 L 160 393 L 155 388 Z"
              fill="#B99A62"
            />
          </g>
        </svg>

        {/* Warm Ivory Mat Backing */}
        <svg
          viewBox="0 0 320 400"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 h-full w-full"
        >
          <path d={outerArchD} fill="#FDF6EC" />
        </svg>

        {/* Clipped Portrait Photograph Inside Warm Ivory Mat */}
        <div
          className="relative z-10 h-full w-full overflow-hidden bg-[#F7EFE2]"
          style={{ clipPath: `url(#${clipId})` }}
        >
          <img
            src={photo.src}
            alt={photo.alt[lang]}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </div>
      </div>

      {/* Clean Centered Editorial Caption */}
      <p className="font-display mt-3.5 text-center text-[16px] italic text-[#403A36]">
        {photo.caption[lang]}
      </p>
    </motion.button>
  );
}

export function PolaroidGallery({ lang }: PolaroidGalleryProps) {
  const photos = WEDDING_DATA.gallery.photos;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const prefersReduced = useReducedMotion() ?? false;

  const handleClose = useCallback(() => setLightboxIndex(null), []);

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % photos.length
    );
  }, [photos.length]);

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length
    );
  }, [photos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, handleClose, handleNext, handlePrev]);

  const handleDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -50) handleNext();
    else if (info.offset.x > 50) handlePrev();
  };

  return (
    <section className="relative px-6 pt-12 pb-16 text-center">
      <StationeryEdgeOrnament variant="gallery" />
      <div className="relative z-10 mx-auto max-w-[385px]">
        {/* Blooming Lotus Transition Ornament into the Wedding Album */}
        <motion.img
          {...editorialReveal(0, prefersReduced)}
          src={WEDDING_DATA.illustrations.bloomingLotus}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="mx-auto mb-3 h-10 w-14 object-contain opacity-90"
        />

        {/* Refined Album Hierarchy */}
        <motion.p
          {...editorialReveal(0, prefersReduced)}
          className="text-[10.5px] font-medium tracking-[0.28em] text-[#B99A62] uppercase"
        >
          {WEDDING_DATA.gallery.eyebrow[lang]}
        </motion.p>

        <motion.h2
          {...editorialReveal(0.08, prefersReduced)}
          className="font-display mt-2 text-[34px] font-normal leading-tight text-[#143A6B]"
        >
          {WEDDING_DATA.gallery.heading[lang]}
        </motion.h2>

        {/* Royal Editorial Album: Elongated Oval Featured Portrait + Alternating Royal Arch Portraits */}
        <div className="mt-10 flex flex-col gap-10">
          {photos.map((photo, index) => {
            const isOval = photo.silhouette === 'oval';

            return (
              <div key={photo.id} className="flex flex-col items-center">
                {index > 0 && (
                  <div
                    aria-hidden="true"
                    className="mb-8 flex items-center justify-center gap-2.5 opacity-75"
                  >
                    <span className="h-[1px] w-8 bg-[#B99A62]/45" />
                    <img
                      src={WEDDING_DATA.illustrations.lotusPetalSingle}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="h-4 w-6 object-contain"
                    />
                    <span className="h-[1px] w-8 bg-[#B99A62]/45" />
                  </div>
                )}
                <motion.div
                  {...editorialReveal(0.08, prefersReduced)}
                  className={`flex w-full ${
                    isOval
                      ? 'justify-center'
                      : index % 2 === 1
                        ? 'justify-start'
                        : 'justify-end'
                  }`}
                >
                  {isOval ? (
                    <RoyalOvalPortrait
                      photo={photo}
                      lang={lang}
                      onClick={() => setLightboxIndex(index)}
                    />
                  ) : (
                    <RoyalArchPortrait
                      photo={photo}
                      lang={lang}
                      onClick={() => setLightboxIndex(index)}
                    />
                  )}
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Matching Royal Album Full-Screen Lightbox with Double Antique-Gold Border */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Wedding album lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE_SILK }}
            onClick={handleClose}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0E294D]/92 px-5 py-8 backdrop-blur-md"
          >
            {/* Top Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mb-5 flex w-full max-w-[360px] items-center justify-between text-[#FDF6EC]"
            >
              <span className="text-[11px] font-medium tracking-[0.22em] text-[#B99A62] tabular-nums">
                {lang === 'mr'
                  ? `०${['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'][lightboxIndex + 1]} / ०${['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'][photos.length]}`
                  : `0${lightboxIndex + 1} / 0${photos.length}`}
              </span>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close lightbox"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#B99A62]/55 bg-[#FDF6EC]/10 text-[#FDF6EC] transition-colors hover:bg-[#FDF6EC]/20"
              >
                <X className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </div>

            {/* Active Photo Matching Royal Double-Gold Border */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-[380px] items-center justify-center"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={photos[lightboxIndex].id}
                  drag={prefersReduced ? false : 'x'}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.25}
                  onDragEnd={handleDragEnd}
                  initial={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.95 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.95 }
                  }
                  transition={{ duration: 0.35, ease: EASE_SILK }}
                  className="w-full max-w-[330px] cursor-grab active:cursor-grabbing"
                >
                  <div
                    className={`border-2 border-[#B99A62] bg-[#FDF6EC] p-2 shadow-2xl ${
                      photos[lightboxIndex].silhouette === 'oval'
                        ? 'rounded-[170px]'
                        : 'rounded-t-[155px] rounded-b-lg'
                    }`}
                  >
                    <div
                      className={`border border-[#DFC48C] p-1 ${
                        photos[lightboxIndex].silhouette === 'oval'
                          ? 'rounded-[162px]'
                          : 'rounded-t-[148px] rounded-b-md'
                      }`}
                    >
                      <div
                        className={`aspect-[4/5] w-full overflow-hidden bg-[#F7EFE2] ${
                          photos[lightboxIndex].silhouette === 'oval'
                            ? 'rounded-[156px]'
                            : 'rounded-t-[142px] rounded-b-sm'
                        }`}
                      >
                        <img
                          src={photos[lightboxIndex].src}
                          alt={photos[lightboxIndex].alt[lang]}
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                    </div>
                  </div>
                  <p className="font-display mt-4 text-center text-[17px] italic text-[#FDF6EC]/90">
                    {photos[lightboxIndex].caption[lang]}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Previous / Next Navigation */}
            {photos.length > 1 && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="mt-5 flex items-center gap-6"
              >
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous photo"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#B99A62]/55 bg-[#FDF6EC]/10 text-[#FDF6EC] transition-colors hover:bg-[#FDF6EC]/20"
                >
                  <ChevronLeft className="h-5 w-5" strokeWidth={1.6} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next photo"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#B99A62]/55 bg-[#FDF6EC]/10 text-[#FDF6EC] transition-colors hover:bg-[#FDF6EC]/20"
                >
                  <ChevronRight className="h-5 w-5" strokeWidth={1.6} />
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
