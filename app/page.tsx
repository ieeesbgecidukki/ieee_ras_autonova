import Navbar from "@/components/Navbar";
import LoadingScreen from "@/components/LoadingScreen";
import HeroSection from "@/components/HeroSection";
import HighlightsSection from "@/components/HighlightsSection";
import TicketsSection from "@/components/TicketsSection";
import AboutSection from "@/components/AboutSection";
import EventsSection from "@/components/EventsSection";
import RegistrationSection from "@/components/RegistrationSection";
import Footer from "@/components/Footer";
import FaqBot from "@/components/FaqBot";

export default function Home() {
  return (
    <main className="bg-[#080D0A] text-[#EBF2EE] overflow-hidden">
      <LoadingScreen />
      <Navbar />
      <HeroSection />
      <HighlightsSection />
      <TicketsSection />
      <AboutSection />
      <EventsSection />
      <RegistrationSection />
      <Footer />
      <FaqBot />
    </main>
  );
}
