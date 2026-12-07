import type { DemoInvite } from "@/templates/demo/types";
import aarohiArjun from "./aarohi-arjun-wedding";
import aaryaSiddharth from "./aarya-siddharth-wedding";
import chintanAishwarya from "./chintan-aishwarya-wedding";
import ananyaKabir from "./ananya-kabir-wedding";
import ananyaVivaan from "./ananya-vivaan-wedding";
import kiaraRohanJaipur from "./kiara-rohan-jaipur-wedding";
import kiaraRohan from "./kiara-rohan-wedding";
import meeraKabir from "./meera-kabir-wedding";
import meeraKarthik from "./meera-karthik-wedding";
import nainaAditya from "./naina-aditya-wedding";
import saeeAtharva from "./saee-atharva-wedding";
import swanandiAarav from "./swanandi-aarav-wedding";
import ragiSaurabh from "./ragi-saurabh-wedding";

/** Every demo invitation, by slug. The design lives in templates/demo/{slug}. */
export const demoInvites: Record<string, DemoInvite> = {
  "aarohi-arjun-wedding": aarohiArjun,
  "aarya-siddharth-wedding": aaryaSiddharth,
  "chintan-aishwarya-wedding": chintanAishwarya,
  "ananya-kabir-wedding": ananyaKabir,
  "ananya-vivaan-wedding": ananyaVivaan,
  "kiara-rohan-jaipur-wedding": kiaraRohanJaipur,
  "kiara-rohan-wedding": kiaraRohan,
  "meera-kabir-wedding": meeraKabir,
  "meera-karthik-wedding": meeraKarthik,
  "naina-aditya-wedding": nainaAditya,
  "saee-atharva-wedding": saeeAtharva,
  "swanandi-aarav-wedding": swanandiAarav,
  "ragi-saurabh-wedding": ragiSaurabh,
};
