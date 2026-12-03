import fs from "node:fs";
import path from "node:path";
import type { ReactNode } from "react";
import { invites } from "@/invites";
import { templates } from "@/templates";

// Invites have their own root layout: none of the aaiyeji.in site styles, fonts or scripts load here.
// Public URL is /to-{slug} (rewrite in next.config.ts).
export const viewport = { viewportFit: "cover" };

export default async function InviteLayout({ children, params }: { children: ReactNode; params: Promise<{ slug: string }> }) {
  const invite = invites[(await params).slug];
  const t = invite && templates[invite.template];
  // The design's CSS (fonts included, self-hosted) is inlined: no extra request before first paint.
  const css = t ? fs.readFileSync(path.join(process.cwd(), "public", t.css), "utf8") : "";
  return (
    <html lang={invite ? Object.keys(invite.langs)[0] : "en"}>
      <head>
        {t && <meta name="theme-color" content={t.themeColor} />}
        <style dangerouslySetInnerHTML={{ __html: css }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
