import React from 'react';
import { ArrowDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1606811842243-af7e16970c1f?q=80&w=1674&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D$0" 
          alt="Dental Clinic Ambiance" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-ivory/90 via-brand-ivory/40 to-transparent" />
      </div>

      <div className="relative z-10 container mx-auto px-6 md:px-12 flex flex-col justify-center h-full">
        <div className="max-w-3xl space-y-6 animate-fade-in-up">
          <p className="text-brand-light font-montserrat tracking-widest uppercase font-semibold text-sm md:text-base">
            South Florida Dental Care
          </p>
          <h1 className="text-5xl md:text-7xl font-playfair text-brand-slate leading-tight">
            Dentistry as <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-dark to-brand-light">Transformation</span>
            <br />
            <span className="italic font-light">Care Meets Craft</span>
          </h1>
          <p className="text-xl text-gray-600 font-lato max-w-xl border-l-4 border-brand-coral pl-6 py-2">
            Precision prosthodontics with a compassionate heart. Dr. Frydman’s approach restores not just smiles, but confidence.
          </p>
          
          <div className="pt-8">
            <button 
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-brand-dark text-white px-8 py-4 font-montserrat font-medium rounded-sm shadow-lg hover:bg-brand-light transition-colors duration-300"
            >
              View Our Expertise
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-brand-slate opacity-70">
        <ArrowDown size={32} />
      </div>
    </section>
  );
};

export default Hero;