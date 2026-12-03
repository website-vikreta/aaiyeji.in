import type { ComponentType } from "react";
import { allPages, getPage, inviteMetadata } from "@/lib/invites";

type Props = { params: Promise<{ slug: string; lang?: string[] }> };

export const dynamicParams = false;
export const generateStaticParams = allPages;

export async function generateMetadata({ params }: Props) {
  const { slug, lang } = await params;
  return inviteMetadata(slug, lang?.[0]);
}

export default async function Page({ params }: Props) {
  const { slug, lang } = await params;
  const p = getPage(slug, lang?.[0]);
  const Invite = p.template.Invite as ComponentType<Record<string, unknown>>; // each invite file is typed against its own template
  return <Invite invite={p.invite} lang={p.lang} base={p.base} other={p.other} />;
}
