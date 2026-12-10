import type { Metadata } from "next";
import Image from "next/image";
import {
  CornerFlourish,
  Icon,
  LotusMark,
  Monogram,
  OrnamentDivider,
  Petals,
  Starfield,
} from "@/components/Ornaments";
import {
  whatsappUrl,
  wedding,
  weddingDateParts,
} from "@/lib/wedding";
import "./studio.css";

export const metadata: Metadata = {
  title: `The Signature Collection · ${wedding.brand.name}`,
  description:
    "Everything in Signature — personalised guest links, AI-assisted couple illustration, RSVP dashboard and export, custom-domain option, 72-hour delivery and 3 revisions.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

const whatsappMessage =
  "Namaste Aayeji Weddings! We would love to commission an “Everything in Signature” wedding invitation. Could you share the next steps?";

const emailHref = `mailto:${wedding.brand.email}?subject=${encodeURIComponent(
  "Everything in Signature · Wedding invitation enquiry",
)}&body=${encodeURIComponent(
  "Namaste Aayeji Weddings,\n\nWe would love to commission an Everything in Signature wedding invitation. Our wedding is planned for:\n\nCouple:\nDate:\nCity:\n\nCould you share the next steps?\n\nWarmly,",
)}`;

const inclusions = [
  "Sealed envelope opening with a personalised welcome",
  "AI-assisted couple illustration, art-directed and hand-finished",
  "Four illustrated celebration cards with maps and calendar downloads",
  "Venue, travel, stay and family contact details",
  "Procedural tanpura music, with a gentle mute control",
  "Save-the-date, RSVP and a sky-lantern blessing finale",
];

const chapters = [
  {
    number: "01",
    title: "A sealed beginning",
    copy:
      "Guests arrive at a gold wax seal. Press and hold, and the envelope opens into a private greeting written for their family alone.",
  },
  {
    number: "02",
    title: "The sacred union",
    copy:
      "A quiet, pinned ode to Shiva and Shakti — two energies drawing closer as the guest scrolls. A moment of stillness before the celebration.",
  },
  {
    number: "03",
    title: "Four days, four worlds",
    copy:
      "Haldi, sangeet, wedding and pritibhoj. Every celebration has its own palette, illustration and detail, yet belongs to one royal world.",
  },
  {
    number: "04",
    title: "A reply, kept private",
    copy:
      "Seats, meals, celebration choices and notes to the couple are gathered privately in your dashboard — and can be exported in one click.",
  },
];

export default function StudioPage() {
  return (
    <div className="studio">
      <header className="studio-nav">
        <a className="studio-nav__brand" href="/studio" aria-label="Aayeji Weddings studio">
          <span className="studio-nav__mark" aria-hidden="true">
            <LotusMark />
          </span>
          <span>
            <strong>Aayeji</strong>
            <small>Weddings</small>
          </span>
        </a>

        <nav className="studio-nav__links" aria-label="Studio navigation">
          <a href="#collection">The Collection</a>
          <a href="#glimpse">The Experience</a>
          <a href="#process">The Process</a>
        </nav>

        <a className="studio-nav__cta" href="/">
          <span>View live invitation</span>
          <Icon name="arrow" size={14} />
        </a>
      </header>

      <main>
        <section className="studio-hero" aria-labelledby="studio-title">
          <div className="studio-hero__sky" aria-hidden="true">
            <Starfield count={62} seed={41} />
            <Petals count={13} seed={63} />
            <span className="studio-hero__glow studio-hero__glow--one" />
            <span className="studio-hero__glow studio-hero__glow--two" />
          </div>

          <div className="studio-shell studio-hero__grid">
            <div className="studio-hero__copy">
              <p className="studio-eyebrow">
                <span aria-hidden="true" />
                The Signature Collection
                <span aria-hidden="true" />
              </p>
              <p className="caps studio-hero__package">Everything in Signature</p>

              <h1 className="studio-hero__title" id="studio-title">
                The beginning
                <br />
                of <em>always.</em>
              </h1>

              <p className="studio-hero__lede">
                A royal wedding invitation, designed around your story and delivered as
                a living digital experience. Hyperreal texture, quiet glass, hand-drawn
                detail — and every guest personally welcomed.
              </p>

              <div className="studio-actions">
                <a
                  className="btn btn--gold"
                  href={whatsappUrl(wedding.brand.phone, whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="whatsapp" size={16} />
                  <span>Commission your invitation</span>
                </a>
                <a className="btn studio-btn--outline" href="#collection">
                  <span>Explore what is included</span>
                  <Icon name="chevron" size={15} />
                </a>
              </div>

              <dl className="studio-hero__facts">
                <div>
                  <dt className="caps">Delivery</dt>
                  <dd>
                    <strong>72</strong>
                    <span>hours</span>
                  </dd>
                </div>
                <div>
                  <dt className="caps">Family links</dt>
                  <dd>
                    <strong>300</strong>
                    <span>personal welcomes</span>
                  </dd>
                </div>
                <div>
                  <dt className="caps">Refinements</dt>
                  <dd>
                    <strong>03</strong>
                    <span>considered revisions</span>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="studio-hero__visual">
              <div className="studio-visual__halo" aria-hidden="true" />
              <div className="studio-visual__arc" aria-hidden="true" />

              <div className="studio-phone" aria-hidden="true">
                <div className="studio-phone__screen">
                  <Image
                    src="/assets/bg-palace-arch.webp"
                    alt=""
                    fill
                    priority
                    sizes="(max-width: 860px) 72vw, 330px"
                    className="studio-phone__image"
                  />
                  <span className="studio-phone__shade" />
                  <span className="studio-phone__notch" />

                  <div className="studio-phone__content">
                    <span className="studio-phone__seal">
                      A<span>&amp;</span>S
                    </span>
                    <p className="caps studio-phone__eyebrow">The wedding of</p>
                    <p className="studio-phone__names">
                      Aditya
                      <i>&amp;</i>
                      Sanika
                    </p>
                    <span className="studio-phone__rule" />
                    <p className="caps studio-phone__date">
                      {weddingDateParts.day} · 12 · {weddingDateParts.year}
                    </p>
                    <p className="studio-phone__venue">
                      {wedding.venue.name}
                      <span>{wedding.venue.city}</span>
                    </p>
                    <span className="studio-phone__button">
                      Open the invitation
                      <Icon name="arrow" size={12} />
                    </span>
                  </div>
                </div>
              </div>

              <div className="studio-float studio-float--link" aria-hidden="true">
                <span className="studio-float__icon">
                  <Icon name="users" size={16} />
                </span>
                <div>
                  <p className="caps">A private welcome</p>
                  <strong>The Mehta Family</strong>
                  <small>Personalised invitation link</small>
                </div>
              </div>

              <div className="studio-float studio-float--rsvp" aria-hidden="true">
                <span className="studio-float__icon studio-float__icon--gold">
                  <Icon name="check" size={16} />
                </span>
                <div>
                  <p className="caps">New RSVP</p>
                  <strong>Joyfully yes</strong>
                  <small>4 guests · Haldi, Sangeet &amp; Wedding</small>
                </div>
              </div>

              <p className="studio-visual__caption">
                <span aria-hidden="true" />
                A living invitation, made for the hand that holds it
              </p>
            </div>
          </div>

          <div className="studio-shell studio-marquee" aria-label="Signature qualities">
            <span>Hand-lettered</span>
            <i aria-hidden="true" />
            <span>Cinematic motion</span>
            <i aria-hidden="true" />
            <span>Mobile-first</span>
            <i aria-hidden="true" />
            <span>Private by design</span>
            <i aria-hidden="true" />
            <span>Made in 72 hours</span>
          </div>
        </section>

        <section
          className="studio-section studio-collection"
          id="collection"
          aria-labelledby="collection-title"
        >
          <div className="paper-grain" aria-hidden="true" />
          <div className="studio-shell">
            <header className="studio-heading">
              <p className="caps studio-kicker">The complete commission</p>
              <h2 className="studio-heading__script" id="collection-title">
                Everything in Signature
              </h2>
              <p>
                Our most complete invitation experience. One considered world, from the
                first sealed envelope to the last blessing — with every practical detail
                quietly taken care of.
              </p>
              <OrnamentDivider tone="ink" />
            </header>

            <div className="studio-pillars">
              <article className="studio-pillar">
                <span className="studio-pillar__number">01</span>
                <p className="caps studio-pillar__kicker">A personal arrival</p>
                <h3>Personalised guest links</h3>
                <p>
                  Every family receives a private version of the invitation, their name
                  woven into the opening. Up to 300 family links, prepared with care and
                  ready to send.
                </p>
                <span className="studio-pillar__rule" aria-hidden="true" />
                <small>Up to 300 family links</small>
              </article>

              <article className="studio-pillar">
                <span className="studio-pillar__number">02</span>
                <p className="caps studio-pillar__kicker">Drawn from your story</p>
                <h3>AI-assisted couple illustration</h3>
                <p>
                  A one-of-one royal portrait of you both — art-directed by our studio,
                  assisted by AI and finished by hand so it feels unmistakably yours.
                </p>
                <span className="studio-pillar__rule" aria-hidden="true" />
                <small>Art-directed, then hand-finished</small>
              </article>

              <article className="studio-pillar">
                <span className="studio-pillar__number">03</span>
                <p className="caps studio-pillar__kicker">Every reply, held gently</p>
                <h3>RSVP dashboard and export</h3>
                <p>
                  Watch replies arrive, see celebration choices, guest counts and meal
                  preferences, then download a clean list whenever you need it.
                </p>
                <span className="studio-pillar__rule" aria-hidden="true" />
                <small>Private, searchable, exportable</small>
              </article>

              <article className="studio-pillar">
                <span className="studio-pillar__number">04</span>
                <p className="caps studio-pillar__kicker">An address of your own</p>
                <h3>A custom-domain option</h3>
                <p>
                  Let your invitation live at a web address that belongs to you. A
                  custom-domain option (domain cost additional) is available for every
                  commission.
                </p>
                <span className="studio-pillar__rule" aria-hidden="true" />
                <small>Domain cost additional</small>
              </article>

              <article className="studio-pillar">
                <span className="studio-pillar__number">05</span>
                <p className="caps studio-pillar__kicker">A promise we keep</p>
                <h3>72-hour delivery · 3 revisions</h3>
                <p>
                  From approved details to a shareable invitation in 72 hours. Three
                  thoughtful rounds of refinement are included, so every word and
                  flourish feels right.
                </p>
                <span className="studio-pillar__rule" aria-hidden="true" />
                <small>72-hour delivery · 3 revisions</small>
              </article>

              <article className="studio-pillar">
                <span className="studio-pillar__number">06</span>
                <p className="caps studio-pillar__kicker">Beyond a web page</p>
                <h3>The complete royal experience</h3>
                <p>
                  A sealed envelope, a sacred union, four celebration chapters, venue and
                  travel guidance, calendar downloads and a lantern-lit blessing finale.
                </p>
                <span className="studio-pillar__rule" aria-hidden="true" />
                <small>One invitation, every detail considered</small>
              </article>
            </div>

            <p className="studio-collection__note">
              <LotusMark />
              Every Signature invitation is written, illustrated and built in-house.
              Nothing is templated except the care that goes into it.
            </p>
          </div>
        </section>

        <section className="studio-glimpse" id="glimpse" aria-labelledby="glimpse-title">
          <div className="studio-glimpse__glow" aria-hidden="true" />
          <div className="studio-shell">
            <div className="studio-glimpse__intro">
              <p className="caps studio-kicker">A glimpse inside</p>
              <h2 className="studio-heading__script studio-heading__script--light" id="glimpse-title">
                It unfolds,
                <br />
                <em>chapter by chapter.</em>
              </h2>
              <p>
                An invitation should feel like the first page of a story, not a
                spreadsheet of details. We design for the hand that holds the phone —
                small moments of pause, movement and meaning on every scroll.
              </p>
            </div>

            <div className="studio-glimpse__body">
              <div className="studio-chapters">
                {chapters.map((chapter) => (
                  <article className="studio-chapter" key={chapter.number}>
                    <span className="studio-chapter__number">{chapter.number}</span>
                    <div>
                      <h3>{chapter.title}</h3>
                      <p>{chapter.copy}</p>
                    </div>
                  </article>
                ))}
              </div>

              <div className="studio-glimpse__gallery" aria-hidden="true">
                <figure className="studio-plate studio-plate--tall">
                  <Image
                    src="/assets/art-mandap.webp"
                    alt=""
                    fill
                    sizes="(max-width: 900px) 45vw, 260px"
                    className="studio-plate__image"
                  />
                  <span className="studio-plate__shade" />
                  <figcaption>
                    <span className="caps">The sacred vows</span>
                    <strong>Under the mandap</strong>
                  </figcaption>
                  <span className="studio-plate__border" />
                </figure>

                <figure className="studio-plate">
                  <Image
                    src="/assets/art-haldi.webp"
                    alt=""
                    fill
                    sizes="(max-width: 900px) 45vw, 260px"
                    className="studio-plate__image"
                  />
                  <span className="studio-plate__shade" />
                  <figcaption>
                    <span className="caps">A golden morning</span>
                    <strong>Haldi</strong>
                  </figcaption>
                  <span className="studio-plate__border" />
                </figure>

                <figure className="studio-plate">
                  <Image
                    src="/assets/bg-palace-arch.webp"
                    alt=""
                    fill
                    sizes="(max-width: 900px) 45vw, 260px"
                    className="studio-plate__image"
                  />
                  <span className="studio-plate__shade" />
                  <figcaption>
                    <span className="caps">Lake Pichola</span>
                    <strong>The arrival</strong>
                  </figcaption>
                  <span className="studio-plate__border" />
                </figure>
              </div>
            </div>

            <div className="studio-glimpse__footer">
              <a className="btn btn--gold" href="/">
                <span>Step inside the live invitation</span>
                <Icon name="arrow" size={15} />
              </a>
              <p>
                A complete demo of Aditya &amp; Sanika&rsquo;s royal celebration at The
                Leela Palace, Udaipur.
              </p>
            </div>
          </div>
        </section>

        <section
          className="studio-section studio-process"
          id="process"
          aria-labelledby="process-title"
        >
          <div className="paper-grain" aria-hidden="true" />
          <div className="studio-shell">
            <header className="studio-heading">
              <p className="caps studio-kicker">How it unfolds</p>
              <h2 className="studio-heading__script" id="process-title">
                Three days to always.
              </h2>
              <p>
                You share the story. We shape the world. The Signature timeline begins
                once your details and guest list are approved.
              </p>
              <OrnamentDivider tone="ink" />
            </header>

            <div className="studio-process__steps">
              <article className="studio-step">
                <span className="studio-step__day caps">Day one</span>
                <span className="studio-step__number">01</span>
                <h3>The conversation</h3>
                <p>
                  A warm, unhurried call. We gather your names, story, celebrations,
                  family details, palette and the guest list for your private links.
                </p>
                <span className="studio-step__mark" aria-hidden="true">
                  <LotusMark />
                </span>
              </article>

              <article className="studio-step">
                <span className="studio-step__day caps">Day two</span>
                <span className="studio-step__number">02</span>
                <h3>The atelier</h3>
                <p>
                  Our team writes, illustrates and builds your invitation. Your
                  AI-assisted couple portrait is art-directed, refined and placed within
                  the world we have drawn for you.
                </p>
                <span className="studio-step__mark" aria-hidden="true">
                  <LotusMark />
                </span>
              </article>

              <article className="studio-step">
                <span className="studio-step__day caps">Day three</span>
                <span className="studio-step__number">03</span>
                <h3>The reveal</h3>
                <p>
                  You receive a private preview, share notes for up to three revisions,
                  then approve. We connect your domain if you wish and prepare every
                  family link for sending.
                </p>
                <span className="studio-step__mark" aria-hidden="true">
                  <LotusMark />
                </span>
              </article>
            </div>

            <div className="studio-process__note">
              <Icon name="star" size={14} />
              <p>
                The 72-hour clock begins after all content, imagery and the guest list
                are approved. Three revision rounds are included; additional rounds can be
                arranged with the atelier.
              </p>
            </div>
          </div>
        </section>

        <section className="studio-commission" aria-labelledby="commission-title">
          <div className="studio-commission__mandala" aria-hidden="true" />
          <CornerFlourish className="studio-commission__corner studio-commission__corner--tl" />
          <CornerFlourish className="studio-commission__corner studio-commission__corner--br" />
          <div className="studio-shell studio-commission__grid">
            <div className="studio-commission__copy">
              <p className="caps studio-kicker">A complete commission</p>
              <h2 className="studio-heading__script studio-heading__script--light" id="commission-title">
                Everything,
                <br />
                <em>considered.</em>
              </h2>
              <p>
                One invitation. Every detail. For couples who want their wedding to feel
                as considered online as it does in the room.
              </p>
              <div className="studio-commission__signature">
                <span aria-hidden="true">
                  <Monogram variant="light" />
                </span>
                <p>
                  <span className="caps">The Signature promise</span>
                  Made personally, held privately, delivered beautifully.
                </p>
              </div>
            </div>

            <div className="studio-commission__card">
              <div className="studio-commission__card-head">
                <span className="studio-commission__mark" aria-hidden="true">
                  <LotusMark />
                </span>
                <div>
                  <p className="caps">The Signature Collection</p>
                  <h3>Everything in Signature</h3>
                </div>
              </div>

              <ul className="studio-inclusions">
                <li>
                  <Icon name="check" size={14} />
                  Personalised guest links — up to 300 family links
                </li>
                <li>
                  <Icon name="check" size={14} />
                  AI-assisted couple illustration
                </li>
                <li>
                  <Icon name="check" size={14} />
                  RSVP dashboard and export
                </li>
                <li>
                  <Icon name="check" size={14} />
                  Custom-domain option (domain cost additional)
                </li>
                <li>
                  <Icon name="check" size={14} />
                  72-hour delivery · 3 revisions
                </li>
                {inclusions.map((item) => (
                  <li key={item}>
                    <Icon name="check" size={14} />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="studio-commission__actions">
                <a
                  className="btn btn--gold btn--full"
                  href={whatsappUrl(wedding.brand.phone, whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="whatsapp" size={16} />
                  <span>Begin your invitation</span>
                </a>
                <a className="studio-commission__email" href={emailHref}>
                  <Icon name="mail" size={15} />
                  <span>Or write to {wedding.brand.email}</span>
                </a>
              </div>

              <p className="studio-commission__fineprint">
                We accept a limited number of Signature commissions each month. A
                personal reply usually arrives within one working day.
              </p>
            </div>
          </div>
        </section>

        <section className="studio-contact" aria-labelledby="contact-title">
          <div className="studio-contact__sky" aria-hidden="true">
            <Starfield count={48} seed={88} />
            <Petals count={12} seed={17} />
            <span className="studio-contact__glow" />
          </div>
          <div className="studio-shell studio-contact__inner">
            <span className="studio-contact__mark" aria-hidden="true">
              <LotusMark />
            </span>
            <p className="caps studio-kicker">The first page</p>
            <h2 id="contact-title">
              Shall we begin
              <br />
              <em>your story?</em>
            </h2>
            <p>
              Tell us your names, your city and the date you are dreaming of. We will take
              it from there.
            </p>
            <div className="studio-actions studio-actions--center">
              <a
                className="btn btn--gold"
                href={whatsappUrl(wedding.brand.phone, whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="whatsapp" size={16} />
                <span>Speak with the atelier</span>
              </a>
              <a className="btn studio-btn--outline" href={emailHref}>
                <Icon name="mail" size={16} />
                <span>Write to us</span>
              </a>
            </div>
            <p className="studio-contact__phone">
              <a href={`tel:${wedding.brand.phone}`}>{wedding.brand.phoneDisplay}</a>
              <span aria-hidden="true">·</span>
              <a href={emailHref}>{wedding.brand.email}</a>
            </p>
          </div>
        </section>
      </main>

      <footer className="studio-footer">
        <div className="studio-shell studio-footer__inner">
          <div className="studio-footer__brand">
            <span aria-hidden="true">
              <LotusMark />
            </span>
            <p>
              <strong>Aayeji Weddings</strong>
              <small>An Aayeji Signature experience</small>
            </p>
          </div>

          <nav className="studio-footer__links" aria-label="Footer">
            <a href="/">Live invitation</a>
            <a href="/admin">RSVP atelier</a>
            <a href={wedding.brand.instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            <a href={emailHref}>Email</a>
          </nav>

          <p className="studio-footer__meta">
            Udaipur · {weddingDateParts.year} · Made with love
          </p>
        </div>
      </footer>
    </div>
  );
}
