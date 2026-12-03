import { preload } from "react-dom";
import type { CSSProperties, ReactNode } from "react";
import { EnvelopeBehaviour } from "./behaviour";
import type { EnvelopeInvite, EnvelopeText } from "./types";

/** Google Fonts this design uses (loaded by the invite layout). */
export const css = "/templates/envelope.css";
export const icon = "favicon.svg";
export const themeColor = "#F3DFCC";

const Lines = ({ items }: { items: string[] }) => items.map((t, i) => (i ? [<br key={i} />, t] : t));

const Rule = ({ style }: { style?: React.CSSProperties }) => (
  <div className="rule rv" style={style}>
    <svg viewBox="0 0 20 12" fill="currentColor">
      <path d="M10 0c-2 3-2 6 0 9 2-3 2-6 0-9zM10 9C7 9 4 7 3 4c3 0 6 2 7 5zm0 0c3 0 6-2 7-5-3 0-6 2-7 5z" />
    </svg>
  </div>
);
const LotusSep = () => (
  <svg className="sep" viewBox="0 0 20 12" fill="currentColor">
    <path d="M10 0c-2 3-2 6 0 9 2-3 2-6 0-9zM10 9C7 9 4 7 3 4c3 0 6 2 7 5zm0 0c3 0 6-2 7-5-3 0-6 2-7 5z" />
  </svg>
);
const Lotus = ({ full, style }: { full?: boolean; style?: React.CSSProperties }) => (
  <svg className="lotus rv" viewBox="0 0 40 24" fill="none" stroke="currentColor" strokeWidth={1.2} style={style}>
    <path
      d={`M20 3c-4 5-4 11 0 17 4-6 4-12 0-17zM20 20c-6-1-11-5-13-11 6 0 10 4 13 11zM20 20c6-1 11-5 13-11-6 0-10 4-13 11z${full ? "M20 20c-7 1-13 0-17-4M20 20c7 1 13 0 17-4" : ""}`}
    />
  </svg>
);
const Crown = ({ small }: { small?: boolean }) =>
  small ? (
    <svg className="crown" viewBox="0 0 40 24" fill="none" stroke="currentColor" strokeWidth={1.2} style={{ width: 20, marginTop: 6 }}>
      <path d="M4 20h32M6 20 4 7l9 7 7-11 7 11 9-7-2 13" />
    </svg>
  ) : (
    <svg className="crown" viewBox="0 0 40 24" fill="none" stroke="currentColor" strokeWidth={1.2}>
      <path d="M4 20h32M6 20 4 7l9 7 7-11 7 11 9-7-2 13" />
      <circle cx="4" cy="6" r="1.6" fill="currentColor" />
      <circle cx="20" cy="2.5" r="1.6" fill="currentColor" />
      <circle cx="36" cy="6" r="1.6" fill="currentColor" />
    </svg>
  );
