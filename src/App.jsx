import { useEffect, useState } from "react";
import AboutSection from "./components/AboutSection";
import AchievementsSection from "./components/AchievementsSection";
import BmiCalculatorSection from "./components/BmiCalculatorSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import GallerySection from "./components/GallerySection";
import HeroSection from "./components/HeroSection";
import MembershipModal from "./components/MembershipModal";
import Navbar from "./components/Navbar";
import OfferBanner from "./components/OfferBanner";
import PricingSection from "./components/PricingSection";
import ServicesSection from "./components/ServicesSection";
import StickyJoinButton from "./components/StickyJoinButton";
import TimingSection from "./components/TimingSection";
import TrainersSection from "./components/TrainersSection";
import TransformationSection from "./components/TransformationSection";

function App() {
  const [isMembershipOpen, setIsMembershipOpen] = useState(false);
  const [hasAutoOpened, setHasAutoOpened] = useState(false);
  const [isOfferBannerVisible, setIsOfferBannerVisible] = useState(false);
  const [offerBannerHeight, setOfferBannerHeight] = useState(0);

  useEffect(() => {
    if (hasAutoOpened) return undefined;

    const timer = window.setTimeout(() => {
      setIsMembershipOpen(true);
      setHasAutoOpened(true);
    }, 5000);

    return () => window.clearTimeout(timer);
  }, [hasAutoOpened]);

  return (
    <div className="relative overflow-x-hidden">
      <OfferBanner
        isVisible={isOfferBannerVisible}
        onOpenModal={() => setIsMembershipOpen(true)}
        onClose={() => setIsOfferBannerVisible(false)}
        onHeightChange={setOfferBannerHeight}
      />
      <Navbar
        bannerOffset={offerBannerHeight}
        onOpenModal={() => setIsMembershipOpen(true)}
      />
      <main>
        <HeroSection
          bannerOffset={offerBannerHeight}
          onOpenModal={() => setIsMembershipOpen(true)}
        />
        <AboutSection />
        <ServicesSection />
        <GallerySection />
        <PricingSection onOpenModal={() => setIsMembershipOpen(true)} />
        <TimingSection />
        <TransformationSection onOpenModal={() => setIsMembershipOpen(true)} />
        <BmiCalculatorSection />
        <AchievementsSection />
        <TrainersSection />
        <ContactSection />
      </main>
      <Footer />
      <StickyJoinButton onOpenModal={() => setIsMembershipOpen(true)} />
      <MembershipModal
        isOpen={isMembershipOpen}
        onClose={() => setIsMembershipOpen(false)}
      />
    </div>
  );
}

export default App;
