import type { Invite } from "@/templates";
import { demoInvites } from "./demo";
import abhishekRutika from "./abhishek-rutika-wedding";
import dhavalVaishali from "./dhaval-vaishali-wedding";
import rutikaAbhishek from "./rutika-abhishek-wedding";

// Every invitation, by slug: aaiyeji.in/to-{slug}. Assets in public/invite/{slug}/.
// Demo invitations are collected in invites/demo and rendered by templates/demo.
export const invites: Record<string, Invite> = {
  "abhishek-rutika-wedding": abhishekRutika,
  "dhaval-vaishali-wedding": dhavalVaishali,
  "rutika-abhishek-wedding": rutikaAbhishek,
  ...demoInvites,
};
