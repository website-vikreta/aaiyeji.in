import EnvelopeScene from "../scenes/EnvelopeScene";
import PetalSystem from "../components/PetalSystem";
import { weddingConfig } from "../data/weddingConfig";

export default function Invitation() {
  const scrollToStory = () => {
    const el = document.getElementById("story");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="invitation"
      className="paper-texture relative overflow-hidden bg-gradient-to-b from-ivory via-cream to-ivory py-24 text-earthy sm:py-32"
    >
      <PetalSystem count={10} className="absolute inset-0 z-0 opacity-75" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <p className="text-xs font-medium uppercase tracking-[0.34em] text-forestSecondary/80">
          {weddingConfig.invitation.eyebrow}
        </p>
        <h2 className="mt-3 font-playfair text-3xl font-normal text-forestPrimary sm:text-5xl">
          An Invitation From the Woods
        </h2>

        <div className="mt-12">
          <EnvelopeScene onContinue={scrollToStory} />
        </div>
      </div>
    </section>
  );
}
