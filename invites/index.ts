import type { Invite } from "@/templates";
import abhishekRutika from "./abhishek-rutika-wedding";
import dhavalVaishali from "./dhaval-vaishali-wedding";
import rutikaAbhishek from "./rutika-abhishek-wedding";

// Every invitation, by slug: aaiyeji.in/to-{slug}. Assets in public/invite/{slug}/.
export const invites: Record<string, Invite> = {
  "abhishek-rutika-wedding": abhishekRutika,
  "dhaval-vaishali-wedding": dhavalVaishali,
  "rutika-abhishek-wedding": rutikaAbhishek,
};
