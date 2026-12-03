import type { DemoInvite } from "@/templates/demo/types";

const invite: DemoInvite = {
  template: "demo",
  demo: "kiara-rohan-jaipur-wedding",
  css: "/templates/demo/kiara-rohan-jaipur-wedding/style.css",
  htmlClassName: "scroll-smooth",
  bodyClassName: "bg-[#FFF5ED] text-[#354B3A] antialiased selection:bg-[#F4D9DC] selection:text-[#354B3A]",
  fontLinks: [
  "https://fonts.googleapis.com/css2?family=Caveat:wght@400;500;600&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap"
],
  themeColor: "#2A0F3D",
  icon: "/invite/demo-favicon.svg",
  langs: {
    en: {
      title: "Kiara & Rohan · A Postcard From Jaipur — Aaiyeji demo",
      desc: "A hand-painted Jaipur travel journal — a postcard opening, watercolour cityscapes, a five-stop itinerary map, film stills and a passenger-manifest RSVP.",
      ogImage: "/invite/kiara-rohan-jaipur-wedding/images/venue-palace.jpg",
      switchLabel: "",
    },
  },
};

export default invite;
