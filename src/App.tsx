import { useState } from 'react';
import { ChecklistExplorer } from './components/ChecklistExplorer';
import { FaqAndFooter } from './components/FaqAndFooter';
import { HeroSection } from './components/HeroSection';
import { LocationsAndProof } from './components/LocationsAndProof';
import { Navbar } from './components/Navbar';
import { QuoteBookingSection } from './components/QuoteBookingSection';
import { ServicesShowcase } from './components/ServicesShowcase';
import { ServiceId } from './data/maidsData';

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceId>('routine');

  const scrollToQuote = () => {
    const el = document.getElementById('quote');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectService = (serviceId: ServiceId) => {
    setSelectedService(serviceId);
    scrollToQuote();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF8] text-[#161B18]">
      <Navbar onNavigateQuote={scrollToQuote} />
      <main className="flex-1">
        <HeroSection onStartQuote={scrollToQuote} />
        <ServicesShowcase onSelectService={handleSelectService} />
        <ChecklistExplorer />
        <QuoteBookingSection
          selectedService={selectedService}
          onChangeService={setSelectedService}
        />
        <LocationsAndProof />
      </main>
      <FaqAndFooter onNavigateQuote={scrollToQuote} />
    </div>
  );
}
