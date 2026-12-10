import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { LoveLetterGate } from "./sections/LoveLetterGate";
import { BackwaterHero } from "./sections/BackwaterHero";
import { StarryStory } from "./sections/StarryStory";
import { OurLittleWorld } from "./sections/OurLittleWorld";
import { CelebrationTimeline } from "./sections/CelebrationTimeline";
import { EditorialGallery } from "./sections/EditorialGallery";
import { VenueSection } from "./sections/VenueSection";
import { FinalInvitation } from "./sections/FinalInvitation";
import { Navbar } from "./components/Navbar";
import { FloatingJasmine } from "./components/FloatingJasmine";
import { RsvpModal } from "./components/RsvpModal";

export default function App() {
  const [entered, setEntered] = useState(false);
  const [rsvpOpen, setRsvpOpen] = useState(false);

  return (
    <div className="min-h-screen bg-kerala-ivory text-kerala-ink">
      <AnimatePresence>
        {!entered && <LoveLetterGate onEnter={() => setEntered(true)} />}
      </AnimatePresence>

      {entered && <Navbar onOpenRsvp={() => setRsvpOpen(true)} />}
      <FloatingJasmine />

      <main>
        <BackwaterHero />
        <StarryStory />
        <OurLittleWorld />
        <CelebrationTimeline />
        <EditorialGallery />
        <VenueSection />
      </main>

      <FinalInvitation onOpenRsvp={() => setRsvpOpen(true)} />
      <RsvpModal open={rsvpOpen} onClose={() => setRsvpOpen(false)} />
    </div>
  );
}
