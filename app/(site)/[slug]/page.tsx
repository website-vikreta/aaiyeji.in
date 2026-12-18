import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Clock, IndianRupee, Smartphone } from "lucide-react";
import { Nav } from "@/components/site/sections/nav";
import { Footer } from "@/components/site/sections/footer";
import { PageEnd } from "@/components/site/sections/page-end";
import { Designs } from "@/components/site/sections/designs";
import { HowItWorks } from "@/components/site/sections/how";
import { Packages } from "@/components/site/sections/packages";
import { EnquiryDialog } from "@/components/site/enquiry-dialog";
import { BackToTop } from "@/components/site/back-to-top";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/site/ui";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { landingPages, getLandingPage } from "@/lib/landing-pages";
import { occasions } from "@/lib/occasions";
import { pageMetadata, graph, webPageNode, serviceNode, faqNode, breadcrumbNode } from "@/lib/seo";
import { signaturePrice } from "@/lib/pricing";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return landingPages.map((p) => ({ slug: p.slug }));
}

// Which enquiry-form occasion each page preselects.
const formOccasion: Record<string, string> = {
  wedding: "Wedding",
  engagement: "Engagement",
  housewarming: "Housewarming",
  naamkaran: "Naming ceremony",
  birthday: "Birthday",
};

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
      <div className="studio">
      <SmoothScroll />
      <Nav base="/" />
      <main id="main">
        <section className="relative overflow-hidden">
          <Container className="relative pb-14 pt-28 sm:pb-20 sm:pt-36">
            <Breadcrumbs crumbs={crumbs} />
            <div className="mx-auto mt-8 max-w-3xl text-center">
              <h1 className="font-display text-[2.5rem] font-medium leading-[1.02] tracking-[-0.04em] text-ink sm:text-5xl lg:text-[4rem]">
                {page.h1}
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-ink/75 sm:text-lg">{page.lead}</p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <ButtonLink href="#enquire">Start my invitation</ButtonLink>
                <ButtonLink href="/demo" variant="outline">
                  See live demos
                </ButtonLink>
              </div>
              <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-ink/65">
                <li className="flex items-center gap-1.5">
                  <IndianRupee className="h-4 w-4 text-gold" aria-hidden="true" />
                  {madeToOrder ? `Made to order, from ${signaturePrice}` : `From ${signaturePrice}`}
                </li>
                <li className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-gold" aria-hidden="true" />
                  {madeToOrder ? "Timeline confirmed before booking" : "48–72 hour delivery"}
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
              className="text-center font-display text-[2rem] font-medium leading-[1.05] tracking-[-0.03em] text-ink sm:text-5xl"
            >
              What your {page.name.toLowerCase()} includes
            </h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {page.points.map((point) => (
                <article key={point.title} className="rounded-[1.5rem] border border-line bg-white p-6">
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

        <Designs initialFilter={page.culture} />
        <Packages />
        <HowItWorks />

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
                  href="/wedding-invite-wording"
                  className="inline-flex rounded-full border border-line bg-paper px-4 py-2 text-sm text-deep transition-colors hover:border-wine/40 hover:text-wine"
                >
                  Invite wording
                </Link>
              </li>
              <li>
                <Link
                  href="/guides"
                  className="inline-flex rounded-full border border-line bg-paper px-4 py-2 text-sm text-deep transition-colors hover:border-wine/40 hover:text-wine"
                >
                  Guides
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

        <PageEnd
          occasion={formOccasion[page.occasionId] ?? "Other"}
          faqs={{ items: page.faqs, title: `${page.name} questions, answered.`, description: "Straight answers about price, delivery and how guests open it." }}
        />
      </main>
      <Footer base="/" />
      <EnquiryDialog />
      <BackToTop />
      </div>
    </>
  );
}
