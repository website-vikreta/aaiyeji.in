import type { ReactNode } from "react";
import { invites } from "@/invites";
import { templates } from "@/templates";

// Invites have their own root layout: none of the aaiyeji.in site styles, fonts or scripts load here.
// Public URL is /to-{slug} (rewrite in next.config.ts).
export const viewport = { viewportFit: "cover" };

export default async function InviteLayout({ children, params }: { children: ReactNode; params: Promise<{ slug: string }> }) {
  const invite = invites[(await params).slug];
  const t = invite && templates[invite.template];
  return (
    <html lang={invite ? Object.keys(invite.langs)[0] : "en"}>
      <head>
        {t && (
          <>
            <meta name="theme-color" content={t.themeColor} />
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
            {/* eslint-disable-next-line @next/next/no-page-custom-font, @next/next/no-css-tags -- each design brings its own fonts + stylesheet */}
            <link rel="stylesheet" href={t.fonts} />
            {/* eslint-disable-next-line @next/next/no-css-tags */}
            <link rel="stylesheet" href={t.css} />
          </>
        )}
      </head>
      <body>{children}</body>
    </html>
  );
}
