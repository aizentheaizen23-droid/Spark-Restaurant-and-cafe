import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Coffee, Flame, Menu, X, BookOpen, Utensils, MessageSquare, MapPin, ShoppingBag } from 'lucide-react';
import { CONTACT_INFO } from '../data';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

export default function Header({ cartCount, onOpenCart }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Menu Specials', href: '#menu', icon: <Utensils className="w-4 h-4" /> },
    { label: 'Spaces & Study', href: '#spaces', icon: <BookOpen className="w-4 h-4" /> },
    { label: 'Spark Planner', href: '#planner', icon: <Flame className="w-4 h-4" /> },
    { label: 'Reviews', href: '#reviews', icon: <MessageSquare className="w-4 h-4" /> },
    { label: 'Location', href: '#location', icon: <MapPin className="w-4 h-4" /> },
  ];

  const handleScrollTo = (id: string) => {
    setIsOpen(false);
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="header-nav"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-cafe-dark-950/90 backdrop-blur-md py-3 border-b border-cafe-dark-800'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3.5 group"
            id="nav-logo"
          >
            <div className="bg-gradient-to-tr from-brand-gold-600 to-brand-gold-500 p-2.5 rounded-none text-cafe-dark-950 shadow-sm group-hover:scale-105 transition-transform duration-200">
              <SparkIcon className="w-5 h-5 font-bold" />
            </div>
            <div>
              <span className="font-serif font-black text-2xl sm:text-3xl tracking-tighter text-white group-hover:text-brand-gold-500 transition-colors duration-200">
                SPARK
              </span>
              <span className="block text-[8px] uppercase tracking-[0.4em] text-brand-gold-500 font-semibold leading-none mt-1">
                Specialty Coffee & Kitchen
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1" id="desktop-menu">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleScrollTo(item.href);
                }}
                className="font-sans text-xs uppercase tracking-[0.2em] font-medium text-stone-300 hover:text-brand-gold-500 px-4 py-3 transition-colors duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Action Button */}
          <div className="hidden md:flex items-center gap-5">
            <button
              onClick={onOpenCart}
              className="relative text-stone-300 hover:text-brand-gold-500 font-sans text-xs font-bold uppercase tracking-[0.25em] transition-colors duration-250 cursor-pointer flex items-center gap-2"
            >
              <ShoppingBag className="w-4 h-4 text-[#C1A27A]" />
              <span>Cart</span>
              {cartCount > 0 && (
                <span className="bg-[#C1A27A] text-cafe-dark-950 font-sans font-bold text-[9px] px-1.5 py-0.5 rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
            <a
              href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Hi%20Spark%20Cafe,%20I'd%20like%20to%20reserve%20a%20table%20or%20study%20desk!`}
              target="_blank"
              rel="noreferrer"
              className="text-stone-300 hover:text-brand-gold-500 font-sans text-xs font-bold uppercase tracking-[0.25em] transition-colors duration-250 cursor-pointer"
            >
              WhatsApp Us
            </a>
            <button
              onClick={() => handleScrollTo('#study-booking')}
              className="bg-white hover:bg-brand-gold-500 text-cafe-dark-950 font-sans font-bold uppercase tracking-[0.15em] px-5 py-3 rounded-none text-xs transition-all duration-200 hover:-translate-y-0.5"
              id="cta-book-study"
            >
              Book Desk
            </button>
          </div>

          {/* Mobile menu toggle */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onOpenCart}
              className="relative p-2.5 text-stone-300 hover:text-white hover:bg-cafe-dark-900 border border-white/5 flex items-center justify-center gap-1 cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[#C1A27A]" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#C1A27A] text-cafe-dark-950 font-bold text-[8px] w-4 h-4 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={() => handleScrollTo('#study-booking')}
              className="bg-[#C1A27A] text-cafe-dark-950 font-sans font-bold uppercase tracking-widest px-3 py-2 text-[10px]"
            >
              Book Desk
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-stone-300 hover:text-white hover:bg-cafe-dark-900 focus:outline-none"
              id="mobile-menu-toggle"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile nav panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-cafe-dark-900/98 border-b border-cafe-dark-800 backdrop-blur-lg overflow-hidden"
            id="mobile-nav-panel"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleScrollTo(item.href);
                  }}
                  className="flex items-center gap-3.5 text-stone-300 hover:text-brand-gold-500 p-3.5 transition-colors duration-150 font-sans uppercase tracking-widest text-xs border-b border-white/5"
                >
                  <span className="text-brand-gold-500">{item.icon}</span>
                  {item.label}
                </a>
              ))}
              <div className="pt-6 flex flex-col gap-3">
                <a
                  href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Hi%20Spark%20Cafe!`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full text-center bg-cafe-dark-850 border border-white/10 hover:bg-cafe-dark-800 text-stone-100 font-sans font-bold uppercase tracking-widest py-3 text-xs"
                >
                  WhatsApp Inquiry
                </a>
                <button
                  onClick={() => handleScrollTo('#study-booking')}
                  className="w-full text-center bg-white hover:bg-brand-gold-500 text-cafe-dark-950 font-sans font-bold uppercase tracking-widest py-3 text-xs"
                >
                  Book Workspace Desk
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// Spark icon combining flame and coffee sparks
function SparkIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12 2C12 2 14.5 7.5 16.5 9.5C18.5 11.5 22 12 22 12C22 12 18.5 12.5 16.5 14.5C14.5 16.5 12 22 12 22C12 22 9.5 16.5 7.5 14.5C5.5 12.5 2 12 2 12C2 12 5.5 11.5 7.5 9.5C9.5 7.5 12 2 12 2Z" />
    </svg>
  );
}
