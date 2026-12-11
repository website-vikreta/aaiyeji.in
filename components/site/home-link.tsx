"use client";

import Link from "next/link";
import { scrollToTop } from "@/components/site/smooth-scroll";

/**
 * The logo link: always "/". On the homepage it scrolls smoothly back to the top and
 * clears any #section from the URL instead of reloading; elsewhere it is a normal link home.
 */
export function HomeLink({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <Link
      href="/"
      aria-label="Aaiyeji home"
      className={className}
      onClick={(e) => {
        if (location.pathname !== "/" || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        scrollToTop();
      }}
    >
      {children}
    </Link>
  );
}
