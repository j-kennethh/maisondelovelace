import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutGallery } from './components/AboutGallery';
import { Amenities } from './components/Amenities';
import { BookingSection } from './components/BookingSection';
import { LocationRules } from './components/LocationRules';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1F2421]">
      <Navbar />
      <main>
        <Hero />
        <AboutGallery />
        <Amenities />
        <BookingSection />
        <LocationRules />
      </main>
      <Footer />
    </div>
  );
}
