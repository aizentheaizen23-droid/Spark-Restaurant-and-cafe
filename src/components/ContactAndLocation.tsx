import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, MessageSquare, MapPin, Clock, Copy, Check, Instagram, Facebook, Compass, ShieldAlert } from 'lucide-react';
import { CONTACT_INFO } from '../data';

export default function ContactAndLocation() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(CONTACT_INFO.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="location" className="py-24 bg-cafe-dark-900/40 relative">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cafe-dark-800 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title details location contact */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 text-brand-gold-500 text-[10px] font-sans font-bold uppercase tracking-[0.3em] mb-4">
            — Directional Details —
          </div>
          <h2 className="font-serif font-light text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight">
            Find Us <span className="italic font-normal text-brand-gold-500">& Stay Connected</span>
          </h2>
          <p className="font-sans text-stone-400 text-sm mt-3 leading-relaxed font-light max-w-lg mx-auto">
            Easily locate our physical address or initiate a quick digital dialogue with our hosting team.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch" id="location-box">
          
          {/* Left Block: Contact Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            
            {/* Direct Dial Core Card */}
            <div className="bg-cafe-dark-950 border border-white/10 p-6 sm:p-8 rounded-none space-y-6">
              <h3 className="font-sans font-bold text-sm uppercase tracking-[0.2em] text-[#C1A27A]">Direct Connections</h3>
              
              <div className="space-y-4">
                {/* Phone */}
                <a
                  href={`tel:${CONTACT_INFO.phone}`}
                  className="flex items-center gap-4 p-4 rounded-none bg-cafe-dark-900 border border-white/5 hover:border-brand-gold-500/30 transition-all group"
                >
                  <div className="bg-brand-gold-500/10 p-3 rounded-none text-brand-gold-500 group-hover:scale-105 transition-transform shrink-0 border border-brand-gold-500/10">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-stone-500 tracking-wider">Call Phone Reservations</span>
                    <span className="block font-serif italic text-base sm:text-lg text-white group-hover:text-brand-gold-500 transition-colors mt-0.5">
                      {CONTACT_INFO.phone}
                    </span>
                  </div>
                </a>

                {/* WhatsApp */}
                <a
                  href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Hi%20Spark%20Cafe!`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 p-4 rounded-none bg-cafe-dark-900 border border-white/5 hover:border-brand-gold-500/30 transition-all group"
                >
                  <div className="bg-brand-gold-500/10 p-3 rounded-none text-brand-gold-500 group-hover:scale-105 transition-transform shrink-0 border border-brand-gold-500/10">
                    <MessageSquare className="w-5 h-5 fill-brand-gold-500/10" />
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-stone-500 tracking-wider">Interactive WhatsApp Chat</span>
                    <span className="block font-serif italic text-base sm:text-lg text-white group-hover:text-brand-gold-500 transition-colors mt-0.5">
                      Chat with Concierge
                    </span>
                  </div>
                </a>
              </div>
            </div>

            {/* Operating Hours card */}
            <div className="bg-cafe-dark-950 border border-white/10 p-6 sm:p-8 rounded-none space-y-4">
              <h3 className="font-sans font-bold text-sm uppercase tracking-[0.2em] text-[#C1A27A] flex items-center gap-2">
                <Clock className="w-4 h-4 text-brand-gold-500" /> Operating Standards
              </h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-cafe-dark-900 border border-white/5 p-4 rounded-none">
                  <span className="block text-[9px] text-stone-500 uppercase tracking-widest font-bold mb-1">Weekdays</span>
                  <span className="block font-serif italic text-base text-stone-200">{CONTACT_INFO.hoursWeekday}</span>
                  <span className="block text-[9px] text-stone-500 uppercase tracking-widest font-light mt-1">Mon - Thurs</span>
                </div>
                <div className="bg-cafe-dark-900 border border-white/5 p-4 rounded-none">
                  <span className="block text-[9px] text-stone-500 uppercase tracking-widest font-bold mb-1">Weekends</span>
                  <span className="block font-serif italic text-base text-brand-gold-500">{CONTACT_INFO.hoursWeekend}</span>
                  <span className="block text-[9px] text-stone-500 uppercase tracking-widest font-light mt-1">Fri - Sun</span>
                </div>
              </div>
            </div>

            {/* Address copy block */}
            <div className="bg-cafe-dark-950 border border-white/10 p-6 sm:p-8 rounded-none space-y-4">
              <h3 className="font-sans font-bold text-sm uppercase tracking-[0.2em] text-[#C1A27A] flex items-center gap-2">
                <MapPin className="w-4 h-4 text-brand-gold-500" /> Physical Venue Address
              </h3>
              <p className="font-sans text-xs sm:text-sm text-stone-300 leading-relaxed font-light">
                {CONTACT_INFO.address}
              </p>
              
              <button
                onClick={handleCopyAddress}
                className="w-full py-4 rounded-none bg-cafe-dark-900 hover:bg-white/5 border border-white/10 hover:border-brand-gold-500 text-stone-300 hover:text-white font-sans text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-green-500 animate-pulse" /> Address Copied to Clipboard
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#C1A27A]" /> Copy Address to GPS
                  </>
                )}
              </button>
            </div>

          </div>

          {/* Right Block: Embedded Google Map frame */}
          <div className="lg:col-span-7 bg-cafe-dark-950 border border-white/10 rounded-none p-4 flex flex-col justify-between overflow-hidden shadow-sm" id="gps-iframe-box">
            
            <div className="relative flex-grow min-h-[300px] h-full rounded-none overflow-hidden border border-white/5">
              <iframe
                title="Spark Cafe & Restaurant location coordinates"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3312.302196657876!2d-117.89381712429135!3d33.80451557345097!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80dcd79c882d96c9%3A0x6bba8d7c48f8045e!2sDisneyland%20Park!5e0!3m2!1sen!2sus!4v1717800000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'contrast(1.1) grayscale(0.25) invert(0.9) hue-rotate(180deg)' }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full"
              />
            </div>

            {/* Social linkages footer within block */}
            <div className="flex flex-col sm:flex-row items-center justify-between pt-4 gap-4 px-2">
              <div className="flex items-center gap-1.5 text-[10px] text-stone-500 font-sans uppercase tracking-widest font-light">
                <Clock className="w-3.5 h-3.5 text-stone-500 shrink-0" />
                <span>Last order is accepted 30 minutes before close.</span>
              </div>
              
              <div className="flex items-center gap-3 shrink-0">
                <a
                  href={`https://instagram.com/${CONTACT_INFO.instagram.replace('@', '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-none bg-cafe-dark-900 hover:bg-white/5 border border-white/10 text-stone-400 hover:text-brand-gold-500 transition-all flex items-center gap-1.5 text-[10px] font-sans font-bold uppercase tracking-widest"
                >
                  <Instagram className="w-4 h-4" />
                  <span>Instagram</span>
                </a>
                <a
                  href={`https://facebook.com/${CONTACT_INFO.facebook}`}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-none bg-cafe-dark-900 hover:bg-white/5 border border-white/10 text-stone-400 hover:text-brand-gold-500 transition-all flex items-center gap-1.5 text-[10px] font-sans font-bold uppercase tracking-widest"
                >
                  <Facebook className="w-4 h-4" />
                  <span>Facebook</span>
                </a>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
