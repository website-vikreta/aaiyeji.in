"use client";

import { useState } from "react";
import { OpeningDeparture } from "./OpeningDeparture";
import { RailwayHeader } from "./RailwayHeader";
import { JourneyHero } from "./JourneyHero";
import { TrainWindowStory } from "./TrainWindowStory";
import { StationRouteMap } from "./StationRouteMap";
import { CompartmentSection } from "./CompartmentSection";
import { DestinationJaipur } from "./DestinationJaipur";
import { ReservationTicketRsvp } from "./ReservationTicketRsvp";
import { FinalJourney } from "./FinalJourney";

export function LoveExpressApp() {
  const [boarded, setBoarded] = useState(false);

  const replayBoard = () => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    setBoarded(false);
  };

  return (
    <>
      <OpeningDeparture open={boarded} onBoard={() => setBoarded(true)} />
      <RailwayHeader visible={boarded} onReplay={replayBoard} />
      <main>
        <JourneyHero />
        <TrainWindowStory />
        <StationRouteMap />
        <CompartmentSection />
        <DestinationJaipur />
        <ReservationTicketRsvp />
      </main>
      <FinalJourney onReplay={replayBoard} />
    </>
  );
}
