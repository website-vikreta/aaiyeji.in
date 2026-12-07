import type { ComponentType } from "react";
import type { DemoInvite } from "./types";

const loaders = {
  "ananya-kabir-wedding": () => import("./ananya-kabir-wedding/page"),
  "ananya-vivaan-wedding": () => import("./ananya-vivaan-wedding/page"),
  "meera-kabir-wedding": () => import("./meera-kabir-wedding/page"),
  "meera-karthik-wedding": () => import("./meera-karthik-wedding/page"),
  "naina-aditya-wedding": () => import("./naina-aditya-wedding/page"),
  "saee-atharva-wedding": () => import("./saee-atharva-wedding/page"),
  "swanandi-aarav-wedding": () => import("./swanandi-aarav-wedding/page"),
  "aarohi-arjun-wedding": () => import("./aarohi-arjun-wedding/page"),
  "kiara-rohan-wedding": () => import("./kiara-rohan-wedding/page"),
  "kiara-rohan-jaipur-wedding": () => import("./kiara-rohan-jaipur-wedding/page"),
  "aarya-siddharth-wedding": () => import("./aarya-siddharth-wedding/page"),
  "chintan-aishwarya-wedding": () => import("./chintan-aishwarya-wedding/page"),
  "ragi-saurabh-wedding": () => import("./ragi-saurabh-wedding/page"),
} satisfies Record<DemoInvite["demo"], () => Promise<{ default: ComponentType }>>;

/** The selected demo's own CSS is inlined by the invite layout. */
export const css = "";
export const icon = "/invite/demo-favicon.svg";
export const themeColor = "#2A0F3D";

type Props = {
  invite: DemoInvite;
  lang: string;
  base: string;
  other: { href: string; lang: string } | null;
};

export async function Invite({ invite }: Props) {
  const Page = (await loaders[invite.demo]()).default;
  return <Page />;
}
