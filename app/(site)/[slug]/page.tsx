import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Clock, IndianRupee, Smartphone } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { InvitationShowcase } from "@/components/home/invitation-showcase";
import { Process } from "@/components/home/process";
import { Pricing } from "@/components/home/pricing";
import { Faqs } from "@/components/home/faqs";
import { EnquirySection } from "@/components/home/enquiry-section";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { ArchMotif } from "@/components/ui/decor";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { landingPages, getLandingPage, occasionTitle } from "@/lib/landing-pages";
import { occasions } from "@/lib/occasions";
import { pageMetadata, graph, webPageNode, serviceNode, faqNode, breadcrumbNode } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return landingPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getLandingPage((await params).slug);
  if (!page) return {};
  return pageMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: `/${page.slug}`,
    keywords: page.keywords,
    absoluteTitle: true,
  });
}

export default async function LandingPage({ params }: Props) {
  const page = getLandingPage((await params).slug);
  // Unknown single-segment URLs land here too: send them to the brand 404.
  if (!page) notFound();

  const path = `/${page.slug}`;
  const crumbs: [string, string][] = [
    ["Home", "/"],
    [page.name, path],
  ];
  const madeToOrder = occasions.find((o) => o.id === page.occasionId)?.madeToOrder;
  const others = landingPages.filter((p) => p.slug !== page.slug);

  return (
    <>
      <JsonLd
        data={graph(
          webPageNode({ path, name: page.metaTitle, description: page.metaDescription, breadcrumb: true }),
          serviceNode({ path, name: page.name, description: page.lead }),
          breadcrumbNode(path, crumbs),
          faqNode(path, page.faqs)
        )}
      />
      <SiteHeader />
      <main id="main">
        <section className="relative overflow-hidden bg-ivory bg-grain">
          <ArchMotif className="pointer-events-none absolute left-1/2 top-[-20rem] h-[46rem] -translate-x-1/2 text-gold/20 sm:top-[-24rem] sm:h-[54rem]" />
          <Container className="relative py-14 sm:py-20 lg:py-24">
            <Breadcrumbs crumbs={crumbs} />
            <div className="mx-auto mt-8 max-w-3xl text-center">
              <p className="flex items-center justify-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-wine/80">
                <span aria-hidden="true" className="h-1.5 w-1.5 bg-gold" />
                {page.eyebrow}
              </p>
              <h1 className="mt-5 font-display text-[2.5rem] font-bold leading-[1.02] tracking-[-0.04em] text-deep sm:text-5xl lg:text-[4rem]">
                {page.h1}
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-ink/75 sm:text-lg">{page.lead}</p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <ButtonLink href="#enquire" size="lg">
                  Start my invitation
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href="/demo" variant="outline" size="lg">
                  See live demos
                </ButtonLink>
              </div>
              <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-ink/65">
                <li className="flex items-center gap-1.5">
                  <IndianRupee className="h-4 w-4 text-gold" aria-hidden="true" />
                  {madeToOrder ? "Made to order, from ₹999" : "From ₹999"}
                </li>
                <li className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-gold" aria-hidden="true" />
                  {madeToOrder ? "Timeline confirmed before booking" : "24–72 hour delivery"}
                </li>
                <li className="flex items-center gap-1.5">
                  <Smartphone className="h-4 w-4 text-gold" aria-hidden="true" />
                  Opens on any phone, no app
                </li>
              </ul>
            </div>
          </Container>
        </section>

        <section className="py-16 sm:py-20" aria-labelledby="included-heading">
          <Container>
            <h2
              id="included-heading"
              className="text-center font-display text-[2rem] font-semibold leading-[1.05] tracking-[-0.03em] text-deep sm:text-4xl"
            >
              What your {page.name.toLowerCase()} includes
            </h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {page.points.map((point) => (
                <article key={point.title} className="rounded-lg border border-line bg-paper p-5">
                  <h3 className="flex items-start gap-2 font-display text-[1.1rem] font-semibold leading-snug text-deep">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-sage" aria-hidden="true" />
                    {point.title}
                  </h3>
                  <p className="mt-2 pl-6 text-sm leading-relaxed text-ink/70">{point.text}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>

        <InvitationShowcase />
        <Process />
        <Pricing />
        <Faqs
          items={page.faqs}
          eyebrow={page.eyebrow}
          title={`${page.name} questions, answered.`}
          description="Straight answers about price, delivery and how guests open it."
        />

        <section className="py-14 sm:py-16" aria-labelledby="more-occasions-heading">
          <Container>
            <h2 id="more-occasions-heading" className="text-center font-display text-2xl font-semibold text-deep">
              Invitations for other occasions
            </h2>
            <ul className="mx-auto mt-6 flex max-w-4xl flex-wrap justify-center gap-2.5">
              {others.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/${p.slug}`}
                    className="inline-flex rounded-full border border-line bg-paper px-4 py-2 text-sm text-deep transition-colors hover:border-wine/40 hover:text-wine"
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/pricing"
                  className="inline-flex rounded-full border border-line bg-paper px-4 py-2 text-sm text-deep transition-colors hover:border-wine/40 hover:text-wine"
                >
                  Pricing
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="inline-flex rounded-full border border-line bg-paper px-4 py-2 text-sm text-deep transition-colors hover:border-wine/40 hover:text-wine"
                >
                  All FAQs
                </Link>
              </li>
            </ul>
          </Container>
        </section>

        <EnquirySection defaultOccasion={occasionTitle(page)} />
      </main>
      <SiteFooter />
    </>
  );
}
