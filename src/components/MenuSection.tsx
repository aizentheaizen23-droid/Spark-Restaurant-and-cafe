import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Sparkles, MessageSquare, Flame, Check, Info, ArrowUpRight, X, ShoppingBag } from 'lucide-react';
import { MENU_ITEMS, CONTACT_INFO } from '../data';
import { MenuItem } from '../types';

interface MenuSectionProps {
  onAddToPlanner: (item: MenuItem) => void;
  plannerCount: { [key: string]: number };
  onOrderOnline: (item: MenuItem) => void;
}

export default function MenuSection({ onAddToPlanner, plannerCount, onOrderOnline }: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedProduct, setSelectedProduct] = useState<MenuItem | null>(null);
  const [copiedItemMsg, setCopiedItemMsg] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: 'All Specials' },
    { id: 'drinks', label: 'Specialty Coffee & Sips' },
    { id: 'desserts', label: 'Artisanal Desserts' },
    { id: 'eats', label: 'Hearty Food Portions' },
    { id: 'shisha', label: 'Premium Shisha Lounge' }
  ];

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.attributes?.some(attr => attr.toLowerCase().includes(searchQuery.toLowerCase())) ||
      item.tags?.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const triggerDirectWhatsAppQuery = (item: MenuItem) => {
    const text = encodeURIComponent(
      `Hi Spark Café, I noticed your "${item.name}" (${item.price}) on your website and would love to reserve/order this on my next visit!`
    );
    window.open(`https://wa.me/${CONTACT_INFO.whatsapp}?text=${text}`, '_blank');
  };

  const handleAddToPlannerWithToast = (item: MenuItem) => {
    onAddToPlanner(item);
    setCopiedItemMsg(item.id);
    setTimeout(() => {
      setCopiedItemMsg(null);
    }, 1500);
  };

  return (
    <section id="menu" className="py-24 bg-cafe-dark-900/40 relative">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cafe-dark-800 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 text-brand-gold-500 text-[10px] font-sans font-bold uppercase tracking-[0.3em] mb-4">
            — Gastronomy Showcase —
          </div>
          <h2 className="font-serif font-light text-3xl sm:text-5xl lg:text-6xl text-white mb-6">
            Curated <span className="italic font-normal text-brand-gold-500">Culinary Masterpieces</span>
          </h2>
          <p className="font-sans text-stone-400 text-sm sm:text-base leading-relaxed font-light max-w-xl mx-auto">
            From meticulous single-origin slow brewing to succulent Wagyu marbled beef and premium cold-smoked lounge shisha, browse our premier signature delicacies.
          </p>
        </div>

        {/* Filter Toolbar / Search */}
        <div className="flex flex-col lg:flex-row gap-6 items-stretch lg:items-center justify-between mb-16 border-t border-b border-white/10 py-6" id="menu-controls">
          {/* Category pills formatted as elegant flat tabs */}
          <div className="flex flex-wrap border border-white/10 order-2 lg:order-1 select-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-3.5 font-sans font-semibold text-[11px] uppercase tracking-[0.2em] transition-all duration-300 border-r border-white/5 last:border-r-0 cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#C1A27A] text-cafe-dark-950 font-bold'
                    : 'bg-transparent hover:bg-white/5 text-stone-300 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search box with flat layout */}
          <div className="relative order-1 lg:order-2 w-full lg:max-w-xs">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-stone-500">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="SEARCH THE CATALOG..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-cafe-dark-950 border border-white/10 rounded-none py-3.5 pl-10 pr-4 text-[11px] uppercase tracking-wider font-sans text-stone-100 placeholder-stone-600 focus:outline-none focus:border-brand-gold-500 transition-all duration-200"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-stone-500 hover:text-stone-300 text-[10px] font-sans tracking-widest uppercase"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 hover:cursor-pointer" id="menu-grid">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              const activeCount = plannerCount[item.id] || 0;
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  className="bg-cafe-dark-950 border border-white/5 rounded-none overflow-hidden focus-within:ring-2 focus-within:ring-brand-gold-500/20 shadow-sm flex flex-col justify-between group"
                >
                  <div>
                    {/* Media representation */}
                    <div className="relative aspect-video overflow-hidden bg-cafe-dark-900 border-b border-white/5">
                      <img
                        referrerPolicy="no-referrer"
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                        onClick={() => setSelectedProduct(item)}
                      />
                      <div className="absolute top-3 left-3 flex flex-wrap gap-1">
                        {item.tags?.map((tag, idx) => (
                          <span
                            key={idx}
                            className="bg-cafe-dark-950/90 text-brand-gold-500 text-[8px] uppercase tracking-[0.3em] font-sans font-bold px-3 py-1 border border-brand-gold-500/20"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-cafe-dark-950 to-transparent h-1/2 pointer-events-none" />
                    </div>

                    {/* Metadata */}
                    <div className="p-6" onClick={() => setSelectedProduct(item)}>
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <h3 className="font-serif font-semibold text-xl text-white group-hover:text-brand-gold-500 transition-colors">
                          {item.name}
                        </h3>
                        <span className="font-sans font-medium text-xs tracking-widest text-[#C1A27A] bg-cafe-dark-900 px-3 py-1 border border-white/10 uppercase">
                          {item.price}
                        </span>
                      </div>
                      <p className="font-sans text-xs text-stone-400 leading-relaxed mb-6 font-light">
                        {item.description}
                      </p>

                      {/* Attribute Pills */}
                      <div className="flex flex-wrap gap-1.5 mb-2">
                        {item.attributes?.slice(0, 2).map((attr, idx) => (
                          <span
                            key={idx}
                            className="bg-cafe-dark-900 border border-white/5 text-[9px] uppercase tracking-wider font-sans text-stone-400 px-2.5 py-1"
                          >
                            {attr}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Operational Controls */}
                  <div className="p-6 pt-0 grid grid-cols-2 gap-3 mt-auto">
                    <button
                      onClick={() => handleAddToPlannerWithToast(item)}
                      className={`py-3.5 rounded-none text-[10px] font-sans font-bold uppercase tracking-widest flex items-center justify-center gap-1.5 transition-all border ${
                        activeCount > 0
                          ? 'bg-white text-cafe-dark-950 border-white'
                          : 'bg-transparent hover:bg-white/5 text-stone-300 hover:text-white border-white/10'
                      }`}
                    >
                      {copiedItemMsg === item.id ? (
                        <>
                          <Check className="w-3 h-3 text-brand-gold-500" /> Loaded!
                        </>
                      ) : activeCount > 0 ? (
                        <>
                          <Check className="w-3 h-3 text-brand-gold-500" /> Tab: {activeCount}
                        </>
                      ) : (
                        <>
                          <Flame className="w-3 h-3 text-brand-gold-500 animate-pulse" /> Add to Tab
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => onOrderOnline(item)}
                      className="bg-transparent hover:bg-brand-gold-500/10 border border-[#C1A27A]/20 hover:border-[#C1A27A] text-[#C1A27A] py-3.5 rounded-none text-[10px] font-sans font-bold uppercase tracking-widest flex items-center justify-center gap-1.5 transition-all"
                    >
                      Order Online
                      <ShoppingBag className="w-3 h-3 text-[#C1A27A]" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {filteredItems.length === 0 && (
            <div className="col-span-full py-20 text-center border border-dashed border-white/10 bg-cafe-dark-950">
              <Search className="w-10 h-10 text-stone-600 mx-auto mb-4" />
              <h3 className="font-serif italic text-xl text-white mb-2">No matching masterpieces</h3>
              <p className="font-sans text-xs text-stone-400 uppercase tracking-widest font-light">
                Try adjusting your tags or searching for individual products.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* product Info Modal Popup formatted with architectural elegance */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.98, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.98, opacity: 0 }}
              className="relative w-full max-w-lg bg-cafe-dark-950 border border-white/10 rounded-none overflow-hidden z-10 shadow-2xl"
              id="menu-detail-modal"
            >
              <div className="relative aspect-video border-b border-white/5">
                <img
                  referrerPolicy="no-referrer"
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="absolute top-4 right-4 bg-cafe-dark-950 border border-white/10 text-stone-200 hover:text-white p-2.5 rounded-none backdrop-blur-md"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-cafe-dark-950 to-transparent h-1/2" />
              </div>

              <div className="p-8">
                <div className="flex items-start justify-between gap-5 mb-5">
                  <div>
                    <h3 className="font-serif font-light text-3xl text-white">
                      {selectedProduct.name}
                    </h3>
                    <span className="text-[10px] uppercase font-sans font-bold text-brand-gold-500 tracking-[0.25em] mt-2 inline-block">
                      {selectedProduct.category} Catalog
                    </span>
                  </div>
                  <span className="font-sans font-semibold text-sm tracking-widest text-brand-gold-500 bg-cafe-dark-900 px-4 py-2 border border-brand-gold-500/20 uppercase">
                    {selectedProduct.price}
                  </span>
                </div>

                <p className="font-sans text-xs text-stone-400 leading-relaxed mb-8 font-light">
                  {selectedProduct.description}
                </p>

                {/* Extended Details / Specifications */}
                <div className="mb-8">
                  <h4 className="font-sans font-semibold text-[10px] uppercase tracking-[0.25em] text-white mb-4 flex items-center gap-2">
                    <Info className="w-3.5 h-3.5 text-brand-gold-500" /> CHARACTERISTICS
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedProduct.attributes?.map((attr, idx) => (
                      <div
                        key={idx}
                        className="bg-cafe-dark-900 border border-white/5 px-4 py-3 rounded-none text-xs font-sans font-light text-stone-400 uppercase tracking-wider"
                      >
                        {attr}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-white/10 font-sans">
                  <button
                    onClick={() => {
                      handleAddToPlannerWithToast(selectedProduct);
                    }}
                    className="flex-1 bg-transparent hover:bg-white/5 text-stone-200 hover:text-white border border-white/10 py-4 rounded-none text-xs font-sans font-bold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <Flame className="w-4 h-4" /> ADD TO VISIT TAB
                  </button>
                  <button
                    onClick={() => {
                      onOrderOnline(selectedProduct);
                      setSelectedProduct(null);
                    }}
                    className="flex-1 bg-[#C1A27A] hover:bg-white text-cafe-dark-950 font-sans font-bold py-4 rounded-none transition-all duration-300 text-xs uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer border border-[#C1A27A] hover:border-white"
                  >
                    <ShoppingBag className="w-4 h-4" /> ORDER ONLINE NOW
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
