import { Calendar, ExternalLink, MapPin, Sparkles } from 'lucide-react';
import { PortalDestinationId, weddingConfig } from '../../config/weddingConfig';

interface Accessible2DFallbackProps {
  onReturnTo3D: () => void;
  onJumpToSection: (dest: PortalDestinationId) => void;
}

export function Accessible2DFallback({
  onReturnTo3D,
  onJumpToSection,
}: Accessible2DFallbackProps) {
  return (
    <main className="min-h-screen bg-[#12060b] px-4 pt-24 pb-20 text-[#fdf6eb]">
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="glass-gold rounded-3xl p-8 text-center">
          <p className="font-tech text-xs tracking-[0.3em] text-[#e5c17b] uppercase">
            2D Accessible Wedding Overview
          </p>
          <h1 className="font-display mt-3 text-3xl text-white sm:text-5xl">
            {weddingConfig.couple.partnerA.name} &amp; {weddingConfig.couple.partnerB.name}
          </h1>
          <p className="mt-2 font-tech text-xs tracking-[0.25em] text-[#e5c17b] uppercase">
            {weddingConfig.mantra}
          </p>
          <p className="mt-4 text-sm text-[#d8e4f8]/85">
            {weddingConfig.displayDate} • {weddingConfig.displayTime}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={onReturnTo3D}
              className="rounded-full bg-[#e5c17b] px-6 py-2.5 font-tech text-xs font-semibold tracking-widest text-[#12060b] uppercase"
            >
              <Sparkles className="mr-1.5 inline h-3.5 w-3.5" />
              Return to 3D Metaverse
            </button>
            <button
              type="button"
              onClick={() => onJumpToSection('rsvp')}
              className="rounded-full border border-[#e5c17b]/60 px-6 py-2.5 font-tech text-xs tracking-widest text-[#e5c17b] uppercase"
            >
              Open RSVP Terminal
            </button>
          </div>
        </div>

        {/* Venue */}
        <section className="glass-panel rounded-3xl p-6">
          <h2 className="font-display text-xl text-[#e5c17b]">Wedding Venue &amp; Directions</h2>
          <p className="mt-2 flex items-center gap-2 text-base font-medium text-white">
            <MapPin className="h-4 w-4 text-[#e5c17b]" />
            {weddingConfig.realVenue.name}
          </p>
          <p className="mt-1 text-sm text-[#f3dfd3]/80">{weddingConfig.realVenue.address}</p>
          <p className="mt-2 text-xs leading-relaxed text-[#f3dfd3]/70">
            {weddingConfig.realVenue.directions}
          </p>
          <a
            href={weddingConfig.realVenue.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 font-tech text-xs tracking-wider text-[#e5c17b] uppercase hover:underline"
          >
            View on Google Maps <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </section>

        {/* Events Schedule */}
        <section className="glass-panel rounded-3xl p-6">
          <h2 className="font-display text-xl text-[#e5c17b]">Celebration Schedule</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {weddingConfig.celebrations.map((ev) => (
              <div key={ev.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p className="font-tech text-[10px] tracking-widest text-[#e88424] uppercase">
                  <Calendar className="mr-1 inline h-3 w-3" />
                  {ev.date} • {ev.time}
                </p>
                <h3 className="font-display mt-1 text-lg text-white">{ev.eventName}</h3>
                <p className="mt-1 text-xs text-[#d8e4f8]/75">{ev.venue}</p>
                <p className="mt-1 text-xs text-[#e5c17b]">Dress Code: {ev.dressCode}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
