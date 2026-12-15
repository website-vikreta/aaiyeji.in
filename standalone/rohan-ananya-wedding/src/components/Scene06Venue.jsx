import { motion } from 'framer-motion';
import { ExternalLink, MapPin } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

export default function Scene06Venue() {
  const {
    heading,
    kanji,
    name,
    subtitle,
    addressLine1,
    addressLine2,
    description,
    mainImage,
    secondaryImage,
    mapEmbedUrl,
    directionsUrl,
  } = weddingConfig.venue;

  return (
    <section
      id="venue"
      className="relative overflow-hidden border-t border-[#c6a769]/25 bg-[#0d0c0b]/35 py-20 md:py-28"
    >
      <div className="relative mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65 }}
          className="mx-auto mb-14 max-w-3xl border border-[#c6a769]/35 bg-[#100e0d]/94 px-6 py-8 text-center shadow-2xl"
        >
          <p className="font-jp text-xs tracking-[0.35em] text-[#c6a769]">
            第六幕 · {kanji} · {heading.toUpperCase()}
          </p>
          <h2 className="mt-3 font-serif-editorial text-3xl tracking-[0.12em] text-[#f7f3eb] uppercase sm:text-5xl">
            {name}
          </h2>
          <p className="mt-2 text-xs tracking-[0.2em] text-[#eabec8] uppercase">
            {subtitle}
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Architectural Showcase */}
          <div className="space-y-4 lg:col-span-6">
            <div className="overflow-hidden border border-[#c6a769]/30 bg-[#100e0d]/95 p-2 shadow-2xl">
              <img
                src={mainImage}
                alt="Traditional Japanese castle-inspired sanctuary architecture"
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="overflow-hidden border border-[#c6a769]/30 bg-[#100e0d]/95 p-2 shadow-xl">
                <img
                  src={secondaryImage}
                  alt="Machiya wooden interior with shoji sliding doors"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-between border border-[#c6a769]/30 bg-[#100e0d]/95 p-5 shadow-xl">
                <div>
                  <div className="flex items-center gap-2 text-xs tracking-[0.2em] text-[#c6a769] uppercase">
                    <MapPin className="h-4 w-4" />
                    <span>Sanctuary Address</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#f7f3eb]">
                    {addressLine1}
                    <br />
                    {addressLine2}
                  </p>
                </div>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center justify-center gap-2 border border-[#c6a769] bg-[#8c1d18] px-4 py-2.5 text-xs tracking-[0.2em] text-[#f7f3eb] uppercase transition-colors hover:bg-[#a1221c]"
                >
                  <span>Get Directions</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Google Map + Description */}
          <div className="flex flex-col justify-between border border-[#c6a769]/30 bg-[#100e0d]/95 p-6 shadow-2xl lg:col-span-6">
            <div className="mb-4">
              <p className="text-sm leading-relaxed text-[#e6ded0] sm:text-base">{description}</p>
            </div>
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#c6a769]/25 bg-[#0d0c0b]">
              <iframe
                title="Shillong Meghalaya Sanctuary Map"
                src={mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
