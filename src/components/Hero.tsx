import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, ArrowDown, MapPin, Coffee, VolumeX, ShieldCheck } from 'lucide-react';
import { CONTACT_INFO } from '../data';

export default function Hero() {
  const handleScrollTo = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const guarantees = [
    {
      icon: <Coffee className="w-5 h-5 text-brand-gold-500" />,
      title: 'Premium Sourced Sips',
      desc: 'Single-origin coffee V60 roast & handcrafted bakes.',
    },
    {
      icon: <VolumeX className="w-5 h-5 text-brand-gold-500" />,
      title: 'Study & Work Sanctum',
      desc: 'Soundproof silent space with ultra fast fiber wifi.',
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-brand-gold-500" />,
      title: 'Patron Secured Parking',
      desc: 'Complimentary gate parking lot with electric charger.',
    },
  ];

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center items-center pt-28 pb-16 overflow-hidden">
      {/* Background visual spotlight grids */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cafe-dark-700/40 via-cafe-dark-950 to-cafe-dark-950 -z-10" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-brand-gold-700/10 rounded-full blur-[120px] pointer-events-none -z-10" />
      
      {/* Decorative vertical lines */}
      <div className="absolute inset-0 flex justify-between px-8 sm:px-16 pointer-events-none opacity-5 -z-10">
        <div className="w-[1px] h-full bg-white" />
        <div className="w-[1px] h-full bg-white hidden sm:block" />
        <div className="w-[1px] h-full bg-white hidden md:block" />
        <div className="w-[1px] h-full bg-white" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col justify-between flex-grow">
        {/* Main Content Box */}
        <div className="flex flex-col items-center text-center mt-auto mb-auto max-w-4xl mx-auto">
          {/* Spark Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 px-5 py-2 rounded-none bg-cafe-dark-900 border border-brand-gold-500/40 text-brand-gold-500 text-[10px] uppercase tracking-[0.3em] font-sans font-medium mb-10 shadow-sm"
            id="hero-badge"
          >
            <span className="w-1.5 h-1.5 bg-brand-gold-500 rounded-none" />
            Voted Top Bistro Lounge & Workspace
          </motion.div>

          {/* Majestic Hero Typography */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="font-serif font-light text-4xl sm:text-6xl md:text-8xl leading-[1.05] tracking-tight text-white mb-8"
            id="hero-title"
          >
            Ignite Your Senses <br />
            <span className="italic font-normal text-brand-gold-500">
              at Spark Cafe
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="font-sans text-stone-400 text-sm sm:text-lg leading-relaxed max-w-xl mb-12 uppercase tracking-wide font-light"
            id="hero-desc"
          >
            Where gourmet dining meets single-origin specialty brews, a garden terrace, and soundproof study sanctuaries. Your day-to-night lifestyle escape.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto px-4 mb-8"
            id="hero-actions"
          >
            <button
              onClick={() => handleScrollTo('#menu')}
              className="group bg-[#C1A27A] hover:bg-white text-cafe-dark-950 font-sans font-bold uppercase tracking-[0.2em] text-xs px-9 py-4 rounded-none transition-all duration-300 flex items-center justify-center gap-2 border border-[#C1A27A] hover:border-white"
            >
              Explore Menu
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => handleScrollTo('#planner')}
              className="bg-transparent hover:bg-white/5 text-white font-sans font-bold uppercase tracking-[0.2em] text-xs px-9 py-4 rounded-none border border-white/20 hover:border-white transition-all duration-300"
            >
              Custom Experience Builder
            </button>
          </motion.div>
        </div>

        {/* Guarantees Grid - visual bento section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-white/10"
          id="hero-guarantees"
        >
          {guarantees.map((item, idx) => (
            <div
              key={idx}
              className={`flex gap-5 p-8 bg-cafe-dark-900/40 border-b md:border-b-0 border-white/5 last:border-b-0 md:border-r border-white/10 last:border-r-0`}
            >
              <div className="flex-shrink-0 text-brand-gold-500 pt-1">
                {item.icon}
              </div>
              <div>
                <h3 className="font-serif italic text-white text-lg mb-2">{item.title}</h3>
                <p className="font-sans text-xs text-stone-400 leading-relaxed font-light">{item.desc}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bounce-down indicator */}
      <div className="mt-8">
        <button
          onClick={() => handleScrollTo('#menu')}
          className="text-stone-400 hover:text-brand-gold-500 animate-bounce transition-colors"
          aria-label="Scroll down"
        >
          <ArrowDown className="w-6 h-6" />
        </button>
      </div>
    </section>
  );
}
