import { packages as pricing } from "@/lib/pricing";

// Display shape for the package cards. Facts live in lib/pricing.ts; edit them there.
export const packages = pricing.map((p) => ({
  id: p.id,
  name: p.name,
  price: p.priceLabel,
  tagline: p.tagline,
  featured: p.featured,
  delivery: `${p.deliveryHours}-hour delivery`,
  revisions: `${p.revisions} revision${p.revisions > 1 ? "s" : ""}`,
  features: p.features,
}));
