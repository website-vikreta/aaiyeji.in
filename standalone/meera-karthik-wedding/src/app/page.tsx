import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CountdownSection from "@/components/CountdownSection";
import StorySection from "@/components/StorySection";
import CeremoniesSection from "@/components/CeremoniesSection";
import VenueSection from "@/components/VenueSection";
import GallerySection from "@/components/GallerySection";
import RsvpSection from "@/components/RsvpSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <CountdownSection />
      <StorySection />
      <CeremoniesSection />
      <VenueSection />
      <GallerySection />
      <RsvpSection />
      <Footer />
    </main>
  );
}
