import { InlinePill, ButtonLink } from "@/components/site/ui";
import { Reveal } from "@/components/site/reveal";
import { ContactRings } from "@/components/site/contact-rings";
import { byId } from "@/lib/invites";
import { email, whatsappHref } from "@/lib/site";
import { EnquiryForm } from "./enquiry-form";

export function Statement() {
  return (
    <Reveal className="mx-auto max-w-3xl px-5 py-24 text-center sm:py-32">
      <h2 data-reveal className="font-display text-4xl font-medium leading-[1.05] tracking-[-0.03em] sm:text-6xl">
        The only invitation your family will need
      </h2>
      <p data-reveal data-delay="0.1" className="mx-auto mt-5 max-w-lg text-ink-soft">
        Printed cards get lost and video invites are over in thirty seconds. Yours lives on one link: every function, every venue, every RSVP.
      </p>
      <div data-reveal data-delay="0.2" className="mt-8">
        <ButtonLink href={whatsappHref()}>Start on WhatsApp</ButtonLink>
      </div>
    </Reveal>
  );
}

export function Contact({ occasion }: { occasion?: string } = {}) {
  return (
    <section id="contact" className="relative overflow-hidden bg-cream px-5 pb-24 pt-52 sm:pt-64 lg:pb-80 lg:pt-32">
      <ContactRings />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <Reveal className="text-center lg:text-left">
          <h2 data-reveal className="font-display text-[2.6rem] font-medium leading-[1.02] tracking-[-0.04em] sm:text-6xl">
            Ready to say <InlinePill invite={byId("marigold-haldi")} tilt={6} />
            <br />
            you&apos;re invited?
          </h2>
          <p data-reveal data-delay="0.1" className="mx-auto mt-6 max-w-md text-ink-soft lg:mx-0">
            Tell us a little about your celebration. We reply on WhatsApp with ideas and a clear quote, not a sales script.
          </p>
          <ol data-reveal data-delay="0.2" className="mx-auto mt-8 max-w-sm space-y-4 text-left lg:mx-0">
            {[
              ["Share the details", "Names, dates, functions and the design you like."],
              ["See your first draft", "Your invitation, with your words and your language."],
              ["Send one link", "Share it in every family group. RSVPs come to you."],
            ].map(([t, d], i) => (
              <li key={t} className="flex gap-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-ink font-display text-sm font-semibold text-white">{i + 1}</span>
                <span>
                  <span className="block font-semibold">{t}</span>
                  <span className="text-sm text-ink-soft">{d}</span>
                </span>
              </li>
            ))}
          </ol>
          {email && (
            <p data-reveal data-delay="0.3" className="mt-8 text-sm text-ink-soft">
              Prefer email?{" "}
              <a href={`mailto:${email}`} className="font-semibold text-ink underline decoration-coral underline-offset-4">
                {email}
              </a>
            </p>
          )}
        </Reveal>
        <Reveal>
          <div data-reveal="up" data-delay="0.15">
            <EnquiryForm id="enquire" occasion={occasion} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
