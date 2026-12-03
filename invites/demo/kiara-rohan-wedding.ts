import type { DemoInvite } from "@/templates/demo/types";

const invite: DemoInvite = {
  template: "demo",
  demo: "kiara-rohan-wedding",
  css: "/templates/demo/kiara-rohan-wedding/style.css",
  htmlClassName: "scroll-smooth",
  bodyClassName: "bg-[#F8F1E8] text-[#304D3C] antialiased selection:bg-[#F5DDE2] selection:text-[#783F52]",
  fontLinks: [
  "https://fonts.googleapis.com/css2?family=Caveat:wght@400;500;600&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap"
],
  themeColor: "#2A0F3D",
  icon: "/invite/demo-favicon.svg",
  langs: {
    en: {
      title: "Kiara & Rohan · Our Love, On Repeat — Aaiyeji demo",
      desc: "A vintage album you can open — a record-cover reveal, a spinning vinyl player, five film-poster functions, an editorial gallery and a dance-floor RSVP.",
      ogImage: "/invite/kiara-rohan-wedding/images/hero-cover.jpg",
      switchLabel: "",
    },
  },
};

export default invite;
