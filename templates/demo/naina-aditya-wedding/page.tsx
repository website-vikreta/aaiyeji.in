"use client";

import React, { useState, useSyncExternalStore } from "react";
import BoardingTicketGate from "./components/BoardingTicketGate";
import ExpressInviteView from "./components/ExpressInviteView";

const emptySubscribe = () => () => {};

function getGuestFromLocation(): string {
  if (typeof window === "undefined") return "Honored Guest";
  const raw = new URLSearchParams(window.location.search).get("guest");
  if (!raw || !raw.trim()) return "Honored Guest";
  return raw
    .trim()
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export default function Home() {
  const [boarded, setBoarded] = useState(false);
  const guestName = useSyncExternalStore(
    emptySubscribe,
    getGuestFromLocation,
    () => "Honored Guest"
  );

  return (
    <main>
      <BoardingTicketGate
        guestName={guestName}
        isBoarded={boarded}
        onBoard={() => setBoarded(true)}
      />
      <ExpressInviteView guestName={guestName} />
    </main>
  );
}
