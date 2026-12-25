import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Nav } from "@/components/site/sections/nav";
import { Footer } from "@/components/site/sections/footer";
import { PageEnd } from "@/components/site/sections/page-end";
import { EnquiryDialog } from "@/components/site/enquiry-dialog";
import { BackToTop } from "@/components/site/back-to-top";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { Devices } from "@/components/site/design-grid";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { caseStudies } from "@/lib/case-studies";
import { pageMetadata, graph, webPageNode, breadcrumbNode } from "@/lib/seo";

const title = "Case Studies: Real Weddings We Made Invitations For";
const description = `${caseStudies.length} real couples, their wedding invitation websites, and what we built for each: design, languages, functions and RSVP.`;
const crumbs: [string, string][] = [
  ["Home", "/"],
  ["Case studies", "/case-studies"],
];

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: "/case-studies",
  keywords: ["wedding invitation website examples", "real digital wedding invites", "Aaiyeji case studies", "WhatsApp wedding invite examples"],
});

export default function CaseStudiesPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageNode({ path: "/case-studies", name: title, description, type: "CollectionPage", breadcrumb: true }),
          breadcrumbNode("/case-studies", crumbs)
        )}
      />
      <div className="studio">
        <SmoothScroll />
        <Nav base="/" />
        <main id="main" className="mx-auto max-w-6xl px-5 pb-24 pt-28 sm:pt-36">
          <Breadcrumbs crumbs={crumbs} />
          <h1 className="mt-6 max-w-3xl font-display text-5xl font-medium leading-[1.02] tracking-[-0.04em] sm:text-6xl">
            Real weddings, real invitations.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">
            Couples who sent their wedding on an Aaiyeji link: what they wanted, what we built, and how it went.
          </p>

          <ul className="mt-12 grid gap-6 lg:grid-cols-2">
            {caseStudies.map(({ slug, demo, reel }) => (
              <li key={slug}>
                <Link
                  href={`/case-studies/${slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-line bg-white transition-colors hover:border-ink/30"
                >
                  <div className="bg-lilac">
                    <Devices d={demo} />
                  </div>
                  <div className="flex flex-1 flex-col gap-3 p-6 sm:p-8">
                    <p className="text-sm font-semibold uppercase tracking-[0.14em] text-coral">
                      {demo.culture} wedding · {demo.lang}
                    </p>
                    <h2 className="font-display text-3xl font-medium tracking-[-0.03em]">{demo.couple}</h2>
                    {reel?.relation && (
                      <p className="inline-flex items-center gap-1.5 text-sm text-ink-soft">
                        <MapPin className="size-4" aria-hidden="true" /> {reel.relation}
                      </p>
                    )}
                    <p className="leading-relaxed text-ink-soft">{demo.description}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-2 font-semibold">
                      Read the story <ArrowUpRight className="size-4 text-coral transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </main>
        <PageEnd />
        <Footer base="/" />
        <EnquiryDialog />
        <BackToTop />
      </div>
    </>
  );
}
