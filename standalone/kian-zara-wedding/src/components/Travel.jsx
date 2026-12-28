import { useRef, useState } from "react";
import { fieldNotes, travel, wedding } from "../data/wedding";
import { ArrowRight, Mail, MapPin, Plus, Spark } from "./Icons";

const openByDefault = 0;

export default function Travel() {
  const [open, setOpen] = useState(openByDefault);
  const sectionRef = useRef(null);

  const onPointerMove = (event) => {
    if (event.pointerType !== "mouse" || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    sectionRef.current.style.setProperty(
      "--pointer-x",
      `${event.clientX - rect.left}px`,
    );
    sectionRef.current.style.setProperty(
      "--pointer-y",
      `${event.clientY - rect.top}px`,
    );
  };

  return (
    <section
      className="travel section"
      id="travel"
      ref={sectionRef}
      onPointerMove={onPointerMove}
    >
      <div className="container">
        <div className="travel__head">
          <div data-reveal>
            <p className="section-label">
              <span>05</span>
              Getting there
            </p>
            <h2 className="section-title">
              Getting to
              <br />
              <em>the good part.</em>
            </h2>
          </div>
          <div
            className="travel__intro"
            data-reveal
            style={{ "--reveal-delay": "100ms" }}
          >
            <p>
              The nearest airport is Naples (NAP). From there, it’s a
              beautiful, occasionally dramatic, drive south. We’ll handle the
              Saturday shuttles; you just get yourself to the coast.
            </p>
            <span className="travel__coords">
              40°38′N 14°36′E · Amalfi Coast
            </span>
          </div>
        </div>

        <div className="travel__grid">
          <div
            className="travel__accordion"
            data-reveal
            style={{ "--reveal-delay": "120ms" }}
          >
            {travel.map((item, index) => {
              const isOpen = open === index;
              return (
                <div
                  className={`travel-item${isOpen ? " is-open" : ""}`}
                  key={item.id}
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`travel-panel-${item.id}`}
                      onClick={() => setOpen(isOpen ? -1 : index)}
                    >
                      <span className="travel-item__index">0{index + 1}</span>
                      <span className="travel-item__label">{item.label}</span>
                      <Plus className="travel-item__plus" />
                    </button>
                  </h3>
                  <div
                    className="travel-item__body"
                    id={`travel-panel-${item.id}`}
                    aria-hidden={!isOpen}
                  >
                    <div className="travel-item__inner">
                      <p className="travel-item__title">{item.title}</p>
                      <p>{item.body}</p>
                      <span className="travel-item__meta">{item.meta}</span>
                    </div>
                  </div>
                </div>
              );
            })}

            <div className="travel__contact">
              <Mail />
              <div>
                <span>Need a hand?</span>
                <a href={`mailto:${coupleEmail}`}>Write to us</a>
              </div>
              <a
                className="button button--small button--solid"
                href={wedding.mapUrl}
                target="_blank"
                rel="noreferrer"
              >
                <MapPin />
                Open map
              </a>
            </div>
          </div>

          <div
            className="travel__map-panel"
            data-reveal
            style={{ "--reveal-delay": "200ms" }}
          >
            <div className="travel__map-head">
              <span>The not-so-far south</span>
              <span>NAPLES → RAVELLO</span>
            </div>

            <svg
              className="map"
              viewBox="0 0 700 600"
              role="img"
              aria-label="Illustrated map of the Amalfi Coast, showing Naples, Sorrento, Positano, Amalfi, Ravello and Salerno"
            >
              <rect className="map__sea" width="700" height="600" />
              <path
                className="map__land"
                d="M0 0h700v222c-41 13-74 33-101 59-40 39-78 46-139 41-49-4-70 10-108 28-33 15-74 17-119 7-49-11-95 13-137 36-37 20-68 28-96 23V0Z"
              />
              <path
                className="map__coastline"
                d="M0 416c28 5 59-3 96-23 42-23 88-47 137-36 45 10 86 8 119-7 38-18 59-32 108-28 61 5 99-2 139-41 27-26 60-46 101-59"
              />
              <path
                className="map__route"
                d="M73 190c58 47 97 77 143 105 49 30 80 33 123 31 74-4 112 9 151 44 26 24 50 39 76 52"
              />
              <path
                className="map__ferry"
                d="M586 421c-70 53-139 80-208 82-77 2-157-18-235-58"
              />

              <g className="map__pin map__pin--naples">
                <circle cx="73" cy="190" r="6" />
                <circle className="map__pin-ring" cx="73" cy="190" r="14" />
                <text x="90" y="185">NAPLES</text>
                <text className="map__sub" x="90" y="202">NAP · airport</text>
              </g>

              <g className="map__pin">
                <circle cx="218" cy="295" r="4.5" />
                <text x="218" y="276" textAnchor="middle">SORRENTO</text>
              </g>

              <g className="map__pin map__pin--focus">
                <circle cx="339" cy="327" r="8" />
                <circle className="map__pin-ring" cx="339" cy="327" r="20" />
                <text x="339" y="303" textAnchor="middle">POSITANO</text>
              </g>

              <g className="map__pin">
                <circle cx="462" cy="372" r="5" />
                <text x="478" y="391">AMALFI</text>
              </g>

              <g className="map__pin map__pin--home">
                <circle cx="523" cy="318" r="8" />
                <circle className="map__pin-ring" cx="523" cy="318" r="20" />
                <text x="537" y="309">RAVELLO</text>
                <text className="map__sub" x="537" y="326">Villa Cimbrone</text>
              </g>

              <g className="map__pin">
                <circle cx="586" cy="421" r="5" />
                <text x="598" y="441">SALERNO</text>
              </g>

              <g className="map__lemon" transform="translate(566 193)">
                <circle r="22" />
                <path d="M0-15v30M-15 0h30M-10.6-10.6l21.2 21.2M10.6-10.6l-21.2 21.2" />
              </g>

              <text className="map__sea-label" x="350" y="492" textAnchor="middle">
                TYRRHENIAN SEA
              </text>
              <text className="map__sea-label map__sea-label--small" x="350" y="514" textAnchor="middle">
                the long way round is usually the best one
              </text>

              <g className="map__compass" transform="translate(629 98)">
                <circle r="29" />
                <path d="M0-20 7 3 0 0-7 3Z" />
                <text x="0" y="-35" textAnchor="middle">N</text>
              </g>

              <path className="map__scale" d="M56 548h64M56 542v12M120 542v12" />
              <text className="map__sub" x="56" y="567">20 km</text>
            </svg>

            <div className="travel__map-foot">
              <p>
                Aim for the dot marked <strong>Ravello</strong>. We’ll take care
                of the rest.
              </p>
              <a href={wedding.mapUrl} target="_blank" rel="noreferrer">
                Get directions
                <ArrowRight />
              </a>
            </div>
          </div>
        </div>

        <div className="field-notes">
          <div className="field-notes__head" data-reveal>
            <div>
              <p className="section-label">
                <span>06</span>
                Field notes
              </p>
              <h2 className="field-notes__title">
                The useful <em>bits.</em>
              </h2>
            </div>
            <p>
              What to wear, what to pack, and what not to worry about.
            </p>
          </div>
          <div className="field-notes__grid">
            {fieldNotes.map((note, index) => (
              <article
                className={`field-note${index === 0 ? " field-note--accent" : ""}`}
                key={note.label}
                data-reveal
                style={{ "--reveal-delay": `${index * 70}ms` }}
              >
                <span>{note.label}</span>
                <h3>{note.title}</h3>
                <p>{note.body}</p>
                {index === 0 && <Spark className="field-note__spark" />}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const coupleEmail = "hello@kianandzara.example";
