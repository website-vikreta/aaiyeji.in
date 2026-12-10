import type { Metadata } from "next";
import AdminDashboard from "@/components/AdminDashboard";
import { wedding } from "@/lib/wedding";
import "./admin.css";

export const metadata: Metadata = {
  title: `RSVP Atelier · ${wedding.groom.name} & ${wedding.bride.name}`,
  description: "A private response ledger for the wedding families.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function AdminPage() {
  return <AdminDashboard />;
}
