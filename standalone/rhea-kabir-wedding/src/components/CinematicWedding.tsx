"use client";

import { useState } from "react";
import { CinemaHeader } from "./CinemaHeader";
import { PalaceRevealHero } from "./PalaceRevealHero";
import { CinemaInvitation } from "./CinemaInvitation";
import { PillarWipe } from "./PillarWipe";
import { CinemaStory } from "./CinemaStory";
import { EventChapters } from "./EventChapters";
import { CinemaVenue } from "./CinemaVenue";
import { CinemaRsvp } from "./CinemaRsvp";
import { FinalPalaceScene } from "./FinalPalaceScene";
import { AudioControl } from "./AudioControl";

export function CinematicWedding() {
  const [replayKey, setReplayKey] = useState(0);

  const handleReplay = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.setTimeout(() => {
      setReplayKey((k) => k + 1);
    }, 350);
  };

  return (
    <>
      <CinemaHeader onReplay={handleReplay} />
      <main>
        <PalaceRevealHero replayKey={replayKey} />
        <CinemaInvitation />
        <PillarWipe roman="ACT I" label="Our Story" />
        <CinemaStory />
        <PillarWipe roman="ACT II" label="The Celebrations" />
        <EventChapters />
        <PillarWipe roman="ACT III" label="The Destination" />
        <CinemaVenue />
        <CinemaRsvp />
      </main>
      <FinalPalaceScene onReplay={handleReplay} />
      <AudioControl />
    </>
  );
}
