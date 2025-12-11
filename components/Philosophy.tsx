import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const Philosophy: React.FC = () => {
  const [ref, isVisible] = useIntersectionObserver(0.3);

  return (
    <section id="philosophy" className="relative min-h-[60vh] bg-brand-slate flex items-center justify-center py-20 overflow-hidden">
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        {/* Abstract geometric shapes or video loop simulation */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-light rounded-full mix-blend-overlay filter blur-[100px] animate-float" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-brand-coral rounded-full mix-blend-overlay filter blur-[80px] animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <div 
        ref={ref}
        className={`relative z-10 text-center px-6 max-w-4xl transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <h2 className="text-3xl md:text-5xl font-playfair text-white leading-relaxed">
          "Medicine Meets Craft — 
          <br />
          <span className="italic text-brand-light">Dentistry as Transformation</span>"
        </h2>
        <div className="w-24 h-1 bg-brand-coral mx-auto my-8" />
        <p className="text-gray-300 font-lato text-lg md:text-xl leading-relaxed">
          We believe that every procedure is an opportunity to improve quality of life. From the moment you walk in, you are not just a patient, but a partner in your own transformation.
        </p>
      </div>
    </section>
  );
};

export default Philosophy;