import React from 'react';
import { SERVICES } from '../constants';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const ServiceCard: React.FC<{ service: typeof SERVICES[0], index: number }> = ({ service, index }) => {
  const [ref, isVisible] = useIntersectionObserver(0.1);

  return (
    <div 
      ref={ref}
      className={`bg-white p-8 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl hover:border-brand-light/30 transition-all duration-500 transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="w-14 h-14 bg-brand-ivory rounded-full flex items-center justify-center mb-6 text-brand-dark">
        <service.icon size={28} />
      </div>
      <h3 className="text-2xl font-playfair text-brand-slate mb-4">{service.title}</h3>
      <p className="text-gray-600 font-lato leading-relaxed text-sm">{service.description}</p>
      
      <div className="mt-6">
        <a href="#contact" className="text-brand-coral font-montserrat text-sm font-semibold hover:text-brand-dark transition-colors inline-flex items-center gap-2">
          Consultation Request
          <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
    </div>
  );
};

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-gradient-to-b from-brand-ivory to-white">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-16">
           <h4 className="text-brand-dark font-montserrat font-bold tracking-widest uppercase mb-2">Our Expertise</h4>
           <h2 className="text-4xl md:text-5xl font-playfair text-brand-slate">Clinical Excellence &<br/>Patient Comfort</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;