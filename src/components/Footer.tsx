import React from 'react';
import { ArrowUp, Heart, Sparkles } from 'lucide-react';
import { CONTACT_INFO } from '../data';

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-cafe-dark-950 border-t border-white/10 py-16 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[200px] h-[200px] bg-brand-gold-700/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 border-b border-white/5 pb-10 mb-10">
          
          {/* Logo Brand Brand */}
          <div className="text-center md:text-left">
            <span className="font-serif font-light text-2xl tracking-wide text-white">
              S P A R K
            </span>
            <span className="block text-[8px] uppercase font-bold tracking-[0.35em] text-brand-gold-500 mt-1">
              RESTAURANT & CAFE
            </span>
          </div>

          {/* Quick linkages */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-[9px] tracking-widest font-sans font-bold uppercase text-stone-400">
            <a href="#hero" className="hover:text-brand-gold-500 transition-colors">Home</a>
            <a href="#menu" className="hover:text-brand-gold-500 transition-colors">Menu Specials</a>
            <a href="#spaces" className="hover:text-brand-gold-500 transition-colors">Spaces</a>
            <a href="#planner" className="hover:text-brand-gold-500 transition-colors">Experience Builder</a>
            <a href="#reviews" className="hover:text-brand-gold-500 transition-colors">Guestbook</a>
            <a href="#location" className="hover:text-brand-gold-500 transition-colors">Coordinates</a>
          </div>

          {/* Back to top button */}
          <button
            onClick={handleScrollToTop}
            className="p-3 rounded-none bg-cafe-dark-900 hover:bg-white/5 border border-white/10 text-stone-400 hover:text-brand-gold-500 transition-all cursor-pointer"
            aria-label="Back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

        {/* Legal copyrights details */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-stone-500 font-sans uppercase tracking-widest font-light">
          <div>
            © {new Date().getFullYear()} Spark Bistro Café & Lounge. All rights reserved.
          </div>
          <div className="flex items-center gap-1.5">
            <span>Crafted for a superior digital gastronomy experience.</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
