import { notFound } from "next/navigation";

// The site and each invitation have their own root layout, so there is no top-level
// layout to render unknown URLs. This catch-all sends them to the brand 404 (../not-found.tsx).
export default function Missing() {
  notFound();
}
