import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { KnotOfLoveOpening } from "./components/KnotOfLoveOpening";
import { Navbar } from "./components/Navbar";
import { BotanicalHero } from "./components/BotanicalHero";
import { LoveStory } from "./components/LoveStory";
import { CelebrationCalendar } from "./components/CelebrationCalendar";
import { CouplePortrait } from "./components/CouplePortrait";
import { BloomingCountdown } from "./components/BloomingCountdown";
import { Guestbook } from "./components/Guestbook";
import { RSVPSection } from "./components/RSVPSection";
import { GardenFinale } from "./components/GardenFinale";

export default function App() {
  const [entered, setEntered] = useState(false);

  return (
    <div className="min-h-screen bg-garden-ivory text-garden-charcoal">
      <AnimatePresence>
        {!entered && <KnotOfLoveOpening onEnter={() => setEntered(true)} />}
      </AnimatePresence>

      {entered && <Navbar />}
      <main>
        <BotanicalHero />
        <LoveStory />
        <CelebrationCalendar />
        <CouplePortrait />
        <BloomingCountdown />
        <Guestbook />
        <RSVPSection />
      </main>
      <GardenFinale />
    </div>
  );
}