const Ganesha = () => (
  <svg className="env-ganesha" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round">
    <circle cx="32" cy="34" r="26" strokeOpacity=".28" />
    <path d="M24 16 L28 8 L32 13 L36 8 L40 16" />
    <circle cx="28" cy="7" r="1.2" fill="currentColor" stroke="none" />
    <circle cx="36" cy="7" r="1.2" fill="currentColor" stroke="none" />
    <circle cx="32" cy="5.5" r="1.4" fill="currentColor" stroke="none" />
    <path d="M24 17c-5 0-9 4-10 10-1 6 2 11 7 12" />
    <path d="M40 17c5 0 9 4 10 10 1 6-2 11-7 12" />
    <path d="M24 17c1-4 4-6 8-6s7 2 8 6c2 6 1 13-2 17-3 4-4 6-6 6s-3-2-6-6c-3-4-4-11-2-17Z" />
    <path d="M32 39c0 5 4 8 3 13-1 4-6 5-9 2-2-2-2-5 0-7" />
    <path d="M26 37c-1 4 0 7 2 9" />
    <path d="M38 37c1 4 0 7-2 9" />
    <circle cx="27" cy="27" r="1.3" fill="currentColor" stroke="none" />
    <circle cx="37" cy="27" r="1.3" fill="currentColor" stroke="none" />
    <path d="M32 19v4" />
    <circle cx="32" cy="25" r="1" fill="currentColor" stroke="none" />
    <path d="M20 58c5-3 19-3 24 0" />
  </svg>
);
const Seal = () => (
  <>
    <svg viewBox="0 0 100 100">
      <defs>
        <radialGradient id="wax" cx="38%" cy="32%" r="75%">
          <stop offset="0" stopColor="#A3313F" />
          <stop offset=".55" stopColor="#7A1A28" />
          <stop offset="1" stopColor="#4E0E18" />
        </radialGradient>
        <radialGradient id="wax2" cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#8E2433" />
          <stop offset="1" stopColor="#5E1220" />
        </radialGradient>
      </defs>
      <path
        fill="url(#wax)"
        d="M50 4c6 0 8 4 13 5s9-1 12 3 1 8 4 12 8 5 8 10-4 7-4 12 5 8 3 13-7 5-9 9-1 9-6 11-8-2-13 0-7 6-12 6-7-4-12-6-9 2-12-2-1-8-4-11-8-5-8-10 5-7 4-12-5-8-2-12 8-3 10-7 0-9 4-12 9 0 13-2 7-6 9-6z"
      />
      <circle cx="50" cy="50" r="31" fill="url(#wax2)" />
      <circle cx="50" cy="50" r="31" fill="none" stroke="#3E0A12" strokeOpacity=".5" strokeWidth={1.5} />
      <circle cx="50" cy="50" r="27" fill="none" stroke="#C77B85" strokeOpacity=".35" strokeWidth={0.8} />
      <g fill="none" stroke="#E2A2A9" strokeOpacity=".75" strokeWidth={1.4} strokeLinejoin="round">
        <path d="M50 30c-6 7-6 15 0 22 6-7 6-15 0-22z" />
        <path d="M50 52c-9-1-15-7-17-14 7 0 13 4 17 14zM50 52c9-1 15-7 17-14-7 0-13 4-17 14z" />
        <path d="M50 52c-11 2-18-1-22-6M50 52c11 2 18-1 22-6" />
        <path d="M38 60h24M42 64h16" />
      </g>
      <ellipse cx="38" cy="30" rx="10" ry="5" fill="#fff" opacity=".14" transform="rotate(-30 38 30)" />
    </svg>
    <svg className="tassel" viewBox="0 0 30 80" aria-hidden="true">
      <path d="M15 0v26" stroke="#C9A050" strokeWidth={2} />
      <circle cx="15" cy="28" r="4.5" fill="#D9B571" stroke="#9C7631" />
      <path d="M10 32h10l3 40c-5 4-11 4-16 0z" fill="#E4C88E" />
      <path d="M12 34l-2 38M15 34v40M18 34l2 38" stroke="#B99044" strokeWidth={0.8} />
      <rect x="9" y="32" width="12" height="4" rx="1.5" fill="#B98B3E" />
    </svg>
  </>
);
const Mono = ({ c }: { c: EnvelopeText }) => {
  const latin = /^[A-Za-z]/.test(c.mono[0]);
  return (
    <svg className="mono rv" viewBox="0 0 120 120" aria-label={c.monoLabel}>
      <circle cx="60" cy="62" r="44" fill="none" stroke="#B98B3E" strokeWidth={1} />
      <circle cx="60" cy="62" r="40" fill="#FFF6E8" stroke="#B98B3E" strokeOpacity=".35" strokeWidth={0.6} />
      <g transform="translate(60 18)">
        <g fill="#FFFDF7" stroke="#D9C49A" strokeWidth={0.6}>
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx="0" cy="-5" rx="3.2" ry="5.2" transform={a ? `rotate(${a})` : undefined} />
          ))}
        </g>
        <circle r="2.2" fill="#E2B85E" />
        <path d="M-9 4c-6-1-10 1-12 5M9 4c6-1 10 1 12 5" stroke="#7E9C55" strokeWidth={1.1} fill="none" strokeLinecap="round" />
        <ellipse cx="-16" cy="6" rx="4" ry="1.8" fill="#7E9C55" transform="rotate(-20 -16 6)" />
        <ellipse cx="16" cy="6" rx="4" ry="1.8" fill="#7E9C55" transform="rotate(20 16 6)" />
      </g>
      <text
        x="60"
        y="72"
        textAnchor="middle"
        fontFamily={latin ? "Cormorant Garamond,serif" : "Tiro Devanagari Marathi,serif"}
        fontStyle={latin ? "italic" : undefined}
        fontWeight="500"
        fontSize="30"
        fill="#6E1726"
      >
        {c.mono[0]}
        <tspan fontSize="18" fill="#B98B3E" dx="3" dy="-2">
          &amp;
        </tspan>
        <tspan dx="3" dy="2">
          {c.mono[1]}
        </tspan>
      </text>
      <path d="M48 84c4 3 8 4 12 4s8-1 12-4" stroke="#C8323C" strokeWidth={1} fill="none" strokeLinecap="round" />
      <path
        d="M60 93c-2.6-2-4.4-3.6-4.4-5.4 0-1.2 1-2.2 2.2-2.2.9 0 1.7.5 2.2 1.2.5-.7 1.3-1.2 2.2-1.2 1.2 0 2.2 1 2.2 2.2 0 1.8-1.8 3.4-4.4 5.4z"
        fill="#C8323C"
      />
    </svg>
  );
};
const ICONS: Record<string, ReactNode> = {
  haldi: (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 25h32c-1.2 9-6.4 14-16 14S9.2 34 8 25Z" />
      <path d="M6.5 25h35" />
      <path d="M16 24c1.5-6 4.4-9 8-9s6.5 3 8 9" />
      <path d="M24 15V8m0 2c-3.4-2.4-5-4.6-5-7 3.2.4 5 2 5 7Zm0 0c3.4-2.4 5-4.6 5-7-3.2.4-5 2-5 7Z" />
    </svg>
  ),
  kalash: (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 24h20l-2.2 13a4 4 0 0 1-4 3.4h-7.6a4 4 0 0 1-4-3.4L14 24Z" />
      <path d="M12.5 23.5h23M19 24v-4h10v4" />
      <path d="M24 20c-3.4-1.6-5-4-5-7.4 2.8.2 4.6 1.8 5 4.4.4-2.6 2.2-4.2 5-4.4 0 3.4-1.6 5.8-5 7.4Z" />
      <path d="M10 12c2.5-1.6 4.6-1.6 6.4 0M31.6 12c1.8-1.6 3.9-1.6 6.4 0" />
    </svg>
  ),
  thali: (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={1.3}>
      <circle cx="24" cy="25" r="17" />
      <circle cx="24" cy="25" r="12.5" />
      <circle cx="24" cy="25" r="4.6" />
      <circle cx="24" cy="13.5" r="2.6" />
      <circle cx="35" cy="25" r="2.6" />
      <circle cx="24" cy="36.5" r="2.6" />
      <circle cx="13" cy="25" r="2.6" />
    </svg>
  ),
};

