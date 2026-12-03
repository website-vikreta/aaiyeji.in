import type { DemoInvite } from "@/templates/demo/types";

const invite: DemoInvite = {
  template: "demo",
  demo: "aarya-siddharth-wedding",
  css: "/templates/demo/aarya-siddharth-wedding/style.css",
  htmlClassName: "",
  bodyClassName: "",
  fontLinks: [
    "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Mukta:wght@300;400;500;600;700&family=Tiro+Devanagari+Marathi:ital@0;1&display=swap",
  ],
  themeColor: "#2A0F3D",
  icon: "/invite/demo-favicon.svg",
  langs: {
    en: {
      title: "Aarya & Siddharth · Puneri Royal Scroll — Aaiyeji demo",
      desc: "A royal Puneri wedding scroll with a door-opening splash, Marathi storytelling, events, gallery and WhatsApp RSVP.",
      ogImage: "/invite/aarya-siddharth-wedding/assets/hero-couple.webp",
      switchLabel: "",
    },
  },
};

export default invite;
