import { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import Countdown from "../components/Countdown";
import { weddingConfig } from "../data/weddingConfig";
import { submitRsvpToSupabase } from "../lib/supabase";

const INITIAL_FORM = {
  fullName: "",
  email: "",
  phone: "",
  attendees: "2",
  attending: "yes",
  dietary: "",
  message: "",
};

export default function RSVP() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [submittedEmail, setSubmittedEmail] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback(null);

    if (!form.fullName.trim() || !form.email.trim() || !form.phone.trim()) {
      setFeedback({
        type: "error",
        text: "Please enter your full name, email address, and phone number.",
      });
      return;
    }

    if (submittedEmail === form.email.trim().toLowerCase()) {
      setFeedback({
        type: "error",
        text: "You have already submitted an RSVP from this email in this session.",
      });
      return;
    }

    setLoading(true);
    const result = await submitRsvpToSupabase(form);
    setLoading(false);

    if (result.ok) {
      setSubmittedEmail(form.email.trim().toLowerCase());
      setFeedback({
        type: "success",
        text: "Thank you! Your RSVP has been saved. We cannot wait to celebrate with you in Udaipur.",
      });
      setForm(INITIAL_FORM);
      return;
    }

    setFeedback({
      type: result.devMode ? "warning" : "error",
      text: result.error,
    });
  };

  return (
    <section
      id="rsvp"
      className="paper-texture relative overflow-hidden bg-gradient-to-b from-ivory via-cream to-ivory py-24 text-earthy sm:py-32"
    >
      <div className="mx-auto max-w-4xl px-6">
        <div className="text-center">
          <p className="text-xs font-medium uppercase tracking-[0.34em] text-forestSecondary">
            Counting Every Moment
          </p>
          <h2 className="mt-3 font-playfair text-3xl font-normal text-forestPrimary sm:text-5xl">
            Until We Say Forever
          </h2>
          <div className="mt-8">
            <Countdown targetDate={weddingConfig.wedding.isoDate} />
          </div>
        </div>

        {/* RSVP Stationery Form */}
        <div className="mt-20 rounded-2xl border border-gold/55 bg-cream p-7 shadow-[0_24px_60px_rgba(74,59,56,0.08)] sm:p-12">
          <div className="text-center">
            <p className="text-xs font-medium uppercase tracking-[0.32em] text-gold">
              Kindly Reply By {weddingConfig.wedding.rsvpDeadline}
            </p>
            <h3 className="mt-2 font-cormorant text-4xl font-medium text-forestPrimary sm:text-5xl">
              Reserve Your Place
            </h3>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="fullName"
                  className="mb-1.5 block text-xs font-medium uppercase tracking-[0.2em] text-forestPrimary"
                >
                  Full Name *
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  value={form.fullName}
                  onChange={handleChange}
                  placeholder="Guest Full Name"
                  className="w-full rounded-lg border border-gold/45 bg-ivory/60 px-4 py-3 text-sm text-earthy outline-none transition-colors focus:border-forestPrimary"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-xs font-medium uppercase tracking-[0.2em] text-forestPrimary"
                >
                  Email Address *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="guest@example.com"
                  className="w-full rounded-lg border border-gold/45 bg-ivory/60 px-4 py-3 text-sm text-earthy outline-none transition-colors focus:border-forestPrimary"
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="phone"
                  className="mb-1.5 block text-xs font-medium uppercase tracking-[0.2em] text-forestPrimary"
                >
                  Phone Number *
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 98XXX XXXXX"
                  className="w-full rounded-lg border border-gold/45 bg-ivory/60 px-4 py-3 text-sm text-earthy outline-none transition-colors focus:border-forestPrimary"
                />
              </div>

              <div>
                <label
                  htmlFor="attendees"
                  className="mb-1.5 block text-xs font-medium uppercase tracking-[0.2em] text-forestPrimary"
                >
                  Attendees
                </label>
                <select
                  id="attendees"
                  name="attendees"
                  value={form.attendees}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gold/45 bg-ivory/60 px-4 py-3 text-sm text-earthy outline-none transition-colors focus:border-forestPrimary"
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? "Guest" : "Guests"}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="attending"
                  className="mb-1.5 block text-xs font-medium uppercase tracking-[0.2em] text-forestPrimary"
                >
                  Will You Attend?
                </label>
                <select
                  id="attending"
                  name="attending"
                  value={form.attending}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gold/45 bg-ivory/60 px-4 py-3 text-sm text-earthy outline-none transition-colors focus:border-forestPrimary"
                >
                  <option value="yes">Joyfully Accepts</option>
                  <option value="no">Regretfully Declines</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="dietary"
                className="mb-1.5 block text-xs font-medium uppercase tracking-[0.2em] text-forestPrimary"
              >
                Dietary Requirements
              </label>
              <input
                id="dietary"
                name="dietary"
                type="text"
                value={form.dietary}
                onChange={handleChange}
                placeholder="Vegetarian, Jain, Gluten-Free, Allergies..."
                className="w-full rounded-lg border border-gold/45 bg-ivory/60 px-4 py-3 text-sm text-earthy outline-none transition-colors focus:border-forestPrimary"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-1.5 block text-xs font-medium uppercase tracking-[0.2em] text-forestPrimary"
              >
                Message for Aadhya &amp; Arjun
              </label>
              <textarea
                id="message"
                name="message"
                rows={3}
                value={form.message}
                onChange={handleChange}
                placeholder="Share a warm blessing or song request..."
                className="w-full rounded-lg border border-gold/45 bg-ivory/60 px-4 py-3 text-sm text-earthy outline-none transition-colors focus:border-forestPrimary"
              />
            </div>

            {feedback && (
              <div
                role="status"
                className={`flex items-start gap-2.5 rounded-lg border px-4 py-3 text-xs sm:text-sm ${
                  feedback.type === "success"
                    ? "border-moss/50 bg-sage/20 text-forestPrimary"
                    : feedback.type === "warning"
                    ? "border-gold/60 bg-ivory text-earthy"
                    : "border-red-400/50 bg-red-50 text-red-900"
                }`}
              >
                {feedback.type === "success" ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forestSecondary" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                )}
                <span>{feedback.text}</span>
              </div>
            )}

            <div className="pt-2 text-center">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-2.5 rounded-full border border-forestPrimary bg-forestPrimary px-9 py-3.5 text-xs font-medium uppercase tracking-[0.26em] text-cream transition-all duration-300 hover:bg-forestSecondary disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin text-gold" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5 text-gold" />
                    <span>Send RSVP</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
