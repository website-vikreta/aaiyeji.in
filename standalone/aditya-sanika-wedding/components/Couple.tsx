import Image from "next/image";
import type { CSSProperties } from "react";
import { CornerFlourish, LotusMark, OrnamentDivider } from "@/components/Ornaments";
import { wedding } from "@/lib/wedding";

function NameArch({
  label,
  name,
  family,
  relation,
  parents,
  city,
  delay,
}: {
  label: string;
  name: string;
  family: string;
  relation: string;
  parents: string;
  city: string;
  delay: string;
}) {
  return (
    <article
      className="arch-card"
      data-reveal
      style={{ "--reveal-delay": delay } as CSSProperties}
    >
      <CornerFlourish className="arch-card__corner arch-card__corner--tl" />
      <CornerFlourish className="arch-card__corner arch-card__corner--tr" />
      <span className="arch-card__crest">
        <LotusMark />
      </span>
      <p className="caps arch-card__label">{label}</p>
      <h3 className="arch-card__name">{name}</h3>
      <p className="caps arch-card__family">{family}</p>
      <span className="arch-card__rule" aria-hidden="true">
        <i />
      </span>
      <p className="arch-card__relation">{relation}</p>
      <p className="arch-card__parents">{parents}</p>
      <p className="arch-card__city">{city}</p>
    </article>
  );
}

export default function Couple() {
  return (
    <section className="couple section--ivory" id="couple" aria-labelledby="couple-title">
      <div className="paper-grain" aria-hidden="true" />
      <div className="container couple__inner">
        <header className="section-heading" data-reveal>
          <p className="caps section-kicker">Two hearts · two families</p>
          <h2 className="script-heading" id="couple-title">
            The Couple
          </h2>
          <p className="section-lede">
            Born in different cities, raised on the same values — and now bound by one
            beautiful promise.
          </p>
          <OrnamentDivider tone="ink" />
        </header>

        <div className="couple__grid">
          <NameArch
            label="The Groom"
            name={wedding.groom.name}
            family={wedding.groom.family}
            relation="Son of"
            parents={wedding.groom.parents}
            city={`${wedding.groom.city}, Maharashtra`}
            delay="0ms"
          />

          <div
            className="couple__union"
            data-reveal
            style={{ "--reveal-delay": "140ms" } as CSSProperties}
          >
            <div className="couple__medallion">
              <Image
                src="/assets/mandala.webp"
                alt=""
                fill
                sizes="240px"
                className="couple__medallion-mandala"
              />
              <span className="couple__medallion-inner">
                <span>
                  {wedding.groom.name.charAt(0)}
                  <i>&amp;</i>
                  {wedding.bride.name.charAt(0)}
                </span>
              </span>
            </div>
            <p className="couple__weds">
              <span aria-hidden="true" />
              weds
              <span aria-hidden="true" />
            </p>
          </div>

          <NameArch
            label="The Bride"
            name={wedding.bride.name}
            family={wedding.bride.family}
            relation="Daughter of"
            parents={wedding.bride.parents}
            city={`${wedding.bride.city}, Maharashtra`}
            delay="280ms"
          />
        </div>

        <div
          className="couple__hosts"
          data-reveal
          style={{ "--reveal-delay": "360ms" } as CSSProperties}
        >
          <span className="couple__hosts-rings" aria-hidden="true">
            <i />
            <i />
          </span>
          <p className="caps">Together with their families</p>
          <p className="couple__hosts-names">{wedding.hosts}</p>
          <p className="couple__hosts-blessing">{wedding.hostLine}</p>
        </div>
      </div>
    </section>
  );
}
