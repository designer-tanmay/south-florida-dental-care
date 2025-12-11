import React from 'react';
import { TIMELINE } from '../constants';

const Doctor: React.FC = () => {
  return (
    <section id="doctor" className="py-24 bg-brand-slate text-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-playfair mb-4">Meet Our Doctors</h2>
          <p className="text-gray-300 font-lato text-lg">
            A partnership built on decades of experience, compassion, and clinical mastery.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start mb-24">
          
          {/* Dr. Pass */}
          <div className="group">
            <div className="relative rounded-lg overflow-hidden shadow-2xl border-4 border-gray-700/50 mb-8 aspect-[3/4]">
               <img 
                 src="https://images.unsplash.com/photo-1688588162416-f7a7e726e0bf?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D$0" 
                 alt="Dr. Pass" 
                 className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-brand-slate via-transparent to-transparent opacity-90" />
               <div className="absolute bottom-0 left-0 right-0 p-8">
                 <h3 className="text-3xl font-playfair mb-1">Dr. Pass</h3>
                 <p className="text-gray-400 font-montserrat text-sm tracking-wider uppercase">General Dentist & Partner</p>
               </div>
            </div>
            <div className="pl-4 border-l-2 border-gray-600">
              <p className="text-gray-300 font-lato leading-relaxed">
                With a focus on preventative care and long-term oral health, Dr. Pass brings warmth and precision to family dentistry. His commitment to patient comfort ensures a relaxed experience for every visit.
              </p>
            </div>
          </div>

          {/* Dr. Frydman */}
          <div className="group">
            <div className="relative rounded-lg overflow-hidden shadow-2xl border-4 border-brand-dark/50 mb-8 aspect-[3/4]">
               <img 
                 src="https://images.unsplash.com/photo-1620928269189-dc4ee9d981c0?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D$0" 
                 alt="Dr. Leonardo Frydman" 
                 className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-brand-slate via-transparent to-transparent opacity-90" />
               <div className="absolute bottom-0 left-0 right-0 p-8">
                 <h3 className="text-3xl font-playfair mb-1">Dr. Leonardo Frydman</h3>
                 <p className="text-brand-light font-montserrat text-sm tracking-wider uppercase">Prosthodontist & Founder</p>
               </div>
            </div>
            <div className="pl-4 border-l-2 border-brand-coral">
              <p className="text-gray-300 font-lato leading-relaxed">
                Specializing in complex rehabilitation and cosmetic transformation, Dr. Frydman combines high-end clinical training with a deep history of community service to restore smiles and confidence.
              </p>
            </div>
          </div>

        </div>

        {/* Timeline (Frydman specific as per canon) */}
        <div className="max-w-4xl mx-auto bg-white/5 rounded-3xl p-8 md:p-12 border border-white/10 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-brand-light/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
             
             <div className="relative z-10">
                <h3 className="text-2xl md:text-3xl font-playfair mb-10 text-center">A Legacy of Service: Dr. Frydman's Journey</h3>
                <div className="space-y-10 relative pl-8 md:pl-0">
                  {/* Vertical Line */}
                  <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-brand-light/30 transform -translate-x-1/2 hidden md:block" />
                  <div className="absolute left-[39px] top-0 bottom-0 w-px bg-brand-light/30 md:hidden" />

                  {TIMELINE.map((event, index) => (
                    <div key={index} className={`relative flex items-center justify-between md:gap-10 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                      
                      {/* Empty side for desktop */}
                      <div className="hidden md:block w-1/2" />

                      {/* Dot */}
                      <div className="absolute left-[39px] md:left-1/2 w-4 h-4 bg-brand-coral rounded-full border-4 border-brand-slate transform -translate-x-1/2 z-20 shadow-[0_0_0_4px_rgba(242,92,84,0.2)]" />

                      {/* Content */}
                      <div className="w-full md:w-1/2 pl-12 md:pl-0">
                         <div className={`relative p-6 rounded-lg bg-white/5 hover:bg-white/10 transition-colors border border-white/5 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                            <span className="text-brand-coral font-montserrat text-xs font-bold tracking-widest block mb-2">{event.year}</span>
                            <h4 className="text-xl font-playfair mb-2 text-white">{event.title}</h4>
                            <p className="text-gray-400 font-lato text-sm leading-relaxed">{event.description}</p>
                         </div>
                      </div>

                    </div>
                  ))}
                </div>
             </div>
        </div>

      </div>
    </section>
  );
};

export default Doctor;