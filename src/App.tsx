import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PainPointsSection } from './components/PainPointsSection';
import { BooksAndBentoSection } from './components/BooksAndBentoSection';
import { ClosingAndReportsSection } from './components/ClosingAndReportsSection';
import { PricingAndFaqSection } from './components/PricingAndFaqSection';
import { FooterSection } from './components/FooterSection';

export function App() {
  return (
    <div className="min-h-screen bg-[#FFFDFB] text-[#171412]">
      <Navbar />
      <main>
        <HeroSection />
        <PainPointsSection />
        <BooksAndBentoSection />
        <ClosingAndReportsSection />
        <PricingAndFaqSection />
      </main>
      <FooterSection />
    </div>
  );
}

export default App;
