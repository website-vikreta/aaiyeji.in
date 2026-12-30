"use client";

import { useState } from "react";
import { OpeningGate } from "./OpeningGate";
import { Navbar } from "./Navbar";
import { ArchwayHero } from "./ArchwayHero";
import { InvitationCard } from "./InvitationCard";
import { OurStory } from "./OurStory";
import { Celebrations } from "./Celebrations";
import { VenueSection } from "./VenueSection";
import { RsvpSection } from "./RsvpSection";
import { ClosingSection } from "./ClosingSection";

export function WeddingExperience() {
  const [gateOpened, setGateOpened] = useState(false);

  const replayGate = () => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    setGateOpened(false);
  };

  return (
    <>
      <OpeningGate isOpen={gateOpened} onComplete={() => setGateOpened(true)} />
      <Navbar visible={gateOpened} onReplayGate={replayGate} />
      <main>
        <ArchwayHero gateOpened={gateOpened} />
        <InvitationCard />
        <OurStory />
        <Celebrations />
        <VenueSection />
        <RsvpSection />
      </main>
      <ClosingSection onReplayGate={replayGate} />
    </>
  );
}
