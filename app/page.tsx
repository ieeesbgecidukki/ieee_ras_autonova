import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import HighlightsSection from "@/components/HighlightsSection";
import TicketsSection from "@/components/TicketsSection";
import AboutSection from "@/components/AboutSection";
import EventsSection from "@/components/EventsSection";
import RegistrationSection from "@/components/RegistrationSection";
import GallerySection from "@/components/GallerySection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-[#080D0A] text-[#EBF2EE] overflow-hidden">
      <Navbar />
      <HeroSection />
      <HighlightsSection />
      <TicketsSection />
      <AboutSection />
      <EventsSection />
      <RegistrationSection />
      <GallerySection />
      <Footer />
    </main>
  );
}
