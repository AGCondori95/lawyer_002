import { NewHeader } from "./components/NewHeader";
import { NewHero } from "./components/NewHero";
import { TeamSection } from "./components/TeamSection";
import { ServicesSection } from "./components/ServicesSection";
import { WhyUsSection } from "./components/WhyUsSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { FAQSection } from "./components/FAQSection";
import { CTASection } from "./components/CTASection";
import { NewFooter } from "./components/NewFooter";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <NewHeader />
      <main>
        <NewHero />
        <TeamSection />
        <ServicesSection />
        <WhyUsSection />
        <TestimonialsSection />
        <FAQSection />
        <CTASection />
      </main>
      <NewFooter />
    </div>
  );
}
