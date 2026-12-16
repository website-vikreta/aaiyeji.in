"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Link from "next/link";
import { HomeLink } from "@/components/site/home-link";
import { ArrowRight, Mail } from "lucide-react";
import { AskAI } from "@/components/site/sections/ask-ai";
import { InstagramIcon, Logo, WhatsAppIcon, YoutubeIcon } from "@/components/site/ui";
import { samples as demos } from "@/lib/demos";
import { landingPages } from "@/lib/landing-pages";
import { email, instagramUrl, nav, openEnquiry, whatsappDisplay, whatsappHref, navHref, youtubeUrl } from "@/lib/site";

gsap.registerPlugin(ScrollTrigger, useGSAP);



const head = "font-display text-base font-semibold tracking-[-0.01em] text-ink";
const link = "inline-block py-1 text-sm text-ink-soft transition-colors hover:text-coral";

export function Footer({ base = "" }: { base?: string }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const st = { trigger: ".f-sky", start: "top 98%", once: true };
        gsap.from(".f-sky img", { yPercent: 35, autoAlpha: 0, duration: 1.6, ease: "expo.out", scrollTrigger: st });
        gsap.from(".f-col", { y: 30, autoAlpha: 0, duration: 1, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: root.current, start: "top 85%", once: true } });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const socials = [
    { label: "Instagram @aaiyeji.in", href: instagramUrl, icon: <InstagramIcon /> },
    { label: "YouTube @aaiyeji", href: youtubeUrl, icon: <YoutubeIcon /> },
    whatsappDisplay && { label: "WhatsApp", href: whatsappHref(), icon: <WhatsAppIcon /> },
    email && { label: "Email", href: `mailto:${email}`, icon: <Mail className="size-[18px]" strokeWidth={1.9} aria-hidden="true" /> },
  ].filter(Boolean) as { label: string; href: string; icon: React.ReactNode }[];

  return (
    <footer ref={root} className="border-t border-ink/10 bg-cream">
      <div className="overflow-hidden">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-10 px-6 pt-14 sm:px-10 lg:grid-cols-[1.35fr_0.9fr_1fr_1fr_1.1fr] lg:gap-8 lg:pt-20">
          <div className="f-col col-span-2 lg:col-span-1">
            <HomeLink className="inline-block">
              <Logo />
            </HomeLink>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-soft">
              A digital invitation studio making personalised invitation websites for weddings and life&apos;s special celebrations. Every detail, every feeling, in one beautiful link.
            </p>
            <button
              type="button"
              onClick={() => openEnquiry()}
              className="group mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-coral"
            >
              Start my invite
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Footer" className="f-col">
            <h3 className={head}>Explore</h3>
            <ul className="mt-4 space-y-1">
              {nav.map((l) => (
                <li key={l.href}>
                  <Link href={navHref(l.href, base)} className={link}>
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/wedding-invite-wording" className={link}>
                  Invite wording
                </Link>
              </li>
              <li>
                <Link href="/guides" className={link}>
                  Wedding guides
                </Link>
              </li>
              <li>
                <Link href="/faq" className={link}>
                  All FAQs
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Occasions" className="f-col">
            <h3 className={head}>Occasions</h3>
            <ul className="mt-4 space-y-1">
              {landingPages.map((p) => (
                <li key={p.slug}>
                  <Link href={`/${p.slug}`} className={link}>
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="f-col">
            <h3 className={head}>Popular designs</h3>
            <ul className="mt-4 space-y-1">
              {demos.slice(0, 10).map((d) => (
                <li key={d.slug}>
                  <Link href={`/demo/${d.slug}`} className={link}>
                    {d.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/demo" className={`${link} font-semibold text-ink`}>
                  Explore more →
                </Link>
              </li>
            </ul>
          </div>

          <div className="f-col col-span-2 lg:col-span-1">
            <h3 className={head}>Say hello</h3>
            <ul className="mt-4 space-y-1">
              {email && (
                <li>
                  <a href={`mailto:${email}`} className={link}>
                    {email}
                  </a>
                </li>
              )}
              {whatsappDisplay && (
                <li>
                  <a href={whatsappHref()} target="_blank" rel="noopener" className={link}>
                    {whatsappDisplay}
                  </a>
                </li>
              )}
              <li>
                <Link href="/get-in-touch" className={link}>
                  Get in touch
                </Link>
              </li>
            </ul>
            <ul className="mt-5 flex gap-2.5">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noopener"
                    aria-label={s.label}
                    className="grid size-11 place-items-center rounded-full bg-white text-coral shadow-[0_10px_24px_-14px_rgb(59_26_40/0.5)] transition-[background-color,color,transform] duration-300 hover:-translate-y-0.5 hover:bg-coral hover:text-white"
                  >
                    {s.icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <AskAI className="f-col mx-auto mt-12 max-w-6xl px-6 sm:px-10" />

        <div className="mx-auto mt-6 flex max-w-6xl flex-col items-center justify-between gap-2 px-6 text-xs text-ink-soft sm:flex-row sm:px-10">
          <p>© 2026 Aaiyeji. All rights reserved.</p>
          <p>Made with care in India</p>
        </div>

        <div className="f-sky mt-6 overflow-hidden">
          <picture>
            <source media="(min-width: 768px)" srcSet="/site/footer-skyline.webp" />
            <img src="/site/footer-skyline-mobile.webp" alt="" width={2576} height={514} loading="lazy" decoding="async" className="block h-40 w-full object-cover object-bottom md:h-auto" />
          </picture>
        </div>
      </div>
    </footer>
  );
}
