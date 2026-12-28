import React from 'react';
import { WEDDING_CONFIG } from '../data/wedding';

export const ScrollBaraatMap: React.FC = () => {
  const downloadICS = () => {
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Ranveer & Meher//Punjabi Wedding//EN',
      'BEGIN:VEVENT',
      'UID:ranveer-meher-patiala-2027@shagunpatrika',
      'DTSTAMP:20261209T120000Z',
      'DTSTART:20270221T060000Z',
      'DTEND:20270221T163000Z',
      `SUMMARY:${WEDDING_CONFIG.groom.firstName} & ${WEDDING_CONFIG.bride.firstName} · Royal Punjabi Wedding`,
      `LOCATION:${WEDDING_CONFIG.venue.name}, ${WEDDING_CONFIG.venue.address}`,
      'DESCRIPTION:Baraat at 10:00 AM, Sacred Phere at 11:30 AM, Grand Reception at 7:30 PM.',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Ranveer-Meher-Wedding-Patiala.ics';
    a.click();
    URL.revokeObjectURL(url);
  };

  const baraatStops = [
    {
      time: '10:00 AM',
      title: 'Baraat Assembly · Sheranwala Gate',
      note: 'Turban tying (Safa bandhai), dhol players, and royal procession departure.',
    },
    {
      time: '10:45 AM',
      title: 'Milni Darwaza · Phulkari Chowk',
      note: 'Warm ceremonial embrace between the Gill and Kapoor families.',
    },
    {
      time: '11:30 AM',
      title: 'Baradari Sandstone Mandap',
      note: 'Floral Jaimala followed by sacred Phere around the ceremonial fire.',
    },
  ];

  return (
    <section id="venue" className="venue-section">
      <div className="ed-container">
        <div className="venue-grid">
          {/* Sticky Architectural Palace Photograph */}
          <div className="venue-sticky-photo reveal-frame parallax-img-wrap" style={{ aspectRatio: '3 / 4' }}>
            <img
              src="/to-ranveer-meher-wedding/photos/venue-palace.webp"
              alt="The Baradari Heritage Palace courtyard gardens, carved sandstone arches, and stone fountain in Patiala"
              className="cinema-img parallax-img"
              loading="lazy"
            />
          </div>

          {/* Venue & Baraat Editorial Details */}
          <div className="ed-reveal" style={{ paddingTop: '0.5rem' }}>
            <p className="eyebrow" style={{ margin: '0 0 0.85rem', color: '#451B27' }}>
              Baraat &amp; Venue · Patiala
            </p>

            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(2.2rem, 4.4vw, 3.6rem)',
                fontWeight: 400,
                lineHeight: 1.08,
                margin: '0 0 1.25rem',
                color: '#2C1119',
              }}
            >
              {WEDDING_CONFIG.venue.name}
            </h2>

            <p
              className="font-editorial"
              style={{
                fontSize: '1.25rem',
                lineHeight: 1.65,
                margin: '0 0 0.45rem',
                color: '#2C1119',
              }}
            >
              {WEDDING_CONFIG.venue.address}
            </p>

            <p
              style={{
                fontSize: '0.78rem',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: '#5C3A43',
                margin: '0 0 2.5rem',
              }}
            >
              {WEDDING_CONFIG.mainDateLabel} · {WEDDING_CONFIG.venue.coordinates}
            </p>

            {/* Baraat Procession Schedule */}
            <div style={{ borderTop: '1px solid rgba(69, 27, 39, 0.24)', marginBottom: '2.25rem' }}>
              {baraatStops.map((stop) => (
                <div
                  key={stop.time}
                  style={{
                    padding: '1.25rem 0',
                    borderBottom: '1px solid rgba(69, 27, 39, 0.2)',
                    display: 'grid',
                    gridTemplateColumns: '105px 1fr',
                    gap: '1rem',
                    alignItems: 'baseline',
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.76rem',
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      fontWeight: 600,
                      color: '#451B27',
                    }}
                  >
                    {stop.time}
                  </span>
                  <div>
                    <div
                      className="font-editorial"
                      style={{ fontSize: '1.25rem', fontWeight: 600, color: '#2C1119', marginBottom: '0.25rem' }}
                    >
                      {stop.title}
                    </div>
                    <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: 1.6, color: '#5C3A43' }}>
                      {stop.note}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Hospitality Note */}
            <p
              className="font-editorial"
              style={{
                fontSize: '1.12rem',
                fontStyle: 'italic',
                lineHeight: 1.65,
                color: '#451B27',
                margin: '0 0 2rem',
              }}
            >
              Valet carriages await at Gate No. 2. Expect crisp 19°C Patiala winter sunshine by
              day; a pashmina shawl is recommended for the evening fountain lawns.
            </p>

            {/* Navigation & Calendar Actions */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.9rem' }}>
              <a
                href={WEDDING_CONFIG.venue.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-editorial-primary"
              >
                Open Google Maps ↗
              </a>
              <button type="button" className="btn-editorial-outline" onClick={downloadICS}>
                Add to Calendar (.ics)
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
