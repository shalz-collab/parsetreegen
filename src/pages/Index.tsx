import Navigation from "../components/Navigation";
import HeroSection from "../components/HeroSection";
import AboutSection from "../components/AboutSection";
import MethodologySection from "../components/MethodologySection";
import CompilerDemo from "../components/CompilerDemo";
import ResultsSection from "../components/ResultsSection";
import ContactSection from "../components/ContactSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <MethodologySection />
      <CompilerDemo />
      <ResultsSection />
      <ContactSection />
    </div>
  );
};

export default Index;
