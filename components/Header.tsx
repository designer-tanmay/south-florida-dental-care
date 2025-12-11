import React, { useState, useEffect } from 'react';
import { Phone, Calendar } from 'lucide-react';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled 
          ? 'bg-brand-ivory/90 backdrop-blur-md shadow-sm border-gray-200 py-3' 
          : 'bg-transparent border-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Brand Logo / Name */}
        <div 
          className={`flex flex-col transition-all duration-300 ${
            scrolled ? 'opacity-100 transform translate-y-0' : 'opacity-100 transform translate-y-0'
          }`}
        >
           <span className="font-playfair font-bold text-xl leading-none text-brand-dark">
             South Florida Dental Care
           </span>
           <span className={`text-xs text-gray-500 font-montserrat tracking-wider mt-1 ${scrolled ? 'hidden md:block' : 'block'}`}>
             Drs. Pass & Frydman, P.A.
           </span>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-4 md:gap-8">
           <a 
             href="tel:9549666410" 
             className="flex items-center gap-2 font-montserrat font-semibold transition-colors text-brand-slate hover:text-brand-coral group"
           >
             <div className="p-2 rounded-full bg-white/50 group-hover:bg-brand-coral/10 transition-colors">
               <Phone size={18} className="text-brand-coral" />
             </div>
             <span className="hidden md:inline text-lg tracking-tight">(954) 966-6410</span>
             <span className="md:hidden text-sm">Call</span>
           </a>
           
           <a 
             href="#contact" 
             className="bg-brand-coral text-white px-5 py-2.5 rounded-full font-montserrat text-sm font-bold shadow-lg shadow-brand-coral/30 hover:bg-brand-dark hover:scale-105 transition-all flex items-center gap-2"
           >
             <Calendar size={16} />
             <span className="hidden sm:inline">Book Appointment</span>
             <span className="sm:hidden">Book</span>
           </a>
        </div>
      </div>
    </header>
  );
};

export default Header;