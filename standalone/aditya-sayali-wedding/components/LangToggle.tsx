"use client";

import Link from "next/link";
import { Globe } from "lucide-react";
import { INVITE_CONFIG, type Lang } from "@/content/invite.config";

interface LangToggleProps {
  lang: Lang;
}

export function LangToggle({ lang }: LangToggleProps) {
  const { switchLabel, targetLang, ariaLabel } =
    INVITE_CONFIG.locales[lang].langToggle;

  return (
    <Link
      href={`/${targetLang}`}
      scroll={true}
      aria-label={ariaLabel}
      className="fixed right-[max(1rem,env(safe-area-inset-right))] top-[max(1rem,env(safe-area-inset-top))] z-40 inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-puneri-gold/50 bg-puneri-surface/75 px-3.5 py-2 text-xs font-semibold tracking-wider text-puneri-ivory shadow-[0_6px_20px_rgba(0,0,0,0.45)] backdrop-blur-md transition-colors hover:border-puneri-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-puneri-gold"
    >
      <Globe className="h-3.5 w-3.5 text-puneri-gold" />
      <span>{switchLabel}</span>
    </Link>
  );
}
