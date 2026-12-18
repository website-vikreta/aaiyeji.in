import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, MapPin } from "lucide-react";
import { Nav } from "@/components/site/sections/nav";
import { Footer } from "@/components/site/sections/footer";
import { PageEnd } from "@/components/site/sections/page-end";
import { EnquiryDialog } from "@/components/site/enquiry-dialog";
import { BackToTop } from "@/components/site/back-to-top";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { ChooseDesign, Devices } from "@/components/site/design-grid";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { caseStudies, getCaseStudy } from "@/lib/case-studies";
import { demoHref, demoTier } from "@/lib/demos";
import { getPackage } from "@/lib/pricing";
import { pageMetadata, graph, webPageNode, articleNode, breadcrumbNode } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => caseStudies.map((c) => ({ slug: c.slug }));

const titleFor = (c: NonNullable<ReturnType<typeof getCaseStudy>>) =>
  `${c.demo.couple}: A ${c.demo.culture} Wedding Invitation Website (${c.demo.lang})`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCaseStudy((await params).slug);
  if (!c) return {};
  return pageMetadata({
    title: titleFor(c),
    description: `How we made ${c.demo.couple}'s wedding invite${c.reel?.relation ? ` (${c.reel.relation})` : ""}: ${c.demo.description}`,
    path: `/case-studies/${c.slug}`,
    keywords: [`${c.demo.culture.toLowerCase()} wedding invitation website`, "real wedding e-invite", "wedding invite case study", c.demo.couple],
  });
}

const H2 = "font-display text-3xl font-medium tracking-[-0.03em]";

/** One real wedding: what they wanted, what we built, how it went. Sections without data are left out. */
export default async function CaseStudyPage({ params }: Props) {
  const c = getCaseStudy((await params).slug);
  if (!c) notFound();
  const { demo, reel } = c;
  const pkg = getPackage(demoTier(demo));
  const path = `/case-studies/${c.slug}`;
  const title = titleFor(c);
  const crumbs: [string, string][] = [
    ["Home", "/"],
    ["Case studies", "/case-studies"],
    [demo.couple, path],
  ];

  return (
    <>
      <JsonLd
        data={graph(
          webPageNode({ path, name: title, description: demo.description, breadcrumb: true }),
          articleNode({ path, headline: title, description: demo.description }),
          breadcrumbNode(path, crumbs)
        )}
      />
      <div className="studio">
        <SmoothScroll />
        <Nav base="/" />
        <main id="main" className="mx-auto max-w-6xl px-5 pb-24 pt-28 sm:pt-36">
          <div className="space-y-4">
            <Breadcrumbs crumbs={crumbs} />
            <Link href="/case-studies" className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-soft transition-colors hover:text-ink">
              <ArrowLeft className="size-4" aria-hidden="true" /> All case studies
            </Link>
          </div>

          <header className="mt-6 grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            {reel?.src && (
              // eslint-disable-next-line @next/next/no-img-element -- pre-sized 720px WebP
              <img src={reel.src} alt={`${demo.couple}'s wedding invitation`} className="mx-auto aspect-[9/16] w-full max-w-xs rounded-[2rem] object-cover" />
            )}
            <div className={reel?.src ? "" : "lg:col-span-2"}>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-coral">
                Case study · {demo.culture} wedding · {demo.lang}
              </p>
              <h1 className="mt-3 font-display text-5xl font-medium leading-[1.02] tracking-[-0.04em] sm:text-6xl">{demo.couple}</h1>
              {reel?.relation && (
                <p className="mt-4 inline-flex items-center gap-1.5 text-ink-soft">
                  <MapPin className="size-4" aria-hidden="true" /> {reel.relation}
                </p>
              )}
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink-soft">{demo.description}</p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a href={demoHref(demo)} target="_blank" rel="noopener" className="inline-flex h-12 items-center gap-1.5 rounded-full bg-ink px-6 font-semibold text-white transition-colors hover:bg-coral">
                  Open their invite <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
                <Link href={`/demo/${demo.slug}`} className="font-semibold underline decoration-line underline-offset-4 hover:decoration-coral">
                  See the design
                </Link>
              </div>
            </div>
          </header>

          {c.brief && (
            <section className="mt-20 max-w-2xl" aria-labelledby="brief">
              <h2 id="brief" className={H2}>What they wanted</h2>
              <p className="mt-4 text-lg leading-relaxed text-ink-soft">{c.brief}</p>
            </section>
          )}

          <section className="mt-20" aria-labelledby="built">
            <h2 id="built" className={H2}>What we built</h2>
            <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="overflow-hidden rounded-[2rem] bg-lilac">
                <Devices d={demo} />
              </div>
              <dl className="space-y-5">
                <div>
                  <dt className="text-sm font-semibold uppercase tracking-[0.14em] text-ink-soft">Design</dt>
                  <dd className="mt-1 text-lg">{demo.name}</dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold uppercase tracking-[0.14em] text-ink-soft">Languages</dt>
                  <dd className="mt-1 text-lg">{demo.lang}</dd>
                </div>
                {pkg && (
                  <div>
                    <dt className="text-sm font-semibold uppercase tracking-[0.14em] text-ink-soft">Package</dt>
                    <dd className="mt-1 text-lg">
                      <Link href="/pricing" className="underline decoration-line underline-offset-4 hover:decoration-coral">{pkg.name}</Link>
                    </dd>
                  </div>
                )}
                <div>
                  <dt className="text-sm font-semibold uppercase tracking-[0.14em] text-ink-soft">Highlights</dt>
                  <dd>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {demo.features.map((f) => (
                        <li key={f} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1 text-sm font-medium">
                          <Check className="size-3.5 text-sage" aria-hidden="true" /> {f}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>
            </div>
          </section>

          {c.outcome && (
            <section className="mt-20 max-w-2xl" aria-labelledby="outcome">
              <h2 id="outcome" className={H2}>How it went</h2>
              <p className="mt-4 text-lg leading-relaxed text-ink-soft">{c.outcome}</p>
            </section>
          )}

          {reel?.quote && (
            <figure className="mt-20 max-w-3xl">
              <blockquote className="font-display text-3xl leading-snug tracking-[-0.02em] sm:text-4xl">&ldquo;{reel.quote}&rdquo;</blockquote>
              <figcaption className="mt-4 text-ink-soft">{demo.couple}</figcaption>
            </figure>
          )}

          <section className="mt-20 rounded-[2rem] bg-lilac p-8 sm:p-12" aria-labelledby="yours">
            <h2 id="yours" className={H2}>Want one like this?</h2>
            <p className="mt-3 max-w-lg text-lg text-ink-soft">
              We make it with your names, functions and language{pkg ? `, ready in ${pkg.deliveryHours} hours` : ""}.
            </p>
            <ChooseDesign d={demo} className="mt-6 h-12 px-6" />
          </section>
        </main>
        <PageEnd />
        <Footer base="/" />
        <EnquiryDialog />
        <BackToTop />
      </div>
    </>
  );
}
