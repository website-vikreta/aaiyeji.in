import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Nav } from "@/components/site/sections/nav";
import { Footer } from "@/components/site/sections/footer";
import { PageEnd } from "@/components/site/sections/page-end";
import { HowItWorks } from "@/components/site/sections/how";
import { EnquiryDialog } from "@/components/site/enquiry-dialog";
import { BackToTop } from "@/components/site/back-to-top";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { Container } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { getFaqs } from "@/lib/faqs";
import { deliveryNote, packages, signaturePrice } from "@/lib/pricing";
import { pageMetadata, graph, webPageNode, serviceNode, faqNode, breadcrumbNode } from "@/lib/seo";

const path = "/how-it-works";
const title = "How Aaiyeji Works | Get Your Digital Wedding Invite in 48–72 Hours";
const description =
  `Pick a handcrafted wedding invite design, share your details on WhatsApp, review your personalised draft the same day and share one link everywhere. From ${signaturePrice}.`;

export const metadata = pageMetadata({
  title,
  description,
  path,
  keywords: [
    "how digital wedding invitation works",
    "how to order wedding e-invite India",
    "custom wedding website process",
    "Aaiyeji delivery timeline",
  ],
  absoluteTitle: true,
});

const faqs = getFaqs(["delivery", "revisions", "how-guests-open", "what", "live-after"]);

const crumbs: [string, string][] = [
  ["Home", "/"],
  ["How it works", path],
];

const youShare = [
  "Couple names (plus parents' or hosts' names if formal)",
  "Celebration dates, ceremony timings and dress notes",
  "Venue addresses or Google Maps links",
  "Preferred language (English + regional on Signature & Royal)",
  "Photos & music track (Signature & Royal) or family list (Royal)",
];

const weDeliver = [
  "Mobile-first invitation link ready to open in any phone browser",
  "Rich WhatsApp preview card so forwards look warm and clear",
  "Tap-to-open Google Maps pins and live event countdown",
  "RSVP with guest count (Signature & Royal) + export (Royal)",
  "Hosted live through your celebration and 60 days after",
];

export default function HowItWorksPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageNode({ path, name: title, description, breadcrumb: true }),
          serviceNode({ path, name: "Custom digital invitation process", description }),
          breadcrumbNode(path, crumbs),
          faqNode(path, faqs)
        )}
      />
      <div className="studio">
        <SmoothScroll />
        <Nav base="/" />
        <main id="main">
          <section>
            <Container className="pb-12 pt-28 sm:pt-36">
              <Breadcrumbs crumbs={crumbs} />
              <div className="mx-auto mt-8 max-w-3xl text-center">
                <h1 className="font-display text-[2.5rem] font-medium leading-[1.02] tracking-[-0.04em] text-ink sm:text-5xl lg:text-[4rem]">
                  From your details to one WhatsApp link.
                </h1>
                <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-ink/75 sm:text-lg">
                  Pick a design you love, send us your names, functions and venue locations, review your first draft within hours, and share one clean link everywhere in 48 to 72 hours.
                </p>
              </div>
            </Container>
          </section>

          <HowItWorks showHeader={false} />

          {/* What to keep ready vs what Aaiyeji builds */}
          <section className="py-16 sm:py-24">
            <Container>
              <div className="mx-auto max-w-2xl text-center">
                <h2 className="font-display text-3xl font-medium tracking-[-0.03em] text-ink sm:text-5xl">
                  What to keep ready
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">
                  No confusing dashboard to set up yourself — share your details once and we craft the site for you.
                </p>
              </div>

              <div className="mt-10 grid gap-6 md:grid-cols-2">
                <div className="rounded-[1.75rem] border border-line bg-white p-7 sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-coral">Your checklist (10 min)</p>
                  <h3 className="mt-2 font-display text-2xl font-medium text-ink">What you share with us</h3>
                  <ul className="mt-5 space-y-3 text-sm text-ink/85">
                    {youShare.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-coral/10 text-coral">
                          <Check className="size-3" strokeWidth={2.5} aria-hidden="true" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-[1.75rem] border border-line bg-white p-7 sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-coral">Built &amp; tested for you</p>
                  <h3 className="mt-2 font-display text-2xl font-medium text-ink">What we deliver</h3>
                  <ul className="mt-5 space-y-3 text-sm text-ink/85">
                    {weDeliver.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-ink/10 text-ink">
                          <Check className="size-3" strokeWidth={2.5} aria-hidden="true" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Turnaround by package */}
              <div className="mt-8 rounded-[1.75rem] border border-line bg-white p-7 sm:p-8">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="font-display text-xl font-medium text-ink sm:text-2xl">Turnaround &amp; revisions by plan</h3>
                    <p className="mt-1 text-xs text-ink-soft sm:text-sm">{deliveryNote}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-sm font-semibold">
                    <Link href="/demo" className="inline-flex items-center gap-1 text-ink underline decoration-line underline-offset-4 hover:text-coral">
                      Browse designs <ArrowRight className="size-3.5" aria-hidden="true" />
                    </Link>
                    <Link href="/pricing" className="inline-flex items-center gap-1 text-coral underline decoration-coral/40 underline-offset-4 hover:decoration-coral">
                      Compare plans <ArrowRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {packages.map((p) => (
                    <div key={p.id} className={`rounded-2xl border p-4 ${p.featured ? "border-coral/35 bg-coral/[0.04]" : "border-line bg-cream/60"}`}>
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-display text-lg font-semibold text-ink">{p.name}</span>
                        <span className="text-sm font-semibold text-coral">{p.priceLabel}</span>
                      </div>
                      <p className="mt-1 text-xs text-ink-soft">
                        {p.deliveryHours} hr delivery · {p.revisions} revision{p.revisions > 1 ? "s" : ""} included
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Container>
          </section>

          <PageEnd faqs={{ items: faqs, title: "Process questions, answered.", description: "Timelines, edits and how sharing works." }} />
        </main>
        <Footer base="/" />
        <EnquiryDialog />
        <BackToTop />
      </div>
    </>
  );
}
