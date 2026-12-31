import { BookingSection } from './components/BookingSection';
import { DocumentChecklist } from './components/DocumentChecklist';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ServicesDirectory } from './components/ServicesDirectory';
import { WhyAndLocation } from './components/WhyAndLocation';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <main>
        <HeroSection />
        <ServicesDirectory />
        <DocumentChecklist />
        <BookingSection />
        <WhyAndLocation />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
