/* eslint-disable @next/next/no-img-element -- decorative layers sized and animated by invite.css; next/image adds nothing here */
import type { CSSProperties, ReactNode } from "react";
import { InviteBehaviour } from "./behaviour";
import type { PichwaiInvite, PichwaiText } from "./types";

/** Google Fonts this design uses (loaded by the invite layout). */
export const css = "/templates/pichwai.css";
export const icon = "img/m/emblem.webp";
export const themeColor = "#F8F1DD";


const svg = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;
const Pin = () => (
  <svg {...svg} strokeWidth={1.6}>
    <path d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
    <path d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
  </svg>
);
const Chev = () => (
  <svg {...svg} strokeWidth={2}>
    <path d="m8.25 4.5 7.5 7.5-7.5 7.5" />
  </svg>
);
const Phone = () => (
  <svg {...svg} strokeWidth={1.6}>
    <path d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
  </svg>
);
const Cue = () => (
  <svg {...svg} strokeWidth={1.6}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);
// music button: solid musical-note icon (Heroicons); the "on" class (set while playing) drives the ring pulse
const Note = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19.952 1.651a.75.75 0 0 1 .298.599V16.303a3 3 0 0 1-2.176 2.884l-1.32.377a2.553 2.553 0 1 1-1.403-4.909l2.311-.66a1.5 1.5 0 0 0 1.088-1.442V6.994l-9 2.572v9.737a3 3 0 0 1-2.176 2.884l-1.32.377a2.553 2.553 0 1 1-1.402-4.909l2.31-.66a1.5 1.5 0 0 0 1.088-1.442V5.25a.75.75 0 0 1 .544-.721l10.5-3a.75.75 0 0 1 .658.122Z" />
  </svg>
);
const Heart = () => (
  <svg className="heart" viewBox="0 0 24 24" aria-label="love">
    <path fill="currentColor" d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z" />
  </svg>
);

const Flies = () => (
  <div className="ff">
    {Array.from({ length: 10 }, (_, i) => (
      <i key={i} style={{ left: `${(i * 37 + 8) % 96}%`, top: `${(i * 53 + 12) % 80}%`, animationDelay: `${-i * 1.3}s,${-i * 0.7}s` }} />
    ))}
  </div>
);
const Lines = ({ items }: { items: string[] }) => items.map((t, i) => (i ? [<br key={i} />, t] : t));
const Names = ({ c, as: Tag, cls }: { c: PichwaiText; as: "span" | "h1"; cls: string }) => (
  <Tag className={`${cls} nm`}>
    <i>{c.groom}</i>
    <b>&amp;</b>
    <i>{c.bride}</i>
  </Tag>
);

type Props = { invite: PichwaiInvite; lang: string; base: string; other: { href: string; lang: string } | null };

