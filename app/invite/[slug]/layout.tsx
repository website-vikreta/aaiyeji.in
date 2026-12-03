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
  const cssPath = invite && "css" in invite && invite.css ? invite.css : t?.css;
  // The design's CSS (fonts included, self-hosted) is inlined: no extra request before first paint.
  const css = cssPath ? fs.readFileSync(path.join(process.cwd(), "public", cssPath), "utf8") : "";
  const themeColor = invite && "themeColor" in invite && invite.themeColor ? invite.themeColor : t?.themeColor;
  const htmlClassName = invite && "htmlClassName" in invite ? invite.htmlClassName : undefined;
  const bodyClassName = invite && "bodyClassName" in invite ? invite.bodyClassName : undefined;
  const fontLinks = invite && "fontLinks" in invite ? invite.fontLinks ?? [] : [];
  return (
    <html lang={invite ? Object.keys(invite.langs)[0] : "en"} className={htmlClassName}>
      <head>
        {themeColor && <meta name="theme-color" content={themeColor} />}
        {fontLinks.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
        <style dangerouslySetInnerHTML={{ __html: css }} />
      </head>
      <body className={bodyClassName}>{children}</body>
    </html>
  );
}
