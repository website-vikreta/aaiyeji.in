"use client";

import { useState } from "react";
import { OpeningPremiere } from "./OpeningPremiere";
import { PremiereHeader } from "./PremiereHeader";
import { TitlePoster } from "./TitlePoster";
import { FilmReelsStory } from "./FilmReelsStory";
import { MovieChapters } from "./MovieChapters";
import { LocationPremiere } from "./LocationPremiere";
import { PremierePassRsvp } from "./PremierePassRsvp";
import { FinalScene } from "./FinalScene";
import { ScoreToggle } from "./ScoreToggle";

export function BollywoodPremiereApp() {
  const [entered, setEntered] = useState(false);

  const replay = () => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    setEntered(false);
  };

  return (
    <>
      <OpeningPremiere open={entered} onEnter={() => setEntered(true)} />
      <PremiereHeader visible={entered} onReplay={replay} />
      <main>
        <TitlePoster />
        <FilmReelsStory />
        <MovieChapters />
        <LocationPremiere />
        <PremierePassRsvp />
      </main>
      <FinalScene onReplay={replay} />
      <ScoreToggle />
    </>
  );
}
