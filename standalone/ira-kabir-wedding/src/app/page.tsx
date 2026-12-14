import AmbientPetals from "@/components/AmbientPetals";
import CelebrationsSection from "@/components/CelebrationsSection";
import ClosingSection from "@/components/ClosingSection";
import CoupleSection from "@/components/CoupleSection";
import GallerySection from "@/components/GallerySection";
import HeroSection from "@/components/HeroSection";
import LoveVowsSection from "@/components/LoveVowsSection";
import RsvpSection from "@/components/RsvpSection";
import StorySection from "@/components/StorySection";
import VenueSection from "@/components/VenueSection";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <AmbientPetals />
      <HeroSection />
      <CoupleSection />
      <StorySection />
      <LoveVowsSection />
      <CelebrationsSection />
      <VenueSection />
      <GallerySection />
      <RsvpSection />
      <ClosingSection />
    </main>
  );
}
