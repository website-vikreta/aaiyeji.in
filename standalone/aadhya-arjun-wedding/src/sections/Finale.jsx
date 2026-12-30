import { weddingConfig } from "../data/weddingConfig";
import Fireflies from "../components/Fireflies";
import PetalSystem from "../components/PetalSystem";
import Monogram from "../components/Monogram";

export default function Finale() {
  return (
    <footer
      id="finale"
      className="relative flex min-h-[90vh] flex-col items-center justify-center overflow-hidden bg-forestPrimary py-24 text-center text-ivory"
    >
      <img
        src="/to-aadhya-arjun-wedding/images/backgrounds/finale.webp"
        alt="Golden sunset enchanted forest pathway"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-75"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-forestPrimary/70 via-forestPrimary/45 to-forestPrimary/90" />

      <img
        src="/to-aadhya-arjun-wedding/images/flowers/white-lilies.webp"
        alt=""
        className="pointer-events-none absolute -bottom-10 -left-10 z-10 w-48 opacity-75 sm:w-72"
      />
      <img
        src="/to-aadhya-arjun-wedding/images/flowers/blush-roses.webp"
        alt=""
        className="pointer-events-none absolute -bottom-10 -right-10 z-10 w-48 opacity-75 sm:w-72"
      />

      <Fireflies count={20} className="absolute inset-0 z-10" />
      <PetalSystem count={14} className="absolute inset-0 z-10" />

      <div className="relative z-20 mx-auto max-w-2xl px-6">
        <Monogram className="mx-auto h-20 w-20" stroke="#C6A66B" />

        <blockquote className="mt-8 whitespace-pre-line font-cormorant text-3xl font-normal italic leading-relaxed text-cream sm:text-4xl">
          &ldquo;{weddingConfig.finale.quote}&rdquo;
        </blockquote>

        <p className="mt-8 font-allura text-3xl text-blush">
          {weddingConfig.finale.signOff}
        </p>

        <h2 className="mt-1 font-cormorant text-4xl font-medium tracking-wide text-cream sm:text-6xl">
          {weddingConfig.couple.bride}{" "}
          <span className="font-allura text-gold">&amp;</span>{" "}
          {weddingConfig.couple.groom}
        </h2>

        <p className="mt-4 text-xs uppercase tracking-[0.28em] text-gold">
          {weddingConfig.couple.hashtag}
        </p>

        <p className="mt-8 text-xs tracking-[0.22em] text-mist/80">
          {weddingConfig.wedding.dateDisplay} &middot; {weddingConfig.venue.name},{" "}
          {weddingConfig.venue.city}
        </p>
      </div>
      <p className="relative z-10 mt-8 px-4 text-center text-xs normal-case tracking-wide opacity-80">Made with love by{" "}<a href="https://aaiyeji.in" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Aaiyeji.in</a></p>
    </footer>
  );
}
