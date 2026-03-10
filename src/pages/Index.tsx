import { Navbar, HeroSection } from "@/components/HeroSection";
import TechSection from "@/components/TechSection";
import StatsSection from "@/components/StatsSection";
import ProblemSection from "@/components/ProblemSection";
import ServicesSection from "@/components/ServicesSection";
import ProcessSection from "@/components/ProcessSection";
import FreeSessionSection from "@/components/FreeSessionSection";
import WorkshopsSection from "@/components/WorkshopsSection";
import WhySection from "@/components/WhySection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => (
  <div className="min-h-screen">
    <Navbar />
    <HeroSection />
    <TechSection />
    <StatsSection />
    <ProblemSection />
    <ServicesSection />
    <ProcessSection />
    <FreeSessionSection />
    <WorkshopsSection />
    <WhySection />
    <CTASection />
    <Footer />
  </div>
);

export default Index;
