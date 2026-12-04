"use client";

import React, { useState, useSyncExternalStore } from "react";
import AntarpatCurtain from "./components/AntarpatCurtain";
import MarathiMagazineInvite from "./components/MarathiMagazineInvite";

const emptySubscribe = () => () => {};

function getGuestFromLocation(): string {
  if (typeof window === "undefined") return "Respected Guest";
  const raw = new URLSearchParams(window.location.search).get("guest");
  if (!raw || !raw.trim()) return "Respected Guest";
  return raw
    .trim()
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export default function Home() {
  const [curtainParted, setCurtainParted] = useState(false);
  const guestName = useSyncExternalStore(
    emptySubscribe,
    getGuestFromLocation,
    () => "Respected Guest"
  );

  return (
    <main>
      <AntarpatCurtain
        guestName={guestName}
        isParted={curtainParted}
        onPart={() => setCurtainParted(true)}
      />
      <MarathiMagazineInvite guestName={guestName} />
    </main>
  );
}
