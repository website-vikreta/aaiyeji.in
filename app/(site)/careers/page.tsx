import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Nav } from "@/components/site/sections/nav";
import { Footer } from "@/components/site/sections/footer";
import { EnquiryDialog } from "@/components/site/enquiry-dialog";
import { BackToTop } from "@/components/site/back-to-top";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { Container } from "@/components/ui/container";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { careers } from "@/lib/careers";
import { email } from "@/lib/site";
import { hasEmail } from "@/lib/site-config";
import { pageMetadata, graph, webPageNode, breadcrumbNode } from "@/lib/seo";

const path = "/careers";
const title = "Careers at Aaiyeji | Internships and Open Roles";
const description =
  "Open roles and internships at Aaiyeji, a digital invitation studio. Remote-friendly roles for students and freshers.";

export const metadata = pageMetadata({
  title,
  description,
  path,
  keywords: ["Aaiyeji careers", "Aaiyeji internship", "social media internship", "remote internship India"],
  absoluteTitle: true,
});

const crumbs: [string, string][] = [
  ["Home", "/"],
  ["Careers", path],
];

export default function CareersPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageNode({ path, name: title, description, type: "CollectionPage", breadcrumb: true }),
          breadcrumbNode(path, crumbs)
        )}
      />
      <div className="studio">
        <SmoothScroll />
        <Nav base="/" />
        <main id="main">
          <section>
            <Container className="pb-4 pt-28 sm:pt-36">
              <Breadcrumbs crumbs={crumbs} />
              <div className="mx-auto mt-8 max-w-2xl text-center">
                <h1 className="font-display text-[2.5rem] font-medium leading-[1.02] tracking-[-0.04em] text-ink sm:text-5xl lg:text-[4rem]">
                  Work with us
                </h1>
                <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-ink/75 sm:text-lg">
                  We are a small team making digital invitations for weddings and family celebrations. Here are the roles open right now.
                </p>
              </div>
            </Container>
          </section>

          <section aria-labelledby="open-roles" className="pb-20 pt-10 sm:pb-28 sm:pt-14">
            <Container className="max-w-3xl">
              <h2 id="open-roles" className="sr-only">
                Open roles
              </h2>

              {careers.length > 0 ? (
                <ul className="space-y-4">
                  {careers.map((role) => (
                    <li key={role.slug}>
                      <Link
                        href={`/careers/${role.slug}`}
                        className="group block rounded-3xl border border-line bg-paper p-6 transition-[border-color,box-shadow] duration-300 hover:border-wine/40 hover:shadow-[0_24px_48px_-32px_rgb(59_26_40/0.45)] sm:p-8"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <h3 className="font-display text-2xl font-medium tracking-[-0.02em] text-ink sm:text-3xl">
                            {role.title}
                          </h3>
                          <ArrowUpRight
                            className="mt-1 size-5 shrink-0 text-ink-soft transition-[translate,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-wine"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{role.summary}</p>
                        <ul className="mt-5 flex flex-wrap gap-2 text-xs font-medium text-ink/80">
                          {[role.type, role.duration, role.location, role.stipend].map((item) => (
                            <li key={item} className="rounded-full bg-cream px-3 py-1.5">
                              {item}
                            </li>
                          ))}
                        </ul>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="rounded-3xl border border-line bg-paper px-6 py-10 text-center text-ink-soft">
                  No open roles right now. Check back soon.
                </p>
              )}

              {hasEmail && (
                <p className="mt-10 text-center text-sm text-ink-soft">
                  Don&apos;t see a role for you? Write to us at{" "}
                  <a href={`mailto:${email}`} className="font-semibold text-ink underline decoration-line underline-offset-4 hover:decoration-wine">
                    {email}
                  </a>
                </p>
              )}
            </Container>
          </section>
        </main>
        <Footer base="/" />
        <EnquiryDialog />
        <BackToTop />
      </div>
    </>
  );
}
