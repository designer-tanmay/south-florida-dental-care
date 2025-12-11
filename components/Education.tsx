import React from 'react';
import { BLOG_POSTS } from '../constants';
import { ArrowUpRight } from 'lucide-react';

const Education: React.FC = () => {
  return (
    <section id="education" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-playfair text-brand-slate">Education Hub</h2>
            <p className="text-gray-500 font-lato mt-2">Insights from Dr. Frydman and the team.</p>
          </div>
          <a href="#" className="hidden md:flex items-center gap-2 text-brand-dark font-montserrat font-semibold hover:underline">
            View All Articles <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <article 
              key={post.id} 
              className={`group relative rounded-lg overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-300 h-80 flex flex-col justify-end p-8 ${post.isFeatured ? 'bg-brand-dark text-white' : 'bg-brand-ivory text-brand-slate'}`}
            >
              {post.isFeatured && (
                <span className="absolute top-6 right-6 bg-brand-coral text-white text-xs px-2 py-1 rounded font-bold uppercase tracking-wide">
                  Featured
                </span>
              )}
              
              <div className="relative z-10">
                <p className={`text-xs font-montserrat mb-2 ${post.isFeatured ? 'text-brand-light' : 'text-gray-500'}`}>
                  {post.date} • {post.author}
                </p>
                <h3 className="text-2xl font-playfair font-bold mb-3 group-hover:translate-x-1 transition-transform">
                  {post.title}
                </h3>
                <p className={`font-lato text-sm mb-4 ${post.isFeatured ? 'text-gray-300' : 'text-gray-600'}`}>
                  {post.excerpt}
                </p>
                <button className={`text-sm font-bold border-b-2 pb-1 ${post.isFeatured ? 'border-brand-light text-brand-light' : 'border-brand-dark text-brand-dark'}`}>
                  Read Article
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;