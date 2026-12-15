import type { Metadata } from "next";
import { ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import { Nav } from "@/components/site/sections/nav";
import { Footer } from "@/components/site/sections/footer";
import { EnquiryDialog } from "@/components/site/enquiry-dialog";
import { BackToTop } from "@/components/site/back-to-top";
import { DesignGrid } from "@/components/site/design-grid";
import { PageEnd } from "@/components/site/sections/page-end";
import { DesignsHero } from "@/components/site/designs-hero";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { Reveal } from "@/components/site/reveal";
import { JsonLd } from "@/components/seo/json-ld";
import { demos, featuredClient as c } from "@/lib/demos";
import { pageMetadata, graph, webPageNode, breadcrumbNode } from "@/lib/seo";

const demoTitle = "Wedding E-Invite Designs: Open a Live Invitation";
const demoDescription = `Open ${demos.length} live Aaiyeji wedding invitation websites: Marathi, Rajasthani, Tamil, Punjabi and Gujarati designs in English, Marathi and Hindi. Pick one and we'll make it yours.`;

export const metadata: Metadata = pageMetadata({
  title: demoTitle,
  description: demoDescription,
  path: "/demo",
  keywords: [
    "indian wedding e invite",
    "wedding e invite template",
    "whatsapp wedding invite template",
    "marathi wedding invite template",
    "digital wedding invitation designs",
    "Aaiyeji demos",
  ],
});

/* eslint-disable @next/next/no-img-element -- local, pre-sized photos */
export default function DesignsPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageNode({ path: "/demo", name: demoTitle, description: demoDescription, type: "CollectionPage", breadcrumb: true }),
          breadcrumbNode("/demo", [
            ["Home", "/"],
            ["Designs", "/demo"],
          ])
        )}
      />
      <div className="studio">
      <SmoothScroll />
      <Nav base="/" />
      <main id="main">
        <DesignsHero />

        <section
          aria-labelledby="real-title"
          className="mx-auto max-w-6xl px-4 sm:px-5"
        >
          <Reveal>
            <div
              data-reveal="scale"
              className="grid items-center gap-10 overflow-hidden rounded-[2rem] bg-plum p-4 text-white sm:p-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:p-8"
            >
              <figure className="overflow-hidden rounded-[1.5rem]">
                <img
                  src={c.cover.src}
                  alt={c.cover.alt}
                  width={1280}
                  height={720}
                  className="aspect-[16/9] w-full object-cover"
                />
                <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                  {c.gallery.map((g) => (
                    <img
                      key={g.src}
                      src={g.src}
                      alt={g.alt}
                      width={720}
                      height={720}
                      loading="lazy"
                      className="aspect-square w-full object-cover"
                    />
                  ))}
                </div>
              </figure>
              <div className="px-3 pb-6 sm:px-4 lg:px-0 lg:pb-0 lg:pr-6">
                <h2
                  id="real-title"
                  className="font-display text-4xl font-medium tracking-[-0.03em] sm:text-5xl"
                >
                  {c.couple}
                </h2>
                <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-white/75">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays
                      className="size-4 text-marigold"
                      aria-hidden="true"
                    />{" "}
                    {c.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin
                      className="size-4 text-marigold"
                      aria-hidden="true"
                    />{" "}
                    {c.venue}
                  </span>
                </p>
                <p className="mt-5 max-w-md leading-relaxed text-white/80">
                  {c.description}
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={c.en}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-cream px-6 text-sm font-semibold text-ink transition-colors duration-300 hover:bg-marigold"
                  >
                    Open in English{" "}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                  <a
                    href={c.mr}
                    target="_blank"
                    rel="noopener"
                    lang="mr"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/30 px-6 font-deva text-sm font-semibold transition-colors duration-300 hover:border-white hover:bg-white hover:text-ink"
                  >
                    मराठीत उघडा{" "}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        <section
          aria-labelledby="all-title"
          className="mx-auto max-w-6xl px-5 py-24 sm:py-32"
        >
          <Reveal className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2
              data-reveal
              id="all-title"
              className="font-display text-4xl font-medium tracking-[-0.03em] sm:text-6xl"
            >
              Every design
            </h2>
            <p data-reveal data-delay="0.1" className="max-w-sm text-ink-soft">
              Demo names, dates and venues are made up. Every link is a real,
              working invitation.
            </p>
          </Reveal>
          <DesignGrid />
        </section>

        <PageEnd />
      </main>
      <Footer base="/" />
      <EnquiryDialog />
      <BackToTop />
      </div>
    </>
  );
}
