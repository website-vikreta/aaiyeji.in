import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  Globe2,
  MapPin,
  Sparkles,
} from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink, buttonClasses } from "@/components/ui/button";
import { MiniInvite } from "@/components/ui/mini-invite";
import { Reveal } from "@/components/ui/reveal";
import { ArchMotif } from "@/components/ui/decor";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { DemoLinkBuilder } from "@/components/demo/demo-link-builder";
import { clientSites, rutikaSite, templateDemoSites } from "@/lib/demo-library";
import { hasWhatsApp, whatsappLink } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Demo library: open a real invitation",
  description:
    "Open live Aaiyeji invitations: the Heritage, Garden and Modern styles, a real client wedding site and forty-three themed demos. Real pages, one beautiful link.",
  alternates: { canonical: "/demo" },
  openGraph: {
    title: "Aaiyeji demo library: open a real invitation",
    description:
      "Forty-seven live invitation experiences built by Aaiyeji. Open a demo, tap through the pages, and see how your story could feel.",
    url: "/demo",
  },
};

const previewBg: Record<string, string> = {
  royal: "bg-night",
  floral: "bg-blush/60",
  minimal: "bg-ivory-dim",
};

export default function DemoLibraryPage() {
  const wa = whatsappLink("Namaste Aaiyeji! I saw the demo library and I’d like to create an invitation.");

  return (
    <>
      <SiteHeader />
      <main id="main">
        {/* Hero */}
        <section className="relative overflow-hidden bg-ivory bg-grain">
          <ArchMotif className="pointer-events-none absolute left-1/2 top-[-20rem] h-[46rem] -translate-x-1/2 text-gold/20 sm:top-[-24rem] sm:h-[54rem]" />
          <Container className="relative py-16 sm:py-20 lg:py-28">
            <div className="mx-auto max-w-3xl text-center">
              <p className="flex items-center justify-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-wine/80">
                <span aria-hidden="true" className="h-1.5 w-1.5 bg-gold" />
                Aaiyeji · Demo library
              </p>
              <h1 className="mt-5 font-display text-[2.9rem] font-bold leading-[0.98] tracking-[-0.04em] text-deep sm:text-6xl lg:text-[4.5rem]">
                Step inside the <em className="italic text-wine">celebration.</em>
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-ink/70 sm:text-base">
                Forty-seven live invitation websites: three signature styles, one real client
                celebration and forty-three themed prototypes. Open any demo, tap through the pages,
                and see how your own story could feel.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:items-center">
                <ButtonLink href="#collection" size="lg">
                  Browse the collection
                  <ArrowDown className="h-4.5 w-4.5" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href="#your-link" variant="outline" size="lg">
                  See how personal links work
                </ButtonLink>
              </div>
              <ul className="mx-auto mt-10 flex max-w-2xl flex-wrap justify-center gap-x-6 gap-y-2.5 border-t border-line pt-6 text-[12px] font-medium text-ink/65">
                <li className="flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  47 live experiences
                </li>
                <li className="flex items-center gap-1.5">
                  <Globe2 className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  English + regional languages
                </li>
                <li className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  Real pages, not screenshots
                </li>
              </ul>
            </div>
          </Container>
        </section>

        {/* Featured client site */}
        <section className="on-dark bg-deep py-16 text-ivory sm:py-24">
          <Container>
            <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
              <Reveal className="min-w-0">
                <figure className="overflow-hidden rounded-2xl border border-gold/30 shadow-[0_28px_70px_rgba(0,0,0,0.35)]">
                  <div className="relative">
                    <Image
                      src={rutikaSite.image}
                      alt={rutikaSite.imageAlt}
                      width={1280}
                      height={720}
                      sizes="(min-width: 1024px) 56vw, 100vw"
                      className="h-auto w-full"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-deep/85 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-soft backdrop-blur-sm">
                      Featured · Live client invitation
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-px bg-gold/20">
                    {rutikaSite.gallery.map((image) => (
                      <Image
                        key={image.src}
                        src={image.src}
                        alt={image.alt}
                        width={720}
                        height={720}
                        sizes="(min-width: 1024px) 18vw, 33vw"
                        className="aspect-square h-full w-full object-cover"
                      />
                    ))}
                  </div>
                </figure>
              </Reveal>

              <Reveal delay={90} className="min-w-0">
                <div>
                  <p className="flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-soft">
                    <span aria-hidden="true" className="h-1.5 w-1.5 bg-gold" />
                    Featured invitation
                  </p>
                  <p className="mt-5 font-accent text-xl italic text-ivory/65">
                    {rutikaSite.styleName} · {rutikaSite.dateLabel}
                  </p>
                  <h2 className="mt-1 font-display text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.03em] sm:text-5xl lg:text-[3.6rem]">
                    Rutika <em className="italic text-gold-soft">&</em> Abhishek
                  </h2>
                  <p className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-ivory/70">
                    <MapPin className="h-4 w-4 text-gold-soft" aria-hidden="true" />
                    {rutikaSite.venue}
                  </p>
                  <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-ivory/75">
                    {rutikaSite.description}
                  </p>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {rutikaSite.features.map((feature) => (
                      <li
                        key={feature}
                        className="rounded-full border border-gold/30 bg-gold/10 px-3 py-1.5 text-[11px] font-medium text-gold-soft"
                      >
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <a href={rutikaSite.href} className={buttonClasses("light", "lg")}>
                      Open the English invitation
                      <ArrowUpRight className="h-4.5 w-4.5" aria-hidden="true" />
                    </a>
                    <a
                      href={rutikaSite.marathiHref}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-ivory/30 px-7 py-3.5 font-devanagari text-[15px] font-semibold text-ivory transition-colors hover:border-ivory hover:bg-ivory hover:text-deep"
                    >
                      मराठीत उघडा
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>

                  <p className="mt-6 break-all font-mono text-[11px] text-gold-soft/80 sm:text-xs">
                    {rutikaSite.pathLabel}
                  </p>
                </div>
              </Reveal>
            </div>
          </Container>
        </section>

        {/* Prototype client collection */}
        <section id="clients" className="bg-ivory-dim/60 py-16 sm:py-24">
          <Container>
            <SectionHeading
              eyebrow="The prototype collection"
              title="Forty-three more celebrations. Forty-three personal links."
              description="Each of these is a complete invitation experience, built from a distinct theme and served at its own client-style link. Open one and explore the full experience."
            />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {clientSites.map((site, index) => (
                <Reveal key={site.slug} delay={index * 60} className="h-full min-w-0">
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-paper transition-all duration-300 hover:-translate-y-1 hover:border-wine/30 hover:shadow-[0_18px_44px_rgba(53,24,36,0.12)]">
                    <div className="relative aspect-[4/3] overflow-hidden border-b border-line/70">
                      <Image
                        src={site.image}
                        alt={site.imageAlt}
                        width={1200}
                        height={900}
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute left-4 top-4 rounded-full bg-deep/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-soft backdrop-blur-sm">
                        Client invitation
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                        <h3 className="font-display text-[1.4rem] font-semibold tracking-[-0.02em] text-deep">
                          {site.styleName}
                        </h3>
                        <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-ink/45">
                          {site.languages}
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-medium text-wine">{site.couple}</p>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/70">
                        {site.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-ink/55">
                        <span className="inline-flex items-center gap-1.5">
                          <CalendarDays className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                          {site.dateLabel}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                          {site.venue}
                        </span>
                      </div>

                      <ul className="mt-4 flex flex-wrap gap-1.5">
                        {site.features.map((feature) => (
                          <li
                            key={feature}
                            className="rounded-full bg-blush/60 px-2.5 py-1 text-[10px] font-medium text-wine/80"
                          >
                            {feature}
                          </li>
                        ))}
                      </ul>

                      <p className="mt-4 break-all font-mono text-[10px] leading-relaxed text-ink/45">
                        {site.pathLabel}
                      </p>
                      <ButtonLink
                        href={site.href}
                        variant="outline"
                        size="sm"
                        className="mt-5 w-full group-hover:border-wine group-hover:bg-wine group-hover:text-ivory"
                      >
                        Open live invitation
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </ButtonLink>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
            <p className="mt-8 text-center text-sm text-ink/55">
              All prototype names, venues and dates are fictional, apart from Ragi &amp;
              Saurabh&apos;s live preview. Each link is a real, working invitation page.
            </p>
          </Container>
        </section>

        {/* Signature collection */}
        <section id="collection" className="py-16 sm:py-24">
          <Container>
            <SectionHeading
              eyebrow="The signature collection"
              title="Three styles. One thoughtful studio."
              description="Each demo is a complete, working invitation page, not a static screenshot. Open one and explore the family welcome, timeline, venue, RSVP and sharing."
            />
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {templateDemoSites.map((demo, index) => (
                <Reveal key={demo.slug} delay={index * 90} className="h-full min-w-0">
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-paper transition-all duration-300 hover:-translate-y-1 hover:border-wine/30 hover:shadow-[0_18px_44px_rgba(53,24,36,0.12)]">
                    <div
                      className={cn(
                        "relative border-b border-line/70 px-7 py-8",
                        previewBg[demo.theme]
                      )}
                    >
                      <span className="absolute left-4 top-4 rounded-full bg-paper/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-wine">
                        {demo.badge}
                      </span>
                      <MiniInvite
                        variant={demo.theme}
                        className="mx-auto w-full max-w-[15rem] transition-transform duration-300 group-hover:-translate-y-1"
                      />
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                        <h3 className="font-display text-[1.4rem] font-semibold tracking-[-0.02em] text-deep">
                          {demo.styleName}
                        </h3>
                        <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-ink/45">
                          {demo.languages}
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-medium text-wine">{demo.couple}</p>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/70">
                        {demo.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-ink/55">
                        <span className="inline-flex items-center gap-1.5">
                          <CalendarDays className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                          {demo.dateLabel}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                          {demo.venue}
                        </span>
                      </div>

                      <ul className="mt-4 flex flex-wrap gap-1.5">
                        {demo.features.map((feature) => (
                          <li
                            key={feature}
                            className="rounded-full bg-blush/60 px-2.5 py-1 text-[10px] font-medium text-wine/80"
                          >
                            {feature}
                          </li>
                        ))}
                      </ul>

                      <ButtonLink
                        href={demo.href}
                        variant="outline"
                        size="sm"
                        className="mt-6 w-full group-hover:border-wine group-hover:bg-wine group-hover:text-ivory"
                      >
                        Open live demo
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </ButtonLink>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
            <p className="mt-8 text-center text-sm text-ink/55">
              Every signature demo is a real, working invitation page. All names, venues and
              dates are fictional.
            </p>
          </Container>
        </section>

        {/* Personal link builder */}
        <section id="your-link" className="bg-blush/45 bg-grain py-16 sm:py-24">
          <Container className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
            <div>
              <SectionHeading
                align="left"
                eyebrow="Personal links"
                title="One link, named just for them."
                description="Every client invitation lives at its own Aaiyeji address, built from the couple’s names and the occasion. It is the link you share on WhatsApp, and the first thing guests see."
              />
              <div className="mt-7 rounded-xl border border-line bg-paper p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/50">
                  The convention
                </p>
                <p className="mt-2 break-all font-mono text-[13px] leading-relaxed text-deep sm:text-sm">
                  aaiyeji.in/<span className="text-wine">to-{"{bride}"}-{"{groom}"}-{"{event}"}</span>
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">
                  For Rutika &amp; Abhishek&apos;s wedding:{" "}
                  <a
                    href={rutikaSite.href}
                    className="font-medium text-wine underline-offset-4 hover:underline"
                  >
                    {rutikaSite.pathLabel}
                  </a>
                </p>
              </div>
            </div>
            <Reveal delay={90} className="min-w-0">
              <DemoLinkBuilder />
            </Reveal>
          </Container>
        </section>

        {/* Closing CTA */}
        <section className="py-16 sm:py-24">
          <Container>
            <div className="on-dark relative overflow-hidden rounded-2xl bg-deep px-6 py-12 text-center text-ivory sm:px-12 sm:py-16">
              <ArchMotif className="pointer-events-none absolute left-1/2 top-[-6rem] h-[30rem] -translate-x-1/2 text-gold/15" />
              <div className="relative mx-auto max-w-2xl">
                <p className="flex items-center justify-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-soft">
                  <span aria-hidden="true" className="h-1.5 w-1.5 bg-gold" />
                  Your turn
                </p>
                <h2 className="mt-4 font-display text-[2rem] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-4xl md:text-[3rem]">
                  Your names could be the next <em className="italic text-gold-soft">invitation.</em>
                </h2>
                <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-ivory/75">
                  Tell us about your celebration. We’ll suggest a style, a timeline and a quote,
                  before you commit to anything.
                </p>
                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:items-center">
                  <ButtonLink href="/#enquire" variant="light" size="lg">
                    Create your invitation
                    <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
                  </ButtonLink>
                  {hasWhatsApp && wa ? (
                    <a
                      href={wa}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-ivory/30 px-7 py-3.5 text-[15px] font-semibold text-ivory transition-colors hover:border-ivory hover:bg-ivory hover:text-deep"
                    >
                      <WhatsAppIcon className="h-4.5 w-4.5 text-[#25D366]" />
                      Chat on WhatsApp
                    </a>
                  ) : null}
                </div>
                <p className="mt-6 text-xs text-ivory/50">
                  From ₹999 · Delivery in 24–72 hours after details are confirmed.
                </p>
              </div>
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
