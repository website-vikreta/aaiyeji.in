import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowLeft } from "lucide-react";
import { Nav } from "@/components/site/sections/nav";
import { Footer } from "@/components/site/sections/footer";
import { EnquiryDialog } from "@/components/site/enquiry-dialog";
import { BackToTop } from "@/components/site/back-to-top";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { Container } from "@/components/ui/container";
import { CareerApplyForm } from "@/components/site/careers/career-apply-form";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { careers, getCareerRole } from "@/lib/careers";
import { pageMetadata, graph, webPageNode, breadcrumbNode, jobPostingNode } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return careers.map((role) => ({ slug: role.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const role = getCareerRole((await params).slug);
  if (!role) return {};
  return pageMetadata({
    title: `${role.title} (${role.location}) | Careers`,
    description: `${role.summary} ${role.type}, ${role.duration}, ${role.stipend}.`,
    path: `/careers/${role.slug}`,
    keywords: [role.title, ...role.skills, "Aaiyeji careers", "Aaiyeji internship", "remote internship India"],
  });
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h2 className="font-display text-xl font-semibold tracking-[-0.01em] text-ink sm:text-2xl">{title}</h2>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-ink-soft">
            <span aria-hidden="true" className="mt-[0.6rem] size-1.5 shrink-0 rounded-full bg-marigold" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function CareerRolePage({ params }: Props) {
  const role = getCareerRole((await params).slug);
  if (!role) notFound();

  const path = `/careers/${role.slug}`;
  const crumbs: [string, string][] = [
    ["Home", "/"],
    ["Careers", "/careers"],
    [role.title, path],
  ];
  const facts = [
    role.type,
    role.duration,
    role.location,
    role.stipend,
    `${role.openings} ${role.openings === 1 ? "opening" : "openings"}`,
  ];

  return (
    <>
      <JsonLd
        data={graph(
          webPageNode({ path, name: `${role.title} | Careers at Aaiyeji`, description: role.summary, breadcrumb: true }),
          jobPostingNode(role),
          breadcrumbNode(path, crumbs)
        )}
      />
      <div className="studio">
        <SmoothScroll />
        <Nav base="/" />
        <main id="main">
          <Container className="pb-20 pt-28 sm:pb-28 sm:pt-36">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/careers"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft transition-colors hover:text-wine"
              >
                <ArrowLeft className="size-4" aria-hidden="true" /> All roles
              </Link>
              <Breadcrumbs crumbs={crumbs} />
            </div>

            <div className="mt-8 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
              <div>
                <h1 className="font-display text-[2.5rem] font-medium leading-[1.02] tracking-[-0.04em] text-ink sm:text-5xl lg:text-[3.5rem]">
                  {role.title}
                </h1>
                <ul className="mt-6 flex flex-wrap gap-2 text-xs font-medium text-ink/80">
                  {facts.map((item) => (
                    <li key={item} className="rounded-full border border-line bg-paper px-3 py-1.5">
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-base leading-relaxed text-ink-soft sm:text-lg">{role.summary}</p>

                <a
                  href="#apply"
                  className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-sm font-semibold text-white transition-colors hover:bg-coral lg:hidden"
                >
                  Apply now <ArrowDown className="size-4" aria-hidden="true" />
                </a>

                <div className="mt-12 space-y-10 border-t border-line pt-10">
                  <List title="What you will do" items={role.responsibilities} />
                  <List title="Who can apply" items={role.requirements} />
                </div>
              </div>

              <div className="lg:self-start">
                <CareerApplyForm role={role} />
              </div>
            </div>
          </Container>
        </main>
        <Footer base="/" />
        <EnquiryDialog />
        <BackToTop />
      </div>
    </>
  );
}
