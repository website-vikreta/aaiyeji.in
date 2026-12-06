import Link from "next/link";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Pricing } from "@/components/home/pricing";
import { Faqs } from "@/components/home/faqs";
import { EnquirySection } from "@/components/home/enquiry-section";
import { Container } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { getFaqs, type Faq } from "@/lib/faqs";
import { packages, taxNote } from "@/lib/pricing";
import { landingPages } from "@/lib/landing-pages";
import { occasions } from "@/lib/occasions";
import { pageMetadata, graph, webPageNode, serviceNode, faqNode, breadcrumbNode } from "@/lib/seo";

const path = "/pricing";
const title = "Digital Invitation Price in India | Packages from ₹999";
const description =
  "Aaiyeji invitation website prices: Essential ₹999 (24 hours), Signature ₹1,999 (48 hours) and Royal ₹3,999 (72 hours). See what each package includes and every add-on.";

export const metadata = pageMetadata({
  title,
  description,
  path,
  keywords: [
    "digital invitation price",
    "wedding invitation website cost India",
    "e-invite price",
    "online wedding card price",
    "Aaiyeji packages",
  ],
  absoluteTitle: true,
});

// One sentence per package, generated from lib/pricing.ts so it can never drift.
const lead = `Aaiyeji invitation websites cost ${packages
  .map((p) => `${p.priceLabel} (${p.name}, delivered in ${p.deliveryHours} hours)`)
  .join(", ")
  .replace(/, ([^,]*)$/, " or $1")}. Every package is one personalised link you share on WhatsApp.`;

const pricingFaqs: Faq[] = [
  { id: "taxes", q: "Are taxes included in the price?", a: taxNote },
  ...getFaqs(["delivery", "revisions", "family-links", "live-after"]),
];

const crumbs: [string, string][] = [
  ["Home", "/"],
  ["Pricing", path],
];

const madeToOrderPages = landingPages.filter(
  (p) => occasions.find((o) => o.id === p.occasionId)?.madeToOrder
);

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageNode({ path, name: title, description, breadcrumb: true }),
          serviceNode({ path, name: "Digital invitation website packages", description: lead }),
          breadcrumbNode(path, crumbs),
          faqNode(path, pricingFaqs)
        )}
      />
      <SiteHeader />
      <main id="main">
        <section className="bg-ivory bg-grain">
          <Container className="py-14 sm:py-20">
            <Breadcrumbs crumbs={crumbs} />
            <div className="mx-auto mt-8 max-w-3xl text-center">
              <h1 className="font-display text-[2.5rem] font-bold leading-[1.02] tracking-[-0.04em] text-deep sm:text-5xl lg:text-[4rem]">
                Digital invitation pricing
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-ink/75 sm:text-lg">{lead}</p>
              <p className="mt-4 text-sm leading-relaxed text-ink/60">
                {madeToOrderPages.map((p, i) => (
                  <span key={p.slug}>
                    {i > 0 ? (i === madeToOrderPages.length - 1 ? " and " : ", ") : null}
                    <Link href={`/${p.slug}`} className="font-medium text-wine underline-offset-4 hover:underline">
                      {i === 0
                        ? p.name.replace(/ invitation$/, "")
                        : p.name.replace(/ invitation$/, "").toLowerCase()}
                    </Link>
                  </span>
                ))}{" "}
                invitations are made to order: we confirm the price before you book.
              </p>
            </div>
          </Container>
        </section>
        <Pricing />
        <Faqs
          items={pricingFaqs}
          eyebrow="Pricing"
          title="Pricing questions, answered."
          description="What is included, what costs extra, and when."
        />
        <EnquirySection />
      </main>
      <SiteFooter />
    </>
  );
}
