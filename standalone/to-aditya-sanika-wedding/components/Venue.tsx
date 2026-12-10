import type { CSSProperties } from "react";
import Image from "next/image";
import { Icon, LotusMark, OrnamentDivider } from "@/components/Ornaments";
import { mapsUrl, telUrl, wedding } from "@/lib/wedding";

const travelIcons = {
  plane: "plane",
  train: "train",
  stay: "bed",
} as const;

export default function Venue() {
  const primaryContact = wedding.contacts[0];
  const venueMap = mapsUrl(`${wedding.venue.name}, ${wedding.venue.address}`);

  return (
    <section className="venue section--ivory" id="venue" aria-labelledby="venue-title">
      <div className="paper-grain" aria-hidden="true" />
      <div className="container venue__inner">
        <aside
          className="child-note"
          data-reveal
          aria-label={`A note from ${wedding.child.name}`}
        >
          <span className="child-note__corner child-note__corner--tl" aria-hidden="true" />
          <span className="child-note__corner child-note__corner--tr" aria-hidden="true" />
          <span className="child-note__corner child-note__corner--bl" aria-hidden="true" />
          <span className="child-note__corner child-note__corner--br" aria-hidden="true" />
          <span className="child-note__flower" aria-hidden="true">
            <LotusMark />
          </span>
          <p className="caps child-note__kicker">{wedding.child.note}</p>
          <h3 className="child-note__name">{wedding.child.name}</h3>
          <p className="child-note__quote">“{wedding.child.quote}”</p>
          <p className="child-note__signature">— with a little bow, {wedding.child.name}</p>
        </aside>

        <header className="section-heading" data-reveal>
          <p className="caps section-kicker">Where we celebrate</p>
          <h2 className="script-heading" id="venue-title">
            Venue &amp; Contact
          </h2>
          <OrnamentDivider tone="ink" />
        </header>

        <div className="venue__grid">
          <div className="venue__visual" data-reveal>
            <figure className="venue-card">
              <div className="venue-card__image">
                <Image
                  src="/assets/art-mandap.webp"
                  alt="A floral mandap overlooking the lake at The Leela Palace Udaipur"
                  fill
                  sizes="(max-width: 900px) 92vw, 520px"
                  className="venue-card__image-file"
                />
                <span className="venue-card__border" aria-hidden="true" />
              </div>
              <figcaption>
                <span className="caps">{wedding.venue.region}</span>
                <strong>{wedding.venue.name}</strong>
                <span>{wedding.venue.city}</span>
              </figcaption>
            </figure>

            <p className="venue__note">{wedding.venue.note}</p>

            <div className="venue__actions">
              <a
                className="btn btn--gold"
                href={venueMap}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="map" size={16} />
                <span>Open in maps</span>
              </a>
              <a className="btn btn--outline-ink" href={telUrl(primaryContact.phone)}>
                <Icon name="phone" size={16} />
                <span>Call concierge</span>
              </a>
            </div>
            <p className="venue__address">
              <Icon name="map" size={14} />
              {wedding.venue.address}
            </p>
          </div>

          <div className="venue__details">
            <div className="venue__intro" data-reveal>
              <p className="caps">For our out-of-town guests</p>
              <h3>Every detail, taken care of.</h3>
              <p>
                Udaipur is a city of lakes, palaces and quiet courtyards. We have arranged
                a warm welcome for you — from airport transfers to a curated stay — so all
                you need to do is arrive and celebrate.
              </p>
            </div>

            <div className="travel-list">
              {wedding.travel.map((item, index) => (
                <article
                  className="travel-card"
                  key={item.title}
                  data-reveal
                  style={{ "--reveal-delay": `${index * 80}ms` } as CSSProperties}
                >
                  <span className="travel-card__icon">
                    <Icon
                      name={travelIcons[item.icon as keyof typeof travelIcons] ?? "bed"}
                      size={22}
                    />
                  </span>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.detail}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="contact-card" data-reveal>
              <div className="contact-card__head">
                <div>
                  <p className="caps">At your service</p>
                  <h3>Your wedding contacts</h3>
                </div>
                <a
                  className="contact-card__whatsapp"
                  href={`https://wa.me/${wedding.brand.phone.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Message the wedding concierge on WhatsApp"
                >
                  <Icon name="whatsapp" size={19} />
                </a>
              </div>

              <ul className="contact-list">
                {wedding.contacts.map((contact) => (
                  <li key={contact.label}>
                    <span>
                      <span className="caps">{contact.label}</span>
                      <strong>{contact.name}</strong>
                    </span>
                    <a href={telUrl(contact.phone)} aria-label={`Call ${contact.name}`}>
                      <Icon name="phone" size={15} />
                      <span>{contact.phone}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <p className="venue__arrive" data-reveal>
              <Icon name="star" size={13} />
              Kindly arrive 30 minutes before each celebration so we can welcome you
              properly.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
