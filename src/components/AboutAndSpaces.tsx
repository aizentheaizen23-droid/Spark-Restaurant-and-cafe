import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Calendar, Clock, User, Phone, Mail, Check, Trash2, Tag, Compass, Volume2, ShieldCheck, SquareTerminal } from 'lucide-react';
import { CAFE_SPACES, STUDY_DESK_TYPES, STUDY_TIME_SLOTS, CONTACT_INFO } from '../data';
import { DeskBooking } from '../types';

export default function AboutAndSpaces() {
  const [bookings, setBookings] = useState<DeskBooking[]>([]);
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formDate, setFormDate] = useState('');
  const [formSlot, setFormSlot] = useState(STUDY_TIME_SLOTS[0]);
  const [formDesk, setFormDesk] = useState(STUDY_DESK_TYPES[0].id);
  const [formNotes, setFormNotes] = useState('');
  const [successMsg, setSuccessMsg] = useState(false);

  // Load from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem('spark_desk_bookings');
    if (saved) {
      try {
        setBookings(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse bookings', e);
      }
    }
  }, []);

  // Save to LocalStorage helper
  const saveBookings = (newBookings: DeskBooking[]) => {
    setBookings(newBookings);
    localStorage.setItem('spark_desk_bookings', JSON.stringify(newBookings));
  };

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formPhone || !formDate) return;

    const newBooking: DeskBooking = {
      id: `bk-${Date.now()}`,
      name: formName,
      email: formEmail,
      phone: formPhone,
      date: formDate,
      timeSlot: formSlot,
      deskType: formDesk,
      notes: formNotes,
      createdAt: new Date().toLocaleDateString(),
    };

    const updated = [newBooking, ...bookings];
    saveBookings(updated);

    // Reset Form
    setFormName('');
    setFormEmail('');
    setFormPhone('');
    setFormNotes('');
    setSuccessMsg(true);
    setTimeout(() => setSuccessMsg(false), 4000);
  };

  const handleDelete = (id: string) => {
    const updated = bookings.filter((b) => b.id !== id);
    saveBookings(updated);
  };

  const shareBookingWhatsApp = (booking: DeskBooking) => {
    const deskName = STUDY_DESK_TYPES.find((d) => d.id === booking.deskType)?.name || booking.deskType;
    const textMessage = `Hi Spark Café! I would like to lock in my study desk booking:\n\n` +
      `👤 Name: ${booking.name}\n` +
      `📅 Date: ${booking.date}\n` +
      `🕒 Session Slot: ${booking.timeSlot}\n` +
      `🖥️ Workspace Selection: ${deskName}\n` +
      `📞 Contact Phone: ${booking.phone}\n` +
      `✍️ Special requests: ${booking.notes || 'None'}\n\n` +
      `Could you please confirm the reservation? Thank you!`;
    window.open(`https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(textMessage)}`, '_blank');
  };

  return (
    <section id="spaces" className="py-24 bg-cafe-dark-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(50%_50%_at_10%_10%,_var(--tw-gradient-stops))] from-cafe-dark-800/10 via-transparent to-transparent -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Spatial Concepts Section header */}
        <div className="mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-brand-gold-500 text-[10px] font-sans font-bold uppercase tracking-[0.3em] mb-4">
                — Architectural Design —
              </div>
              <h2 className="font-serif font-light text-3xl sm:text-5xl lg:text-6xl text-white tracking-tightLeading">
                An Intentional Space <br />
                <span className="italic font-normal text-brand-gold-500">for Every Mood</span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="font-sans text-stone-400 text-sm sm:text-base leading-relaxed font-light">
                Whether you need deep acoustic silence for high-productivity studying, breezy fresh air and aromatic shisha on our garden terrace, or safe, worry-free private lot parking – we have designed a layout for you.
              </p>
            </div>
          </div>
        </div>

        {/* Spaces Bento Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24" id="spaces-grid">
          {CAFE_SPACES.map((space) => (
            <div
              key={space.id}
              className="bg-cafe-dark-900 border border-white/5 rounded-none overflow-hidden hover:border-brand-gold-500/30 transition-all duration-500 flex flex-col justify-between group h-full shadow-sm"
            >
              <div>
                <div className="relative aspect-[4/3] overflow-hidden border-b border-white/5">
                  <img
                    referrerPolicy="no-referrer"
                    src={space.image}
                    alt={space.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                  />
                  <span className="absolute top-4 left-4 bg-cafe-dark-950 px-3.5 py-1.5 rounded-none text-[8px] font-sans font-bold text-brand-gold-500 uppercase tracking-widest border border-brand-gold-500/20">
                    {space.badge}
                  </span>
                </div>

                <div className="p-7">
                  <h3 className="font-serif font-semibold text-2xl text-white mb-3 group-hover:text-brand-gold-500 transition-colors">
                    {space.title}
                  </h3>
                  <p className="font-sans text-xs text-stone-400 leading-relaxed font-light">
                    {space.description}
                  </p>
                </div>
              </div>

              {/* Space features list */}
              <div className="px-7 pb-7 mt-auto">
                <div className="border-t border-white/5 pt-5">
                  <h4 className="font-sans text-[10px] uppercase tracking-widest text-[#C1A27A] font-bold mb-3">
                    Premium Amenities Included:
                  </h4>
                  <ul className="space-y-2">
                    {space.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-stone-300 font-light">
                        <Check className="w-3.5 h-3.5 text-brand-gold-500 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Parking Spotlight banner */}
        <div className="mb-24 bg-cafe-dark-850/40 border border-white/10 rounded-none p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex gap-5">
            <div className="bg-brand-gold-500/10 p-4 rounded-none h-fit border border-brand-gold-500/20 text-brand-gold-500 flex-shrink-0">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div>
              <span className="text-[9px] tracking-[0.3em] uppercase font-bold text-brand-gold-500 block">Premium Convenience</span>
              <h3 className="font-serif italic text-2xl text-white mt-1">Patron Private Parking Lot</h3>
              <p className="font-sans text-xs sm:text-sm text-stone-400 mt-3 leading-relaxed max-w-xl font-light">
                {CONTACT_INFO.parkingInfo}
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              const element = document.querySelector('#location');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="whitespace-nowrap px-8 py-4 rounded-none bg-cafe-dark-950 border border-white/10 hover:border-brand-gold-500 text-stone-200 hover:text-white font-sans font-bold text-[10px] uppercase tracking-[0.2em] transition-all cursor-pointer"
          >
            Show Gate Entry Map
          </button>
        </div>

        {/* Interactive Desktop Silent Study Booker Section */}
        <div id="study-booking" className="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-cafe-dark-900 border border-white/10 rounded-none p-8 sm:p-12 lg:p-16 relative shadow-2xl">
          <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[300px] h-[300px] bg-brand-gold-700/5 rounded-full blur-[90px] pointer-events-none -z-10" />

          {/* Left Column: Descriptions and Pricing info */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-brand-gold-500 text-[10px] font-sans font-bold uppercase tracking-[0.25em] mb-4">
                — Noise-Controlled Workspace —
              </div>
              <h3 className="font-serif font-light text-3xl sm:text-4xl text-white mb-6 leading-tight">
                Study Lounge <span className="italic font-normal text-brand-gold-500">Individual Desk</span> Booker
              </h3>
              <p className="font-sans text-xs sm:text-sm text-stone-400 leading-relaxed mb-8 font-light">
                Avoid library crowd noises. Secure your study session seat. Standard sessions are 3 hours. Feel free to book multiple slots if you require extended productivity.
              </p>

              {/* Desk options list in left details */}
              <div className="space-y-4 mb-8">
                {STUDY_DESK_TYPES.map((desk) => (
                  <div
                    key={desk.id}
                    className="p-4 rounded-none bg-cafe-dark-950/60 border border-white/5 flex gap-4 h-fit items-start"
                  >
                    <div className="text-brand-gold-500 pt-0.5">
                      <SquareTerminal className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-serif italic text-base text-white">{desk.name}</h4>
                      <p className="font-sans text-[11px] text-stone-400 mt-1 font-light leading-relaxed">{desk.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Price tag note */}
            <div className="mt-6 p-5 rounded-none bg-cafe-dark-950/80 border border-white/5 text-xs font-sans text-stone-400 font-light leading-relaxed">
              💡 <span className="text-[#C1A27A] font-semibold">Zero Fee Space Booking:</span> The workspace is complimentary provided you order at least one signature beverage or portion of eats during your session. Keep your focus high and snack levels filled!
            </div>
          </div>

          {/* Right Column: Desk booking interactive form */}
          <div className="lg:col-span-7 bg-cafe-dark-950/40 border border-white/10 rounded-none p-6 sm:p-10" id="study-desk-form">
            <h4 className="font-sans font-bold text-sm uppercase tracking-[0.2em] text-white mb-8 border-b border-white/5 pb-4">
              Desk Selection Registry
            </h4>
            
            <form onSubmit={handleBook} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-[#C1A27A] font-bold mb-2.5">Your Name *</label>
                  <div className="relative">
                    <User className="absolute left-3 top-3.5 w-3.5 h-3.5 text-stone-500" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Doe"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      className="w-full bg-cafe-dark-950 border border-white/10 rounded-none py-3.5 pl-10 pr-4 text-xs font-sans text-white focus:outline-none focus:border-brand-gold-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-[#C1A27A] font-bold mb-2.5">WhatsApp / Phone *</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3.5 w-3.5 h-3.5 text-stone-500" />
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +1 (555) 000-0000"
                      value={formPhone}
                      onChange={(e) => setFormPhone(e.target.value)}
                      className="w-full bg-cafe-dark-950 border border-white/10 rounded-none py-3.5 pl-10 pr-4 text-xs font-sans text-white focus:outline-none focus:border-brand-gold-500"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-[#C1A27A] font-bold mb-2.5">Booking Date *</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3.5 w-3.5 h-3.5 text-stone-500" />
                    <input
                      type="date"
                      required
                      value={formDate}
                      onChange={(e) => setFormDate(e.target.value)}
                      className="w-full bg-cafe-dark-950 border border-white/10 rounded-none py-3.5 pl-10 pr-4 text-xs font-sans text-white focus:outline-none focus:border-brand-gold-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-[#C1A27A] font-bold mb-2.5">Select Study Setup *</label>
                  <select
                    value={formDesk}
                    onChange={(e) => setFormDesk(e.target.value)}
                    className="w-full bg-cafe-dark-950 border border-white/10 rounded-none py-3.5 px-4 text-xs font-sans text-white focus:outline-none focus:border-brand-gold-500 h-[46px]"
                  >
                    {STUDY_DESK_TYPES.map((desk) => (
                      <option key={desk.id} value={desk.id}>
                        {desk.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-[#C1A27A] font-bold mb-2.5">Preferred Session *</label>
                  <select
                    value={formSlot}
                    onChange={(e) => setFormSlot(e.target.value)}
                    className="w-full bg-cafe-dark-950 border border-white/10 rounded-none py-3.5 px-4 text-xs font-sans text-white focus:outline-none focus:border-brand-gold-500 h-[46px]"
                  >
                    {STUDY_TIME_SLOTS.map((slot, idx) => (
                      <option key={idx} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-[#C1A27A] font-bold mb-2.5">Email Address (Optional)</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3.5 w-3.5 h-3.5 text-stone-500" />
                    <input
                      type="email"
                      placeholder="e.g. name@domain.com"
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      className="w-full bg-cafe-dark-950 border border-white/10 rounded-none py-3.5 pl-10 pr-4 text-xs font-sans text-white focus:outline-none focus:border-brand-gold-500"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-widest text-[#C1A27A] font-bold mb-2.5">Study Goals / Special Requests</label>
                <textarea
                  placeholder="e.g. near windows, silent whiteboards, need group monitor plug-ins..."
                  value={formNotes}
                  onChange={(e) => setFormNotes(e.target.value)}
                  rows={2}
                  className="w-full bg-cafe-dark-950 border border-white/10 rounded-none py-3.5 px-4 text-xs font-sans text-white focus:outline-none focus:border-brand-gold-500"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#C1A27A] hover:bg-white text-cafe-dark-950 font-sans font-bold uppercase tracking-widest py-4 rounded-none transition-all duration-300 text-xs flex items-center justify-center gap-1.5 cursor-pointer"
              >
                Assemble Desk Entry Pass
              </button>
            </form>

            {/* Success and local entries lists */}
            <AnimatePresence>
              {successMsg && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-4 p-4 bg-green-950/40 border border-green-800 rounded-none flex items-center gap-2 text-green-400 text-xs font-sans"
                >
                  <Check className="w-4 h-4 flex-shrink-0" /> Desk booking saved! Scroll down to download your entry pass & send it to WhatsApp.
                </motion.div>
              )}
            </AnimatePresence>

            {/* Active booking vouchers */}
            {bookings.length > 0 && (
              <div className="mt-10 pt-8 border-t border-white/10">
                <h5 className="font-sans font-bold text-xs uppercase tracking-[0.2em] text-brand-gold-500 mb-5">
                  My Active Entries ({bookings.length})
                </h5>
                <div className="space-y-4 max-h-[240px] overflow-y-auto pr-2">
                  {bookings.map((booking) => {
                    const deskName = STUDY_DESK_TYPES.find((d) => d.id === booking.deskType)?.name || booking.deskType;
                    return (
                      <div
                        key={booking.id}
                        className="bg-cafe-dark-950 border-2 border-dashed border-white/10 rounded-none p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative hover:border-brand-gold-500/30 transition-all font-sans"
                      >
                        <div>
                          <div className="flex items-center gap-2.5 mb-2">
                            <span className="font-serif italic text-lg text-white font-medium">{booking.name}</span>
                            <span className="bg-brand-gold-500/15 text-brand-gold-500 text-[8px] uppercase tracking-widest font-bold px-2 py-0.5 rounded-none border border-brand-gold-500/10">
                              Reserved Session
                            </span>
                          </div>
                          <div className="grid grid-cols-2 gap-x-6 gap-y-1 font-sans text-xs text-stone-400 font-light">
                            <div>📅 Date: <span className="font-normal text-stone-200">{booking.date}</span></div>
                            <div>🕒 Slot: <span className="font-normal text-stone-200">{booking.timeSlot}</span></div>
                            <div className="col-span-2 mt-1">🖥️ Setup: <span className="font-medium text-brand-gold-500 uppercase tracking-wide text-[10px]">{deskName}</span></div>
                          </div>
                        </div>

                        <div className="flex gap-2 w-full md:w-auto shrink-0 pt-4 md:pt-0 border-t md:border-t-0 border-white/5 flex-row">
                          <button
                            onClick={() => shareBookingWhatsApp(booking)}
                            className="flex-1 md:flex-initial bg-[#C1A27A] hover:bg-white text-cafe-dark-950 px-4 py-2.5 rounded-none text-[10px] font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-1 cursor-pointer"
                          >
                            WhatsApp Pass
                          </button>
                          <button
                            onClick={() => handleDelete(booking.id)}
                            className="bg-cafe-dark-900 hover:bg-red-950 border border-white/5 hover:border-red-900/50 text-stone-400 hover:text-red-400 p-2 rounded-none transition-all cursor-pointer"
                            aria-label="Cancel booking"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
