import Footer from "@/components/Footer";
import GuideTeaser from "@/components/GuideTeaser";
import HeroSection from "@/components/HeroSection";
import SiteHeader from "@/components/SiteHeader";
import TripPlanner from "@/components/TripPlanner";
import TrustStrip from "@/components/TrustStrip";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <TrustStrip />
        <TripPlanner />
        <GuideTeaser />
      </main>
      <Footer />
    </>
  );
}
