import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Star, MapPin } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const data = [
  { name: 'Patient Satisfaction', value: 98, fullMark: 100 },
  { name: 'Implant Success', value: 99, fullMark: 100 },
  { name: 'On-Time Appts', value: 95, fullMark: 100 },
];

const Trust: React.FC = () => {
  return (
    <section id="trust" className="py-24 bg-brand-ivory">
      <div className="container mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Reviews & Metrics */}
          <div>
            <h2 className="text-4xl font-playfair text-brand-slate mb-8">Trusted by Families</h2>
            
            <div className="mb-12 h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart layout="vertical" data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" width={140} tick={{fontFamily: 'Lato', fill: '#2C3E50', fontSize: 14}} />
                  <Tooltip 
                    cursor={{fill: 'transparent'}}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}
                  />
                  <Bar dataKey="value" barSize={20} radius={[0, 4, 4, 0]}>
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#085E7D' : '#0BBACC'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
              <p className="text-xs text-gray-400 text-right mt-2">* Internal clinic metrics 2023</p>
            </div>

            <div className="space-y-6">
              {TESTIMONIALS.map((review) => (
                <div key={review.id} className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-brand-light">
                  <div className="flex gap-1 mb-2 text-yellow-400">
                    {[...Array(review.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                  </div>
                  <p className="text-gray-600 italic mb-4">"{review.text}"</p>
                  <p className="font-montserrat font-bold text-brand-slate text-sm">- {review.name}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Map & Location */}
          <div className="h-full min-h-[400px] bg-gray-200 rounded-xl overflow-hidden relative shadow-inner">
             {/* Simulated Map */}
             <div className="absolute inset-0 bg-slate-300 flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1717343824623-06293a62a70d?q=80&w=2121&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D$0')] bg-cover">
                <div className="bg-white/90 backdrop-blur-md p-8 rounded-lg text-center shadow-2xl max-w-xs">
                  <MapPin className="mx-auto text-brand-coral mb-4" size={32} />
                  <h3 className="font-playfair text-xl font-bold mb-2">South Florida Dental Care</h3>
                  <p className="font-lato text-gray-600 mb-4">
                    Hollywood, FL 33021
                  </p>
                  <a 
                    href="https://maps.google.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-block bg-brand-dark text-white px-6 py-2 rounded-full font-montserrat text-sm hover:bg-brand-light transition-colors"
                  >
                    Get Directions
                  </a>
                </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Trust;