type Props = { invite: EnvelopeInvite; lang: string; base: string; other: { href: string; lang: string } | null };

export function Invite({ invite, lang, base, other }: Props) {
  const c = invite.langs[lang];
  // The envelope scene is the first paint: fetch the right size before CSS/JS run.
  // first screen (envelope) + hero behind it (the LCP image); same size rule as behaviour.tsx
  for (const n of ["01-envelope-scene", "02-hero-feet"]) {
    const fetchPriority = n === "02-hero-feet" ? "high" : "auto"; // hero is the LCP element
    preload(`${base}/images/${n}-720.webp`, { as: "image", media: "(max-resolution: 1.99dppx)", fetchPriority });
    preload(`${base}/images/${n}.webp`, { as: "image", media: "(min-resolution: 2dppx)", fetchPriority });
  }
  // image slots: the script sets the background (720px or full width) and paints SVG decor if one fails
  // `now`: first-screen image, painted straight from the HTML (no wait for JS); the rest load lazily in behaviour.tsx
  const Bg = ({ name, cls = "", speed, now }: { name: string; cls?: string; speed?: string; now?: boolean }) => {
    const img = `${base}/images/${name}`;
    return (
      <div
        className={`bg ${cls} ${now ? "now has-img" : ""}`.trim()}
        data-img={img}
        data-speed={speed}
        data-loaded={now ? "1" : undefined}
        style={now ? ({ "--sm": `url(${img}-720.webp)`, "--lg": `url(${img}.webp)` } as CSSProperties) : undefined}
      >
        <div className="fallback" />
      </div>
    );
  };
  const Decor = ({ name }: { name: string }) => <div className="decor" data-decor={name} />;
  const Person = ({ p, style }: { p: EnvelopeText["people"][number]; style?: React.CSSProperties }) => (
    <div className="person rv" style={style}>
      <p className="script">
        {p.hon && <span className="hon">{p.hon}</span>}
        {p.name}
      </p>
      {p.of && <p>{p.of}</p>}
      <p className="parents">{p.parents}</p>
    </div>
  );

  return (
    <div lang={lang}>
      {/* ======================= OPENER ======================= */}
      <div id="opener" aria-label={c.openerLabel}>
        <div className="stage grain">
          <Bg name="01-envelope-scene" now />
          <Decor name="opener" />
          <div className="env-wrap">
            <div className="envelope">
              <div className="env-back" />
              <div className="env-card">
                <span className="caps k">{c.cardKicker}</span>
                <span className="script n">
                  {c.cardNames[0]}
                  <br />
                  {c.cardNames[1]}
                </span>
                <span className="caps d">{c.cardDate}</span>
                <div className="env-blessing" aria-hidden="true">
                  <Ganesha />
                  <span className="env-blessing-text">{c.blessing}</span>
                </div>
              </div>
              <div className="env-pocket" />
              <div className="flap">
                <div className="face">
                  <Crown />
                  <span className="caps t">{c.flapTitle}</span>
                  <p className="msg">{c.flapMsg}</p>
                  <Crown small />
                </div>
                <div className="backface" />
              </div>
              {/* jasmine lace around the seal (drawn by the script) */}
              <svg className="env-lace" viewBox="0 0 200 80" aria-hidden="true" id="lace" />
              <button className="seal" id="seal" aria-label={c.sealLabel}>
                <Seal />
              </button>
            </div>
          </div>
          <div className="tap">
            <span className="caps">{c.tapCaps}</span>
            <span className="script">
              {c.tapScript}{" "}
              <svg width="26" height="22" viewBox="0 0 26 22" fill="none" stroke="currentColor" strokeWidth={1.3}>
                <path d="M13 20C4 13 1 9 2 5.5 3 2 7.5 1 10 3.5L13 6.5 16 3.5C18.5 1 23 2 24 5.5 25 9 22 13 13 20z" />
              </svg>
            </span>
          </div>
        </div>
      </div>

      <div className="petals" id="petals" aria-hidden="true" />

      {/* ======================= SITE ======================= */}
      <main className="page" id="top">
        {/* 1. Together */}
        <section id="hero" className="grain">
          <Bg name="02-hero-feet" cls="fit-t" now />
          <Decor name="hero" />
          <div className="inner">
            <Lotus full />
            <h1 className="together rv" style={{ marginTop: 14 }}>
              {c.heroTitle}
            </h1>
            <p className="caps beginning rv">{c.beginning}</p>
            <p className="withlove rv">{c.withLove}</p>
            <p className="script names rv">
              {c.names[0]}
              <span className="amp">{c.names[1]}</span>
              {c.names[2]}
            </p>
            <p className="caps dateline rv">{c.dateline}</p>
          </div>
        </section>

        {/* 2. Blessings */}
        <section id="blessings" className="grain">
          <Bg name="03-blessings-paper" cls="fit-b" />
          <Decor name="blessings" />
          <div className="inner">
            <p className="script shree rv">{c.shree}</p>
            <Rule style={{ margin: "14px 0 22px" }} />
            <p className="caps small rv">{c.blessingsKicker}</p>
            <p className="hosts rv">{c.hosts}</p>
            <p className="caps small rv" style={{ marginTop: 14 }}>
              <Lines items={c.inviteLines} />
            </p>
            <Person p={c.people[0]} />
            <p className="with rv">{c.withWord}</p>
            <Person p={c.people[1]} style={{ marginTop: 8 }} />
          </div>
        </section>

        {/* 3. Ritual band */}
        <section id="kolam" className="band">
          <Bg name="04-kolam-ritual" speed=".22" />
          <Decor name="kolam" />
          <div className="fade-t" />
          <div className="fade-b" />
        </section>

        {/* 4. Wedding */}
        <section id="wedding" className="grain">
          <div className="inner">
            <Lotus />
            <p className="script big rv">{c.weddingTitle}</p>
            <p className="when rv">{c.when}</p>
            <p className="time rv">{c.time}</p>
            <Rule style={{ marginTop: 16 }} />
            <p className="place rv">
              <Lines items={c.place} />
            </p>
            <p className="quote rv">{c.quote}</p>
          </div>
        </section>

        {/* 5. Mandap band */}
        <section id="mandap" className="band">
          <Bg name="05-mandap-sunset" speed=".2" />
          <Decor name="mandap" />
          <div className="fade-t" />
          <div className="fade-b" />
        </section>

        {/* 6. Celebrations */}
        <section id="celebrations" className="grain">
          <Bg name="06-celebrations-paper" cls="fit-b" />
          <Decor name="celebrations" />
          <div className="inner">
            <p className="script our rv">{c.ourA}</p>
            <p className="script sv rv">{c.ourB}</p>
            <p className="celtitle rv">{c.celTitle}</p>
            <Rule style={{ marginTop: 14 }} />
            <div id="events">
              {c.events.map((e, i) => {
                const t = invite.events[i];
                const cal =
                  "https://calendar.google.com/calendar/render?" +
                  new URLSearchParams({ action: "TEMPLATE", text: `${e.name} · ${c.couple}`, dates: `${t.start}/${t.end}`, location: invite.calendarPlace, ctz: "Asia/Kolkata" });
                return [
                  i > 0 && <LotusSep key={`s${i}`} />,
                  <div className="event rv" key={i}>
                    <div className="ic">{ICONS[t.icon]}</div>
                    <div>
                      <h3>{e.name}</h3>
                      <p className="dt">{e.date}</p>
                      <p className="tm">{e.time}</p>
                      <a href={cal} target="_blank" rel="noopener">
                        {c.addToCalendar}
                      </a>
                    </div>
                  </div>,
                ];
              })}
            </div>
          </div>
        </section>

        {/* 7. Venue */}
        <section id="venue" className="grain">
          <Bg name="07-venue-lawns" cls="fit-b" />
          <Decor name="venue" />
          <div className="inner">
            <Lotus />
            <p className="vlabel rv">{c.venueLabel}</p>
            <Rule style={{ marginTop: 8 }} />
            <h2 className="vname rv">
              <Lines items={c.venueName} />
            </h2>
            <p className="vaddr rv">{c.venueAddr}</p>
            <p className="vdesc rv">{c.venueDesc}</p>
            <a className="pill rv" href={invite.mapsUrl} target="_blank" rel="noopener">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}>
                <path d="M12 22c5-6 7.5-10 7.5-13a7.5 7.5 0 1 0-15 0c0 3 2.5 7 7.5 13z" />
                <circle cx="12" cy="9" r="2.6" />
              </svg>
              {c.directions}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}>
                <path d="m9 6 6 6-6 6" />
              </svg>
            </a>
          </div>
        </section>

        {/* 8. Closing */}
        <section id="closing" className="grain">
          <div className="inner">
            <Mono c={c} />
            <p className="caps small rv" style={{ marginTop: 18 }}>
              {c.closingKicker}
            </p>
            <p className="cline rv">
              <Lines items={c.closingLines} />
            </p>
            <p className="script cnames rv">{c.closingNames}</p>
            <p className="quote rv" style={{ marginTop: 10 }}>
              {c.closingQuote}
            </p>
            <p className="families rv">
              <Lines items={c.families} />
            </p>
          </div>
        </section>
        <footer>
          <p lang="en">
            Designed with <span className="heart">♥</span> by{" "}
            <a href="https://aaiyeji.in" target="_blank" rel="noopener">
              aaiyeji.in
            </a>
          </p>
          {other && (
            <p>
              <a className="lang-switch" href={other.href} lang={other.lang}>
                {c.switchLabel}
              </a>
            </p>
          )}
        </footer>
      </main>

      <button className="music" id="music" aria-label={c.playMusic} aria-pressed="false">
        <svg viewBox="0 0 24 24" fill="none">
          <path d="M10 16.5V5.2l9-1.8v11.3" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="7.6" cy="17.1" rx="2.6" ry="2.1" fill="currentColor" />
          <ellipse cx="16.6" cy="15.3" rx="2.6" ry="2.1" fill="currentColor" />
        </svg>
      </button>
      <audio id="audio" loop preload="none" src={`${base}/${invite.music}`} />
      <EnvelopeBehaviour playMusic={c.playMusic} pauseMusic={c.pauseMusic} />
    </div>
  );
}
