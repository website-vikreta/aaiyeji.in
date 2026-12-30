import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

export async function submitRsvpToSupabase(payload) {
  if (!isSupabaseConfigured || !supabase) {
    return {
      ok: false,
      devMode: true,
      error:
        "Supabase credentials (VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY) are not configured yet. See README/setup instructions to enable live RSVP storage.",
    };
  }

  const { data, error } = await supabase
    .from("rsvps")
    .insert([
      {
        full_name: payload.fullName.trim(),
        email: payload.email.trim().toLowerCase(),
        phone: payload.phone.trim(),
        attendees: Number(payload.attendees),
        attending: payload.attending === "yes",
        dietary_requirements: payload.dietary.trim() || null,
        message: payload.message.trim() || null,
      },
    ])
    .select();

  if (error) {
    if (error.code === "23505") {
      return {
        ok: false,
        devMode: false,
        error: "An RSVP with this email address has already been recorded.",
      };
    }
    return {
      ok: false,
      devMode: false,
      error: error.message || "Unable to submit RSVP right now.",
    };
  }

  return { ok: true, devMode: false, data };
}
