import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MessageSquare, Quote, PenTool, Check, Smile } from 'lucide-react';
import { GOOGLE_REVIEWS } from '../data';
import { Review } from '../types';

export default function Testimonials() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [author, setAuthor] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [formSuccess, setFormSuccess] = useState(false);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('spark_reviews');
    if (saved) {
      try {
        setReviews(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse reviews', e);
      }
    }
  }, []);

  const handlePostReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author || !comment) return;

    const newReview: Review = {
      id: `rev-${Date.now()}`,
      name: author,
      rating,
      date: 'Just now',
      comment,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=150&auto=format&fit=crop', // default nice profile avatar
      source: 'Verified Guest',
    };

    const updated = [newReview, ...reviews];
    setReviews(updated);
    localStorage.setItem('spark_reviews', JSON.stringify(updated));

    setAuthor('');
    setComment('');
    setRating(5);
    setFormSuccess(true);
    setTimeout(() => {
      setFormSuccess(false);
      setShowForm(false);
    }, 2000);
  };

  const allReviews = [...reviews, ...GOOGLE_REVIEWS];

  return (
    <section id="reviews" className="py-24 bg-cafe-dark-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-cafe-dark-800/10 via-transparent to-transparent -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header content review */}
        <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-brand-gold-500 text-[10px] font-sans font-bold uppercase tracking-[0.3em] mb-4">
              — Guest Feedback Hub —
            </div>
            <h2 className="font-serif font-light text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight">
              Praise from <span className="italic font-normal text-brand-gold-500">Our Community</span>
            </h2>
            <p className="font-sans text-stone-400 text-sm mt-3 leading-relaxed font-light">
              We pride ourselves on our 4.9⭐ average across Google Maps indicators. Browse authentic testimonies or register your own review.
            </p>
          </div>

          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 bg-cafe-dark-900 hover:bg-white/5 text-stone-200 hover:text-white border border-white/10 px-6 py-4 rounded-none font-sans font-bold text-[10px] uppercase tracking-[0.2em] transition-all shrink-0 cursor-pointer"
          >
            <PenTool className="w-3.5 h-3.5 text-brand-gold-500" /> Tell Us Your Thoughts
          </button>
        </div>

        {/* Share Review Accordion Box */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-cafe-dark-900 border border-white/10 rounded-none p-8 mb-16 overflow-hidden max-w-2xl mx-auto shadow-sm"
            >
              <h3 className="font-serif text-2xl text-white mb-6 italic flex items-center gap-2.5">
                <Smile className="w-5 h-5 text-brand-gold-500" /> Share Your Spark Experience
              </h3>
              <form onSubmit={handlePostReview} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-[#C1A27A] font-bold mb-2">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Emily Miller"
                      value={author}
                      onChange={(e) => setAuthor(e.target.value)}
                      className="w-full bg-cafe-dark-950 border border-white/10 rounded-none py-3 px-4 text-xs font-sans text-white focus:outline-none focus:border-brand-gold-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-[#C1A27A] font-bold mb-2">Rating Stars</label>
                    <div className="flex items-center gap-2.5 mt-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className="text-stone-500 hover:text-brand-gold-500 p-0.5"
                        >
                          <Star className={`w-5.5 h-5.5 ${star <= rating ? 'fill-brand-gold-500 text-brand-gold-500' : 'text-stone-700'}`} />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-[#C1A27A] font-bold mb-2">Review Comments</label>
                  <textarea
                    required
                    placeholder="Tell us what you ordered (e.g. Iced V60, strawberry cheesecake) and specify how our atmosphere was..."
                    rows={3}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="w-full bg-cafe-dark-950 border border-white/10 rounded-none py-3 px-4 text-xs font-sans text-white focus:outline-none focus:border-brand-gold-500"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="px-4 py-2 text-stone-400 hover:text-white text-xs font-sans font-semibold uppercase tracking-wider"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-[#C1A27A] hover:bg-white text-cafe-dark-950 px-6 py-3 rounded-none font-sans font-bold text-[10px] uppercase tracking-widest transition-all cursor-pointer"
                  >
                    Post Review Ledger
                  </button>
                </div>
              </form>

              {formSuccess && (
                <div className="p-4 mt-6 bg-green-950/40 border border-green-800 text-green-400 rounded-none text-xs font-sans flex items-center gap-2">
                  <Check className="w-4 h-4" /> Your review has been added to the guestbook register successfully!
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Reviews Cards List Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="reviews-grid">
          {allReviews.map((review) => (
            <div
              key={review.id}
              className="bg-cafe-dark-900 border border-white/5 p-8 rounded-none flex flex-col justify-between hover:border-[#C1A27A]/30 transition-all duration-550 relative shadow-sm"
            >
              <div>
                {/* Quote visual element */}
                <Quote className="absolute right-8 top-8 w-12 h-12 text-brand-gold-500/5 rotate-180 pointer-events-none" />

                {/* Stars and rating indicator */}
                <div className="flex items-center gap-0.5 mb-5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < review.rating ? 'fill-brand-gold-500 text-brand-gold-500' : 'text-stone-700'
                      }`}
                    />
                  ))}
                  <span className="text-[9px] text-stone-500 font-mono ml-2">({review.rating}.0)</span>
                </div>

                {/* Comment */}
                <p className="font-serif font-light text-stone-300 text-base leading-relaxed mb-8 italic">
                  “{review.comment}”
                </p>
              </div>

              {/* Author metadata */}
              <div className="flex items-center justify-between border-t border-white/5 pt-5 mt-auto">
                <div className="flex items-center gap-3">
                  <img
                    referrerPolicy="no-referrer"
                    src={review.avatar}
                    alt={review.name}
                    className="w-10 h-10 rounded-none object-cover bg-cafe-dark-950 shrink-0 border border-white/15 grayscale hover:grayscale-0 transition-all duration-500"
                  />
                  <div>
                    <h4 className="font-serif italic text-base text-white">{review.name}</h4>
                    <span className="block text-[9px] text-stone-500 font-sans uppercase tracking-[0.15em] font-light mt-1">{review.date}</span>
                  </div>
                </div>

                <span
                  className={`text-[8px] uppercase tracking-widest font-bold px-2.5 py-1 rounded-none border ${
                    review.source === 'Google Maps'
                      ? 'bg-brand-gold-500/15 text-brand-gold-500 border-brand-gold-500/25'
                      : 'bg-stone-500/10 text-stone-300 border-white/5'
                  }`}
                >
                  {review.source}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
