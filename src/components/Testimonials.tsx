import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Recent Bride',
    content: 'Royal Bridal made me feel like a queen on my wedding day. The makeup was flawless and lasted all night. I couldn\'t have asked for a better experience!',
    rating: 5
  },
  {
    name: 'Anjali Gupta',
    role: 'Recent Bride',
    content: 'The team is incredibly professional and talented. They understood exactly what I wanted and executed it perfectly. Highly recommend their bridal packages!',
    rating: 5
  },
  {
    name: 'Sneha Reddy',
    role: 'Recent Bride',
    content: 'From the hair to the skin prep, everything was top-notch. The atmosphere at the parlour is so relaxing, which is exactly what a stressed bride needs.',
    rating: 5
  }
];

export const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const next = () => setActiveIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-24 lg:py-40 px-6 lg:px-12 bg-white overflow-hidden">
      <div className="max-w-5xl mx-auto text-center">
        <span className="text-accent uppercase tracking-[0.3em] text-xs font-semibold mb-12 block">
          Kind Words
        </span>
        
        <div className="relative px-12">
          <Quote className="absolute -top-10 left-0 text-secondary w-20 h-20 opacity-50" />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              <div className="flex justify-center gap-1">
                {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-accent text-accent" />
                ))}
              </div>
              <p className="text-2xl lg:text-4xl font-serif italic text-ink leading-relaxed">
                "{testimonials[activeIndex].content}"
              </p>
              <div>
                <h4 className="text-lg font-serif text-ink mb-1">{testimonials[activeIndex].name}</h4>
                <span className="text-xs uppercase tracking-widest text-muted">{testimonials[activeIndex].role}</span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex justify-center items-center gap-8 mt-16">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full border border-ink/10 flex items-center justify-center hover:bg-ink hover:text-white transition-all"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full transition-all duration-500 ${
                    i === activeIndex ? 'w-8 bg-accent' : 'bg-ink/10'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-12 h-12 rounded-full border border-ink/10 flex items-center justify-center hover:bg-ink hover:text-white transition-all"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
