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
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { demos, demoHref, demoTier } from "@/lib/demos";
import { packages } from "@/lib/pricing";
import { getLandingPageForCulture } from "@/lib/landing-pages";
import { pageMetadata, graph, webPageNode, serviceNode, breadcrumbNode } from "@/lib/seo";
import { invitationDemos, getInvitationDemo } from "@/lib/invitation-demos";
import { InvitationPage } from "@/components/invitation/invitation-page";
import { getCaseStudy } from "@/lib/case-studies";

const pkgForDemo = (d: (typeof demos)[number]) => packages.find((p) => p.id === demoTier(d)) ?? packages[0];

type Props = { params: Promise<{ slug: string }> };

const find = (slug: string) => demos.find((d) => d.slug === slug);

// /demo/<slug> serves both the design pages and the older sample invites (royal, floral, minimal).
export function generateStaticParams() {
  return [...demos.map((d) => ({ slug: d.slug })), ...invitationDemos.map((d) => ({ slug: d.slug }))];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const d = find(slug);
  if (!d) {
    const demo = getInvitationDemo(slug);
    if (!demo) return {};
    return {
      title: demo.seo.title,
      description: demo.seo.description,
      alternates: { canonical: `/demo/${demo.slug}` },
      // Sample content with fictional people: out of search results, still shareable.
      robots: { index: false, follow: true },
      openGraph: { title: `${demo.seo.title} · Aaiyeji sample invitation`, description: demo.seo.description, url: `/demo/${demo.slug}` },
    };
  }
  const label = d.kind === "client" ? d.couple : d.name;
  const title = `${label}: ${d.culture} Digital Wedding Invite (${d.lang})`;
  const pkg = pkgForDemo(d);
  return pageMetadata({
    title,
    description: `${d.description} Available in ${d.lang} from ${pkg.priceLabel}, ready in ${pkg.deliveryHours} hours on WhatsApp.`,
    path: `/demo/${d.slug}`,
    keywords: [
      `${d.culture.toLowerCase()} wedding invitation`,
      `${d.culture.toLowerCase()} wedding e-invite`,
      "digital wedding invitation website",
      "WhatsApp wedding invite",
      d.name,
    ],
  });
}

/** One design, product-page style: the devices on the left, what it is and how to get it on the right. */
export default async function DesignPage({ params }: Props) {
  const { slug } = await params;
  const d = find(slug);
  if (!d) {
    const demo = getInvitationDemo(slug);
    if (!demo) notFound();
    return <InvitationPage demo={demo} />;
  }
  const client = d.kind === "client";
  const label = client ? d.couple : d.name;
  const pkg = pkgForDemo(d);
  const path = `/demo/${d.slug}`;
  const crumbs: [string, string][] = [
    ["Home", "/"],
    ["Designs", "/demo"],
    [label, path],
  ];
  const culturePage = getLandingPageForCulture(d.culture);

  return (
    <>
      <JsonLd
        data={graph(
          webPageNode({ path, name: `${label}: ${d.culture} wedding invitation`, description: d.description, breadcrumb: true }),
          serviceNode({ path, name: `${label} (${d.culture} wedding invitation website)`, description: d.description }),
          breadcrumbNode(path, crumbs)
        )}
      />
      <div className="studio">
        <SmoothScroll />
        <Nav base="/" />
        <main id="main" className="mx-auto max-w-6xl px-5 pb-24 pt-28 sm:pt-36">
          <div className="space-y-4">
            <Breadcrumbs crumbs={crumbs} />
            <Link href="/demo" className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-soft transition-colors hover:text-ink">
              <ArrowLeft className="size-4" aria-hidden="true" /> All designs
            </Link>
          </div>

          <div className="mt-6 grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <div className="overflow-hidden rounded-[2rem] bg-lilac">
              <Devices d={d} />
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-coral">
                {d.culture} wedding invitation · {d.lang}
              </p>
              <h1 className="mt-3 font-display text-5xl font-medium leading-[1.02] tracking-[-0.04em] sm:text-6xl">
                {label}
              </h1>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-soft">{d.description}</p>

              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Included sections">
                {d.features.map((f) => (
                  <li key={f} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-ink">
                    <Check className="size-3.5 text-sage" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>

              <p className="mt-8 text-sm text-ink-soft">
                {pkg.name} · <span className="font-display text-2xl font-semibold text-ink">{pkg.priceLabel}</span> · ready in {pkg.deliveryHours} hours
                {client && " · made to look like this one, with your names"}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-4">
                <ChooseDesign d={d} className="h-12 px-6" />
                <a href={demoHref(d)} target="_blank" rel="noopener" className="inline-flex h-12 items-center gap-1.5 rounded-full border border-ink/15 bg-white px-6 font-semibold transition-colors hover:border-ink">
                  {client ? "Open invite" : "Live demo"} <ArrowUpRight className="size-4 text-coral" aria-hidden="true" />
                </a>
              </div>

              <p className="mt-6 text-sm text-ink-soft">
                Explore{" "}
                {culturePage ? (
                  <Link href={`/${culturePage.slug}`} className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-coral">
                    {culturePage.name.toLowerCase()}s
                  </Link>
                ) : (
                  <Link href="/wedding-invitation-website" className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-coral">
                    wedding invitation websites
                  </Link>
                )}
                {getCaseStudy(d.slug) && (
                  <>
                    {" · "}
                    <Link href={`/case-studies/${d.slug}`} className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-coral">
                      Read their story
                    </Link>
                  </>
                )}
                {" · "}
                <Link href="/pricing" className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-coral">
                  Compare all packages
                </Link>
              </p>
            </div>
          </div>
        </main>
        <PageEnd />
        <Footer base="/" />
        <EnquiryDialog />
        <BackToTop />
      </div>
    </>
  );
}
