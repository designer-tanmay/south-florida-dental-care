import React, { useState, useRef } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const Gallery: React.FC = () => {
  const [sliderValue, setSliderValue] = useState(50);
  const [isInteracting, setIsInteracting] = useState(false);
  const [ref, isVisible] = useIntersectionObserver(0.2);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percentage = (x / rect.width) * 100;
    setSliderValue(percentage);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    handleMove(e.touches[0].clientX);
  };

  const handleInteractionStart = () => setIsInteracting(true);
  const handleInteractionEnd = () => setIsInteracting(false);

  return (
    <section id="gallery" className="py-24 bg-brand-ivory relative select-none">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-playfair text-brand-slate mb-4">Transformation Gallery</h2>
          <p className="text-gray-600 font-lato">Witness the power of precision prosthodontics.</p>
        </div>

        <div 
          ref={ref}
          className={`relative max-w-5xl mx-auto h-[400px] md:h-[600px] rounded-lg overflow-hidden shadow-2xl transition-all duration-1000 ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
          onMouseMove={handleMouseMove}
          onTouchMove={handleTouchMove}
          onMouseDown={handleInteractionStart}
          onMouseUp={handleInteractionEnd}
          onMouseLeave={handleInteractionEnd}
          onTouchStart={handleInteractionStart}
          onTouchEnd={handleInteractionEnd}
        >
          <div ref={containerRef} className="relative w-full h-full cursor-col-resize group">
            {/* After Image (Background) */}
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url('https://images.unsplash.com/photo-1658847075261-84ecf3e4ca56?q=80&w=2833&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D$0')` }}
            >
              <div className="absolute top-8 right-8 bg-black/50 backdrop-blur-sm text-white px-6 py-2 rounded-full border border-white/20 shadow-xl">
                <span className="font-montserrat font-bold tracking-widest text-sm md:text-base">AFTER</span>
              </div>
            </div>

            {/* Before Image (Foreground, clipped) */}
            <div 
              className="absolute inset-0 bg-cover bg-center border-r-4 border-white shadow-[10px_0_30px_rgba(0,0,0,0.5)]"
              style={{ 
                backgroundImage: `url('https://images.unsplash.com/photo-1660732205543-dfef1a8761f7?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D$0')`,
                width: `${sliderValue}%`
              }}
            >
              <div className="absolute top-8 left-8 bg-black/50 backdrop-blur-sm text-white px-6 py-2 rounded-full border border-white/20 shadow-xl">
                <span className="font-montserrat font-bold tracking-widest text-sm md:text-base">BEFORE</span>
              </div>
            </div>

            {/* Handle */}
            <div 
              className="absolute top-0 bottom-0 w-1 bg-transparent flex items-center justify-center z-10"
              style={{ left: `${sliderValue}%` }}
            >
              <div className={`
                w-10 h-10 rounded-full flex items-center justify-center -ml-1 border-2 border-white
                transition-all duration-200 shadow-[0_0_20px_rgba(0,0,0,0.3)]
                ${isInteracting ? 'bg-brand-coral scale-110 ring-4 ring-brand-coral/40' : 'bg-brand-dark group-hover:bg-brand-coral'}
              `}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                  <path d="M18 8L22 12L18 16"></path>
                  <path d="M6 8L2 12L6 16"></path>
                </svg>
              </div>
            </div>
            
            {/* Story Overlay */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-8 md:p-12 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center text-center">
               <p className="text-white italic font-playfair text-xl md:text-2xl max-w-2xl drop-shadow-md leading-relaxed">"I can finally smile in family photos again. Dr. Frydman gave me my life back."</p>
               <div className="w-12 h-1 bg-brand-coral my-4"></div>
               <p className="text-brand-light font-montserrat text-sm font-semibold uppercase tracking-wider">— Full Mouth Rehabilitation Case</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;