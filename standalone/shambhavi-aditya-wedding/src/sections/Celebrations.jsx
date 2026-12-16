import { weddingConfig } from "../data/weddingConfig";
import { EventSection } from "./EventSection";

export function Celebrations() {
  return (
    <section id="celebrations" aria-label="The Celebrations">
      {weddingConfig.events.map((event, idx) => (
        <EventSection
          key={event.id}
          event={event}
          coupleNames={weddingConfig.couple.displayNames}
          variant={idx}
        />
      ))}
    </section>
  );
}
