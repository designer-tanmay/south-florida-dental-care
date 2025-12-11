import React from 'react';
import Navigation from './components/Navigation';
import Header from './components/Header';
import Hero from './components/Hero';
import Philosophy from './components/Philosophy';
import Gallery from './components/Gallery';
import Services from './components/Services';
import Doctor from './components/Doctor';
import Trust from './components/Trust';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { Phone } from 'lucide-react';

function App() {
  return (
    <main className="relative w-full overflow-hidden">
      <Header />
      <Navigation />
      
      <Hero />
      <Philosophy />
      <Gallery />
      <Services />
      <Doctor />
      <Trust />
      <Education />
      <Contact />
      <Footer />

      {/* Mobile Sticky CTA */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-50 flex gap-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
        <a 
          href="tel:9549666410"
          className="flex-1 bg-brand-dark text-white py-3 rounded text-center font-bold font-montserrat flex items-center justify-center gap-2"
        >
          <Phone size={18} /> Call Now
        </a>
        <a 
          href="#contact"
          className="flex-1 bg-brand-coral text-white py-3 rounded text-center font-bold font-montserrat"
        >
          Book
        </a>
      </div>
    </main>
  );
}

export default App;