import { notFound } from "next/navigation";
import { SUPPORTED_LANGS, type Lang } from "@/content/invite.config";
import { InviteShell } from "@/components/InviteShell";

export default async function InvitePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!SUPPORTED_LANGS.includes(lang as Lang)) {
    notFound();
  }

  return <InviteShell lang={lang as Lang} />;
}
