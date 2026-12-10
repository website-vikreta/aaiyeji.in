import AmbientDholEffects from "@/components/AmbientDholEffects";
import CelebrationsSection from "@/components/CelebrationsSection";
import ClosingSection from "@/components/ClosingSection";
import GallerySection from "@/components/GallerySection";
import HeroSection from "@/components/HeroSection";
import PunjabiRitualsSection from "@/components/PunjabiRitualsSection";
import RsvpSection from "@/components/RsvpSection";
import StorySection from "@/components/StorySection";
import VenueFeastSection from "@/components/VenueFeastSection";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <AmbientDholEffects />
      <HeroSection />
      <PunjabiRitualsSection />
      <CelebrationsSection />
      <StorySection />
      <VenueFeastSection />
      <GallerySection />
      <RsvpSection />
      <ClosingSection />
    </main>
  );
}
