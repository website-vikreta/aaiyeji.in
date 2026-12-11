import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { Nav } from "@/components/site/sections/nav";
import { Footer } from "@/components/site/sections/footer";
import { PageEnd } from "@/components/site/sections/page-end";
import { EnquiryDialog } from "@/components/site/enquiry-dialog";
import { BackToTop } from "@/components/site/back-to-top";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { ChooseDesign, Devices } from "@/components/site/design-grid";
import { demos, demoHref } from "@/lib/demos";
import { packages } from "@/lib/pricing";

// Every design in the gallery is built on the Signature package.
const signature = packages.find((p) => p.id === "signature")!;

type Props = { params: Promise<{ slug: string }> };

const find = (slug: string) => demos.find((d) => d.slug === slug);

export function generateStaticParams() {
  return demos.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const d = find((await params).slug);
  if (!d) return {};
  const title = `${d.kind === "client" ? d.couple : d.name}: ${d.culture} wedding invitation`;
  return {
    title,
    description: d.description,
    alternates: { canonical: `/designs/${d.slug}` },
    openGraph: { title, description: d.description, url: `/designs/${d.slug}` },
  };
}

/** One design, product-page style: the devices on the left, what it is and how to get it on the right. */
export default async function DesignPage({ params }: Props) {
  const d = find((await params).slug);
  if (!d) notFound();
  const client = d.kind === "client";

  return (
    <div className="studio">
      <SmoothScroll />
      <Nav base="/" />
      <main id="main" className="mx-auto max-w-6xl px-4 pb-24 pt-28 sm:px-5 sm:pt-32">
        <Link href="/demo" className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-soft transition-colors hover:text-ink">
          <ArrowLeft className="size-4" aria-hidden="true" /> All designs
        </Link>

        <div className="mt-6 grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div className="overflow-hidden rounded-[2rem] bg-lilac">
            <Devices d={d} />
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-coral">
              {client ? "Real wedding" : `${d.culture} wedding invitation`}
            </p>
            <h1 className="mt-3 font-display text-5xl font-medium leading-[1.02] tracking-[-0.04em] sm:text-6xl">
              {client ? d.couple : d.name}
            </h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-soft">{d.description}</p>

            <ul className="mt-6 grid max-w-md gap-2 text-sm">
              {[...d.features, d.lang].map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <Check className="size-4 shrink-0 text-coral" aria-hidden="true" /> {f}
                </li>
              ))}
            </ul>

            <p className="mt-8 text-sm text-ink-soft">
              {signature.name} · <span className="font-display text-2xl font-semibold text-ink">{signature.priceLabel}</span>
              {client && " · made to look like this one, with your names"}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-4">
              <ChooseDesign d={d} className="h-12 px-6" />
              <a href={demoHref(d)} target="_blank" rel="noopener" className="inline-flex h-12 items-center gap-1.5 rounded-full border border-ink/15 bg-white px-6 font-semibold transition-colors hover:border-ink">
                {client ? "Open invite" : "Live demo"} <ArrowUpRight className="size-4 text-coral" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </main>
      <PageEnd />
      <Footer base="/" />
      <EnquiryDialog />
      <BackToTop />
    </div>
  );
}
