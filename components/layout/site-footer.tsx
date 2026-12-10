import Link from "next/link";
import { Mail, Instagram } from "lucide-react";
import { siteConfig, navLinks, hasWhatsApp, hasEmail, hasInstagram, whatsappLink } from "@/lib/site-config";
import { landingPages } from "@/lib/landing-pages";
import { footerDemoLinks } from "@/lib/demo-library";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { ButtonLink } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const wa = whatsappLink("Namaste Aaiyeji! I’d like to know more about your digital invitations.");

  return (
    <footer className="on-dark bg-deep text-ivory">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_repeat(4,minmax(0,1fr))]">
          <div>
            <Logo tone="dark" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ivory/70">
              A digital invitation studio. Personalised invitation websites for weddings and
              life’s special celebrations, one beautiful link, made for sharing.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {hasWhatsApp && wa ? (
                <ButtonLink href={wa} variant="light" size="sm">
                  <WhatsAppIcon className="h-4 w-4 text-[#128C7E]" />
                  Chat on WhatsApp
                </ButtonLink>
              ) : null}
              {hasEmail ? (
                <ButtonLink href={`mailto:${siteConfig.contactEmail}`} variant="outline" size="sm" className="border-ivory/30 text-ivory hover:border-ivory hover:bg-ivory hover:text-deep">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Email us
                </ButtonLink>
              ) : null}
              {hasInstagram ? (
                <ButtonLink href={siteConfig.instagramUrl} variant="outline" size="sm" className="border-ivory/30 text-ivory hover:border-ivory hover:bg-ivory hover:text-deep">
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                  Instagram
                </ButtonLink>
              ) : null}
              {!hasWhatsApp && !hasEmail ? (
                <ButtonLink href="/#enquire" variant="light" size="sm">
                  Create your invite
                </ButtonLink>
              ) : null}
            </div>
          </div>

          <nav aria-label="Footer: explore">
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-soft">Explore</h2>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-ivory/75 transition-colors hover:text-ivory">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/pricing" className="text-sm text-ivory/75 transition-colors hover:text-ivory">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-sm text-ivory/75 transition-colors hover:text-ivory">
                  All FAQs
                </Link>
              </li>
              <li>
                <Link href="/#enquire" className="text-sm text-ivory/75 transition-colors hover:text-ivory">
                  Create your invite
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Footer: contact">
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-soft">Contact</h2>
            <ul className="mt-4 space-y-2.5">
              {hasWhatsApp && wa ? (
                <li>
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-ivory/75 transition-colors hover:text-ivory"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#25D366]" />
                    {siteConfig.whatsappDisplay}
                  </a>
                </li>
              ) : null}
              {hasEmail ? (
                <li>
                  <a
                    href={`mailto:${siteConfig.contactEmail}`}
                    className="inline-flex items-center gap-2 break-all text-sm text-ivory/75 transition-colors hover:text-ivory"
                  >
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {siteConfig.contactEmail}
                  </a>
                </li>
              ) : null}
              <li>
                {siteConfig.instagramUrl ? (
                  <a
                    href={siteConfig.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-ivory/75 transition-colors hover:text-ivory"
                  >
                    <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {siteConfig.instagramHandle}
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 text-sm text-ivory/75">
                    <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {siteConfig.instagramHandle}
                  </span>
                )}
              </li>
            </ul>
          </nav>

          <nav aria-label="Footer: occasions">
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-soft">Occasions</h2>
            <ul className="mt-4 space-y-2.5">
              {landingPages.map((p) => (
                <li key={p.slug}>
                  <Link href={`/${p.slug}`} className="text-sm text-ivory/75 transition-colors hover:text-ivory">
                    {p.name}s
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer: live demos">
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-soft">Live demos</h2>
            <ul className="mt-4 space-y-2.5">
              {footerDemoLinks.map((demo) => (
                <li key={demo.href}>
                  {demo.href.startsWith("/to-") ? (
                    <a href={demo.href} className="text-sm text-ivory/75 transition-colors hover:text-ivory">
                      {demo.label}
                    </a>
                  ) : (
                    <Link href={demo.href} className="text-sm text-ivory/75 transition-colors hover:text-ivory">
                      {demo.label}
                    </Link>
                  )}
                </li>
              ))}
              <li>
                <Link href="/demo" className="text-sm font-semibold text-gold-soft transition-colors hover:text-ivory">
                  All demos →
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-12 border-t border-ivory/10 pt-8 flex flex-col items-center gap-2 text-center text-xs text-ivory/55 sm:flex-row sm:justify-between sm:text-left">
          <p>© {year} Aaiyeji. Crafted with care, detail by detail.</p>
          <p>Sample invitations use fictional names, venues and dates.</p>
        </div>
      </Container>
    </footer>
  );
}
