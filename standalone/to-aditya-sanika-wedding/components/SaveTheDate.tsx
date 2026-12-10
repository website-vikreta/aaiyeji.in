"use client";

import { useRef, useState } from "react";
import { Icon, LotusMark, OrnamentDivider } from "@/components/Ornaments";
import { downloadCalendar } from "@/lib/calendar";
import { formatEventTime, wedding, weddingDate, weddingDateParts } from "@/lib/wedding";

function DateRing() {
  return (
    <svg className="date-ring" viewBox="0 0 400 400" fill="none" aria-hidden="true">
      <circle cx="200" cy="200" r="196" stroke="currentColor" strokeOpacity=".34" />
      <circle cx="200" cy="200" r="186" stroke="currentColor" strokeOpacity=".16" />
      {Array.from({ length: 32 }, (_, index) => (
        <path
          key={index}
          d="M200 23c7.5 14 7.5 28 0 42-7.5-14-7.5-28 0-42Z"
          stroke="currentColor"
          strokeOpacity=".42"
          strokeWidth=".9"
          transform={`rotate(${index * 11.25} 200 200)`}
        />
      ))}
      <circle cx="200" cy="200" r="132" stroke="currentColor" strokeOpacity=".62" strokeWidth="2.2" />
      <circle cx="200" cy="200" r="124" stroke="currentColor" strokeOpacity=".18" />
      <path
        d="M200 66v-16M200 350v-16M66 200H50M350 200h-16"
        stroke="currentColor"
        strokeOpacity=".55"
      />
      <circle cx="200" cy="200" r="140" stroke="currentColor" strokeOpacity=".15" strokeDasharray="1 6" />
    </svg>
  );
}

export default function SaveTheDate() {
  const [status, setStatus] = useState("");
  const statusTimer = useRef<number | null>(null);

  function announce(message: string) {
    setStatus(message);
    if (statusTimer.current) window.clearTimeout(statusTimer.current);
    statusTimer.current = window.setTimeout(() => setStatus(""), 3200);
  }

  async function shareInvitation() {
    const url = window.location.href;
    const data = {
      title: `${wedding.groom.name} & ${wedding.bride.name} — Save the date`,
      text: `${wedding.groom.name} & ${wedding.bride.name} invite you to their wedding in Udaipur · ${weddingDateParts.day} ${weddingDateParts.month} ${weddingDateParts.year}`,
      url,
    };

    try {
      if (navigator.share) {
        await navigator.share(data);
        announce("Thank you for sharing");
        return;
      }
      await navigator.clipboard.writeText(url);
      announce("Invitation link copied");
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      try {
        await navigator.clipboard.writeText(url);
        announce("Invitation link copied");
      } catch {
        announce("Please copy the address from your browser");
      }
    }
  }

  return (
    <section className="save-date section--ivory" id="date" aria-labelledby="save-date-title">
      <div className="paper-grain" aria-hidden="true" />
      <span className="save-date__watermark" aria-hidden="true">
        19 · 12 · 26
      </span>

      <div className="container save-date__inner">
        <header className="section-heading" data-reveal>
          <p className="caps section-kicker">Save the date</p>
          <h2 className="script-heading" id="save-date-title">
            The Auspicious Day
          </h2>
          <OrnamentDivider tone="ink" />
        </header>

        <div className="date-medallion" data-reveal>
          <span className="date-medallion__halo" aria-hidden="true" />
          <DateRing />
          <div className="date-medallion__content">
            <p className="caps">{weddingDateParts.weekday}</p>
            <p className="date-medallion__day">{weddingDateParts.day}</p>
            <p className="date-medallion__month">{weddingDateParts.month}</p>
            <p className="date-medallion__year">{weddingDateParts.year}</p>
          </div>
        </div>

        <article
          className="save-card"
          data-reveal
          style={{ "--reveal-delay": "120ms" } as React.CSSProperties}
        >
          <span className="save-card__border" aria-hidden="true" />
          <span className="save-card__lotus" aria-hidden="true">
            <LotusMark />
          </span>

          <p className="save-card__names">
            {wedding.groom.name} <span>&amp;</span> {wedding.bride.name}
          </p>
          <p className="save-card__script">Save the Date</p>

          <div className="save-card__date" aria-label={`${weddingDateParts.day} ${weddingDateParts.month} ${weddingDateParts.year}`}>
            <span>{weddingDateParts.day}</span>
            <i aria-hidden="true">/</i>
            <span>{String(new Date(weddingDate.start).getUTCMonth() + 1).padStart(2, "0")}</span>
            <i aria-hidden="true">/</i>
            <span>{weddingDateParts.year}</span>
          </div>

          <p className="save-card__muhurta">
            Shubh Muhurta · {formatEventTime(weddingDate.start)}
          </p>
          <p className="save-card__venue">
            {wedding.venue.name} · {wedding.venue.city}
          </p>

          <div className="save-card__actions">
            <button
              type="button"
              className="btn btn--gold"
              onClick={() => {
                downloadCalendar();
                announce("Calendar downloaded — all four celebrations");
              }}
            >
              <Icon name="calendar" size={16} />
              <span>Add to calendar</span>
            </button>
            <button type="button" className="btn btn--outline-ink" onClick={shareInvitation}>
              <Icon name="share" size={16} />
              <span>Share invite</span>
            </button>
          </div>

          <p className="save-card__note">
            All four celebrations will be added to your calendar in Indian Standard Time.
          </p>
          <p className="save-card__status" role="status" aria-live="polite">
            {status}
          </p>
        </article>
      </div>
    </section>
  );
}
