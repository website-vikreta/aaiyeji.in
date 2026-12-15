import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { OpeningScreen } from "./sections/OpeningScreen";
import { Hero } from "./sections/Hero";
import { OurStory } from "./sections/OurStory";
import { BridalEdit } from "./sections/BridalEdit";
import { Celebrations } from "./sections/Celebrations";
import { Venue } from "./sections/Venue";
import { ClosingScene } from "./sections/ClosingScene";
import { Navigation } from "./components/Navigation";
import { MusicControl } from "./components/MusicControl";

export default function App() {
  const [entered, setEntered] = useState(false);

  return (
    <div className="min-h-screen bg-obsidian text-ivory">
      <AnimatePresence>
        {!entered && <OpeningScreen onEnter={() => setEntered(true)} />}
      </AnimatePresence>

      {entered && <Navigation />}
      <main>
        <Hero />
        <OurStory />
        <BridalEdit />
        <Celebrations />
        <Venue />
      </main>
      <ClosingScene />
      <MusicControl />
    </div>
  );
}