export function Invite({ invite, lang, base, other }: Props) {
  // Images come from the invite's own public folder (public/invite/{slug}/img).
  // Lazy by default; only the gate + hero pass `eager` (the loader waits for exactly those).
  // Phones get img/m/ (made by phone-images.sh), bigger screens the full image.
  const Img = ({ n, c, eager, hi }: { n: string; c?: string; eager?: boolean; hi?: boolean }) => (
    <picture>
      <source media="(max-width: 600px)" srcSet={`${base}/img/m/${n}.webp`} />
      <img className={c} src={`${base}/img/${n}.webp`} alt="" decoding="async" loading={eager ? "eager" : "lazy"} fetchPriority={hi ? "high" : undefined} />
    </picture>
  );
  const leaves = ["tl", "tr", "bl", "br"].map((p) => <Img key={p} n="foliage" c={`fl ${p}`} />);
  const leavesTop = leaves.slice(0, 2);
  const Pond = ({ eager }: { eager?: boolean }) => (
    <div className="pond">
      <Img n="lotus-pond" eager={eager} />
      <i className="shine" />
    </div>
  );
  const Sec = ({ cls, deco = leaves, children }: { cls: string; deco?: ReactNode; children: ReactNode }) => (
    <section className={`sec ${cls}`}>
      {deco}
      <div className="in">{children}</div>
    </section>
  );
  const c = invite.langs[lang];
  const eventMeta = invite.events;
  const Dir = ({ href }: { href: string }) => (
    <a className="dir" href={href} target="_blank" rel="noopener">
      <Pin />
      <span>{c.directions}</span>
      <Chev />
    </a>
  );

  return (
    <div id="app" lang={lang} style={{ "--pond-mask": `url(${base}/img/m/lotus-pond.webp)` } as CSSProperties}>
      <div className="gate">
        <div className="door lf">
          <Img n="foliage" c="fl tl" eager />
          <Img n="foliage" c="fl bl" eager />
        </div>
        <div className="door rt">
          <Img n="foliage" c="fl tr" eager />
          <Img n="foliage" c="fl br" eager />
        </div>
        <button className="open" type="button">
          <Img n="emblem" c="g-emblem" eager />
          <Names c={c} as="span" cls="script" />
          <span className="bar">
            <b />
          </span>
          <span className="cap gold">{c.tap}</span>
        </button>
      </div>

      <section className="sec scene s1">
        <Img n="arch" c="arch mid" eager hi />
        <Img n="bells" c="bells mid sway" eager />
        <div className="in">
          <Img n="emblem" c="emblem" eager />
          <p className="ganesh">{c.ganesh}</p>
          <Names c={c} as="h1" cls="names" />
          <hr className="rule" />
          <p className="cap">{c.date}</p>
          <div className="scroll" aria-hidden="true">
            <Cue />
            <Cue />
          </div>
        </div>
        <Img n="elephant" c="ele lf" eager />
        <Img n="elephant" c="ele rt" eager />
        <Pond eager />
      </section>

      <Sec cls="bless scene" deco={[<Img key="b" n="bells-gold" c="bells mid sway" />, <Img key="c" n="cows-b" c="cows" />, <Flies key="f" />]}>
        <p className="cap gold r">{c.blessKicker}</p>
        <h3 className="script r">{c.blessTitle}</h3>
        <div className="rk r">
          <Img n="radha-krishna" />
        </div>
        <p className="r bless-sub">{c.blessText}</p>
      </Sec>

      <Sec cls="fest">
        <h3 className="cap title r">{c.festTitle}</h3>
        <hr className="rule" />
        {c.days.map((d, di) => (
          <div className="day" key={d}>
            <p className="cap gold r">{d}</p>
            <div className="grid" style={{ "--n": eventMeta.filter((m) => m.day === di).length } as CSSProperties}>
              {c.events.map((e, i) =>
                eventMeta[i].day === di ? (
                  <div key={e.n} className={`ev r${eventMeta[i].key ? " key" : ""}`}>
                    <div className="ev-h">
                      {eventMeta[i].key && <Img n="couple" c="ev-img" />}
                      <h4 className="script">{e.n}</h4>
                    </div>
                    <p className="cap small">{e.t}</p>
                  </div>
                ) : null,
              )}
            </div>
          </div>
        ))}
        <div className="vbox r">
          <p className="cap gold">{c.venue}</p>
          <h4 className="script sm">{c.venueName}</h4>
          <p className="cap small">{c.venueAddr}</p>
          <Dir href={invite.mapsUrl} />
        </div>
        {invite.home && c.home && (
          <div className="vbox r">
            <p className="cap gold">{c.home.title}</p>
            <h4 className="script sm">{c.home.name}</h4>
            <p className="cap small">{c.home.addr}</p>
            <p className="tel">
              {invite.home.phones.map((p) => (
                <a key={p} href={`tel:${p.replace(/\s/g, "")}`}>
                  <Phone />
                  {p}
                </a>
              ))}
            </p>
            <Dir href={invite.home.mapsUrl} />
          </div>
        )}
      </Sec>

      <Sec cls="note" deco={[...leaves, <Img key="c" n="cows-a" c="cows" />]}>
        <p className="cap gold r">{c.gratitude}</p>
        <h3 className="script r">{c.noteTitle}</h3>
        <p className="r">
          <Lines items={c.note} />
        </p>
        {c.elders.length > 0 && (
          <>
            <hr className="rule" />
            <p className="cap small r">{c.eldersTitle}</p>
            <p className="cap small dim r">
              <Lines items={c.elders} />
            </p>
          </>
        )}
      </Sec>

      <Sec
        cls="join scene night"
        deco={[
          <Img key="bu" n="lotus-buds" c="buds mid sway" />,
          <Img key="dl" n="dome" c="dome lf" />,
          <Img key="dr" n="dome" c="dome rt" />,
          <Img key="e" n="elephant" c="ele big mid" />,
          <Pond key="p" />,
          <Flies key="f" />,
        ]}
      >
        {c.manuhar ? (
          <>
            <h3 className="script r">{c.manuhar.title}</h3>
            <p className="r">
              <Lines items={c.manuhar.lines} />
            </p>
            <p className="cap gold r">{c.manuhar.ask}</p>
            <div className="blank r" aria-hidden="true" />
            <p className="cap small r">{c.manuhar.names.join(" · ")}</p>
          </>
        ) : (
          <>
            <p className="cap gold r">{c.joinUs}</p>
            {c.welcomers.length > 0 && (
              <>
                <h3 className="script r">{c.welcome}</h3>
                <p className="cap small dim r">
                  <Lines items={c.welcomers} />
                </p>
                <hr className="rule" />
                <p className="cap gold r">{c.venue}</p>
              </>
            )}
            <h4 className="script sm r">{c.venueName}</h4>
            <p className="cap small r">{c.venueAddr}</p>
            <div className="r">
              <Dir href={invite.mapsUrl} />
            </div>
          </>
        )}
      </Sec>

      <Sec cls="thanks night" deco={[...leavesTop, <Flies key="f" />, <Img key="r" n="raas-arc" c="raasb" />]}>
        <h3 className="script r">{c.thanks}</h3>
        <p className="cap gold r">{c.aavjo}</p>
        {c.thanksText.map((t) => (
          <p className="r" key={t}>
            {t}
          </p>
        ))}
        <h2 className="script r">
          {c.family[0]}
          <br />
          {c.family[1]}
        </h2>
      </Sec>

      <footer className="foot night">
        <p lang="en">
          Designed with <Heart /> by{" "}
          <a href="https://aaiyeji.in" target="_blank" rel="noopener">
            <b>aaiyeji.in</b>
          </a>
        </p>
        {other && (
          <a className="switch" href={other.href}>
            {c.switchLabel}
          </a>
        )}
      </footer>

      <button className="fab mute" aria-label={c.music} hidden>
        <Note />
      </button>
      <audio preload="none">
        <source src={`${base}/audio/music.m4a`} type="audio/mp4" />
        <source src={`${base}/audio/music.mp3`} type="audio/mpeg" />
      </audio>
      <div className="petals" aria-hidden="true">
        {Array.from({ length: 14 }, (_, i) => {
          const k = "abc"[i % 3];
          const style: CSSProperties = {
            left: `${(i * 47) % 100}%`,
            animationDelay: `${-(i * 1.9) % 14}s`,
            animationDuration: `${k === "a" ? 16 : k === "b" ? 11 : 8}s`,
            ...(i % 4 === 3 && { background: "linear-gradient(135deg,#F4BDBD,#D98391)" }),
          };
          return <i key={i} className={k} style={style} />;
        })}
      </div>
      <InviteBehaviour />
    </div>
  );
}
