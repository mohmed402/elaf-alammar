import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesGrid from "@/components/ServicesGrid";
import PortfolioGallery from "@/components/PortfolioGallery";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="site-wrapper">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesGrid />
        <PortfolioGallery />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
