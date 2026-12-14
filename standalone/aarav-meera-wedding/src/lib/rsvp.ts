export interface RsvpPayload {
  guestName: string;
  attending: "yes" | "no";
  guestCount: number;
  message: string;
}

export interface RsvpResult {
  ok: true;
  mode: "demo";
  record: RsvpPayload & { submittedAt: string };
}

/**
 * Modular frontend RSVP submission handler.
 * Replace the body below with Firebase Firestore or Supabase calls when a backend is connected.
 */
export async function submitRsvp(payload: RsvpPayload): Promise<RsvpResult> {
  await new Promise((resolve) => setTimeout(resolve, 420));

  return {
    ok: true,
    mode: "demo",
    record: {
      ...payload,
      guestCount: payload.attending === "yes" ? payload.guestCount : 0,
      submittedAt: new Date().toISOString(),
    },
  };
}
