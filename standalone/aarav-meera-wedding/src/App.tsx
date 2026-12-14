import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { OpeningSection } from "@/components/sections/OpeningSection";
import { SiteNav } from "@/components/layout/SiteNav";
import { InvitationSection } from "@/components/sections/InvitationSection";
import { CelebrationsSection } from "@/components/sections/CelebrationsSection";
import { CountdownSection } from "@/components/sections/CountdownSection";
import { VenueSection } from "@/components/sections/VenueSection";
import { RsvpSection } from "@/components/sections/RsvpSection";
import { ClosingSection } from "@/components/sections/ClosingSection";

export function App() {
  const [openingVisible, setOpeningVisible] = useState(true);
  const [openingKey, setOpeningKey] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 3200);
  }, []);

  const handleRevealComplete = useCallback(() => {
    setOpeningVisible(false);
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const handleReplayOpening = useCallback(() => {
    setOpeningKey((k) => k + 1);
    setOpeningVisible(true);
  }, []);

  return (
    <div className="relative min-h-screen">
      <OpeningSection
        key={openingKey}
        isOpen={openingVisible}
        onRevealComplete={handleRevealComplete}
      />

      <div aria-hidden={openingVisible} className={openingVisible ? "h-screen overflow-hidden" : ""}>
        <SiteNav onToast={showToast} />
        <main>
          <InvitationSection />
          <CelebrationsSection />
          <CountdownSection onToast={showToast} />
          <VenueSection />
          <RsvpSection />
        </main>
        <ClosingSection
          onReplayOpening={handleReplayOpening}
          onToast={showToast}
        />
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="fixed bottom-5 right-5 z-40 rounded-full border border-[#4E1E22]/45 bg-[#F5C85B] px-5 py-2.5 text-xs font-bold text-[#4E1E22] stationery-pill"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
