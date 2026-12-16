import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { InvitationGate } from "./sections/InvitationGate";
import { Hero } from "./sections/Hero";
import { OurStory } from "./sections/OurStory";
import { Events } from "./sections/Events";
import { Venue } from "./sections/Venue";
import { Gallery } from "./sections/Gallery";
import { Closing } from "./sections/Closing";
import { Navbar } from "./components/Navbar";
import { MusicControl } from "./components/MusicControl";

export default function App() {
  const [entered, setEntered] = useState(false);

  return (
    <div className="min-h-screen bg-peshwa-forest text-peshwa-parchment">
      <AnimatePresence>
        {!entered && <InvitationGate onEnter={() => setEntered(true)} />}
      </AnimatePresence>

      {entered && <Navbar />}
      <main>
        <Hero />
        <OurStory />
        <Events />
        <Venue />
        <Gallery />
      </main>
      <Closing />
      <MusicControl />
    </div>
  );
}
