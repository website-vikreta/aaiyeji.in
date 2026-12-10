import { SITE_CONFIG } from "@/content/site";

export function CinemaFooter() {
  return (
    <footer className="w-full bg-cinema-black px-5 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-12 text-center">
      <div className="mx-auto mb-5 h-px w-28 bg-gradient-to-r from-transparent via-cinema-gold/70 to-transparent" />
      <p className="font-bebas text-2xl tracking-[0.18em] text-cinema-gold">
        {SITE_CONFIG.couple.initials} · {SITE_CONFIG.wedding.dateDisplay}
      </p>
      <p className="mt-2 font-playfair text-base italic text-cinema-cream/85">
        {SITE_CONFIG.brand.blessing}
      </p>
      <p className="mt-4 font-poppins text-xs uppercase tracking-[0.22em] text-cinema-cream/60">
        {SITE_CONFIG.brand.tagline}
      </p>
    </footer>
  );
}
