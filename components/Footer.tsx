import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-slate text-gray-400 py-12 border-t border-gray-800 font-lato text-sm">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <h5 className="text-white font-playfair text-lg mb-1">South Florida Dental Care</h5>
          <p>Drs. Pass & Frydman, P.A.</p>
        </div>

        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">HIPAA PDF</a>
          <a href="#" className="hover:text-white transition-colors">Accessibility</a>
        </div>

        <div className="text-center md:text-right">
          <p>&copy; {new Date().getFullYear()} All Rights Reserved.</p>
          <p className="text-xs mt-1 opacity-50">Designed with Care & Craft.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;