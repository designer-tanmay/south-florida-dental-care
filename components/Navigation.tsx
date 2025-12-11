import React, { useState, useEffect } from 'react';
import { SECTIONS } from '../constants';

const Navigation: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('hero');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 2;
      
      for (const section of SECTIONS) {
        const element = document.getElementById(section.id);
        if (element) {
          const { top, bottom } = element.getBoundingClientRect();
          const absoluteTop = top + window.scrollY;
          const absoluteBottom = bottom + window.scrollY;

          if (scrollPosition >= absoluteTop && scrollPosition < absoluteBottom) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed right-6 top-1/2 transform -translate-y-1/2 z-50 hidden md:flex flex-col items-end gap-4">
      {SECTIONS.map((section) => (
        <button
          key={section.id}
          onClick={() => scrollToSection(section.id)}
          className="group flex items-center gap-3 focus:outline-none"
          aria-label={`Scroll to ${section.label}`}
        >
          <span 
            className={`font-montserrat text-sm font-medium transition-all duration-300 ${
              activeSection === section.id 
                ? 'opacity-100 translate-x-0 text-brand-dark' 
                : 'opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 text-gray-500'
            }`}
          >
            {section.label}
          </span>
          <div 
            className={`h-2 w-2 rounded-full transition-all duration-300 ${
              activeSection === section.id 
                ? 'bg-brand-light scale-125' 
                : 'bg-gray-300 group-hover:bg-brand-dark'
            }`}
          />
        </button>
      ))}
      <div className="absolute top-0 bottom-0 right-[3px] w-[2px] bg-gray-200 -z-10 rounded-full" />
    </nav>
  );
};

export default Navigation;