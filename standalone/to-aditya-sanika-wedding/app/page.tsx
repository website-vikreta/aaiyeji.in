"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Invitation from "@/components/Invitation";

function personalise(raw: string | null): string {
  if (raw === null) return "Guest";
  const clean = raw
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 60);
  return clean.length > 0 ? clean : "Guest";
}

function PersonalisedInvitation() {
  const params = useSearchParams();
  const guestName = personalise(params.get("guest") ?? params.get("family") ?? params.get("to"));
  return <Invitation guestName={guestName} />;
}

export default function Page() {
  return (
    <Suspense fallback={<Invitation guestName="Guest" />}>
      <PersonalisedInvitation />
    </Suspense>
  );
}
