import { useRef, useState } from "react";
import { weekend, wedding } from "../data/wedding";
import { downloadCalendar } from "../lib/calendar";
import { Calendar, LemonSlice } from "./Icons";

export default function Weekend() {
  const [active, setActive] = useState(1);
  const tabRefs = useRef([]);
  const current = weekend[active];

  const chooseTab = (index, focus = false) => {
    setActive(index);
    if (focus) tabRefs.current[index]?.focus();
  };

  const onTabKeyDown = (event, index) => {
    const last = weekend.length - 1;
    let next = index;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      next = index === last ? 0 : index + 1;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      next = index === 0 ? last : index - 1;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = last;
    } else {
      return;
    }
    event.preventDefault();
    chooseTab(next, true);
  };

  return (
    <section className="weekend section" id="weekend">
      <div className="container">
        <div className="weekend__head">
          <div data-reveal>
            <p className="section-label">
              <span>03</span>
              The weekend
            </p>
            <h2 className="section-title">
              The weekend,
              <br />
              <em>roughly.</em>
            </h2>
          </div>
          <div
            className="weekend__intro"
            data-reveal
            style={{ "--reveal-delay": "100ms" }}
          >
            <p>
              Three days, one coastline, and no pressure to be anywhere on
              time, except the ceremony. Pick a day to see the plan.
            </p>
            <span className="weekend__note">
              Shuttles run between Positano and Ravello on Saturday.
            </span>
          </div>
        </div>

        <div
          className="weekend__layout"
          data-reveal
          style={{ "--reveal-delay": "120ms" }}
        >
          <div className="weekend__sidebar">
            <div
              className="weekend__tabs"
              role="tablist"
              aria-label="Choose a day of the wedding weekend"
            >
              {weekend.map((day, index) => (
                <button
                  key={day.id}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`weekend-tab-${day.id}`}
                  aria-controls="weekend-panel"
                  aria-selected={active === index}
                  tabIndex={active === index ? 0 : -1}
                  className={`weekend-tab${active === index ? " is-active" : ""}`}
                  onClick={() => chooseTab(index)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                >
                  <span className="weekend-tab__numeral">{day.numeral}</span>
                  <span className="weekend-tab__text">
                    <span className="weekend-tab__day">{day.day}</span>
                    <span className="weekend-tab__date">{day.date}</span>
                    <span className="weekend-tab__short">{day.short}</span>
                  </span>
                  <span className="weekend-tab__dot" aria-hidden="true" />
                </button>
              ))}
            </div>

            <div className="weekend__side-note" aria-hidden="true">
              <span>
                One coast.
                <br />
                Three days.
                <br />
                Nowhere to be.
              </span>
              <LemonSlice />
            </div>
          </div>

          <div
            className="weekend__panel"
            id="weekend-panel"
            role="tabpanel"
            aria-labelledby={`weekend-tab-${current.id}`}
            key={current.id}
          >
            <figure className="weekend__media">
              <img
                src={current.image}
                alt={current.alt}
                loading="lazy"
                decoding="async"
              />
              <span className="weekend__media-badge" aria-hidden="true">
                <small>Day</small>
                {current.numeral}
              </span>
              <figcaption>{current.venue}</figcaption>
            </figure>

            <div className="weekend__detail">
              <div className="weekend__meta">
                <span>{current.date}</span>
                <span>{current.time}</span>
                <span>{current.venue}</span>
              </div>

              <h3>{current.title}</h3>
              <p className="weekend__lede">{current.body}</p>

              <ol className="schedule">
                {current.schedule.map(([time, label]) => (
                  <li key={time}>
                    <span>{time}</span>
                    <span>{label}</span>
                  </li>
                ))}
              </ol>

              <div className="weekend__foot">
                <p className="weekend__dress">
                  <span>Dress note</span>
                  {current.dress}
                </p>
                <button
                  type="button"
                  className="text-button"
                  onClick={() => downloadCalendar(current.calendar)}
                >
                  <Calendar />
                  Add {current.day} to calendar
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="weekend__location" data-reveal>
          <span>The main event</span>
          <p>
            {wedding.venue}, {wedding.town} · {wedding.region}
          </p>
          <a href={wedding.mapUrl} target="_blank" rel="noreferrer">
            Open in maps
          </a>
        </div>
      </div>
    </section>
  );
}
