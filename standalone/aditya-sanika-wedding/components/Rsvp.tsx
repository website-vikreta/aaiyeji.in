"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Icon, LotusMark, OrnamentDivider } from "@/components/Ornaments";
import { downloadCalendar } from "@/lib/calendar";
import {
  formatDeadline,
  guestCode,
  wedding,
  whatsappUrl,
  type WeddingEvent,
} from "@/lib/wedding";

type Attendance = "yes" | "no";
type Meal = "vegetarian" | "jain" | "non-vegetarian" | "vegan";

type Submitted = {
  name: string;
  attending: Attendance;
  guests: number;
  events: string[];
  meal: Meal;
  message: string;
};

const mealOptions: { value: Meal; label: string; hint: string }[] = [
  { value: "vegetarian", label: "Vegetarian", hint: "Pure veg" },
  { value: "jain", label: "Jain", hint: "No root vegetables" },
  { value: "non-vegetarian", label: "Non-vegetarian", hint: "Chef's selection" },
  { value: "vegan", label: "Vegan", hint: "Plant based" },
];

export default function Rsvp({ guestName }: { guestName: string }) {
  const uid = useId();
  const initialName = guestName === "Guest" ? "" : guestName;
  const formRef = useRef<HTMLFormElement | null>(null);
  const successRef = useRef<HTMLDivElement | null>(null);

  const [name, setName] = useState(initialName);
  const [phone, setPhone] = useState("");
  const [attending, setAttending] = useState<Attendance>("yes");
  const [guestCount, setGuestCount] = useState(1);
  const [selectedEvents, setSelectedEvents] = useState<string[]>(
    wedding.events.map((event) => event.id),
  );
  const [meal, setMeal] = useState<Meal>("vegetarian");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const [summary, setSummary] = useState<Submitted | null>(null);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    setClosed(Date.now() > new Date(wedding.rsvpDeadline).getTime());
  }, []);

  useEffect(() => {
    if (status !== "success") return;
    const node = successRef.current;
    if (!node) return;

    const frame = window.requestAnimationFrame(() => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      node.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "center",
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [status]);

  const selectedEventObjects: WeddingEvent[] = wedding.events.filter((event) =>
    selectedEvents.includes(event.id),
  );

  function toggleEvent(id: string) {
    setSelectedEvents((current) =>
      current.includes(id) ? current.filter((eventId) => eventId !== id) : [...current, id],
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const trimmedName = name.trim();
    if (trimmedName.length < 2) {
      setError("Please tell us your name or family name.");
      formRef.current?.querySelector<HTMLInputElement>("#rsvp-name")?.focus();
      return;
    }
    if (attending === "yes" && selectedEvents.length === 0) {
      setError("Please choose at least one celebration you will attend.");
      return;
    }

    const payload = {
      name: trimmedName,
      code: guestCode(trimmedName),
      phone: phone.trim(),
      attending,
      guests: attending === "yes" ? guestCount : 0,
      events: attending === "yes" ? selectedEvents : [],
      meal: attending === "yes" ? meal : "vegetarian",
      message: message.trim(),
      website,
    };

    setStatus("submitting");
    try {
      const response = await fetch("/api/rsvp?site=aditya-sanika-wedding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) {
        throw new Error(data.error || "We could not save your response. Please try again.");
      }
      setSummary({
        name: trimmedName,
        attending,
        guests: attending === "yes" ? guestCount : 0,
        events: attending === "yes" ? selectedEvents : [],
        meal: attending === "yes" ? meal : "vegetarian",
        message: message.trim(),
      });
      setStatus("success");
    } catch (submitError) {
      setStatus("error");
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Something went wrong. Please try again.",
      );
    }
  }

  const attendingEvents = summary
    ? wedding.events.filter((event) => summary.events.includes(event.id))
    : [];

  return (
    <section className="rsvp" id="rsvp" aria-labelledby="rsvp-title">
      <div className="rsvp__glow rsvp__glow--one" aria-hidden="true" />
      <div className="rsvp__glow rsvp__glow--two" aria-hidden="true" />
      <div className="container rsvp__inner">
        <div className="rsvp__intro" data-reveal>
          <p className="caps section-kicker">Kindly respond</p>
          <h2 className="script-heading script-heading--gold" id="rsvp-title">
            Will you join us?
          </h2>
          <p className="rsvp__lede">
            {initialName ? (
              <>
                {initialName}, your presence would make our celebration complete. Please
                let us know if we may count on you.
              </>
            ) : (
              <>
                Your presence would make our celebration complete. Please let us know if
                we may count on you.
              </>
            )}
          </p>

          <div className="rsvp__deadline">
            <span className="rsvp__deadline-icon">
              <Icon name="calendar" size={18} />
            </span>
            <div>
              <p className="caps">Kindly reply by</p>
              <strong>{formatDeadline(wedding.rsvpDeadline)}</strong>
            </div>
          </div>

          <div className="rsvp__contact-note">
            <LotusMark />
            <p>
              Having trouble with the form? Write to us on{" "}
              <a
                href={whatsappUrl(
                  wedding.brand.phone,
                  `Namaste! This is ${initialName || "a guest"} — I would like to RSVP for Aditya & Sanika's wedding.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp <Icon name="whatsapp" size={13} />
              </a>
              . We will reply personally.
            </p>
          </div>
        </div>

        <div className="rsvp__card-wrap" data-reveal>
          <span className="rsvp__card-glow" aria-hidden="true" />
          <div className="rsvp__card">
            <span className="rsvp__card-corner rsvp__card-corner--tl" aria-hidden="true" />
            <span className="rsvp__card-corner rsvp__card-corner--tr" aria-hidden="true" />
            <span className="rsvp__card-corner rsvp__card-corner--bl" aria-hidden="true" />
            <span className="rsvp__card-corner rsvp__card-corner--br" aria-hidden="true" />

            {status === "success" && summary ? (
              <div className="rsvp-success" role="status" ref={successRef}>
                <span className="rsvp-success__seal">
                  <span className="rsvp-success__pulse" aria-hidden="true" />
                  <Icon name="check" size={28} />
                </span>
                <p className="caps">Response received</p>
                <h3>
                  {summary.attending === "yes" ? (
                    <>
                      Thank you, <em>{summary.name}</em>.
                    </>
                  ) : (
                    <>
                      We will miss you, <em>{summary.name}</em>.
                    </>
                  )}
                </h3>
                <p className="rsvp-success__copy">
                  {summary.attending === "yes"
                    ? "Your seat at the celebration is noted with joy. We cannot wait to welcome you to Udaipur."
                    : "Thank you for letting us know. Your love and blessings will still be with us on every step."}
                </p>

                {summary.attending === "yes" ? (
                  <div className="rsvp-success__summary">
                    <p>
                      <Icon name="users" size={15} />
                      {summary.guests} {summary.guests === 1 ? "guest" : "guests"} ·{" "}
                      {mealOptions.find((option) => option.value === summary.meal)?.label}
                    </p>
                    {attendingEvents.length > 0 ? (
                      <ul>
                        {attendingEvents.map((event) => (
                          <li key={event.id}>{event.name}</li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                ) : null}

                <div className="rsvp-success__actions">
                  {summary.attending === "yes" ? (
                    <button
                      type="button"
                      className="btn btn--gold"
                      onClick={() => downloadCalendar(attendingEvents)}
                    >
                      <Icon name="calendar" size={16} />
                      <span>Save your dates</span>
                    </button>
                  ) : null}
                  <button
                    type="button"
                    className="btn btn--outline-ink"
                    onClick={() => {
                      setStatus("idle");
                      setSummary(null);
                    }}
                  >
                    <span>Edit response</span>
                  </button>
                </div>
                <p className="rsvp__fineprint">
                  You can update your reply with the same family name until the RSVP
                  deadline.
                </p>
              </div>
            ) : (
              <form ref={formRef} className="rsvp-form" onSubmit={handleSubmit} noValidate>
                <div className="rsvp-form__head">
                  <span className="caps">The favour of a reply</span>
                  <h3>Kindly respond</h3>
                  <OrnamentDivider tone="ink" />
                </div>

                {closed ? (
                  <p className="form-closed">
                    <Icon name="calendar" size={16} />
                    The online RSVP window has closed. Please message us on WhatsApp and
                    we will take care of your reply personally.
                  </p>
                ) : null}

                <div className="form-row">
                  <label htmlFor="rsvp-name">
                    Family or guest name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="rsvp-name"
                    name="name"
                    type="text"
                    required
                    maxLength={80}
                    autoComplete="name"
                    placeholder="e.g. The Mehta Family"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                  />
                </div>

                <div className="form-row">
                  <label htmlFor="rsvp-phone">
                    Phone <span className="form-optional">(optional)</span>
                  </label>
                  <input
                    id="rsvp-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    maxLength={22}
                    autoComplete="tel"
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                  />
                </div>

                <fieldset className="form-fieldset">
                  <legend>Will you be joining us?</legend>
                  <div className="segmented">
                    <label className={`segmented__option ${attending === "yes" ? "is-selected" : ""}`}>
                      <input
                        type="radio"
                        name="attending"
                        value="yes"
                        checked={attending === "yes"}
                        onChange={() => setAttending("yes")}
                      />
                      <Icon name="check" size={16} />
                      <span>
                        Joyfully yes
                        <small>I will be there</small>
                      </span>
                    </label>
                    <label className={`segmented__option ${attending === "no" ? "is-selected" : ""}`}>
                      <input
                        type="radio"
                        name="attending"
                        value="no"
                        checked={attending === "no"}
                        onChange={() => setAttending("no")}
                      />
                      <Icon name="close" size={16} />
                      <span>
                        Regretfully no
                        <small>With love from afar</small>
                      </span>
                    </label>
                  </div>
                </fieldset>

                {attending === "yes" ? (
                  <>
                    <div className="form-row form-row--split">
                      <div>
                        <label id={`${uid}-guests-label`}>Number of guests</label>
                        <div className="stepper" aria-labelledby={`${uid}-guests-label`}>
                          <button
                            type="button"
                            onClick={() => setGuestCount((count) => Math.max(1, count - 1))}
                            disabled={guestCount <= 1}
                            aria-label="Remove one guest"
                          >
                            −
                          </button>
                          <output aria-live="polite">
                            {guestCount}
                            <small>{guestCount === 1 ? "guest" : "guests"}</small>
                          </output>
                          <button
                            type="button"
                            onClick={() => setGuestCount((count) => Math.min(8, count + 1))}
                            disabled={guestCount >= 8}
                            aria-label="Add one guest"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>

                    <fieldset className="form-fieldset">
                      <legend>Which celebrations will you attend?</legend>
                      <div className="event-picks">
                        {wedding.events.map((event) => {
                          const checked = selectedEvents.includes(event.id);
                          return (
                            <label
                              key={event.id}
                              className={`event-pick ${checked ? "is-selected" : ""}`}
                            >
                              <input
                                type="checkbox"
                                name="events"
                                value={event.id}
                                checked={checked}
                                onChange={() => toggleEvent(event.id)}
                              />
                              <span className="event-pick__check" aria-hidden="true">
                                <Icon name="check" size={12} />
                              </span>
                              <span>
                                <strong>{event.name}</strong>
                                <small>
                                  {new Intl.DateTimeFormat("en-IN", {
                                    day: "numeric",
                                    month: "short",
                                    timeZone: "Asia/Kolkata",
                                  }).format(new Date(event.start))}
                                </small>
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </fieldset>

                    <fieldset className="form-fieldset">
                      <legend>Meal preference</legend>
                      <div className="meal-grid">
                        {mealOptions.map((option) => (
                          <label
                            key={option.value}
                            className={`meal-option ${meal === option.value ? "is-selected" : ""}`}
                          >
                            <input
                              type="radio"
                              name="meal"
                              value={option.value}
                              checked={meal === option.value}
                              onChange={() => setMeal(option.value)}
                            />
                            <strong>{option.label}</strong>
                            <small>{option.hint}</small>
                          </label>
                        ))}
                      </div>
                    </fieldset>
                  </>
                ) : null}

                <div className="form-row">
                  <label htmlFor="rsvp-message">
                    A note for the couple <span className="form-optional">(optional)</span>
                  </label>
                  <textarea
                    id="rsvp-message"
                    name="message"
                    rows={3}
                    maxLength={500}
                    placeholder="A blessing, a memory, or a song request…"
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                  />
                  <span className="form-counter">{message.length}/500</span>
                </div>

                <div className="honeypot" aria-hidden="true">
                  <label htmlFor="rsvp-website">Leave this field empty</label>
                  <input
                    id="rsvp-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(event) => setWebsite(event.target.value)}
                  />
                </div>

                {error ? (
                  <p className="form-error" role="alert">
                    {error}
                  </p>
                ) : null}

                <button
                  type="submit"
                  className="btn btn--gold btn--full"
                  disabled={status === "submitting" || closed}
                >
                  {status === "submitting" ? (
                    <>
                      <span className="spinner" aria-hidden="true" />
                      <span>Sending your reply…</span>
                    </>
                  ) : (
                    <>
                      <span>Send response</span>
                      <Icon name="arrow" size={17} />
                    </>
                  )}
                </button>

                <p className="rsvp__fineprint">
                  Your reply is shared privately with both families. A vegetarian meal is
                  always available.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
