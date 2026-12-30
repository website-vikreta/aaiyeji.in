import { Suspense, lazy } from "react";
import HeroPalaceScene from "./sections/HeroPalaceScene";
import OurStorySection from "./sections/OurStorySection";
import WeddingEventsSection from "./sections/WeddingEventsSection";
import VenueSection from "./sections/VenueSection";
import GallerySection from "./sections/GallerySection";
import FinalInvitationSection from "./sections/FinalInvitationSection";

const AmbientThreeCanvas = lazy(() =>
  import("./components/AmbientThreeCanvas")
);

export default function App() {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-ivory text-forest">
      {/* Subtle watercolor paper grain */}
      <div
        className="paper-grain pointer-events-none fixed inset-0 z-50"
        aria-hidden="true"
      />

      {/* Subtle Three.js 3D golden dust depth field */}
      <Suspense fallback={null}>
        <AmbientThreeCanvas />
      </Suspense>

      {/* Minimal Floating Navigation */}
      <nav
        aria-label="Wedding sections"
        className="fixed left-1/2 top-4 z-50 flex -translate-x-1/2 items-center gap-4 rounded-full border border-gold/40 bg-ivory/80 px-5 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-forest shadow-sm backdrop-blur-md sm:gap-6 sm:px-7"
      >
        <a href="#welcome" className="transition-colors hover:text-gold">
          Palace
        </a>
        <a href="#our-story" className="transition-colors hover:text-gold">
          Story
        </a>
        <a href="#events" className="transition-colors hover:text-gold">
          Events
        </a>
        <a href="#venue" className="transition-colors hover:text-gold">
          Venue
        </a>
        <a href="#rsvp" className="transition-colors hover:text-gold">
          RSVP
        </a>
      </nav>

      <main>
        <HeroPalaceScene />
        <OurStorySection />
        <WeddingEventsSection />
        <VenueSection />
        <GallerySection />
        <FinalInvitationSection />
      </main>
    </div>
  );
}
