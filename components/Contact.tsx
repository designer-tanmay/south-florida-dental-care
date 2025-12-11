import React, { useState } from 'react';
import { Phone, UploadCloud, CheckCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Consultation',
    doctor: 'No Preference',
    hasPhoto: false
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFormData(prev => ({ ...prev, hasPhoto: true }));
    }
  };

  return (
    <section id="contact" className="py-24 bg-brand-slate text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16">
          
          <div className="w-full lg:w-1/2">
            <h2 className="text-5xl font-playfair mb-6">Begin Your<br/><span className="text-brand-light">Transformation</span></h2>
            <p className="text-gray-300 font-lato text-lg mb-8">
              We invite you to experience the difference of care crafted around you. Schedule your visit or request a virtual smile assessment.
            </p>
            
            <div className="flex flex-col gap-6">
              <a href="tel:9549666410" className="flex items-center gap-4 bg-white/10 p-6 rounded-lg backdrop-blur-sm hover:bg-white/20 transition-all border border-white/10 group">
                <div className="bg-brand-coral p-3 rounded-full text-white group-hover:scale-110 transition-transform">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-400 font-montserrat uppercase">Call us directly</p>
                  <p className="text-2xl font-playfair">(954) 966-6410</p>
                </div>
              </a>
              
              <div className="p-6">
                <h4 className="font-playfair text-xl mb-2">Clinic Hours</h4>
                <ul className="space-y-2 text-gray-400 font-lato text-sm">
                  <li className="flex justify-between border-b border-gray-700 pb-2"><span>Mon - Thu</span> <span>8:00 AM - 5:00 PM</span></li>
                  <li className="flex justify-between border-b border-gray-700 pb-2"><span>Friday</span> <span>8:00 AM - 2:00 PM</span></li>
                  <li className="flex justify-between"><span>Weekend</span> <span>Closed</span></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/2 bg-white text-brand-slate rounded-2xl p-8 shadow-2xl">
            <h3 className="text-2xl font-playfair mb-6">Request Appointment</h3>
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Full Name</label>
                <input 
                  type="text" 
                  name="name" 
                  className="w-full border-b-2 border-gray-200 focus:border-brand-dark outline-none py-2 bg-transparent transition-colors"
                  placeholder="Jane Doe"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Phone</label>
                  <input 
                    type="tel" 
                    name="phone"
                    className="w-full border-b-2 border-gray-200 focus:border-brand-dark outline-none py-2 bg-transparent transition-colors"
                    placeholder="(555) 555-5555"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Email</label>
                  <input 
                    type="email" 
                    name="email"
                    className="w-full border-b-2 border-gray-200 focus:border-brand-dark outline-none py-2 bg-transparent transition-colors"
                    placeholder="jane@example.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Interest</label>
                  <select 
                    name="service"
                    className="w-full border-b-2 border-gray-200 focus:border-brand-dark outline-none py-2 bg-transparent transition-colors"
                    value={formData.service}
                    onChange={handleChange}
                  >
                    <option>New Patient Exam</option>
                    <option>Implants Consultation</option>
                    <option>Veneers / Aesthetics</option>
                    <option>Emergency</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Preferred Doctor</label>
                  <select 
                    name="doctor"
                    className="w-full border-b-2 border-gray-200 focus:border-brand-dark outline-none py-2 bg-transparent transition-colors"
                    value={formData.doctor}
                    onChange={handleChange}
                  >
                    <option>No Preference</option>
                    <option>Dr. Leonardo Frydman</option>
                    <option>Dr. Pass</option>
                  </select>
                </div>
              </div>

              <div className="pt-4">
                <label className="flex items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors group relative">
                   <div className="flex flex-col items-center">
                     {formData.hasPhoto ? <CheckCircle className="text-green-500 mb-2" /> : <UploadCloud className="text-gray-400 mb-2 group-hover:text-brand-dark" />}
                     <span className="text-sm text-gray-500 font-montserrat">{formData.hasPhoto ? "Photo Attached" : "Upload a smile photo (Optional)"}</span>
                     <span className="text-xs text-gray-400 mt-1">For first review</span>
                   </div>
                   <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                </label>
              </div>

              <div className="flex items-center gap-2 pt-2">
                 <input type="checkbox" id="consent" className="accent-brand-dark" />
                 <label htmlFor="consent" className="text-xs text-gray-500">I consent to receiving communications via SMS/Email.</label>
              </div>

              <button className="w-full bg-brand-dark text-white py-4 font-montserrat font-bold uppercase tracking-widest hover:bg-brand-slate transition-colors shadow-lg mt-4">
                Submit Request
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;