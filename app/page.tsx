import BackgroundLayer from "@/components/BackgroundLayer";
import GoldParticles from "@/components/GoldParticles";
import WeddingHero from "@/components/WeddingHero";
import CoupleSection from "@/components/CoupleSection";
import EventsSection from "@/components/EventsSection";
import CountdownSection from "@/components/CountdownSection";
import VenueSection from "@/components/VenueSection";
import FooterSection from "@/components/FooterSection";
import AppShell from "@/components/AppShell";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <BackgroundLayer />
      <GoldParticles />

      <AppShell>
        <div className="relative z-10 mx-auto max-w-invite">
          <WeddingHero />
          <CoupleSection />
          <EventsSection />
          <CountdownSection />
          <VenueSection />
          <FooterSection />
        </div>
      </AppShell>
    </main>
  );
}
