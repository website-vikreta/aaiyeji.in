import { wedding } from "../data/wedding";
import { ArrowDown, LemonBranch, Spark } from "./Icons";

export default function Intro() {
  return (
    <section className="intro" id="invitation">
      <span className="intro__ghost" aria-hidden="true">
        Benvenuti
      </span>
      <div className="container intro__grid">
        <div className="intro__copy" data-reveal>
          <p className="section-label section-label--light">
            <span>01</span>
            Benvenuti
          </p>

          <h2 className="section-title section-title--light intro__title">
            Pack a bag.
            <br />
            <em>We’ve found a terrace.</em>
          </h2>

          <div className="intro__text">
            <p>
              We’re taking over a small stretch of the Amalfi Coast for three
              days: a welcome drink in Positano, a wedding high above Ravello,
              and one last, slow lunch by the water.
            </p>
            <p>
              Consider this your invitation to do nothing in a very beautiful
              place, with all our favourite people in one room. Or on one
              terrace, to be precise.
            </p>
          </div>

          <a className="button button--lemon" href="#weekend">
            The plan, roughly
            <ArrowDown className="button__icon" />
          </a>

          <ul className="intro__facts">
            <li>
              <span>Where</span>
              <strong>{wedding.town}, Amalfi Coast</strong>
            </li>
            <li>
              <span>When</span>
              <strong>{wedding.weekend}</strong>
            </li>
            <li>
              <span>What</span>
              <strong>A weekend, not just a day</strong>
            </li>
          </ul>
        </div>

        <div
          className="intro__visual"
          data-reveal
          style={{ "--reveal-delay": "140ms" }}
        >
          <LemonBranch className="intro__branch" />
          <div className="intro__postcard">
            <div className="intro__photo">
              <img
                src="/to-kian-zara-wedding/images/positano-tall.webp"
                alt="Pastel houses stacked up the hillside in Positano"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="intro__postcard-foot">
              <div>
                <span>Cartolina postale</span>
                <strong>Positano, Italia</strong>
              </div>
              <div className="intro__postage" aria-hidden="true">
                <Spark />
                <span>45</span>
              </div>
            </div>
          </div>

          <p className="intro__coords">
            <span>40°37′N</span>
            <span>14°29′E</span>
          </p>
        </div>
      </div>
    </section>
  );
}
