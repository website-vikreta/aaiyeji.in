import React from 'react';
import Image from 'next/image';
import { MapPin } from 'lucide-react';
import venueImg from '@/../public/images/venue.webp';
import { SITE_CONTENT } from '@/../content/site';

export default function TempleVenue() {
  return (
    <section id="venue" className="relative py-16 px-5 bg-[#3A0A14]">
      <div className="text-center mb-8">
        <p className="font-ta text-sm text-[#D4A537]">{SITE_CONTENT.copy.venueHeadingTamil}</p>
        <h2 className="mt-1 font-en text-[clamp(1.9rem,7.5vw,2.5rem)] text-[#FFF8E7] font-semibold">
          {SITE_CONTENT.venue.name}
        </h2>
        <p className="mt-2 text-base text-[#FFF8E7]/85 leading-relaxed">
          {SITE_CONTENT.venue.address}
        </p>
      </div>

      <div className="border border-[#D4A537]/60 bg-[#5A0F1E] p-2">
        <div className="relative w-full aspect-[4/3] overflow-hidden mb-2">
          <Image
            src={venueImg}
            alt={SITE_CONTENT.venue.name}
            fill
            placeholder="blur"
            sizes="(max-width: 480px) 100vw, 440px"
            className="object-cover"
          />
        </div>

        <iframe
          src={SITE_CONTENT.venue.mapsEmbedUrl}
          title="Wedding Venue Google Map"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-56 border-0 block"
          allowFullScreen
        />
      </div>

      <div className="mt-6">
        <a
          href={SITE_CONTENT.venue.mapsLink}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[48px] w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#D4A537] text-[#3A0A14] font-semibold text-base tracking-wide hover:bg-[#FFF8E7] transition-colors shadow-lg"
        >
          <MapPin className="w-5 h-5" />
          Get Directions
        </a>
      </div>
    </section>
  );
}
