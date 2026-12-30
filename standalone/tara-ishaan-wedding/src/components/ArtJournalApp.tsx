"use client";

import { useState } from "react";
import { MagazineCover } from "./MagazineCover";
import { EditorialNav } from "./EditorialNav";
import { JournalOpener } from "./JournalOpener";
import { HorizontalStory } from "./HorizontalStory";
import { CelebrationSpreads } from "./CelebrationSpreads";
import { VenueEditorial } from "./VenueEditorial";
import { PostcardRsvp } from "./PostcardRsvp";
import { JournalFooter } from "./JournalFooter";

export function ArtJournalApp() {
  const [opened, setOpened] = useState(false);

  const openCover = () => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    setOpened(false);
  };

  return (
    <>
      <MagazineCover opened={opened} onOpen={() => setOpened(true)} />
      <EditorialNav visible={opened} onOpenCover={openCover} />
      <main>
        <JournalOpener />
        <HorizontalStory />
        <CelebrationSpreads />
        <VenueEditorial />
        <PostcardRsvp />
      </main>
      <JournalFooter onOpenCover={openCover} />
    </>
  );
}
