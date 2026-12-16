import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { InvitationEnvelope } from "./components/InvitationEnvelope";
import { HeroSection } from "./components/HeroSection";
import { ScratchCard } from "./components/ScratchCard";
import { LoveStory } from "./components/LoveStory";
import { TreasureMap } from "./components/TreasureMap";
import { EventExperience } from "./components/EventExperience";
import { MemoryGallery } from "./components/MemoryGallery";
import { HiddenMemory } from "./components/HiddenMemory";
import { VenueSection } from "./components/VenueSection";
import { RSVPSection } from "./components/RSVPSection";
import { Footer } from "./components/Footer";
import { Extras } from "./components/Extras";

export default function App() {
  const [entered, setEntered] = useState(false);

  return (
    <div className="min-h-screen bg-royal-ivory text-royal-ink">
      <AnimatePresence>
        {!entered && <InvitationEnvelope onEnter={() => setEntered(true)} />}
      </AnimatePresence>

      {entered && <Extras />}
      <main>
        <HeroSection />
        <ScratchCard />
        <LoveStory />
        <TreasureMap />
        <EventExperience />
        <MemoryGallery />
        <HiddenMemory />
        <VenueSection />
        <RSVPSection />
      </main>
      <Footer />
    </div>
  );
}
