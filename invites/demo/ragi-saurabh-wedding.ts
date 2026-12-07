import type { DemoInvite } from "@/templates/demo/types";

const invite: DemoInvite = {
  template: "demo",
  demo: "ragi-saurabh-wedding",
  css: "/templates/demo/ragi-saurabh-wedding/style.css",
  htmlClassName: "scroll-smooth",
  bodyClassName: "antialiased",
  fontLinks: [
    "https://fonts.googleapis.com/css2?family=Great+Vibes&family=Montserrat:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&display=swap",
  ],
  themeColor: "#7A0F2E",
  icon: "/invite/demo-favicon.svg",
  canonical: "/preview/to-ragi-saurabh-wedding",
  langs: {
    en: {
      title: "Ragi & Saurabh · A Bollywood Wedding Premiere — Aaiyeji preview",
      desc: "A love story, now showing. Join Ragi Nandha and Saurabh Singh for a Bollywood-inspired wedding celebration in Rajkot on 17 January 2027 — vows, vintage glamour and a little movie magic.",
      ogImage: "/invite/ragi-saurabh-wedding/images/2.webp",
      switchLabel: "",
    },
  },
};

export default invite;
