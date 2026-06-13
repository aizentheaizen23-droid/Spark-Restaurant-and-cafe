import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Flame, Trash2, Calendar, Users, MessageSquare, Coffee, Sparkles, Smile, Percent, Check, Plus, Minus } from 'lucide-react';
import { MenuItem, Review } from '../types';
import { CONTACT_INFO, MENU_ITEMS } from '../data';

interface ExperienceBuilderProps {
  plannerItems: { [id: string]: number };
  onIncreaseItem: (item: MenuItem) => void;
  onDecreaseItem: (id: string) => void;
  onRemoveItem: (id: string) => void;
  onClearPlanner: () => void;
}

export default function ExperienceBuilder({
  plannerItems,
  onIncreaseItem,
  onDecreaseItem,
  onRemoveItem,
  onClearPlanner
}: ExperienceBuilderProps) {
  const [numGuests, setNumGuests] = useState<number>(2);
  const [sessionGoal, setSessionGoal] = useState<string>('Casual Social');
  const [preferredZone, setPreferredZone] = useState<string>('Outdoor Terrace');
  const [approxTime, setApproxTime] = useState<string>('07:00 PM');
  const [visitDate, setVisitDate] = useState<string>('');

  const activeSelections = Object.entries(plannerItems)
    .map(([id, quantity]) => {
      const dbItem = MENU_ITEMS.find((m) => m.id === id);
      return dbItem ? { item: dbItem, quantity } : null;
    })
    .filter((entry): entry is { item: MenuItem; quantity: number } => entry !== null);

  // Parse prices for custom subtotal estimates
  const parsePrice = (priceStr: string): number => {
    return parseFloat(priceStr.replace(/[^0-9.]/g, '')) || 0;
  };

  const calculateSubtotal = () => {
    return activeSelections.reduce((acc, current) => {
      return acc + parsePrice(current.item.price) * current.quantity;
    }, 0);
  };

  const subtotal = calculateSubtotal();

  const handleSendToWhatsApp = () => {
    let orderDetailString = '';
    if (activeSelections.length > 0) {
      orderDetailString = `\n🍽️ Menu selections loaded:\n` +
        activeSelections.map((sel) => `  - ${sel.item.name} (${sel.item.price}) x${sel.quantity}`).join('\n') +
        `\n  Estimated Subtotal: $${subtotal.toFixed(2)}\n`;
    }

    const inviteMessage =
      `Hi Spark Café! I'm planning my upcoming experience:\n\n` +
      `📅 Target Date: ${visitDate || 'Today / Next open slot'}\n` +
      `🕒 Estimated Time: ${approxTime}\n` +
      `👥 Total Guests: ${numGuests} guests\n` +
      `📍 Lounge Zone: ${preferredZone}\n` +
      `☕ Mood / Focus: ${sessionGoal}\n` +
      orderDetailString +
      `\nCould you please let me know if you have premium availability for us? Thank you!`;

    window.open(`https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(inviteMessage)}`, '_blank');
  };

  return (
    <section id="planner" className="py-24 bg-cafe-dark-900/60 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cafe-dark-800 to-transparent" />
      <div className="absolute top-1/2 left-3/4 -translate-y-1/2 w-[350px] h-[350px] bg-amber-500/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 text-brand-gold-500 text-[10px] font-sans font-bold uppercase tracking-[0.3em] mb-4">
            — Customized Visitor Tab —
          </div>
          <h2 className="font-serif font-light text-3xl sm:text-5xl lg:text-6xl text-white mb-6">
            Spark <span className="italic font-normal text-brand-gold-500">Experience Planner</span>
          </h2>
          <p className="font-sans text-stone-400 text-sm sm:text-base leading-relaxed font-light max-w-xl mx-auto">
            Craft your custom lounge dynamic. Pick your beverages, dessert pairings, spaces preference, and guests. We’ll calculate an estimate and format a fast pre-filled WhatsApp book invitation.
          </p>
        </div>

        {/* Builder Panel Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start" id="planner-box">
          
          {/* Left Block: Config Controls (Lounge Parameters) */}
          <div className="lg:col-span-5 bg-cafe-dark-950 border border-white/10 rounded-none p-6 sm:p-10 space-y-8">
            <h3 className="font-sans font-bold text-sm uppercase tracking-[0.2em] text-white mb-2 flex items-center gap-2 border-b border-white/5 pb-4">
              <Sparkles className="w-4 h-4 text-brand-gold-500" /> Visit Parameters
            </h3>

            {/* Visit Date */}
            <div>
              <label className="block text-[10px] uppercase tracking-widest text-[#C1A27A] font-bold mb-2.5">
                Visit Date
              </label>
              <input
                type="date"
                value={visitDate}
                onChange={(e) => setVisitDate(e.target.value)}
                className="w-full bg-cafe-dark-900 border border-white/10 rounded-none py-3 px-4 text-xs font-sans text-white focus:outline-none focus:border-[#C1A27A]"
              />
            </div>

            {/* Guest Counter */}
            <div>
              <label className="block text-[10px] uppercase tracking-widest text-[#C1A27A] font-bold mb-2.5">
                Number of Associates ({numGuests})
              </label>
              <div className="flex items-center gap-2">
                {[1, 2, 4, 6, 8, 12].map((num) => (
                  <button
                    key={num}
                    onClick={() => setNumGuests(num)}
                    className={`flex-1 py-3 rounded-none text-xs font-sans font-semibold border transition-all cursor-pointer ${
                      numGuests === num
                        ? 'bg-[#C1A27A] border-[#C1A27A] text-cafe-dark-950 font-bold'
                        : 'bg-[#121212] hover:bg-white/5 border-white/5 text-stone-300'
                    }`}
                  >
                    {num === 12 ? '12+' : num}
                  </button>
                ))}
              </div>
            </div>

            {/* Spatial Zone Choices */}
            <div>
              <label className="block text-[10px] uppercase tracking-widest text-[#C1A27A] font-bold mb-2.5">
                Preferred Lounge Zone
              </label>
              <div className="grid grid-cols-2 gap-2">
                {['Outdoor Terrace', 'Indoor Velvet Lounge', 'Silent Study Loft', 'No Preference'].map((zone) => (
                  <button
                    key={zone}
                    onClick={() => setPreferredZone(zone)}
                    className={`py-3.5 px-4 rounded-none text-xs font-sans text-left border transition-all flex items-center justify-between cursor-pointer ${
                      preferredZone === zone
                        ? 'bg-brand-gold-500/10 border-[#C1A27A] text-[#C1A27A] font-semibold'
                        : 'bg-[#121212] hover:bg-white/5 border-white/5 text-stone-400'
                    }`}
                  >
                    {zone}
                    {preferredZone === zone && <Check className="w-3.5 h-3.5 text-brand-gold-500" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Visit Mood */}
            <div>
              <label className="block text-[10px] uppercase tracking-widest text-[#C1A27A] font-bold mb-2.5">
                Mood of Session
              </label>
              <select
                value={sessionGoal}
                onChange={(e) => setSessionGoal(e.target.value)}
                className="w-full bg-cafe-dark-900 border border-white/10 rounded-none py-3 px-4 text-xs font-sans text-white focus:outline-none focus:border-[#C1A27A] h-[46px]"
              >
                <option value="Casual Coffee Catchup">Casual Coffee Catch-up</option>
                <option value="Silent Academic Workout">Silent Study Session</option>
                <option value="Late Night Shisha & Ambiance">Late Night Shisha Lounge</option>
                <option value="Hearty Dinner & Portions">Hearty Dining Escape</option>
                <option value="Quiet Business Meeting">Professional Meeting</option>
              </select>
            </div>

            {/* Visit Time */}
            <div>
              <label className="block text-[10px] uppercase tracking-widest text-[#C1A27A] font-bold mb-2.5">
                Approximate Arrival Time
              </label>
              <div className="grid grid-cols-3 gap-2">
                {['10:00 AM', '02:00 PM', '05:00 PM', '07:00 PM', '09:00 PM', '11:00 PM'].map((time) => (
                  <button
                    key={time}
                    onClick={() => setApproxTime(time)}
                    className={`py-2.5 rounded-none text-xs font-sans border transition-all cursor-pointer ${
                      approxTime === time
                        ? 'bg-brand-gold-500/10 border-[#C1A27A] text-[#C1A27A] font-semibold'
                        : 'bg-[#121212] hover:bg-white/5 border-white/5 text-stone-400'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Block: Selected Items & Pass Summary */}
          <div className="lg:col-span-7 bg-cafe-dark-950 border border-white/10 rounded-none p-6 sm:p-10 flex flex-col justify-between h-full shadow-sm">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-white/5">
                <h3 className="font-sans font-bold text-sm uppercase tracking-[0.2em] text-white">
                  My Selected Tab
                </h3>
                {activeSelections.length > 0 && (
                  <button
                    onClick={onClearPlanner}
                    className="flex items-center gap-1.5 text-xs font-sans text-stone-500 hover:text-red-400 transition-colors uppercase tracking-widest border border-white/5 px-2.5 py-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Clear All Selection
                  </button>
                )}
              </div>

              {/* Items List inside Planner */}
              <div className="py-6 space-y-4 min-h-[180px] max-h-[300px] overflow-y-auto pr-2">
                {activeSelections.length > 0 ? (
                  activeSelections.map(({ item, quantity }) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-4 rounded-none bg-cafe-dark-900 border border-white/5"
                    >
                      <div className="flex items-center gap-4">
                        <img
                          referrerPolicy="no-referrer"
                          src={item.image}
                          alt={item.name}
                          className="w-12 h-12 rounded-none object-cover bg-cafe-dark-950 shrink-0 border border-white/5"
                        />
                        <div>
                          <h4 className="font-serif italic text-base text-white">{item.name}</h4>
                          <span className="font-sans text-[11px] text-[#C1A27A] tracking-wider uppercase">{item.price} each</span>
                        </div>
                      </div>

                      {/* quantity Selector */}
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 bg-cafe-dark-950 border border-white/10 rounded-none p-1.5">
                          <button
                            onClick={() => onDecreaseItem(item.id)}
                            className="p-1 text-stone-400 hover:text-white rounded-none transition-colors cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="font-mono text-xs font-semibold px-1 min-w-[20px] text-center text-white">
                            {quantity}
                          </span>
                          <button
                            onClick={() => onIncreaseItem(item)}
                            className="p-1 text-stone-400 hover:text-white rounded-none transition-colors cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="p-2 text-stone-500 hover:text-red-400 hover:bg-red-950/20 rounded-none transition-all cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="py-12 text-center flex flex-col items-center justify-center border border-dashed border-white/5">
                    <div className="p-4 text-stone-600 mb-3">
                      <Coffee className="w-8 h-8" />
                    </div>
                    <p className="font-sans text-xs text-stone-400 max-w-xs font-light leading-relaxed uppercase tracking-wider">
                      No menu items selected. Browse our culinary bakes and wagyu grills above to pre-load delicious sips or eats into your planner!
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Calculations Card and Send WhatsApp */}
            <div className="space-y-6 pt-6 border-t border-white/10 mt-auto">
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs font-sans text-stone-400 uppercase tracking-widest font-light">
                  <span>Selected Gastronomy Menu Estimate</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-xs font-sans text-stone-400 uppercase tracking-widest font-light">
                  <span>Space Seat Reservation</span>
                  <span className="text-emerald-500 font-semibold">Free (Minimum Order)</span>
                </div>
                <div className="flex justify-between items-center text-sm font-sans text-white border-t border-white/5 pt-4">
                  <span className="font-bold uppercase tracking-widest text-[#C1A27A]">Estimated Session Subtotal</span>
                  <span className="font-serif italic text-2xl text-[#C1A27A] font-semibold">${subtotal.toFixed(2)}</span>
                </div>
              </div>

              {/* Action */}
              <button
                onClick={handleSendToWhatsApp}
                className="w-full bg-[#C1A27A] hover:bg-white text-cafe-dark-950 font-sans font-bold uppercase tracking-widest py-4.5 rounded-none transition-all duration-300 flex items-center justify-center gap-2.5 text-xs cursor-pointer border border-[#C1A27A] hover:border-white"
              >
                <MessageSquare className="w-4 h-4 fill-cafe-dark-950" /> Send Custom Visit Pass to WhatsApp
              </button>

              <p className="text-[10px] text-center text-stone-500 font-sans uppercase tracking-[0.15em] font-light leading-relaxed">
                Generating will construct a formatted note on WhatsApp. Our reservation concierge team usually replies within 5–10 minutes with final table and lounge confirmation details!
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
