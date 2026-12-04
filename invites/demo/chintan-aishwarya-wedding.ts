import type { DemoInvite } from "@/templates/demo/types";

// Hindi at /to-chintan-aishwarya-wedding, English at /to-chintan-aishwarya-wedding/en (the page picks its language from the URL).
const invite: DemoInvite = {
  template: "demo",
  demo: "chintan-aishwarya-wedding",
  css: "/templates/demo/chintan-aishwarya-wedding/style.css",
  htmlClassName: "",
  bodyClassName: "locked",
  fontLinks: [
    "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Great+Vibes&family=Tiro+Devanagari+Hindi&display=swap",
  ],
  themeColor: "#b4aabf",
  icon: "/invite/demo-favicon.svg",
  langs: {
    en: {
      title: "Chintan & Aishwarya · Lavender Garden Doors — Aaiyeji demo",
      desc: "Carved doors that swing open in 3D, silk curtains that part onto a rose garden, a scratch-to-reveal date, event cards, a live countdown and a WhatsApp RSVP, in Hindi and English.",
      ogImage: "/invite/chintan-aishwarya-wedding/img/og-en.jpg",
      switchLabel: "",
    },
  },
};

export default invite;
