import { useEffect, useRef, useState } from "react";
import { couple, wedding, weekend } from "../data/wedding";
import { ArrowRight, Mail, Spark } from "./Icons";

const STORAGE_KEY = "kz-rsvp-2027-v1";

const blankForm = {
  name: "",
  email: "",
  attendance: "",
  events: {
    friday: true,
    saturday: true,
    sunday: true,
  },
  notes: "",
  song: "",
};

function loadSavedReply() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || !parsed.name) return null;
    return parsed;
  } catch {
    return null;
  }
}

function toForm(reply) {
  if (!reply) return blankForm;
  return {
    name: reply.name ?? "",
    email: reply.email ?? "",
    attendance: reply.attendance ?? "",
    events: {
      friday: Boolean(reply.events?.friday),
      saturday: Boolean(reply.events?.saturday),
      sunday: Boolean(reply.events?.sunday),
    },
    notes: reply.notes ?? "",
    song: reply.song ?? "",
  };
}

const eventLabels = {
  friday: "Welcome dinner · Friday",
  saturday: "Wedding · Saturday",
  sunday: "Beach brunch · Sunday",
};

export default function Rsvp() {
  const initialReply = useRef(loadSavedReply());
  const [form, setForm] = useState(() => toForm(initialReply.current));
  const [savedReply, setSavedReply] = useState(initialReply.current);
  const [success, setSuccess] = useState(Boolean(initialReply.current));
  const [errors, setErrors] = useState({});
  const [submitNotice, setSubmitNotice] = useState("");
  const formRef = useRef(null);
  const successHeadingRef = useRef(null);
  const shouldFocusSuccess = useRef(false);

  useEffect(() => {
    if (!success || !shouldFocusSuccess.current) return;
    shouldFocusSuccess.current = false;
    const timer = window.setTimeout(() => {
      successHeadingRef.current?.focus();
    }, 80);
    return () => window.clearTimeout(timer);
  }, [success]);

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
    setSubmitNotice("");
  };

  const chooseAttendance = (value) => {
    setForm((current) => {
      const hasEvent = Object.values(current.events).some(Boolean);
      return {
        ...current,
        attendance: value,
        events:
          value === "yes" && !hasEvent
            ? { friday: true, saturday: true, sunday: true }
            : current.events,
      };
    });
    setErrors((current) => {
      if (!current.attendance) return current;
      const next = { ...current };
      delete next.attendance;
      return next;
    });
    setSubmitNotice("");
  };

  const toggleEvent = (eventId) => {
    setForm((current) => ({
      ...current,
      events: {
        ...current.events,
        [eventId]: !current.events[eventId],
      },
    }));
    setErrors((current) => {
      if (!current.events) return current;
      const next = { ...current };
      delete next.events;
      return next;
    });
  };

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) {
      next.name = "Please tell us your name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please add an email we can reach you at.";
    }
    if (!form.attendance) {
      next.attendance = "Let us know if you can make it.";
    }
    if (
      form.attendance === "yes" &&
      !Object.values(form.events).some(Boolean)
    ) {
      next.events = "Choose at least one part of the weekend.";
    }

    setErrors(next);

    if (Object.keys(next).length > 0) {
      window.requestAnimationFrame(() => {
        const first = ["name", "email", "attendance", "events"].find(
          (field) => next[field],
        );
        const input = formRef.current?.querySelector(`[name="${first}"]`);
        if (input instanceof HTMLElement) input.focus();
      });
      return false;
    }
    return true;
  };

  const onSubmit = (event) => {
    event.preventDefault();
    setSubmitNotice("");
    if (!validate()) return;

    const entry = {
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
      notes: form.notes.trim(),
      song: form.song.trim(),
      submittedAt: new Date().toISOString(),
    };

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entry));
    } catch {
      // The reply still works for this visit if storage is unavailable.
    }

    setSavedReply(entry);
    shouldFocusSuccess.current = true;
    setSuccess(true);
  };

  const editReply = () => {
    setSuccess(false);
    setSubmitNotice("Editing your reply.");
    window.setTimeout(() => {
      const input = formRef.current?.querySelector('[name="name"]');
      if (input instanceof HTMLElement) input.focus();
    }, 60);
  };

  const firstName = (savedReply?.name || form.name).trim().split(/\s+/)[0] || "friend";
  const selectedEvents = savedReply
    ? Object.entries(savedReply.events || {})
        .filter(([, checked]) => checked)
        .map(([id]) => eventLabels[id])
        .filter(Boolean)
    : [];
  const emailHref = savedReply
    ? `mailto:${couple.email}?subject=${encodeURIComponent(
        "Kian & Zara RSVP",
      )}&body=${encodeURIComponent(
        `Name: ${savedReply.name}\nEmail: ${savedReply.email}\nAttending: ${
          savedReply.attendance === "yes" ? "Yes" : "No"
        }\nEvents: ${selectedEvents.join(", ") || "None"}\nNotes: ${
          savedReply.notes || "None"
        }\nSong request: ${savedReply.song || "None"}`,
      )}`
    : `mailto:${couple.email}`;

  return (
    <section className="rsvp section" id="rsvp">
      <span className="rsvp__ghost" aria-hidden="true">
        Sì
      </span>
      <div className="container rsvp__grid">
        <div className="rsvp__copy" data-reveal>
          <p className="section-label">
            <span>07</span>
            RSVP
          </p>
          <h2 className="section-title rsvp__title">
            See you
            <br />
            <em>by the sea?</em>
          </h2>
          <p className="rsvp__lede">
            Tell us if you can make it by {wedding.rsvpBy}. We’re keeping the
            guest list small, the table long, and the lemonade cold.
          </p>

          <ul className="rsvp__facts">
            <li>
              <span>When</span>
              <strong>{wedding.weekend}</strong>
            </li>
            <li>
              <span>Where</span>
              <strong>
                {wedding.venue}, {wedding.town}
              </strong>
            </li>
            <li>
              <span>Reply by</span>
              <strong>{wedding.rsvpBy}</strong>
            </li>
          </ul>

          <p className="rsvp__aside">
            <Spark />
            One reply per guest, please. Bring your appetite, we’ve handled the
            rest.
          </p>
        </div>

        <div
          className="rsvp__card-wrap"
          data-reveal
          style={{ "--reveal-delay": "120ms" }}
        >
          <div className={`rsvp-card${success ? " is-success" : ""}`}>
            <div className="rsvp-card__top" aria-hidden="true">
              <span>Reply card</span>
              <span className="rsvp-card__postmark">
                <span>K&amp;Z</span>
                <span>45</span>
              </span>
            </div>

            {success && savedReply ? (
              <div className="rsvp-success">
                <div className="rsvp-success__stamp" aria-hidden="true">
                  Ricevuto
                </div>
                <span className="rsvp-success__kicker">Reply received</span>
                <h3 ref={successHeadingRef} tabIndex={-1}>
                  Grazie, {firstName}.
                </h3>
                <p>
                  {savedReply.attendance === "yes"
                    ? "You’re on the list. We’ll be in touch closer to the weekend with the finer details, the shuttle times, and a strongly worded packing list."
                    : "We’ll miss you, but we’re grateful you let us know. We’ll raise a glass (or three) in your honour."}
                </p>

                <dl className="rsvp-success__details">
                  <div>
                    <dt>Attending</dt>
                    <dd>
                      {savedReply.attendance === "yes"
                        ? "Yes, with bells on"
                        : "Celebrating from afar"}
                    </dd>
                  </div>
                  {savedReply.attendance === "yes" && (
                    <div>
                      <dt>Your weekend</dt>
                      <dd>{selectedEvents.join(" · ") || "The whole thing"}</dd>
                    </div>
                  )}
                  {savedReply.notes && (
                    <div>
                      <dt>Notes</dt>
                      <dd>{savedReply.notes}</dd>
                    </div>
                  )}
                  {savedReply.song && (
                    <div>
                      <dt>First dance request</dt>
                      <dd>{savedReply.song}</dd>
                    </div>
                  )}
                </dl>

                <div className="rsvp-success__actions">
                  <button
                    type="button"
                    className="button button--solid button--small"
                    onClick={editReply}
                  >
                    Edit reply
                  </button>
                  <a className="text-button" href={emailHref}>
                    <Mail />
                    Send a copy by email
                  </a>
                </div>
                <p className="rsvp-success__fine">
                  Your reply is saved on this device. You can change it any time
                  before {wedding.rsvpBy}.
                </p>
              </div>
            ) : (
              <form
                className="rsvp-form"
                ref={formRef}
                onSubmit={onSubmit}
                noValidate
              >
                <div className="form-row form-row--two">
                  <div className="form-field">
                    <label htmlFor="rsvp-name">Your name</label>
                    <input
                      id="rsvp-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={(event) =>
                        updateField("name", event.target.value)
                      }
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      placeholder="First and last"
                    />
                    {errors.name && (
                      <p className="form-error" id="name-error">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="rsvp-email">Email</label>
                    <input
                      id="rsvp-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      value={form.email}
                      onChange={(event) =>
                        updateField("email", event.target.value)
                      }
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? "email-error" : undefined
                      }
                      placeholder="you@somewhere.com"
                    />
                    {errors.email && (
                      <p className="form-error" id="email-error">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <fieldset className="form-field form-field--choices">
                  <legend>Can you make it?</legend>
                  <div className="rsvp-choices">
                    <label className="choice">
                      <input
                        type="radio"
                        name="attendance"
                        value="yes"
                        checked={form.attendance === "yes"}
                        onChange={() => chooseAttendance("yes")}
                      />
                      <span className="choice__box">
                        <span className="choice__title">
                          Yes, wouldn’t miss it
                        </span>
                        <span className="choice__sub">
                          Packing my dancing shoes
                        </span>
                      </span>
                    </label>
                    <label className="choice">
                      <input
                        type="radio"
                        name="attendance"
                        value="no"
                        checked={form.attendance === "no"}
                        onChange={() => chooseAttendance("no")}
                      />
                      <span className="choice__box">
                        <span className="choice__title">
                          Sadly, I can’t
                        </span>
                        <span className="choice__sub">
                          Sending love from afar
                        </span>
                      </span>
                    </label>
                  </div>
                  {errors.attendance && (
                    <p className="form-error" id="attendance-error">
                      {errors.attendance}
                    </p>
                  )}
                </fieldset>

                {form.attendance === "yes" && (
                  <fieldset
                    className="form-field form-field--events"
                    aria-describedby={errors.events ? "events-error" : undefined}
                  >
                    <legend>Which bits?</legend>
                    <div className="event-picks">
                      {weekend.map((day) => (
                        <label className="event-pick" key={day.id}>
                          <input
                            type="checkbox"
                            name="events"
                            value={day.id}
                            checked={form.events[day.id]}
                            onChange={() => toggleEvent(day.id)}
                          />
                          <span className="event-pick__box">
                            <span className="event-pick__day">
                              {day.day}
                            </span>
                            <span className="event-pick__name">
                              {day.short}
                            </span>
                          </span>
                        </label>
                      ))}
                    </div>
                    {errors.events && (
                      <p className="form-error" id="events-error">
                        {errors.events}
                      </p>
                    )}
                  </fieldset>
                )}

                <div className="form-row form-row--two">
                  <div className="form-field">
                    <label htmlFor="rsvp-notes">
                      Allergies, aversions, anything else?
                    </label>
                    <input
                      id="rsvp-notes"
                      name="notes"
                      type="text"
                      value={form.notes}
                      onChange={(event) =>
                        updateField("notes", event.target.value)
                      }
                      placeholder="Olives: yes. Surprises: no."
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="rsvp-song">A song to get you dancing</label>
                    <input
                      id="rsvp-song"
                      name="song"
                      type="text"
                      value={form.song}
                      onChange={(event) =>
                        updateField("song", event.target.value)
                      }
                      placeholder="Artist · track"
                    />
                  </div>
                </div>

                <div className="rsvp-form__submit">
                  <p>
                    No newsletters. No spam. Just the wedding.
                    {submitNotice && (
                      <span className="rsvp-form__notice" role="status">
                        {submitNotice}
                      </span>
                    )}
                  </p>
                  <button type="submit" className="button button--solid">
                    Send reply
                    <ArrowRight className="button__icon" />
                  </button>
                </div>
              </form>
            )}
          </div>

          <p className="rsvp__card-note">
            Prefer email?{" "}
            <a href={`mailto:${couple.email}`}>{couple.email}</a>
          </p>
        </div>
      </div>
    </section>
  );
}
