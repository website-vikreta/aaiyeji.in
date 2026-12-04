import type { DemoInvite } from "@/templates/demo/types";

const invite: DemoInvite = {
  template: "demo",
  demo: "aarohi-arjun-wedding",
  css: "/templates/demo/aarohi-arjun-wedding/style.css",
  htmlClassName: "scroll-smooth",
  bodyClassName: "bg-[#291010] text-[#F5EAD5] antialiased selection:bg-[#C9A45C]/30 selection:text-[#F5EAD5]",
  fontLinks: [
  "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,500&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap"
],
  themeColor: "#2A0F3D",
  icon: "/invite/demo-favicon.svg",
  langs: {
    en: {
      title: "Aarohi & Arjun · Royal Heritage — Aaiyeji demo",
      desc: "A grand palace wedding in wine, gold and marigold — a golden-particle palace hero, a staircase timeline, jewel-toned ceremony cards and a royal response card.",
      ogImage: "/invite/aarohi-arjun-wedding/images/palace-hero.jpg",
      switchLabel: "",
    },
  },
};

export default invite;
