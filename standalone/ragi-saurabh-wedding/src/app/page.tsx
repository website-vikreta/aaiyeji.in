"use client";

import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { EnvelopeGate } from "../components/EnvelopeGate";
import { InvitationPage } from "../components/invitation/InvitationPage";

/**
 * Ragi & Saurabh's Bollywood wedding premiere, previewed as one page:
 * the sealed envelope opens straight into the full invitation.
 */
export default function RagiSaurabhWeddingPage() {
  const [opened, setOpened] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      {opened ? (
        <InvitationPage />
      ) : (
        <EnvelopeGate
          onOpen={() => {
            setOpened(true);
            window.scrollTo(0, 0);
          }}
        />
      )}
      <div className="grain" aria-hidden="true" />
    </MotionConfig>
  );
}
